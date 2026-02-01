document.addEventListener("DOMContentLoaded", () => {
  // === Check if user is logged in ===
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    window.location.href = "../auth/auth.html";
    return;
  }

  // === DOM Elements for Sidebar & Overlay ===
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const openBtn = document.getElementById("openSidebar");
  const closeBtn = document.getElementById("closeSidebar");
  const logoutBtn = document.getElementById("logoutBtn");
  const dashboardBtn = document.getElementById("dashboardBtn");

  // === Sidebar Toggle ===
  openBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
  });

  closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });

  overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });

  // === Dashboard Button Visibility ===
  if (dashboardBtn && currentUser) {
    dashboardBtn.style.display = "inline-block";
  }

  // === Logout Functionality ===
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "../auth/auth.html";
  });

  // === Guides Carousel Logic ===
  const carousel = document.getElementById('guidesCarousel');
  const leftBtn = document.querySelector('.left-btn');
  const rightBtn = document.querySelector('.right-btn');

  leftBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -250, behavior: 'smooth' });
  });

  rightBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: 250, behavior: 'smooth' });
  });

  // Arrow key navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      carousel.scrollBy({ left: -250, behavior: 'smooth' });
    } else if (e.key === 'ArrowRight') {
      carousel.scrollBy({ left: 250, behavior: 'smooth' });
    }
  });
});
