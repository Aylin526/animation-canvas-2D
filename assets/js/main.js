const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let width = 900;
let height = 500;

canvas.width = width;
canvas.height = height;

let circles = [];

class Circle {
  constructor(x, y, radius, speed) {
    this.radius = radius;
    this.posX = x;
    this.posY = y;

    this.dx = (Math.random() - 0.5) * speed * 2;
    this.dy = (Math.random() - 0.5) * speed * 2;

    this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
  }

  draw(ctx) {
    ctx.beginPath();

    let gradient = ctx.createRadialGradient(
      this.posX, this.posY, this.radius * 0.2,
      this.posX, this.posY, this.radius
    );

    gradient.addColorStop(0, "rgba(255,255,255,0.8)");
    gradient.addColorStop(1, this.color);

    ctx.fillStyle = gradient;
    ctx.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.stroke();

    ctx.closePath();
  }

  update() {
    this.posX += this.dx;
    this.posY += this.dy;

    if (this.posX + this.radius >= width) {
      this.posX = width - this.radius;
      this.dx *= -1;
    }

    if (this.posX - this.radius <= 0) {
      this.posX = this.radius;
      this.dx *= -1;
    }

    if (this.posY + this.radius >= height) {
      this.posY = height - this.radius;
      this.dy *= -1;
    }

    if (this.posY - this.radius <= 0) {
      this.posY = this.radius;
      this.dy *= -1;
    }

    this.draw(ctx);
  }
}

function generarCirculos(n) {
  circles = [];

  for (let i = 0; i < n; i++) {
    let radius = Math.random() * 30 + 15;

    let x = Math.random() * (width - 2 * radius) + radius;
    let y = Math.random() * (height - 2 * radius) + radius;

    let speed = Math.random() * 3 + 1;

    circles.push(new Circle(x, y, radius, speed));
  }
}

function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, width, height);

  circles.forEach(c => c.update());
}

// 🎚️ Mostrar valor del slider
const slider = document.getElementById("numCirculos");
const valor = document.getElementById("valorCirculos");

slider.addEventListener("input", () => {
  valor.textContent = slider.value;
});

// 🔥 BOTÓN
document.getElementById("btnAplicar").addEventListener("click", () => {
  let n = parseInt(slider.value);
  width = parseInt(document.getElementById("canvasWidth").value);
  height = parseInt(document.getElementById("canvasHeight").value);

  canvas.width = width;
  canvas.height = height;

  generarCirculos(n);
});

// Inicial
generarCirculos(10);
animate();