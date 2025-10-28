# enDEAR 웹사이트 디자인 리뉴얼 계획

## 📋 프로젝트 개요

**목표**: enDEAR 웹사이트 전체를 #34d48c (민트그린) 메인 컬러 기반의 모던하고 세련된 디자인으로 리뉴얼

**작업 기간**: 2025-10-26 시작

**담당**: Claude Code

---

## 🎨 디자인 컨셉

### 핵심 키워드
- **모던 (Modern)**: 최신 웹 디자인 트렌드 반영
- **세련된 (Sophisticated)**: 고급스럽고 깔끔한 디자인
- **친환경적 (Eco-friendly)**: 그린 컬러로 업사이클링 브랜드 이미지 강화
- **감성적 (Emotional)**: 펫로스 케어 서비스의 따뜻한 감성 전달

### 디자인 원칙
1. **넓은 여백과 공기감**: 답답하지 않고 여유로운 레이아웃
2. **큰 타이포그래피**: 명확한 메시지 전달
3. **부드러운 애니메이션**: 사용자 경험 향상
4. **일관된 시각 언어**: 모든 페이지에서 통일된 디자인

---

## 🎨 컬러 시스템

### 메인 컬러 팔레트

```css
/* Primary Green Palette */
--primary-green: #34d48c       /* 메인 민트그린 */
--primary-dark: #2ab574        /* 진한 그린 (호버, 강조) */
--primary-light: #5de0a4       /* 밝은 민트 (배경, 보조) */
--accent-teal: #44A08D         /* 청록 보조색 */
--accent-cyan: #4ECDC4         /* 시안 강조색 */

/* Secondary Colors */
--primary-beige: #E8DCC8       /* 베이지 (따뜻한 느낌) */
--secondary-green: #7FE0B0     /* 세컨더리 그린 */
```

### 그라데이션

```css
--gradient-primary: linear-gradient(135deg, #34d48c 0%, #44A08D 100%)
--gradient-hero: linear-gradient(135deg, #4ECDC4 0%, #34d48c 100%)
--gradient-accent: linear-gradient(135deg, #2ab574 0%, #34d48c 100%)
--gradient-light: linear-gradient(135deg, #5de0a4 0%, #7FE0B0 100%)
```

### 컬러 활용 가이드

- **Primary Green (#34d48c)**: 메인 버튼, CTA, 강조 요소
- **Primary Dark (#2ab574)**: 호버 상태, 액티브 상태
- **Primary Light (#5de0a4)**: 배경, 카드, 섹션
- **Accent Colors**: 특수 섹션, 아이콘, 포인트 요소
- **Beige**: 따뜻한 느낌이 필요한 섹션 (OVERVIEW, 감성 영역)

---

## 🏗️ 작업 범위

### 1단계: CSS 기반 작업 ✅ 진행중

**파일**: `css/styles.css`

- [x] CSS 변수 업데이트 (컬러 시스템)
- [x] Top Banner 스타일 업데이트
- [x] Hero Section 그라데이션 적용
- [x] 버튼 스타일 모던화
- [ ] 카드 컴포넌트 업그레이드
- [ ] 폼 요소 스타일링
- [ ] 네비게이션 업데이트
- [ ] 푸터 리디자인

### 2단계: 주요 페이지 리뉴얼

#### 2-1. about.html (브랜드 페이지) ✅ 부분 완료
- [x] OVERVIEW 섹션 추가 (그린 그라데이션)
- [x] WORKFLOW 섹션 리디자인 (4단계 플로우)
- [ ] Hero 섹션 그라데이션 적용
- [ ] Background 섹션 업데이트
- [ ] Product Design 섹션 업데이트

#### 2-2. index.html (메인 페이지) ⏳ 대기
- [ ] Hero 섹션: 그라데이션 배경, 큰 헤드라인
- [ ] 제품 쇼케이스: 카드 디자인 업그레이드
- [ ] CTA 섹션: 그라데이션 버튼
- [ ] 스크롤 애니메이션 추가

#### 2-3. shop.html (쇼핑) ✅ 부분 완료
- [x] 히어로 배너 제거 (사용자 요청)
- [x] 필터 버튼 업데이트 (6개 카테고리)
- [ ] 필터 활성 상태에 그린 강조
- [ ] 제품 카드 호버 효과 강화
- [ ] 배지 그라데이션 적용

#### 2-4. promotion.html (프로모션) ⏳ 대기
- [ ] 배너 그라데이션 배경
- [ ] 프로모션 카드 리디자인
- [ ] 뉴스레터 섹션 업그레이드

#### 2-5. community.html (커뮤니티) ⏳ 대기
- [ ] 포스트 카드 모던 디자인
- [ ] 카테고리 탭 그린 강조
- [ ] 검색/필터 UI 개선

### 3단계: 나머지 페이지

- product-detail.html
- cart.html
- checkout.html
- mypage.html
- login.html
- signup.html
- custom-order.html
- support.html
- post-detail.html
- post-write.html
- order-complete.html

---

## 🎯 주요 컴포넌트별 리뉴얼 가이드

### 버튼 (Buttons)

```css
/* Primary Button */
background: linear-gradient(135deg, #34d48c 0%, #44A08D 100%);
border-radius: 50px;
padding: 14px 32px;
box-shadow: 0 8px 20px rgba(52, 212, 140, 0.3);
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

/* Hover State */
transform: translateY(-3px);
box-shadow: 0 12px 30px rgba(52, 212, 140, 0.4);
```

### 카드 (Cards)

```css
border-radius: 20px;
box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

/* Hover State */
transform: translateY(-12px);
box-shadow: 0 15px 40px rgba(52, 212, 140, 0.2);
```

### 입력 필드 (Input Fields)

```css
border: 2px solid var(--border-gray);
border-radius: 12px;

/* Focus State */
border-color: var(--primary-green);
box-shadow: 0 0 0 4px rgba(52, 212, 140, 0.1);
```

### 배지 (Badges)

```css
background: var(--gradient-primary);
color: white;
padding: 6px 16px;
border-radius: 20px;
font-weight: 600;
```

---

## ✨ 특수 효과 및 애니메이션

### 1. 유리 모피즘 (Glassmorphism)

```css
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.2);
```

**사용 위치**:
- OVERVIEW 섹션 통계 카드
- Hero 섹션 라벨
- 특수 정보 박스

### 2. 호버 효과

**카드 호버**:
```css
transform: translateY(-12px);
box-shadow: 0 15px 40px rgba(52, 212, 140, 0.2);
```

**버튼 호버**:
```css
transform: translateY(-3px);
box-shadow: 0 12px 30px rgba(52, 212, 140, 0.4);
```

### 3. 스크롤 애니메이션

```css
.scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.scroll-reveal.active {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 📱 반응형 디자인

### 브레이크포인트

```css
/* Mobile */
@media (max-width: 480px) { }

/* Tablet */
@media (max-width: 768px) { }

/* Desktop */
@media (max-width: 1024px) { }
```

### 반응형 원칙

1. **모바일 퍼스트**: 작은 화면부터 설계
2. **유연한 그리드**: `grid-template-columns: repeat(auto-fit, minmax())`
3. **적응형 타이포그래피**: `clamp()` 함수 활용
4. **터치 친화적**: 버튼 최소 44px x 44px

---

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 변수, 그리드, Flexbox, 애니메이션
- **JavaScript**: 바닐라 JS (LocalStorage 기반)
- **아키텍처**: Client-side only (No backend)

---

## 📊 진행 현황

### 완료된 작업
- ✅ CSS 변수 시스템 구축 (#34d48c 기반)
- ✅ Top Banner 그라데이션 적용
- ✅ Hero Section 업데이트
- ✅ 버튼 스타일 모던화
- ✅ about.html OVERVIEW 섹션 추가
- ✅ about.html WORKFLOW 섹션 리디자인
- ✅ shop.html 카테고리 필터 확장
- ✅ 제품 데이터 실제 이미지 연동 (6개 제품)

### 진행 중
- 🔄 styles.css 공통 컴포넌트 업데이트

### 대기 중
- ⏳ index.html 전체 리뉴얼
- ⏳ 나머지 페이지들 순차 적용

---

## 🎯 다음 단계

1. **styles.css 완료** (카드, 폼, 네비게이션, 푸터)
2. **index.html 리뉴얼** (메인 페이지 완성)
3. **주요 페이지 순차 적용** (shop → promotion → community)
4. **세부 페이지 정리** (product-detail, cart, checkout 등)
5. **최종 QA 및 반응형 테스트**

---

## 📝 참고 사항

### 브랜드 아이덴티티
- **업사이클링**: 반려동물 유품을 파우치/키링으로 재탄생
- **펫로스 케어**: 반려동물을 떠나보낸 보호자들의 심리적 안정 지원
- **커뮤니티**: 같은 아픔을 겪은 사람들이 서로 위로하는 공간

### 디자인 방향성
- **따뜻함**: 베이지 컬러로 감성적 온기 전달
- **희망**: 민트그린으로 치유와 새로운 시작 상징
- **신뢰**: 깔끔하고 전문적인 디자인으로 신뢰감 형성

---

## 📞 연락처

**프로젝트**: enDEAR (엔디어)
**이메일**: endear25zk@gmail.com
**전화**: 010-8019-1393

---

_Last Updated: 2025-10-26_
