// enDEAR Website JavaScript

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');

      // Animate hamburger menu
      const spans = menuToggle.querySelectorAll('span');
      spans.forEach((span, index) => {
        span.style.transform = navMenu.classList.contains('active')
          ? index === 0 ? 'rotate(45deg) translate(5px, 5px)'
          : index === 1 ? 'opacity: 0'
          : 'rotate(-45deg) translate(7px, -6px)'
          : '';
      });
    });
  }

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('nav') && navMenu) {
      navMenu.classList.remove('active');
      const spans = menuToggle.querySelectorAll('span');
      spans.forEach(span => span.style.transform = '');
    }
  });

  // Product Filters
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;
      filterProducts(filter);
    });
  });

  function filterProducts(filter) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
      if (filter === 'all' || product.dataset.category === filter) {
        product.style.display = 'block';
        product.style.animation = 'fadeInUp 0.5s ease-out';
      } else {
        product.style.display = 'none';
      }
    });
  }

  // Product Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tabId = this.dataset.tab;

      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));

      // Add active class to clicked button and corresponding content
      this.classList.add('active');
      document.getElementById(tabId).classList.add('active');
    });
  });

  // Image Gallery
  const thumbnails = document.querySelectorAll('.thumbnail');
  const mainImage = document.querySelector('.main-image img');

  thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', function() {
      const newSrc = this.querySelector('img').src;

      // Remove active class from all thumbnails
      thumbnails.forEach(thumb => thumb.classList.remove('active'));

      // Add active class to clicked thumbnail
      this.classList.add('active');

      // Update main image with fade effect
      if (mainImage) {
        mainImage.style.opacity = '0';
        setTimeout(() => {
          mainImage.src = newSrc;
          mainImage.style.opacity = '1';
        }, 200);
      }
    });
  });

  // Quantity Selector
  const quantityBtns = document.querySelectorAll('.quantity-btn');
  quantityBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.parentElement.querySelector('.quantity-input');
      const currentValue = parseInt(input.value);
      const isIncrease = this.textContent === '+';

      if (isIncrease) {
        input.value = currentValue + 1;
      } else if (currentValue > 1) {
        input.value = currentValue - 1;
      }
    });
  });

  // Add to Cart
  const addToCartBtn = document.querySelector('.add-to-cart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function() {
      const productName = document.querySelector('.product-details h1').textContent;
      const quantity = document.querySelector('.quantity-input').value;

      // Simple alert - can be replaced with modal or toast notification
      alert(`${productName} ${quantity}개가 장바구니에 추가되었습니다!`);

      // Add animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 100);
    });
  }

  // Scroll Reveal Animation
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll('.scroll-reveal');
  revealElements.forEach(element => {
    observer.observe(element);
  });

  // Smooth scroll for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        const target = document.querySelector(href);
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Product Card Hover Effect
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Lazy Loading Images
  if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
      img.src = img.dataset.src;
    });
  } else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
  }

  // Search Functionality
  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', function() {
      // shop.html로 이동 (검색 가능한 페이지)
      window.location.href = 'shop.html';
    });
  }

  // User Button - 로그인/마이페이지 분기
  const userBtn = document.querySelector('.user-btn');
  if (userBtn) {
    userBtn.addEventListener('click', function() {
      // AuthManager가 있는 경우 로그인 상태 확인
      if (typeof AuthManager !== 'undefined') {
        const currentUser = AuthManager.getCurrentUser();
        if (currentUser) {
          window.location.href = 'mypage.html';
        } else {
          window.location.href = 'login.html';
        }
      } else {
        // AuthManager가 없으면 로그인 페이지로
        window.location.href = 'login.html';
      }
    });
  }

  // Shopping Cart Button - cart.html로 이동
  const cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', function() {
      window.location.href = 'cart.html';
    });
  }

  // Shopping Cart Counter - 실제 데이터 기반
  function updateCartCount() {
    if (cartBtn) {
      let cartCount = 0;

      // CartManager가 있으면 실제 장바구니 개수 가져오기
      if (typeof CartManager !== 'undefined') {
        const cartItems = CartManager.getItems();
        cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
      }

      const badge = cartBtn.querySelector('.cart-badge') || document.createElement('span');
      badge.className = 'cart-badge';
      badge.textContent = cartCount;
      badge.style.cssText = `
        position: absolute;
        top: -5px;
        right: -5px;
        background: #8FA3BD;
        color: white;
        border-radius: 50%;
        width: 18px;
        height: 18px;
        font-size: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      `;

      if (cartCount > 0) {
        cartBtn.style.position = 'relative';
        if (!badge.parentElement) {
          cartBtn.appendChild(badge);
        }
      } else if (badge.parentElement) {
        badge.remove();
      }
    }
  }

  // Newsletter Subscription (if exists)
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      alert(`${email}로 뉴스레터 구독이 신청되었습니다!`);
      this.reset();
    });
  }

  // Initialize
  updateCartCount();

  // Add scroll-based header shadow
  window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.05)';
    }
  });
});

// Export functions for use in other scripts
window.enDEAR = {
  updateCartCount: function() {
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
      let cartCount = 0;

      // CartManager가 있으면 실제 장바구니 개수 가져오기
      if (typeof CartManager !== 'undefined') {
        const cartItems = CartManager.getItems();
        cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
      }

      const badge = cartBtn.querySelector('.cart-badge') || document.createElement('span');
      badge.className = 'cart-badge';
      badge.textContent = cartCount;
      badge.style.cssText = `
        position: absolute;
        top: -5px;
        right: -5px;
        background: #8FA3BD;
        color: white;
        border-radius: 50%;
        width: 18px;
        height: 18px;
        font-size: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      `;

      if (cartCount > 0) {
        cartBtn.style.position = 'relative';
        if (!badge.parentElement) {
          cartBtn.appendChild(badge);
        }
      } else if (badge.parentElement) {
        badge.remove();
      }
    }
  },

  addToCart: function(productOrId, quantity = 1) {
    if (typeof CartManager === 'undefined') {
      return;
    }

    let productData = null;

    if (productOrId && typeof productOrId === 'object') {
      productData = productOrId;
    } else if (typeof ProductManager !== 'undefined') {
      productData = ProductManager.getProductById(productOrId);
    }

    if (!productData) {
      this.showNotification('상품을 찾을 수 없습니다.', 'error');
      return;
    }

    const result = CartManager.addItem(productData, quantity);
    if (result.success) {
      this.showNotification(result.message);
      this.updateCartCount();
    } else {
      this.showNotification(result.message, 'error');
    }
  },

  toggleWishlist: function(productOrId) {
    if (typeof WishlistManager === 'undefined') {
      this.showNotification('위시리스트 기능을 사용할 수 없습니다.', 'error');
      return { success: false };
    }

    let productData = null;

    if (productOrId && typeof productOrId === 'object') {
      productData = productOrId;
    } else if (typeof ProductManager !== 'undefined') {
      productData = ProductManager.getProductById(productOrId);
    }

    if (!productData) {
      this.showNotification('상품을 찾을 수 없습니다.', 'error');
      return { success: false };
    }

    const result = WishlistManager.toggleItem(productData);

    if (result.success) {
      this.showNotification(result.message);
    } else if (result.message) {
      this.showNotification(result.message, 'error');
      if (result.message.includes('로그인이 필요')) {
        const redirectTarget = `${window.location.pathname.split('/').pop()}${window.location.search || ''}`;
        const shouldLogin = confirm('로그인이 필요합니다. 로그인 페이지로 이동하시겠습니까?');
        if (shouldLogin) {
          window.location.href = `login.html?redirect=${encodeURIComponent(redirectTarget || 'index.html')}`;
        }
      }
    }

    return result;
  },

  isInWishlist: function(productId) {
    if (typeof WishlistManager === 'undefined') {
      return false;
    }
    return WishlistManager.isInWishlist(productId);
  },

  formatPrice(value) {
    if (typeof value !== 'number') {
      return value;
    }
    return value.toLocaleString() + '원';
  },

  createProductCard(product, options = {}) {
    if (!product) return '';

    const {
      showWishlist = true,
      showBadge = true,
      showAction = true
    } = options;

    const isWished = this.isInWishlist(product.id);
    const badgeHTML = showBadge && product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    const wishlistHTML = showWishlist ? `
      <button class="wishlist-btn ${isWished ? 'active' : ''}" data-action="toggle-wishlist" data-product-id="${product.id}" aria-pressed="${isWished}">
        <svg viewBox="0 0 24 24">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    ` : '';

    const actionHTML = showAction ? `
      <div class="product-actions">
        <button class="btn btn-primary" data-action="add-cart" data-product-id="${product.id}">장바구니</button>
        <button class="btn btn-outline" data-action="view-detail" data-product-id="${product.id}">상세보기</button>
      </div>
    ` : '';

    const priceHTML = product.originalPrice
      ? `
        <div class="product-price">
          <span class="current-price">${this.formatPrice(product.price)}</span>
          <span class="original-price">${this.formatPrice(product.originalPrice)}</span>
        </div>
      `
      : `<p class="product-price">${this.formatPrice(product.price)}</p>`;

    return `
      <div class="product-card" data-category="${product.category || 'etc'}" data-product-id="${product.id}">
        <div class="product-image" style="background-color: ${product.backgroundColor || '#F5F5F5'};">
          ${badgeHTML}
          ${wishlistHTML}
          <img src="${product.image}" alt="${product.name}" loading="lazy" data-product-image="true">
        </div>
        <div class="product-info">
          <p class="product-name">${product.name}</p>
          ${priceHTML}
        </div>
        ${actionHTML}
      </div>
    `;
  },

  attachProductCardEvents(container) {
    if (!container || container.dataset.enDearBound === 'true') return;

    container.addEventListener('click', (event) => {
      const actionElement = event.target.closest('[data-action]');
      if (actionElement) {
        const productId = actionElement.dataset.productId;

        switch (actionElement.dataset.action) {
          case 'add-cart':
            this.addToCart(productId);
            break;
          case 'view-detail':
            this.goToProductDetail(productId);
            break;
        case 'toggle-wishlist':
          const result = this.toggleWishlist(productId);
          if (result.success && typeof WishlistManager !== 'undefined') {
            actionElement.classList.toggle('active', WishlistManager.isInWishlist(productId));
            actionElement.setAttribute('aria-pressed', WishlistManager.isInWishlist(productId) ? 'true' : 'false');
          }
          break;
          default:
            break;
        }
        return;
      }

      const cardElement = event.target.closest('.product-card');
      if (cardElement && !event.target.closest('button') && !event.target.closest('a')) {
        const productId = cardElement.dataset.productId;
        this.goToProductDetail(productId);
      }
    });

    container.dataset.enDearBound = 'true';
  },

  goToProductDetail(productId) {
    if (!productId) return;
    window.location.href = `product-detail.html?id=${productId}`;
  },

  applyImageFallback(container) {
    if (!container) return;
    const fallbackSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#f3f4f6"/><path d="M15 90l25-30 20 20 25-35 20 30v15H15z" fill="#d1d5db"/><circle cx="45" cy="40" r="12" fill="#d1d5db"/></svg>';
    const fallbackSrc = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(fallbackSvg);

    container.querySelectorAll('img[data-product-image], img[data-fallback-image]').forEach(img => {
      img.dataset.fallbackImage = 'true';
      if (img.dataset.fallbackBound === 'true') return;
      img.dataset.fallbackBound = 'true';
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied === 'true') return;
        img.dataset.fallbackApplied = 'true';
        img.src = fallbackSrc;
        img.style.objectFit = 'contain';
        img.style.backgroundColor = '#f3f4f6';
      });
    });
  },

  showNotification: function(message, type = 'success', duration = 3000) {
    const palette = {
      success: '#8FA3BD',
      error: '#e74c3c',
      info: '#3B82F6',
      warning: '#F59E0B'
    };

    const background = palette[type] || palette.success;

    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${background};
      color: white;
      padding: 15px 25px;
      border-radius: 5px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
      z-index: 9999;
      animation: fadeInUp 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'fadeOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, duration);
  }
};
