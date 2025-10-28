// ============================================
// Custom Cursor System
// 커스텀 커서 시스템
// ============================================

class CustomCursor {
  constructor(options = {}) {
    this.options = {
      enabled: !this.isTouchDevice(),
      magneticDistance: 80,
      ...options
    };

    if (!this.options.enabled) return;

    this.cursor = null;
    this.follower = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.cursorX = 0;
    this.cursorY = 0;
    this.followerX = 0;
    this.followerY = 0;

    this.init();
  }

  isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  init() {
    this.createCursor();
    this.attachEvents();
    this.animate();
  }

  createCursor() {
    // Main cursor
    this.cursor = document.createElement('div');
    this.cursor.classList.add('custom-cursor');
    document.body.appendChild(this.cursor);

    // Cursor follower
    this.follower = document.createElement('div');
    this.follower.classList.add('custom-cursor-follower');
    document.body.appendChild(this.follower);

    // Add class to body
    document.body.classList.add('custom-cursor-active');
  }

  attachEvents() {
    // Mouse move
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    // Mouse leave
    document.addEventListener('mouseleave', () => {
      this.cursor.style.opacity = '0';
      this.follower.style.opacity = '0';
    });

    // Mouse enter
    document.addEventListener('mouseenter', () => {
      this.cursor.style.opacity = '1';
      this.follower.style.opacity = '1';
    });

    // Hover effects
    this.attachHoverEvents();

    // Click effect
    document.addEventListener('mousedown', () => {
      this.cursor.classList.add('click');
    });

    document.addEventListener('mouseup', () => {
      this.cursor.classList.remove('click');
    });
  }

  attachHoverEvents() {
    const interactiveElements = document.querySelectorAll(
      'a, button, .btn, .product-card, input, textarea, select, [role="button"]'
    );

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        this.cursor.classList.add('hover');
        this.follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
      });

      el.addEventListener('mouseleave', () => {
        this.cursor.classList.remove('hover');
        this.follower.style.transform = 'translate(-50%, -50%) scale(1)';
      });

      // Magnetic effect
      if (el.classList.contains('magnetic') || el.classList.contains('btn-hero')) {
        this.attachMagneticEffect(el);
      }
    });
  }

  attachMagneticEffect(element) {
    element.addEventListener('mousemove', (e) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );

      if (distance < this.options.magneticDistance) {
        const deltaX = (e.clientX - centerX) * 0.3;
        const deltaY = (e.clientY - centerY) * 0.3;

        element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      }
    });

    element.addEventListener('mouseleave', () => {
      element.style.transform = 'translate(0, 0)';
    });
  }

  animate() {
    // Smooth cursor movement
    this.cursorX += (this.mouseX - this.cursorX) * 0.3;
    this.cursorY += (this.mouseY - this.cursorY) * 0.3;

    this.followerX += (this.mouseX - this.followerX) * 0.1;
    this.followerY += (this.mouseY - this.followerY) * 0.1;

    this.cursor.style.transform = `translate(${this.cursorX}px, ${this.cursorY}px)`;
    this.follower.style.transform = `translate(${this.followerX}px, ${this.followerY}px)`;

    requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.cursor) this.cursor.remove();
    if (this.follower) this.follower.remove();
    document.body.classList.remove('custom-cursor-active');
  }
}

// Auto-initialize
document.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth > 768) {
    window.customCursor = new CustomCursor();
  }
});
