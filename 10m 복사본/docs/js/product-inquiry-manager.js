const ProductInquiryManager = {
  getInquiries(productId) {
    const inquiries = StorageManager.get(StorageManager.KEYS.PRODUCT_INQUIRIES) || [];
    return inquiries
      .filter(item => item.productId === productId)
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  },

  addInquiry(productId, question) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    if (!question || question.trim().length < 5) {
      return { success: false, message: '문의 내용을 5자 이상 입력해주세요.' };
    }

    const inquiries = StorageManager.get(StorageManager.KEYS.PRODUCT_INQUIRIES) || [];

    const newInquiry = {
      id: `qa_${Date.now()}`,
      productId,
      userId: currentUser.id,
      userName: currentUser.name || currentUser.email,
      question: question.trim(),
      answer: null,
      createdAt: new Date().toISOString()
    };

    inquiries.push(newInquiry);
    StorageManager.set(StorageManager.KEYS.PRODUCT_INQUIRIES, inquiries);

    return { success: true, message: '문의가 등록되었습니다.', inquiry: newInquiry };
  },

  addAnswer(inquiryId, answerText) {
    const inquiries = StorageManager.get(StorageManager.KEYS.PRODUCT_INQUIRIES) || [];
    const target = inquiries.find(item => item.id === inquiryId);
    if (!target) {
      return { success: false, message: '문의 내역을 찾을 수 없습니다.' };
    }

    target.answer = answerText.trim();
    StorageManager.set(StorageManager.KEYS.PRODUCT_INQUIRIES, inquiries);

    return { success: true, message: '답변이 등록되었습니다.', inquiry: target };
  }
};

if (typeof window !== 'undefined') {
  window.ProductInquiryManager = ProductInquiryManager;
}
