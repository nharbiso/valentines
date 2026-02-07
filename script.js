var MAX_PARTICLES = 300;
function RandomFromTo(from, to) {
    return Math.floor(Math.random() * (to - from + 1) + from);
}
var particleColors = {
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
};
var ConfettiParticle = /** @class */ (function () {
    function ConfettiParticle(width, height) {
        this.x = Math.random() * width;
        this.y = (Math.random() * height) - height;
        this.r = RandomFromTo(10, 30);
        this.d = (Math.random() * MAX_PARTICLES) + 10;
        this.color = particleColors.getColor();
        this.tilt = Math.floor(Math.random() * 10) - 10;
        this.tiltAngleIncremental = (Math.random() * 0.07) + 0.05;
        this.tiltAngle = 0;
    }
    ConfettiParticle.prototype.draw = function (ctx) {
        ctx.beginPath();
        ctx.lineWidth = this.r / 2;
        ctx.strokeStyle = this.color;
        ctx.moveTo(this.x + this.tilt + this.r / 4, this.y);
        ctx.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 4);
        ctx.stroke();
    };
    return ConfettiParticle;
}());
window.onload = (function () {
    // globals
    var canvas = document.getElementById("confetti");
    var ctx = canvas.getContext("2d");
    var img = document.getElementById("mainImage");
    var yes_btn = document.getElementById("yes-btn");
    var no_btn = document.getElementById("no-btn");
    var W = window.innerWidth;
    var H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    var confettiActive = false;
    var animationHandler;
    var angle = 0;
    var tiltAngle = 0;
    window.addEventListener('resize', function (event) {
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W;
        canvas.height = H;
    }, true);
    function DrawConfetti() {
        ctx.clearRect(0, 0, W, H);
        var results = [];
        for (var i_1 = 0; i_1 < MAX_PARTICLES; i_1++) {
            results.push(particles[i_1].draw(ctx));
        }
        UpdateConfetti();
        return results;
    }
    function UpdateConfetti() {
        if (!confettiActive)
            return;
        angle += 0.005;
        tiltAngle += 0.05;
        for (var i_2 = 0; i_2 < MAX_PARTICLES; i_2++) {
            stepParticle(particles[i_2], i_2);
            CheckForReposition(particles[i_2], i_2);
        }
    }
    function CheckForReposition(particle, index) {
        if (particle.x > W + 20 || particle.x < -20 || particle.y > H) {
            if (index % 5 > 0 || index % 2 == 0) { // 66.67% of the flakes
                particle.x = Math.random() * W;
                particle.y = -10;
            }
            else {
                if (Math.sin(angle) > 0) // Enter from the left
                    particle.x = -5;
                else // Enter from the right
                    particle.x = W + 5;
                particle.y = Math.random() * H;
            }
            particle.tilt = Math.floor(Math.random() * 10) - 10;
        }
    }
    function stepParticle(particle, particleIndex) {
        particle.tiltAngle += particle.tiltAngleIncremental;
        particle.x += Math.sin(angle);
        particle.y += (Math.cos(angle + particle.d) + 2 + particle.r / 2) / 3;
        particle.tilt = (Math.sin(particle.tiltAngle - (particleIndex / 3))) * 15;
    }
    function StartConfetti() {
        if (confettiActive)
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
        img.src = "resources/happy-cat.gif";
    }
    var noClicked = false;
    function ClickNo() {
        if (!noClicked) {
            if (confettiActive)
                no_btn.remove();
            else {
                no_btn.textContent = "Yes of course!";
                noClicked = true;
            }
        }
        else
            ClickYes();
    }
    yes_btn.addEventListener("click", ClickYes);
    no_btn.addEventListener("click", ClickNo);
    var particles = [];
    for (var i = 0; i < MAX_PARTICLES; i++) {
        particles.push(new ConfettiParticle(W, H));
    }
})();
