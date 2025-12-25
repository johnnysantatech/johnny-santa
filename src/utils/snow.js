export class SnowEffect {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.snowflakes = [];
    this.snowflakeCount = 100; // More flakes, better performance than DOM
    
    this.init();
  }

  init() {
    this.container.innerHTML = ''; // Clear DOM nodes
    this.container.appendChild(this.canvas);
    
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    this.createSnowflakes();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  createSnowflakes() {
    this.snowflakes = [];
    for (let i = 0; i < this.snowflakeCount; i++) {
      this.snowflakes.push(new Snowflake(this.width, this.height));
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    this.snowflakes.forEach(flake => {
      flake.update();
      flake.draw(this.ctx);
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

class Snowflake {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * this.width;
    this.y = initial ? Math.random() * this.height : -10;
    this.radius = Math.random() * 2 + 0.5;
    this.speed = Math.random() * 1 + 0.5;
    this.wind = Math.random() * 0.5 - 0.25;
    this.opacity = Math.random() * 0.5 + 0.1;
  }

  update() {
    this.y += this.speed;
    this.x += this.wind;

    if (this.y > this.height) {
      this.reset();
    }
    
    if (this.x > this.width) {
      this.x = 0;
    } else if (this.x < 0) {
      this.x = this.width;
    }
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.fill();
    ctx.closePath();
  }
}
