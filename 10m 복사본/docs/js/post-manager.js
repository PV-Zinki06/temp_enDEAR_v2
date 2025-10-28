// 게시판 관리
const PostManager = {
  // 게시글 목록 가져오기
  getPosts(category = 'all', page = 1, limit = 10) {
    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];

    // 카테고리 필터링
    let filteredPosts = category === 'all'
      ? posts
      : posts.filter(post => post.category === category);

    // 정렬 (최신순)
    filteredPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // 페이지네이션
    const totalPages = Math.ceil(filteredPosts.length / limit);
    const startIndex = (page - 1) * limit;
    const paginatedPosts = filteredPosts.slice(startIndex, startIndex + limit);

    return {
      posts: paginatedPosts,
      totalPages,
      currentPage: page,
      totalPosts: filteredPosts.length
    };
  },

  // 단일 게시글 조회
  getPost(postId) {
    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];
    return posts.find(post => post.id === postId);
  },

  // 게시글 작성
  createPost(postData) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];

    const newPost = {
      id: 'post_' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      title: postData.title,
      content: postData.content,
      category: postData.category,
      images: postData.images || [],
      views: 0,
      likes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    posts.push(newPost);
    StorageManager.set(StorageManager.KEYS.POSTS, posts);

    return { success: true, message: '게시글이 작성되었습니다.', post: newPost };
  },

  // 게시글 수정
  updatePost(postId, postData) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];
    const postIndex = posts.findIndex(post => post.id === postId);

    if (postIndex === -1) {
      return { success: false, message: '게시글을 찾을 수 없습니다.' };
    }

    // 작성자 확인
    if (posts[postIndex].userId !== currentUser.id) {
      return { success: false, message: '수정 권한이 없습니다.' };
    }

    posts[postIndex] = {
      ...posts[postIndex],
      title: postData.title,
      content: postData.content,
      category: postData.category,
      images: postData.images || posts[postIndex].images,
      updatedAt: new Date().toISOString()
    };

    StorageManager.set(StorageManager.KEYS.POSTS, posts);

    return { success: true, message: '게시글이 수정되었습니다.', post: posts[postIndex] };
  },

  // 게시글 삭제
  deletePost(postId) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];
    const post = posts.find(p => p.id === postId);

    if (!post) {
      return { success: false, message: '게시글을 찾을 수 없습니다.' };
    }

    // 작성자 확인
    if (post.userId !== currentUser.id) {
      return { success: false, message: '삭제 권한이 없습니다.' };
    }

    const filteredPosts = posts.filter(p => p.id !== postId);
    StorageManager.set(StorageManager.KEYS.POSTS, filteredPosts);

    // 관련 댓글도 삭제
    const comments = StorageManager.get(StorageManager.KEYS.COMMENTS) || [];
    const filteredComments = comments.filter(c => c.postId !== postId);
    StorageManager.set(StorageManager.KEYS.COMMENTS, filteredComments);

    return { success: true, message: '게시글이 삭제되었습니다.' };
  },

  // 조회수 증가
  incrementViews(postId) {
    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];
    const postIndex = posts.findIndex(post => post.id === postId);

    if (postIndex !== -1) {
      posts[postIndex].views = (posts[postIndex].views || 0) + 1;
      StorageManager.set(StorageManager.KEYS.POSTS, posts);
      return posts[postIndex].views;
    }
    return 0;
  },

  // 좋아요 토글
  toggleLike(postId) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];
    const postIndex = posts.findIndex(post => post.id === postId);

    if (postIndex === -1) {
      return { success: false, message: '게시글을 찾을 수 없습니다.' };
    }

    const likes = posts[postIndex].likes || [];
    const likeIndex = likes.indexOf(currentUser.id);

    if (likeIndex > -1) {
      // 좋아요 취소
      likes.splice(likeIndex, 1);
    } else {
      // 좋아요 추가
      likes.push(currentUser.id);
    }

    posts[postIndex].likes = likes;
    StorageManager.set(StorageManager.KEYS.POSTS, posts);

    return {
      success: true,
      liked: likeIndex === -1,
      likeCount: likes.length
    };
  },

  // 댓글 목록 가져오기
  getComments(postId) {
    const comments = StorageManager.get(StorageManager.KEYS.COMMENTS) || [];
    return comments
      .filter(comment => comment.postId === postId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  },

  // 댓글 작성
  addComment(postId, content) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    if (!content || content.trim().length === 0) {
      return { success: false, message: '댓글 내용을 입력해주세요.' };
    }

    const comments = StorageManager.get(StorageManager.KEYS.COMMENTS) || [];

    const newComment = {
      id: 'comment_' + Date.now(),
      postId: postId,
      userId: currentUser.id,
      userName: currentUser.name,
      content: content.trim(),
      createdAt: new Date().toISOString()
    };

    comments.push(newComment);
    StorageManager.set(StorageManager.KEYS.COMMENTS, comments);

    return { success: true, message: '댓글이 작성되었습니다.', comment: newComment };
  },

  // 댓글 삭제
  deleteComment(commentId) {
    const currentUser = AuthManager.getCurrentUser();
    if (!currentUser) {
      return { success: false, message: '로그인이 필요합니다.' };
    }

    const comments = StorageManager.get(StorageManager.KEYS.COMMENTS) || [];
    const comment = comments.find(c => c.id === commentId);

    if (!comment) {
      return { success: false, message: '댓글을 찾을 수 없습니다.' };
    }

    // 작성자 확인
    if (comment.userId !== currentUser.id) {
      return { success: false, message: '삭제 권한이 없습니다.' };
    }

    const filteredComments = comments.filter(c => c.id !== commentId);
    StorageManager.set(StorageManager.KEYS.COMMENTS, filteredComments);

    return { success: true, message: '댓글이 삭제되었습니다.' };
  },

  // 검색
  searchPosts(keyword, category = 'all') {
    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];

    let filteredPosts = posts;

    // 카테고리 필터
    if (category !== 'all') {
      filteredPosts = filteredPosts.filter(post => post.category === category);
    }

    // 키워드 검색 (제목 + 내용)
    if (keyword && keyword.trim()) {
      const lowerKeyword = keyword.toLowerCase().trim();
      filteredPosts = filteredPosts.filter(post =>
        post.title.toLowerCase().includes(lowerKeyword) ||
        post.content.toLowerCase().includes(lowerKeyword) ||
        post.userName.toLowerCase().includes(lowerKeyword)
      );
    }

    // 최신순 정렬
    filteredPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return filteredPosts;
  },

  // 인기 게시글 (좋아요 많은 순)
  getPopularPosts(limit = 5) {
    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];
    return posts
      .sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0))
      .slice(0, limit);
  },

  // 사용자 작성 게시글
  getUserPosts(userId) {
    const posts = StorageManager.get(StorageManager.KEYS.POSTS) || [];
    return posts
      .filter(post => post.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};
