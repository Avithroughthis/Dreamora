document.addEventListener("DOMContentLoaded", () => {

  // ===== AUTH =====
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return location.href = "../auth/auth.html";

  // ===== DASHBOARD UI =====
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const openSidebar = document.getElementById("openSidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  const logoutBtn = document.getElementById("logoutBtn");
  const displayName = document.getElementById("displayName");
  const username = document.getElementById("username");

  openSidebar.onclick = () => { sidebar.classList.add("active"); overlay.classList.add("active"); }
  closeSidebar.onclick = () => { sidebar.classList.remove("active"); overlay.classList.remove("active"); }
  overlay.onclick = () => { sidebar.classList.remove("active"); overlay.classList.remove("active"); }

  displayName.innerText = currentUser.displayName || "Unnamed";
  username.innerText = "@" + currentUser.username;

  logoutBtn.onclick = () => { localStorage.removeItem("currentUser"); location.href = "../auth/auth.html"; }

  const editBtn = document.getElementById("editBtn");
  const editModal = document.getElementById("editModal");
  const cancelEdit = document.getElementById("cancelEdit");
  const saveProfile = document.getElementById("saveProfile");

  const editDisplayName = document.getElementById("editDisplayName");
  const editEmail = document.getElementById("editEmail");
  const editMobile = document.getElementById("editMobile");
  const editPassword = document.getElementById("editPassword");

  // open modal
  editBtn.onclick = () => {
    editDisplayName.value = currentUser.displayName || "";
    editEmail.value = currentUser.email || "";
    editMobile.value = currentUser.mobile || "";
    editPassword.value = "";

    editModal.classList.add("active");
  };

  // close modal
  cancelEdit.onclick = () => editModal.classList.remove("active");

  // save profile
  saveProfile.onclick = () => {
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    users = users.map(u => {
      if (u.username === currentUser.username) {
        u.displayName = editDisplayName.value;
        u.email = editEmail.value;
        u.mobile = editMobile.value;
        if (editPassword.value.trim()) u.password = editPassword.value;
        currentUser = u;
      }
      return u;
    });

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    displayName.innerText = currentUser.displayName;

    editModal.classList.remove("active");
    alert("Profile updated successfully!");
  };

});
