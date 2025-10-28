// LocalStorage 관리 유틸리티
const StorageManager = {
  // 키 상수
  KEYS: {
    PRODUCTS: 'endear_products',
    CART: 'endear_cart',
    USERS: 'endear_users',
    CURRENT_USER: 'endear_current_user',
    ORDERS: 'endear_orders',
    REVIEWS: 'endear_reviews',
    POSTS: 'endear_posts',
    COMMENTS: 'endear_comments',
    WISHLIST: 'endear_wishlist',
    CUSTOM_ORDERS: 'endear_custom_orders',
    NEWSLETTER: 'endear_newsletter'
  },

  // 데이터 가져오기
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  },

  // 데이터 저장
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Storage set error:', error);
      return false;
    }
  },

  // 데이터 삭제
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage remove error:', error);
      return false;
    }
  },

  // 전체 초기화
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  },

  // Mock 데이터 리셋 (개발용)
  resetMockData() {
    this.clear();
    localStorage.removeItem('endear_seeded');
    this.initializeMockData();
  },

  // 테스트 계정 보장 (항상 존재하도록)
  ensureTestAccount() {
    const users = this.get(this.KEYS.USERS) || [];

    // 테스트 계정이 이미 있는지 확인
    const testAccount = users.find(u => u.username === 'Zinki06');

    if (!testAccount) {
      // 테스트 계정 추가
      const testUser = {
        id: 'user_test_zinki',
        username: 'Zinki06',
        email: 'Zinki06@endear.com',
        password: '87654321',
        name: 'Zinki',
        phone: '010-0000-0000',
        address: '서울특별시',
        createdAt: '2025-01-01T00:00:00.000Z',
        orders: [],
        reviews: [],
        posts: []
      };

      users.push(testUser);
      this.set(this.KEYS.USERS, users);
      console.log('테스트 계정이 추가되었습니다: Zinki06');
    }
  },

  // Mock 데이터 초기화 (최초 1회)
  initializeMockData() {
    if (typeof window === 'undefined') {
      return;
    }

    // 테스트 계정 보장 (항상 확인)
    this.ensureTestAccount();

    // 이미 초기화가 완료되었거나 데이터가 있으면 스킵
    if (localStorage.getItem('endear_seeded') === 'true' || this.get(this.KEYS.PRODUCTS)) {
      return;
    }

    // Mock 제품 데이터
    const mockProducts = [
      {
        id: 1,
        name: '강아지 플랫 파우치',
        category: 'flat-pouch',
        price: 15900,
        image: 'images/pouch1.png',
        backgroundColor: '#FFD1DC',
        description: '반려동물과의 추억을 담은 사랑스러운 핑크 컬러 파우치입니다. 일상에서 편안하게 사용할 수 있는 기본형 파우치로 제작되었습니다.',
        summary: '따뜻한 추억을 담은 핑크 파우치',
        badge: null,
        createdAt: '2025-09-28T09:00:00.000Z',
        gallery: [
          'images/pouch1.png'
        ],
        highlights: [
          '반려동물 옷감을 업사이클링한 특별한 제품',
          '부드러운 재질로 포근한 촉감',
          '내부 포켓으로 소지품을 안전하게 수납',
          'YKK 지퍼와 내구성 높은 마감 처리'
        ],
        specs: [
          { label: '크기', value: '약 12cm x 10cm x 3cm' },
          { label: '소재', value: '업사이클링 패브릭 / 안감 폴리에스터' },
          { label: '구성', value: '파우치 본품, 더스트 백, 보관 카드' }
        ],
        careInstructions: '30℃ 이하의 미온수에 중성 세제를 풀어 가볍게 손세탁 후 자연 건조해주세요.'
      },
      {
        id: 2,
        name: '가죽형 플랫 파우치',
        category: 'flat-pouch',
        price: 18900,
        image: 'images/pouch2.png',
        backgroundColor: '#8B6F47',
        description: '차분한 브라운 톤으로 고급스러운 분위기를 연출하는 가죽형 파우치입니다. 맞춤 제작 옵션으로 더욱 특별하게 만들어보세요.',
        summary: '시간이 지나도 변함없는 클래식',
        badge: null,
        createdAt: '2025-10-01T11:00:00.000Z',
        gallery: [
          'images/pouch2.png'
        ],
        highlights: [
          '빈티지 브라운 컬러의 세련된 디자인',
          '가죽 트리밍으로 마감되어 내구성 강화',
          '맞춤 제작 시 옷감 조합 선택 가능',
          '선물용 메세지 카드 기본 제공'
        ],
        specs: [
          { label: '크기', value: '약 13cm x 11cm x 3.5cm' },
          { label: '소재', value: '업사이클링 패브릭 / PU 가죽 포인트' },
          { label: '구성', value: '파우치 본품, 보관 파우치, 스트랩' }
        ],
        careInstructions: '가죽 부분은 가죽 전용 케어 제품으로 관리해주세요.'
      },
      {
        id: 3,
        name: '강아지 미니 파우치',
        category: 'keyring-pouch',
        price: 12900,
        image: 'images/pouch3.png',
        backgroundColor: '#E8DCC8',
        description: '가방에 걸어 사용하기 좋은 미니 사이즈 키링 파우치입니다. 작지만 소중한 추억을 언제나 곁에 두세요.',
        summary: '가방에 매달 수 있는 미니 사이즈',
        badge: 'NEW',
        createdAt: '2025-10-06T08:30:00.000Z',
        gallery: [
          'images/pouch3.png'
        ],
        highlights: [
          '미니 사이즈로 휴대가 간편',
          '키링 고리로 가방에 착용 가능',
          '내부 메시 포켓으로 분리 수납',
          '탄력 있는 밴드 손잡이 제공'
        ],
        specs: [
          { label: '크기', value: '약 8cm x 7cm x 2cm' },
          { label: '소재', value: '업사이클링 패브릭 / 리사이클 폴리에스터' },
          { label: '구성', value: '파우치 본품, 키링 고리, 맞춤 제작 안내 카드' }
        ],
        careInstructions: '차가운 물에서 손세탁 후 그늘에 뉘어 말려주세요.'
      },
      {
        id: 4,
        name: '클래식 미니 키링 파우치',
        category: 'keyring-pouch',
        price: 14900,
        image: 'images/pouch4.png',
        backgroundColor: '#C8D4E3',
        description: '차분한 블루 톤의 클래식 미니 키링 파우치입니다. 데일리로 사용하기 좋은 실용적인 디자인입니다.',
        summary: '차분하고 세련된 블루 클래식',
        badge: 'BEST',
        createdAt: '2025-09-20T10:15:00.000Z',
        gallery: [
          'images/pouch4.png'
        ],
        highlights: [
          '탄탄한 직조감으로 형태 유지',
          '부드러운 곡선 라인으로 손에 착 감기는 그립감',
          '내부 지퍼 포켓으로 소지품 분리 수납',
          '맞춤형 자수 각인 옵션 제공'
        ],
        specs: [
          { label: '크기', value: '약 8.5cm x 7.5cm x 2.5cm' },
          { label: '소재', value: '업사이클링 패브릭 / 면 100%' },
          { label: '구성', value: '파우치 본품, 키링 고리, 케어 가이드' }
        ],
        careInstructions: '오염된 부분은 마른 수건으로 가볍게 문질러 닦아주세요.'
      },
      {
        id: 5,
        name: '메모리 숄더백',
        category: 'bag',
        price: 49900,
        image: 'images/bag1.png',
        backgroundColor: '#F5F5F5',
        description: '반려동물의 옷감으로 제작한 특별한 숄더백입니다. 넉넉한 수납공간으로 일상에서 실용적으로 사용할 수 있습니다.',
        summary: '추억을 담은 특별한 숄더백',
        badge: 'BEST',
        createdAt: '2025-10-02T12:00:00.000Z',
        gallery: [
          'images/bag1.png'
        ],
        highlights: [
          '반려동물 옷감을 활용한 유일무이한 제품',
          '넉넉한 수납공간으로 실용적인 디자인',
          '내부 파티션으로 다양한 수납 가능',
          '조절 가능한 숄더 스트랩 포함'
        ],
        specs: [
          { label: '크기', value: '약 30cm x 25cm x 10cm' },
          { label: '소재', value: '업사이클링 패브릭 / 천연 가죽 포인트' },
          { label: '구성', value: '백 본품, 프리미엄 박스, 기프트 카드' }
        ],
        careInstructions: '물과 오일에 닿지 않도록 주의하고, 부드러운 천으로 닦아 관리해주세요.'
      },
      {
        id: 6,
        name: '에코 토트백',
        category: 'bag',
        price: 39900,
        image: 'images/bag2.png',
        backgroundColor: '#E0E0E0',
        description: '친환경적인 업사이클링 토트백으로 반려동물과의 추억을 매일 함께할 수 있습니다. 가볍고 튼튼한 일상 필수품입니다.',
        summary: '가볍고 실용적인 에코 토트백',
        badge: null,
        createdAt: '2025-09-25T15:40:00.000Z',
        gallery: [
          'images/bag2.png'
        ],
        highlights: [
          '가볍고 튼튼한 토트백 디자인',
          '친환경 업사이클링 소재 사용',
          '넉넉한 수납공간으로 장보기에도 적합',
          '선물용 포장 옵션 제공'
        ],
        specs: [
          { label: '크기', value: '약 35cm x 30cm x 12cm' },
          { label: '소재', value: '업사이클링 패브릭 / 코튼 혼방' },
          { label: '구성', value: '토트백 본품, 보관 파우치' }
        ],
        careInstructions: '직사광선을 피해 서늘한 곳에 보관하고, 오염 시에는 마른 수건으로 살살 닦아주세요.'
      }
    ];

    // Mock 리뷰 데이터
    const mockReviews = [
      {
        id: 'review_1',
        productId: 5,
        userId: 'user1',
        userName: '김**',
        rating: 5,
        content: '정말 만족스러운 제품이에요. 반려견과의 추억을 아름답게 간직할 수 있어서 감사합니다.',
        date: '2025-09-15',
        helpful: 12,
        createdAt: '2025-09-15T08:30:00.000Z'
      },
      {
        id: 'review_2',
        productId: 5,
        userId: 'user2',
        userName: '이**',
        rating: 4,
        content: '품질이 정말 좋아요. 배송도 빠르고 포장도 정성스럽게 해주셨네요.',
        date: '2025-09-10',
        helpful: 8,
        createdAt: '2025-09-10T11:15:00.000Z'
      }
    ];

    const mockProductInquiries = [
      {
        id: 'qa_1',
        productId: 1,
        userId: 'user3',
        userName: '이**',
        question: '파우치 내부 포켓 크기가 어떻게 되나요?',
        answer: '내부 포켓은 카드 지갑이 들어가는 크기(약 8cm x 6cm)입니다.',
        createdAt: '2025-10-05T10:00:00.000Z'
      },
      {
        id: 'qa_2',
        productId: 5,
        userId: 'user4',
        userName: '최**',
        question: '맞춤 제작 시 옷감을 어느 정도 보내야 하나요?',
        answer: 'A5 용지 정도 크기의 옷감 2장 이상이면 충분합니다.',
        createdAt: '2025-10-07T12:00:00.000Z'
      }
    ];

    // Mock 게시글 데이터
    const mockPosts = [
      {
        id: 'post_1',
        userId: 'admin',
        userName: '관리자',
        title: '2025 FW 시즌 프로모션 안내',
        content: '안녕하세요, enDEAR입니다. 2025 FW 시즌을 맞아 특별한 프로모션을 진행합니다. 키링 파우치 전 제품 최대 50% 할인 혜택을 받으실 수 있으며, 플랫 파우치도 특별 가격으로 만나보실 수 있습니다. 많은 관심 부탁드립니다!',
        category: 'notice',
        images: [],
        views: 1234,
        likes: ['user1', 'user2', 'user3'],
        createdAt: '2025-10-05T10:00:00.000Z',
        updatedAt: '2025-10-05T10:00:00.000Z'
      },
      {
        id: 'post_2',
        userId: 'user1',
        userName: '김**',
        title: '플랫 파우치 받았어요! 너무 감동적이에요',
        content: '작년에 보낸 우리 강아지 옷으로 만든 파우치를 오늘 받았습니다. 포장부터 너무 정성스럽고, 제품 퀄리티도 기대 이상이에요. 우리 강아지와 함께 했던 추억이 담긴 옷감이 이렇게 아름다운 파우치로 다시 태어나서 정말 감사합니다. 매일 가방에 달고 다니면서 추억하고 있어요.',
        category: 'review',
        images: [],
        views: 856,
        likes: ['user2', 'user3'],
        createdAt: '2025-10-08T14:30:00.000Z',
        updatedAt: '2025-10-08T14:30:00.000Z'
      },
      {
        id: 'post_3',
        userId: 'user2',
        userName: '박**',
        title: '무지개다리를 건넌 우리 멍멍이 이야기',
        content: '15년을 함께한 우리 강아지가 지난달 하늘로 떠났습니다. 너무 힘들었는데 enDEAR에서 만든 파우치를 가방에 달고 다니니 마음이 조금 위로가 됩니다. 항상 곁에 있는 것 같아요. 같은 아픔을 겪으신 분들께 추천드립니다.',
        category: 'story',
        images: [],
        views: 2341,
        likes: ['user1', 'user3', 'user4', 'user5'],
        createdAt: '2025-10-07T09:15:00.000Z',
        updatedAt: '2025-10-07T09:15:00.000Z'
      },
      {
        id: 'post_4',
        userId: 'user3',
        userName: '이**',
        title: '친구 선물로 주문했는데 너무 좋아해요',
        content: '반려견을 떠나보낸 친구를 위해 선물했는데, 받고 정말 많이 울었다고 하더라고요. 좋은 의미로요. 정말 감사합니다.',
        category: 'review',
        images: [],
        views: 634,
        likes: ['user1'],
        createdAt: '2025-10-06T16:20:00.000Z',
        updatedAt: '2025-10-06T16:20:00.000Z'
      },
      {
        id: 'post_5',
        userId: 'user4',
        userName: '최**',
        title: '제작 기간은 얼마나 걸리나요?',
        content: '주문하려고 하는데 제작 기간이 궁금합니다. 다음 달 초에 받고 싶은데 가능할까요?',
        category: 'qna',
        images: [],
        views: 445,
        likes: [],
        createdAt: '2025-10-05T11:45:00.000Z',
        updatedAt: '2025-10-05T11:45:00.000Z'
      }
    ];

    // Mock 사용자 데이터 (테스트 계정)
    const mockUsers = [
      {
        id: 'user_test_zinki',
        username: 'Zinki06',
        email: 'Zinki06@endear.com',
        password: '87654321',
        name: 'Zinki',
        phone: '010-0000-0000',
        address: '서울특별시',
        createdAt: '2025-01-01T00:00:00.000Z',
        orders: [],
        reviews: [],
        posts: []
      }
    ];

    // 데이터 저장
    this.set(this.KEYS.PRODUCTS, mockProducts);
    this.set(this.KEYS.REVIEWS, mockReviews);
    this.set(this.KEYS.POSTS, mockPosts);
    this.set(this.KEYS.CART, []);
    this.set(this.KEYS.USERS, mockUsers);
    this.set(this.KEYS.ORDERS, []);
    this.set(this.KEYS.COMMENTS, []);
    this.set(this.KEYS.WISHLIST, []);
    this.set(this.KEYS.CUSTOM_ORDERS, []);
    this.set(this.KEYS.NEWSLETTER, []);
    this.set(this.KEYS.PRODUCT_INQUIRIES, mockProductInquiries);

    localStorage.setItem('endear_seeded', 'true');

    console.log('Mock data initialized');
  }
};

// 페이지 로드 시 Mock 데이터 초기화
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    StorageManager.initializeMockData();
  });
}
