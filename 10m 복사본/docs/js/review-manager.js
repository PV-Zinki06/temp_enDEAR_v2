const ReviewManager = {
  getReviews(productId) {
    const reviews = StorageManager.get(StorageManager.KEYS.REVIEWS) || [];
    return reviews
      .filter(review => review.productId === productId)
      .sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0));
  },

  addReview(productId, data) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    if (!productId) {
      return { success: false, message: '상품 정보를 찾을 수 없습니다.' };
    }

    const reviews = StorageManager.get(StorageManager.KEYS.REVIEWS) || [];

    const alreadyReviewed = reviews.some(review => review.productId === productId && review.userId === currentUser.id);
    if (alreadyReviewed) {
      return { success: false, message: '이미 리뷰를 작성하셨습니다.' };
    }

    if (!data.rating || data.rating < 1) {
      return { success: false, message: '별점을 선택해주세요.' };
    }

    if (!data.content || data.content.trim().length < 5) {
      return { success: false, message: '최소 5자 이상 작성해주세요.' };
    }

    const newReview = {
      id: `review_${Date.now()}`,
      productId,
      userId: currentUser.id,
      userName: currentUser.name || currentUser.email,
      rating: data.rating,
      content: data.content.trim(),
      createdAt: new Date().toISOString(),
      helpful: 0
    };

    reviews.push(newReview);
    StorageManager.set(StorageManager.KEYS.REVIEWS, reviews);

    return { success: true, message: '리뷰가 등록되었습니다.', review: newReview };
  },

  canUserReview(productId) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) return false;

    const reviews = StorageManager.get(StorageManager.KEYS.REVIEWS) || [];
    return !reviews.some(review => review.productId === productId && review.userId === currentUser.id);
  }
};

if (typeof window !== 'undefined') {
  window.ReviewManager = ReviewManager;
}
