document.addEventListener("DOMContentLoaded", () => {
  // === Check if user is logged in ===
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    window.location.href = "../auth/auth.html";
    return;
  }

  // === DOM Elements ===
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

  // === Redirect on Circle Click ===
  document.querySelectorAll(".circle").forEach(circle => {
    circle.addEventListener("click", () => {
      window.location.href = "../bookings/tickets/ticket.html";
    });
  });

  document.querySelectorAll(".circle").forEach((circle, index) => {
    circle.addEventListener("click", () => {
      let transportType = "";
      if(index === 0) transportType = "train";
      if(index === 1) transportType = "bus";
      if(index === 2) transportType = "plane";
      // Redirect with query param
      window.location.href = `tickets/ticket.html?transport=${transportType}`;
    });
  });
});
