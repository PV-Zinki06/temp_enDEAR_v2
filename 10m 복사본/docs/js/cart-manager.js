// 장바구니 관리
const CartManager = {
  // 장바구니 아이템 가져오기
  getItems() {
    return StorageManager.get(StorageManager.KEYS.CART) || [];
  },

  // 장바구니에 상품 추가
  addItem(product, quantity = 1) {
    const cart = this.getItems();
    const products = StorageManager.get(StorageManager.KEYS.PRODUCTS) || [];

    // 제품 정보 찾기
    const productInfo = products.find(p => p.id === product.id);
    if (!productInfo) {
      return { success: false, message: '제품을 찾을 수 없습니다.' };
    }

    // 이미 장바구니에 있는지 확인
    const existingItemIndex = cart.findIndex(item => item.productId === product.id);

    if (existingItemIndex !== -1) {
      // 이미 있으면 수량만 증가
      cart[existingItemIndex].quantity += quantity;
    } else {
      // 새로운 아이템 추가
      cart.push({
        id: 'cart_' + Date.now(),
        productId: product.id,
        productName: productInfo.name,
        productImage: productInfo.image,
        productBgColor: productInfo.backgroundColor,
        price: productInfo.price,
        quantity: quantity,
        addedAt: new Date().toISOString()
      });
    }

    StorageManager.set(StorageManager.KEYS.CART, cart);
    this.updateCartBadge();

    return { success: true, message: '장바구니에 추가되었습니다.', cart };
  },

  // 장바구니 아이템 수량 변경
  updateQuantity(cartItemId, quantity) {
    const cart = this.getItems();
    const itemIndex = cart.findIndex(item => item.id === cartItemId);

    if (itemIndex === -1) {
      return { success: false, message: '장바구니 아이템을 찾을 수 없습니다.' };
    }

    if (quantity <= 0) {
      // 수량이 0 이하면 삭제
      return this.removeItem(cartItemId);
    }

    cart[itemIndex].quantity = quantity;
    StorageManager.set(StorageManager.KEYS.CART, cart);
    this.updateCartBadge();

    return { success: true, message: '수량이 변경되었습니다.', cart };
  },

  // 장바구니 아이템 삭제
  removeItem(cartItemId) {
    const cart = this.getItems();
    const filteredCart = cart.filter(item => item.id !== cartItemId);

    StorageManager.set(StorageManager.KEYS.CART, filteredCart);
    this.updateCartBadge();

    return { success: true, message: '장바구니에서 삭제되었습니다.', cart: filteredCart };
  },

  // 장바구니 전체 비우기
  clearCart() {
    StorageManager.set(StorageManager.KEYS.CART, []);
    this.updateCartBadge();

    return { success: true, message: '장바구니가 비워졌습니다.' };
  },

  // 장바구니 총 금액 계산
  getTotalPrice() {
    const cart = this.getItems();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  // 장바구니 총 아이템 개수
  getTotalCount() {
    const cart = this.getItems();
    return cart.reduce((total, item) => total + item.quantity, 0);
  },

  // 장바구니 뱃지 업데이트
  updateCartBadge() {
    const cartBtn = document.querySelector('.cart-btn');
    if (!cartBtn) return;

    const count = this.getTotalCount();

    // 기존 뱃지 제거
    const existingBadge = cartBtn.querySelector('.cart-badge');
    if (existingBadge) {
      existingBadge.remove();
    }

    // 아이템이 있으면 뱃지 추가
    if (count > 0) {
      const badge = document.createElement('span');
      badge.className = 'cart-badge';
      badge.textContent = count > 99 ? '99+' : count;
      cartBtn.style.position = 'relative';
      cartBtn.appendChild(badge);
    }
  },

  // 장바구니 페이지로 이동
  goToCart() {
    window.location.href = 'cart.html';
  }
};

// 페이지 로드 시 장바구니 뱃지 업데이트
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    CartManager.updateCartBadge();

    // 장바구니 버튼 클릭 이벤트
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', () => {
        CartManager.goToCart();
      });
    }
  });
}
