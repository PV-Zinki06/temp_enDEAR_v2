// 상품 데이터 관리
const ProductManager = {
  // 전체 상품 조회
  getAllProducts() {
    return StorageManager.get(StorageManager.KEYS.PRODUCTS) || [];
  },

  // 상품 단건 조회
  getProductById(productId) {
    if (!productId) return null;
    const products = this.getAllProducts();
    const numericId = isNaN(productId) ? productId : Number(productId);
    return products.find(product => product.id === numericId || product.id === productId) || null;
  },

  // 카테고리 기반 조회
  getProductsByCategory(category) {
    if (!category || category === 'all') {
      return this.getAllProducts();
    }
    const products = this.getAllProducts();
    return products.filter(product => product.category === category);
  },

  // 배지 포함 상품 (BEST/NEW 등)
  getProductsByBadge(badge) {
    if (!badge) return [];
    return this.getAllProducts().filter(product => product.badge === badge);
  },

  // 특정 상품과 연관 상품 추천
  getRelatedProducts(productId, limit = 4) {
    const target = this.getProductById(productId);
    if (!target) return [];

    const products = this.getAllProducts()
      .filter(product => product.id !== target.id)
      .sort((a, b) => {
        // 동일 카테고리를 우선 정렬, 그 외에는 최신 등록 순
        const sameCategoryScoreA = a.category === target.category ? 1 : 0;
        const sameCategoryScoreB = b.category === target.category ? 1 : 0;
        if (sameCategoryScoreA !== sameCategoryScoreB) {
          return sameCategoryScoreB - sameCategoryScoreA;
        }
        return (b.createdAt ? new Date(b.createdAt).getTime() : 0) - (a.createdAt ? new Date(a.createdAt).getTime() : 0);
      });

    return products.slice(0, limit);
  },

  // 검색
  searchProducts(keyword) {
    const products = this.getAllProducts();
    if (!keyword) return products;

    const lowerKeyword = keyword.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(lowerKeyword) ||
      (product.description && product.description.toLowerCase().includes(lowerKeyword))
    );
  },

  // 가격순 정렬 유틸
  sortProducts(products, sortType = 'default') {
    const cloned = [...products];

    switch (sortType) {
      case 'price-asc':
        return cloned.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return cloned.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return cloned.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return cloned.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return cloned;
    }
  }
};

// 전역 접근
if (typeof window !== 'undefined') {
  window.ProductManager = ProductManager;
}
