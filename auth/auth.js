// auth/auth.js
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const msg = document.getElementById("authMessage");

  // === Switch forms ===
  document.getElementById("showLogin").addEventListener("click", () => {
    signupForm.classList.remove("active"); signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden"); setTimeout(() => loginForm.classList.add("active"),10);
    msg.textContent = "";
  });
  document.getElementById("showSignup").addEventListener("click", () => {
    loginForm.classList.remove("active"); loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden"); setTimeout(() => signupForm.classList.add("active"),10);
    msg.textContent = "";
  });

  // === Handle Sign Up ===
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const displayName = document.getElementById("displayName").value.trim();
    const username = document.getElementById("username").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      msg.style.color = "#f88";
      msg.textContent = "You are already logged in! Please log out first.";
      return;
    }

    if (password !== confirmPassword) {
      msg.style.color="#f88"; msg.textContent="Passwords do not match!"; return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some(u => u.username === username)) {
      msg.style.color="#f88"; msg.textContent="Username already taken!"; return;
    }
    if (users.some(u => u.email === email)) {
      msg.style.color="#f88"; msg.textContent="Email already registered!"; return;
    }

    users.push({ displayName, username, phone, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    msg.style.color="#7fffd4"; msg.textContent="Account created successfully! You can now log in.";
    signupForm.reset();
  });

  // === Handle Log In ===
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const user = users.find(u => u.email === email && u.password === password);

    if (currentUser && currentUser.email === email) {
      msg.style.color = "#f88";
      msg.textContent = "You are already logged in!";
      return;
    }

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      msg.style.color="#c32d5a";
      msg.textContent=`Welcome back, ${user.displayName}! Redirecting...`;
      setTimeout(() => {
        window.location.href="../user/dashboard.html"; // redirect to dashboard
      }, 1500);
    } else {
      msg.style.color="#f88";
      msg.textContent="Invalid credentials!";
    }
  });
});
