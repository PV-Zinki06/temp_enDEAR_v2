// 회원 인증 관리
const AuthManager = {
  // 현재 로그인한 사용자 가져오기
  getCurrentUser() {
    return StorageManager.get(StorageManager.KEYS.CURRENT_USER);
  },

  // 로그인 여부 확인
  isLoggedIn() {
    return this.getCurrentUser() !== null;
  },

  // 회원가입
  signup(userData) {
    const users = StorageManager.get(StorageManager.KEYS.USERS) || [];

    // 이메일 중복 체크
    const existingUserByEmail = users.find(u => u.email === userData.email);
    if (existingUserByEmail) {
      return { success: false, message: '이미 가입된 이메일입니다.' };
    }

    // 아이디 중복 체크 (아이디가 제공된 경우)
    if (userData.username) {
      const existingUserByUsername = users.find(u => u.username === userData.username);
      if (existingUserByUsername) {
        return { success: false, message: '이미 사용 중인 아이디입니다.' };
      }
    }

    // 새 사용자 생성
    const newUser = {
      id: 'user_' + Date.now(),
      username: userData.username || null,
      email: userData.email,
      password: userData.password, // 실제로는 해싱 필요
      name: userData.name,
      phone: userData.phone || '',
      address: userData.address || '',
      createdAt: new Date().toISOString(),
      orders: [],
      reviews: [],
      posts: []
    };

    users.push(newUser);
    StorageManager.set(StorageManager.KEYS.USERS, users);

    return { success: true, message: '회원가입이 완료되었습니다.' };
  },

  // 로그인 (이메일 또는 아이디로 가능)
  login(emailOrUsername, password) {
    const users = StorageManager.get(StorageManager.KEYS.USERS) || [];

    // 이메일 또는 아이디로 사용자 찾기
    const user = users.find(u =>
      (u.email === emailOrUsername || u.username === emailOrUsername) &&
      u.password === password
    );

    if (!user) {
      return { success: false, message: '이메일/아이디 또는 비밀번호가 일치하지 않습니다.' };
    }

    // 비밀번호 제외하고 저장
    const { password: _, ...userWithoutPassword } = user;
    StorageManager.set(StorageManager.KEYS.CURRENT_USER, userWithoutPassword);

    return { success: true, message: '로그인 되었습니다.', user: userWithoutPassword };
  },

  // 로그아웃
  logout() {
    StorageManager.remove(StorageManager.KEYS.CURRENT_USER);
    return { success: true, message: '로그아웃 되었습니다.' };
  },

  // 회원정보 수정
  updateProfile(updatedData) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const users = StorageManager.get(StorageManager.KEYS.USERS) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
      return { success: false, message: '사용자를 찾을 수 없습니다.' };
    }

    // 사용자 정보 업데이트
    users[userIndex] = {
      ...users[userIndex],
      ...updatedData,
      id: currentUser.id, // ID는 변경 불가
      email: currentUser.email // 이메일도 변경 불가
    };

    StorageManager.set(StorageManager.KEYS.USERS, users);

    // 현재 사용자 정보도 업데이트
    const { password: _, ...userWithoutPassword } = users[userIndex];
    StorageManager.set(StorageManager.KEYS.CURRENT_USER, userWithoutPassword);

    return { success: true, message: '회원정보가 수정되었습니다.', user: userWithoutPassword };
  },

  // 비밀번호 변경
  changePassword(currentPassword, newPassword) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const users = StorageManager.get(StorageManager.KEYS.USERS) || [];
    const user = users.find(u => u.id === currentUser.id);

    if (!user || user.password !== currentPassword) {
      return { success: false, message: '현재 비밀번호가 일치하지 않습니다.' };
    }

    user.password = newPassword;
    StorageManager.set(StorageManager.KEYS.USERS, users);

    return { success: true, message: '비밀번호가 변경되었습니다.' };
  },

  // 네비게이션 UI 업데이트
  updateNavigation() {
    const currentUser = this.getCurrentUser();
    const userBtn = document.querySelector('.user-btn');

    if (!userBtn) return;

    if (currentUser) {
      // 로그인 상태: 마이페이지로 연결
      userBtn.onclick = () => {
        window.location.href = 'mypage.html';
      };
      userBtn.setAttribute('aria-label', '마이페이지');
    } else {
      // 비로그인 상태: 로그인 페이지로 연결
      userBtn.onclick = () => {
        window.location.href = 'login.html';
      };
      userBtn.setAttribute('aria-label', '로그인');
    }
  }
};

// 페이지 로드 시 네비게이션 업데이트
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    AuthManager.updateNavigation();
  });
}
