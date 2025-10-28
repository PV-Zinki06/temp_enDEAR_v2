// ============================================
// Particle System
// 파티클 시스템 - 부유하는 배경 요소
// ============================================

class ParticleSystem {
  constructor(container, options = {}) {
    this.container = typeof container === 'string'
      ? document.querySelector(container)
      : container;

    if (!this.container) return;

    this.options = {
      particleCount: 30,
      minSize: 2,
      maxSize: 8,
      colors: ['rgba(143, 163, 189, 0.3)', 'rgba(232, 220, 200, 0.4)', 'rgba(200, 212, 227, 0.3)'],
      speed: 0.5,
      interactive: true,
      ...options
    };

    this.particles = [];
    this.mouse = { x: 0, y: 0 };

    this.init();
  }

  init() {
    // Create particle container
    this.particleContainer = document.createElement('div');
    this.particleContainer.className = 'particle-container';
    this.container.appendChild(this.particleContainer);

    // Create particles
    for (let i = 0; i < this.options.particleCount; i++) {
      this.createParticle();
    }

    // Interactive mode
    if (this.options.interactive) {
      this.attachMouseEvents();
    }

    // Start animation
    this.animate();
  }

  createParticle() {
    const particle = {
      element: document.createElement('div'),
      x: Math.random() * this.container.offsetWidth,
      y: Math.random() * this.container.offsetHeight,
      size: Math.random() * (this.options.maxSize - this.options.minSize) + this.options.minSize,
      speedX: (Math.random() - 0.5) * this.options.speed,
      speedY: (Math.random() - 0.5) * this.options.speed,
      color: this.options.colors[Math.floor(Math.random() * this.options.colors.length)]
    };

    particle.element.className = 'particle';
    particle.element.style.cssText = `
      left: ${particle.x}px;
      top: ${particle.y}px;
      width: ${particle.size}px;
      height: ${particle.size}px;
      background: ${particle.color};
    `;

    this.particleContainer.appendChild(particle.element);
    this.particles.push(particle);

    return particle;
  }

  attachMouseEvents() {
    this.container.addEventListener('mousemove', (e) => {
      const rect = this.container.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });
  }

  animate() {
    this.particles.forEach(particle => {
      // Update position
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      // Interactive mode - particles avoid mouse
      if (this.options.interactive) {
        const dx = this.mouse.x - particle.x;
        const dy = this.mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const minDistance = 100;

        if (distance < minDistance) {
          const force = (minDistance - distance) / minDistance;
          particle.x -= dx * force * 0.1;
          particle.y -= dy * force * 0.1;
        }
      }

      // Boundary check
      if (particle.x < 0 || particle.x > this.container.offsetWidth) {
        particle.speedX *= -1;
        particle.x = Math.max(0, Math.min(particle.x, this.container.offsetWidth));
      }

      if (particle.y < 0 || particle.y > this.container.offsetHeight) {
        particle.speedY *= -1;
        particle.y = Math.max(0, Math.min(particle.y, this.container.offsetHeight));
      }

      // Update DOM
      particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
    });

    requestAnimationFrame(() => this.animate());
  }

  destroy() {
    this.particleContainer.remove();
    this.particles = [];
  }
}

// ============================================
// Floating Shapes System
// 부유하는 도형 시스템
// ============================================

class FloatingShapes {
  constructor(container, options = {}) {
    this.container = typeof container === 'string'
      ? document.querySelector(container)
      : container;

    if (!this.container) return;

    this.options = {
      shapeCount: 5,
      shapes: ['circle', 'square', 'triangle'],
      minSize: 40,
      maxSize: 120,
      colors: ['rgba(143, 163, 189, 0.1)', 'rgba(232, 220, 200, 0.15)'],
      ...options
    };

    this.init();
  }

  init() {
    for (let i = 0; i < this.options.shapeCount; i++) {
      this.createShape();
    }
  }

  createShape() {
    const shape = document.createElement('div');
    const shapeType = this.options.shapes[Math.floor(Math.random() * this.options.shapes.length)];
    const size = Math.random() * (this.options.maxSize - this.options.minSize) + this.options.minSize;
    const color = this.options.colors[Math.floor(Math.random() * this.options.colors.length)];
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const delay = Math.random() * 10;
    const duration = 15 + Math.random() * 10;

    shape.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      top: ${top}%;
      background: ${color};
      border-radius: ${shapeType === 'circle' ? '50%' : shapeType === 'square' ? '10px' : '0'};
      filter: blur(${Math.random() * 20 + 20}px);
      animation: floating ${duration}s ease-in-out infinite;
      animation-delay: ${delay}s;
      opacity: 0.6;
      pointer-events: none;
      z-index: 0;
    `;

    // Triangle shape
    if (shapeType === 'triangle') {
      shape.style.width = '0';
      shape.style.height = '0';
      shape.style.borderLeft = `${size / 2}px solid transparent`;
      shape.style.borderRight = `${size / 2}px solid transparent`;
      shape.style.borderBottom = `${size}px solid ${color}`;
      shape.style.background = 'none';
    }

    this.container.appendChild(shape);
  }
}

// Auto-initialize on hero sections
document.addEventListener('DOMContentLoaded', () => {
  // Particle system for hero
  const heroMain = document.querySelector('.hero-main');
  if (heroMain) {
    new ParticleSystem(heroMain, {
      particleCount: 40,
      interactive: true
    });
    new FloatingShapes(heroMain, {
      shapeCount: 6
    });
  }

  // Particle system for about hero
  const heroAbout = document.querySelector('.hero-about');
  if (heroAbout) {
    new ParticleSystem(heroAbout, {
      particleCount: 30,
      interactive: true
    });
  }

  // Background section
  const backgroundSection = document.querySelector('.background-section-modern');
  if (backgroundSection) {
    new ParticleSystem(backgroundSection, {
      particleCount: 25,
      interactive: false
    });
  }
});
