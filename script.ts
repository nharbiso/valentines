const MAX_PARTICLES = 300;

function RandomFromTo(from: number, to: number) {
  return Math.floor(Math.random() * (to - from + 1) + from);
}

let particleColors = {
  colorOptions: [
    "DodgerBlue", "OliveDrab", "Gold", "pink", "SlateBlue", "lightblue", 
    "Violet", "PaleGreen", "SteelBlue", "SandyBrown", "Chocolate", "Crimson"
  ],
  colorIndex: 0,
  getColor: function () {
    this.colorIndex++;
    if (this.colorIndex >= this.colorOptions.length) {
      this.colorIndex = 0;
    }
    return this.colorOptions[this.colorIndex];
  }
}

class ConfettiParticle {
  x: number;
  y: number;
  r: number;
  d: number;
  color: string;
  tilt: number;
  tiltAngleIncremental: number;
  tiltAngle: number;

  constructor(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = (Math.random() * height) - height;
    this.r = RandomFromTo(10, 30);
    this.d = (Math.random() * MAX_PARTICLES) + 10;
    this.color = particleColors.getColor();
    this.tilt = Math.floor(Math.random() * 10) - 10;
    this.tiltAngleIncremental = (Math.random() * 0.07) + 0.05;
    this.tiltAngle = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.lineWidth = this.r / 2;
    ctx.strokeStyle = this.color;
    ctx.moveTo(this.x + this.tilt + this.r / 4, this.y);
    ctx.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 4);
    ctx.stroke();
  }
}

window.onload = (function () {
  // globals
  const canvas = document.getElementById("confetti")! as HTMLCanvasElement;
  const ctx = canvas.getContext("2d")!;
  const img = document.getElementById("mainImage")! as HTMLImageElement;
  const yes_btn = document.getElementById("yes-btn")! as HTMLButtonElement;
  const no_btn = document.getElementById("no-btn")! as HTMLButtonElement;
  let W = window.innerWidth;
  let H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;

  let confettiActive = false;
  let animationHandler;
  let angle = 0;
  let tiltAngle = 0;

  window.addEventListener('resize', function(event) {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
  }, true);

  function DrawConfetti() {
    ctx.clearRect(0, 0, W, H);
    let results = [];
    for (let i = 0; i < MAX_PARTICLES; i++) {
      results.push(particles[i].draw(ctx));
    }
    UpdateConfetti();
    return results;
  }

  function UpdateConfetti() {
    if (!confettiActive)
      return;

    angle += 0.005;
    tiltAngle += 0.05; 

    for (let i = 0; i < MAX_PARTICLES; i++) {
      stepParticle(particles[i], i);
      CheckForReposition(particles[i], i);
    }
  }

  function CheckForReposition(particle: ConfettiParticle, index: number) {
    if (particle.x > W + 20 || particle.x < -20 || particle.y > H) {
      if (index % 5 > 0 || index % 2 == 0) { // 66.67% of the flakes
        particle.x = Math.random() * W;
        particle.y = -10;
      } else {
        if (Math.sin(angle) > 0) // Enter from the left
          particle.x = -5;
        else // Enter from the right
          particle.x = W + 5;
        particle.y = Math.random() * H;
      }
      particle.tilt = Math.floor(Math.random() * 10) - 10;
    }
  }

  function stepParticle(particle: ConfettiParticle, particleIndex: number) {
    particle.tiltAngle += particle.tiltAngleIncremental;
    particle.x += Math.sin(angle);
    particle.y += (Math.cos(angle + particle.d) + 2 + particle.r / 2) / 3;
    particle.tilt = (Math.sin(particle.tiltAngle - (particleIndex / 3))) * 15;
  }

  function StartConfetti() {
    if(confettiActive)
      return;

    confettiActive = true;

    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    (function animloop() {
        if (!confettiActive)
          return null;
        animationHandler = window.requestAnimationFrame(animloop);
        return DrawConfetti();
    })();
  }

  function ClickYes() {
    StartConfetti();
    img.src = "resources/happy-cat.gif"
  }

  let noClicked = false;
  function ClickNo() {
    if(!noClicked) {
      if(confettiActive)
        no_btn.remove();
      else {
        no_btn.textContent = "Yes of course!";
        noClicked = true;
      }
    } else
      ClickYes();
  }

  yes_btn.addEventListener("click", ClickYes);
  no_btn.addEventListener("click", ClickNo);

  let particles: ConfettiParticle[] = [];
  for (var i = 0; i < MAX_PARTICLES; i++) {
    particles.push(new ConfettiParticle(W, H));
  }
})();
