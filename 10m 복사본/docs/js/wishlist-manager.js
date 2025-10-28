// 위시리스트 관리
const WishlistManager = {
  // 위시리스트 아이템 가져오기
  getItems() {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) return [];

    const wishlist = StorageManager.get(StorageManager.KEYS.WISHLIST) || [];
    return wishlist.filter(item => item.userId === currentUser.id);
  },

  // 위시리스트에 상품 추가
  addItem(product) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const wishlist = StorageManager.get(StorageManager.KEYS.WISHLIST) || [];
    const products = StorageManager.get(StorageManager.KEYS.PRODUCTS) || [];

    // 제품 정보 찾기
    const productInfo = products.find(p => p.id === product.id);
    if (!productInfo) {
      return { success: false, message: '제품을 찾을 수 없습니다.' };
    }

    // 이미 위시리스트에 있는지 확인
    const existingItem = wishlist.find(
      item => item.userId === currentUser.id && item.productId === product.id
    );

    if (existingItem) {
      return { success: false, message: '이미 찜한 상품입니다.' };
    }

    // 새로운 아이템 추가
    wishlist.push({
      id: 'wish_' + Date.now(),
      userId: currentUser.id,
      productId: product.id,
      productName: productInfo.name,
      productImage: productInfo.image,
      productBgColor: productInfo.backgroundColor,
      price: productInfo.price,
      addedAt: new Date().toISOString()
    });

    StorageManager.set(StorageManager.KEYS.WISHLIST, wishlist);

    return { success: true, message: '찜 목록에 추가되었습니다.', wishlist };
  },

  // 위시리스트 아이템 삭제
  removeItem(productId) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const wishlist = StorageManager.get(StorageManager.KEYS.WISHLIST) || [];
    const filteredWishlist = wishlist.filter(
      item => !(item.userId === currentUser.id && item.productId === productId)
    );

    StorageManager.set(StorageManager.KEYS.WISHLIST, filteredWishlist);

    return { success: true, message: '찜 목록에서 삭제되었습니다.', wishlist: filteredWishlist };
  },

  // 특정 상품이 위시리스트에 있는지 확인
  isInWishlist(productId) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) return false;

    const wishlist = StorageManager.get(StorageManager.KEYS.WISHLIST) || [];
    return wishlist.some(
      item => item.userId === currentUser.id && item.productId === productId
    );
  },

  // 위시리스트 토글 (추가/삭제)
  toggleItem(product) {
    if (this.isInWishlist(product.id)) {
      return this.removeItem(product.id);
    } else {
      return this.addItem(product);
    }
  },

  // 위시리스트 총 개수
  getTotalCount() {
    return this.getItems().length;
  }
};
