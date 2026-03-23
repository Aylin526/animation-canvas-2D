const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let width = 900;
let height = 500;

canvas.width = width;
canvas.height = height;

let circles = [];

// 🔥 NUEVO
let modo = "rebote";

class Circle {
  constructor(x, y, radius, speed) {
    this.radius = radius;
    this.posX = x;
    this.posY = y;

    this.speed = speed;

    // 🔥 NUEVO comportamiento
    if (modo === "lluvia") {
      this.dx = 0;
      this.dy = Math.random() * 3 + 2;
    } else if (modo === "fuente") {
      this.dx = (Math.random() - 0.5) * 4;
      this.dy = -(Math.random() * 4 + 2);
    } else if (modo === "esquina") {
      this.dx = Math.random() * 4 + 2;
      this.dy = -(Math.random() * 4 + 2);
    } else {
      this.dx = (Math.random() - 0.5) * speed * 2;
      this.dy = (Math.random() - 0.5) * speed * 2;
    }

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

    // 🔥 MODOS
    if (modo === "lluvia") {
      if (this.posY - this.radius > height) {
        this.posY = -this.radius;
        this.posX = Math.random() * width;
      }
    } 
    else if (modo === "fuente") {
      this.dy += 0.1;

      if (this.posY - this.radius > height) {
        this.posY = height;
        this.dy = -(Math.random() * 4 + 2);
      }
    } 
    else if (modo === "esquina") {
      this.dy += 0.05;

      if (this.posX - this.radius > width || this.posY - this.radius > height) {
        this.posX = 0;
        this.posY = height;
        this.dx = Math.random() * 4 + 2;
        this.dy = -(Math.random() * 4 + 2);
      }
    } 
    else {
      // 🔥 TU LÓGICA ORIGINAL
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
    }

    this.draw(ctx);
  }
}

function generarCirculos(n) {
  circles = [];

  for (let i = 0; i < n; i++) {
    let radius = Math.random() * 30 + 15;
    let speed = Math.random() * 3 + 1;

    let x, y;

    // 🔥 NUEVO
    if (modo === "lluvia") {
      x = Math.random() * width;
      y = Math.random() * -height;
    } else if (modo === "fuente") {
      x = width / 2;
      y = height;
    } else if (modo === "esquina") {
      x = 0;
      y = height;
    } else {
      x = Math.random() * (width - 2 * radius) + radius;
      y = Math.random() * (height - 2 * radius) + radius;
    }

    circles.push(new Circle(x, y, radius, speed));
  }
}

function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, width, height);

  circles.forEach(c => c.update());
}

const slider = document.getElementById("numCirculos");
const valor = document.getElementById("valorCirculos");

slider.addEventListener("input", () => {
  valor.textContent = slider.value;
});

document.getElementById("btnAplicar").addEventListener("click", () => {
  let n = parseInt(slider.value);
  width = parseInt(document.getElementById("canvasWidth").value);
  height = parseInt(document.getElementById("canvasHeight").value);

  // 🔥 NUEVO
  modo = document.getElementById("tipoEfecto").value;

  canvas.width = width;
  canvas.height = height;

  generarCirculos(n);
});

generarCirculos(10);
animate();