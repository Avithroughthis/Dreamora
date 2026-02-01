document.addEventListener('DOMContentLoaded', () => {
  // ===== Get logged-in user from localStorage =====
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  // ===== Auth / Dashboard Buttons =====
  const loginBtn = document.querySelector('.auth-buttons .login-btn');
  const dashboardBtn = document.getElementById('dashboardBtn');

  if (currentUser) {
    // User is logged in
    if (loginBtn) loginBtn.style.display = 'none';      // hide login/signup
    if (dashboardBtn) dashboardBtn.style.display = 'inline-block'; // show dashboard
  } else {
    // User is not logged in
    if (loginBtn) loginBtn.style.display = 'inline-block';
    if (dashboardBtn) dashboardBtn.style.display = 'none';
  }

  // ===== Sidebar Drawer =====
  const openSidebar = document.getElementById('openSidebar');
  const closeSidebar = document.getElementById('closeSidebar');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');

  openSidebar?.addEventListener('click', () => {
    sidebar.classList.add('active');
    overlay.classList.add('active');
  });

  closeSidebar?.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
  });

  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
  });

  // ===== Log Out Button =====
  const logoutBtn = document.getElementById('logoutBtn');

  if (currentUser) {
    if (logoutBtn) logoutBtn.style.display = 'inline-block';

    logoutBtn?.addEventListener('click', () => {
      localStorage.removeItem('currentUser');
      window.location.href = '../auth/auth.html';
    });
  } else {
    // Hide logout button if no user
    if (logoutBtn) logoutBtn.style.display = 'none';
  }

  // ===== Like / Delete Functionality =====
  function addLikeFunctionality(button) {
    let liked = false;
    button.addEventListener('click', () => {
      const countSpan = button.querySelector('.like-count');
      let count = parseInt(countSpan.textContent);
      if (!liked) {
        count++;
        liked = true;
        button.style.color = 'red';
      } else {
        count--;
        liked = false;
        button.style.color = '';
      }
      countSpan.textContent = count;
    });
  }

  function addDeleteFunctionality(button, postDiv, postId) {
    button.addEventListener('click', () => {
      postDiv.remove();
      const posts = JSON.parse(localStorage.getItem('posts')) || [];
      const updated = posts.filter(p => p.id !== postId);
      localStorage.setItem('posts', JSON.stringify(updated));

      const feed = document.getElementById('feed');
      if (feed.children.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.classList.add('empty-message');
        emptyMsg.textContent = 'No posts yet.';
        feed.appendChild(emptyMsg);
      }
    });
  }

  // ===== Hashtag Formatter =====
  function formatHashtags(text) {
    return text.replace(/#(\w+)/g, '<span class="hashtag">#$1</span>');
  }

  // ===== Load Posts =====
  const feed = document.getElementById('feed');
  function loadPosts() {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    feed.innerHTML = '';

    if (!posts.length) {
      feed.innerHTML = '<p class="empty-message">No posts yet.</p>';
      return;
    }

    posts.forEach(post => {
      const postDiv = document.createElement('div');
      postDiv.classList.add('post');

      // ===== Like / Delete Functionality =====
      function addLikeFunctionality(button, postId) {
        if (!currentUser) return; // only logged-in users can like

        const likedPostsKey = `likedPosts_${currentUser.username}`;
        let likedPosts = JSON.parse(localStorage.getItem(likedPostsKey)) || [];

        const countSpan = button.querySelector('.like-count');
        let count = parseInt(countSpan.textContent);

        let liked = likedPosts.includes(postId);
        if (liked) button.style.color = 'red';

        button.addEventListener('click', () => {
          likedPosts = JSON.parse(localStorage.getItem(likedPostsKey)) || [];

          if (!liked) {
            count++;
            liked = true;
            button.style.color = 'red';
            likedPosts.push(postId);
          } else {
            count--;
            liked = false;
            button.style.color = '';
            likedPosts = likedPosts.filter(id => id !== postId);
          }

          countSpan.textContent = count;
          localStorage.setItem(likedPostsKey, JSON.stringify(likedPosts));
        });
      }

      // Header
      const header = document.createElement('div');
      header.classList.add('post-header');

      const profileImg = document.createElement('img');
      profileImg.src = post.profilePic || '../user/userimg/defaultava.jpg';
      profileImg.alt = `${post.displayName} Avatar`;
      header.appendChild(profileImg);

      header.innerHTML += `<span class="displayName">${post.displayName}</span> <span class="username">@${post.username}</span>`;
      postDiv.appendChild(header);

      // Title
      if (post.title) {
        const titleEl = document.createElement('p');
        titleEl.classList.add('post-title');
        titleEl.innerHTML = formatHashtags(post.title);
        postDiv.appendChild(titleEl);
      }

      // Body
      if (post.body) {
        const bodyEl = document.createElement('p');
        bodyEl.classList.add('post-content');
        bodyEl.innerHTML = formatHashtags(post.body);
        postDiv.appendChild(bodyEl);
      }

      // Image
      if (post.image) {
        const img = document.createElement('img');
        img.src = post.image;
        img.classList.add('post-image');
        postDiv.appendChild(img);
      }

      // Actions
      const actions = document.createElement('div');
      actions.classList.add('post-actions');

      const likeBtn = document.createElement('button');
      likeBtn.classList.add('like-btn');
      likeBtn.innerHTML = `❤️ Like <span class="like-count">${post.likes || 0}</span>`;
      addLikeFunctionality(likeBtn);
      actions.appendChild(likeBtn);

      if (currentUser && currentUser.username === post.username) {
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.textContent = '🗑️ Delete';
        addDeleteFunctionality(deleteBtn, postDiv, post.id);
        actions.appendChild(deleteBtn);
      }
      postDiv.appendChild(actions);
      feed.appendChild(postDiv);
    });
  }

  loadPosts();

  // ===== New Post Modal =====
  const newPostBtn = document.getElementById('newPostBtn');
  const postModal = document.getElementById('postModal');
  const closeModal = document.getElementById('closeModal');
  const submitPost = document.getElementById('submitPost');
  const postTitle = document.getElementById('postTitle');
  const postBody = document.getElementById('postBody');
  const postImage = document.getElementById('postImage');

  newPostBtn?.addEventListener('click', () => {
    if (!currentUser) {
      window.location.href = '../auth/auth.html';
      return;
    }
    postModal.style.display = 'flex';
  });

  closeModal?.addEventListener('click', () => (postModal.style.display = 'none'));
  window.addEventListener('click', e => {
    if (e.target === postModal) postModal.style.display = 'none';
  });

  submitPost?.addEventListener('click', async () => {
    if (!currentUser) return;

    const title = postTitle.value.trim();
    const body = postBody.value.trim();
    const file = postImage.files[0];

    if (!title && !body && !file) {
      alert('Please add a title, body, or image.');
      return;
    }

    let imageData = null;
    if (file) {
      imageData = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    }

    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const newPost = {
      id: Date.now(),
      username: currentUser.username,
      displayName: currentUser.displayName,
      title,
      body,
      image: imageData,
      likes: 0
    };
    posts.unshift(newPost);
    localStorage.setItem('posts', JSON.stringify(posts));
    loadPosts();

    postTitle.value = '';
    postBody.value = '';
    postImage.value = '';
    postModal.style.display = 'none';
  });

  // ===== Follow Button Toggle =====
  document.querySelectorAll('.follow-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('following');
      btn.textContent = btn.classList.contains('following') ? 'Following' : 'Follow';
    });
});
});
