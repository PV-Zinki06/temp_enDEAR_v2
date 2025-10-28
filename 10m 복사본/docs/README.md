# enDEAR Website

반려동물의 유품을 재탄생시켜 특별한 추억을 간직할 수 있도록 돕는 enDEAR 브랜드 웹사이트입니다.

## 📁 프로젝트 구조

```
10m/
├── index.html              # 메인 페이지
├── shop.html              # 상품 목록 페이지
├── product-detail.html    # 상품 상세 페이지
├── promotion.html         # 프로모션 페이지
├── about.html             # 브랜드 소개 페이지
├── css/
│   └── styles.css         # 공통 스타일시트
├── js/
│   ├── storage.js         # LocalStorage 초기화 및 관리
│   ├── product-manager.js # 상품 데이터 접근 유틸리티
│   ├── auth.js            # 인증/세션 관리
│   ├── cart-manager.js    # 장바구니 상태 관리
│   ├── wishlist-manager.js# 위시리스트 관리
│   └── script.js          # 공통 UI/인터랙션 스크립트
├── images/                # 이미지 폴더 (이미지 추가 필요)
└── README.md
```

## 🎨 주요 기능

### 1. 메인 페이지 (index.html)
- 브랜드 히어로 섹션
- 제품 소개
- 프로젝트 목표
- 미션 스테이트먼트

### 2. 상품 목록 페이지 (shop.html)
- LocalStorage 기반 상품 데이터 실시간 렌더링
- 필터 및 정렬 (BEST/NEW/카테고리, 가격/이름 정렬)
- 키워드 검색 및 결과 상태 표시
- 위시리스트/장바구니 액션 버튼
- 맞춤 제작 서비스 안내 배너

### 3. 상품 상세 페이지 (product-detail.html)
- LocalStorage에서 상품·리뷰 데이터를 동적으로 로딩
- 이미지 갤러리(썸네일 선택), 위시리스트 토글, 장바구니/바로구매 CTA
- 맞춤 옵션 선택 및 수량 조절, 가격/할인 표시
- 리뷰 작성·문의 등록 폼과 탭 구조(상세/배송/리뷰/문의)
- 연관 상품 추천 섹션 및 이미지 Fallback 처리

### 4. 프로모션 페이지 (promotion.html)
- 메인 프로모션 배너
- 진행 중인 이벤트
- 뉴스레터 구독
- 추천 제품 카드에서 상품 상세 페이지 연동

### 5. 브랜드 소개 페이지 (about.html)
- USER STUDY & PAIN POINT
- 비즈니스 모델 다이어그램
- 제품 디자인 프로세스
- 프로젝트 목표

### 6. 커뮤니티 페이지 (community.html)
- PostManager 기반 카테고리 필터, 검색, 페이지네이션
- 게시글 작성 버튼 및 로그인 리다이렉트
- 조회수/좋아요/댓글 수 표시 및 상태별 안내

## 🎯 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, 애니메이션
- **JavaScript (Vanilla)**: 인터랙션, DOM 조작
- **반응형 디자인**: 모바일, 태블릿, 데스크탑 지원
- **Daum Postcode API**: Checkout 페이지 주소 검색

## 🚀 시작하기

### 1. 이미지 준비
`images/` 폴더에 다음 이미지들을 추가해주세요:

#### 필수 이미지
- `flat-pouch-main.jpg` - 메인 제품 이미지
- `pouch-beige.jpg` - 베이지 파우치
- `pouch-navy.jpg` - 네이비 파우치
- `pouch-green.jpg` - 그린 파우치
- `pouch-dark.jpg` - 다크 파우치
- `pouch-pink.jpg` - 핑크 파우치
- `pouch-brown.jpg` - 브라운 파우치
- `pouch-gray.jpg` - 그레이 파우치
- `pouch-white.jpg` - 화이트 파우치

#### 상세 페이지 이미지
- `pouch-beige-main.jpg` - 메인 이미지
- `pouch-lifestyle-1.jpg` - 라이프스타일 1
- `pouch-lifestyle-2.jpg` - 라이프스타일 2
- `pouch-detail.jpg` - 디테일 이미지

#### 키링 제품 이미지
- `pouch-keyring-1.jpg`
- `pouch-keyring-2.jpg`
- `pouch-keyring-3.jpg`

> **참고**: 이미지가 없어도 웹사이트는 정상 작동합니다. CSS에 배경색이 설정되어 있어 레이아웃을 확인할 수 있습니다.

### 2. 웹사이트 실행

로컬 서버를 사용하여 실행하는 것을 권장합니다:

```bash
# Python 3 사용 시
python -m http.server 8000

# Node.js의 http-server 사용 시
npx http-server
```

브라우저에서 `http://localhost:8000`으로 접속하세요.

또는 `index.html` 파일을 브라우저에서 직접 열어도 됩니다.

### 3. Mock 데이터 초기화

개발 도중 샘플 데이터를 다시 로드하려면 브라우저 콘솔에서 다음 함수를 실행하세요:

```javascript
StorageManager.resetMockData();
```

또는 `localStorage.clear()` 후 페이지를 새로고침하면 초기 데이터가 다시 로드됩니다.

## 🎨 디자인 컬러 팔레트

- **Primary Beige**: `#E8DCC8`
- **Primary Blue**: `#8FA3BD`
- **Light Blue**: `#C8D4E3`
- **Dark Blue**: `#6B7FA0`
- **Text Dark**: `#333333`
- **Text Light**: `#666666`

## ✨ 주요 인터랙션

- **모바일 메뉴**: 햄버거 메뉴 토글
- **제품 필터링**: Best/New/Add 필터
- **이미지 갤러리**: 썸네일 클릭으로 메인 이미지 변경
- **탭 전환**: 상품 상세 정보 탭
- **수량 조절**: +/- 버튼
- **장바구니 담기**: 알림 메시지
- **스크롤 애니메이션**: Intersection Observer 사용

## 📱 반응형 브레이크포인트

- **Desktop**: 1200px 이상
- **Tablet**: 768px ~ 1199px
- **Mobile**: 767px 이하

## 🔧 커스터마이징

### 색상 변경
`css/styles.css` 파일의 `:root` 섹션에서 CSS 변수를 수정하세요:

```css
:root {
  --primary-beige: #E8DCC8;
  --primary-blue: #8FA3BD;
  /* ... */
}
```

### 텍스트 수정
각 HTML 파일에서 텍스트를 직접 수정할 수 있습니다.

### 기능 추가
`js/script.js` 파일에 새로운 기능을 추가할 수 있습니다.

## 📝 TODO

현재 구현된 기능은 프론트엔드만 포함되어 있습니다. 추가로 구현할 수 있는 기능:

- [ ] 백엔드 API 연동
- [ ] 실제 장바구니 기능
- [ ] 회원가입/로그인
- [ ] 결제 시스템
- [ ] 리뷰 시스템
- [ ] 관리자 페이지
- [ ] 검색 기능
- [ ] 다국어 지원

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 contact@endear.com으로 연락주세요.

## 📄 라이선스

© 2025 enDEAR. All rights reserved.
