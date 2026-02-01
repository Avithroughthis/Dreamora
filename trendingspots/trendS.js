const bg = document.querySelector('.background-wrapper');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  bg.style.backgroundPosition = `center ${-scrollY * 0.3}px`;
});

document.addEventListener("DOMContentLoaded", async () => {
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

  // ===== Auth Buttons Logic =====
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const authContainer = document.querySelector(".auth-buttons");
  const loginBtn = authContainer.querySelector(".login-btn");
  const dashboardBtn = authContainer.querySelector("#dashboardBtn");
  const logoutBtn = authContainer.querySelector(".logout-btn");

  if (currentUser) {
    // User is logged in
    loginBtn.style.display = "none";               // Hide Log In / Sign Up
    dashboardBtn.style.display = "inline-block";   // Show Dashboard
    logoutBtn.style.display = "inline-block";      // Show Logout
  } else {
    // User not logged in
    loginBtn.style.display = "inline-block";       // Show Log In / Sign Up
    dashboardBtn.style.display = "none";           // Hide Dashboard
    logoutBtn.style.display = "none";              // Hide Logout
  }

  // ===== Logout Functionality =====
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.reload(); // refresh page to update buttons
  });

  // ===== Trending Spots Logic =====
  const container = document.querySelector(".trend-container");
  const currentMonth = new Date().getMonth() + 1;

  try {
    const [spotsResponse, reviewsResponse] = await Promise.all([
      fetch("data/spots.json"),
      fetch("data/reviews.json")
    ]);

    if (!spotsResponse.ok) throw new Error("Failed to fetch spots.json");
    if (!reviewsResponse.ok) throw new Error("Failed to fetch reviews.json");

    const spotsData = await spotsResponse.json();
    const reviewsData = await reviewsResponse.json();

    const categories = [
      { key: "allTimeTrending", title: "All Time Trending" },
      { key: "seasonal", title: "Seasonal Spots" },
      { key: "heritage", title: "Heritage & Cultural" },
      { key: "adventure", title: "Adventure & Thrill" },
      { key: "festival", title: "Festival-Based Spots" },
      { key: "foodLifestyle", title: "Food & Lifestyle" },
      { key: "offbeat", title: "Offbeat Destinations" },
      { key: "budget", title: "Budget Trips" },
      { key: "luxury", title: "Luxury Experiences" },
      { key: "wildlife", title: "Wildlife & Nature" },
      { key: "spiritual", title: "Spiritual Spots" }
    ];

    categories.forEach(cat => {
      let spotsArray = spotsData[cat.key];
      if (!spotsArray || !spotsArray.length) return;

      if (cat.key === "seasonal") {
        spotsArray = spotsArray.filter(s => s.months?.includes(currentMonth));
      }
      if (!spotsArray.length) return;

      const section = document.createElement("section");
      section.className = "category-section";
      section.innerHTML = `
        <h2>${cat.title}</h2>
        <div class="slider-container">
          <div class="slider-track"></div>
        </div>`;
      container.appendChild(section);

      const track = section.querySelector(".slider-track");

      // --- CARD CREATION ---
      spotsArray.forEach(spot => {
        const card = document.createElement("div");
        card.className = "spot-card";

        // ONLY the first image goes on the card
        let cardHTML = `
          <img src="trendingspots/${spot.images[0]}" alt="${spot.name}">
        `;

        // Spot name
        cardHTML += `<div class="spot-name">${spot.name}</div>`;
        card.innerHTML = cardHTML;

        // Open modal
        card.addEventListener("click", () => showSpotModal(spot));
        track.appendChild(card);
      });

      // Arrow buttons
      const sliderContainer = section.querySelector(".slider-container");
      if (track.scrollWidth > sliderContainer.clientWidth) {
        const btnLeft = document.createElement("button");
        btnLeft.className = "carousel-arrow left";
        btnLeft.innerHTML = "&#10094;";
        sliderContainer.appendChild(btnLeft);

        const btnRight = document.createElement("button");
        btnRight.className = "carousel-arrow right";
        btnRight.innerHTML = "&#10095;";
        sliderContainer.appendChild(btnRight);

        const scrollAmount = 250;
        btnLeft.addEventListener("click", () =>
          track.scrollBy({ left: -scrollAmount, behavior: "smooth" })
        );
        btnRight.addEventListener("click", () =>
          track.scrollBy({ left: scrollAmount, behavior: "smooth" })
        );
      }
    });

    // --- Modal function ---
    function showSpotModal(spot) {
      const modal = document.getElementById("spotModal");
      let modalBody = modal.querySelector("#modalBody");

      if (!modalBody) {
        modal.innerHTML = `
          <div class="modal-content fade-up">
            <span class="close-btn">&times;</span>
            <div id="modalBody"></div>
          </div>`;
        modalBody = modal.querySelector("#modalBody");
      }

      const spotData = reviewsData[spot.name];
      const spotReviews = spotData?.reviews || [
        { user: "Anonymous", rating: 4, comment: "No reviews yet." }
      ];
      const spotSummary = spotData?.aiSummary || {
        pros: [`Beautiful ${spot.name}`, `Popular for ${spot.description?.split('.')[0] || 'visiting'}`],
        cons: ["Can be crowded", "Might be expensive"]
      };

      modalBody.innerHTML = `
        <h2>${spot.name}</h2>

        <!-- All images appear here -->
        <div class="modal-images">
          ${spot.images.map(img =>
            `<img src="trendingspots/${img}" alt="${spot.name}">`
          ).join("")}
        </div>

        <div class="reviews-section">
          <h3>User Reviews</h3>
          <ul>
            ${spotReviews.map(r =>
              `<li><strong>${r.user}</strong>: ${r.comment} <span class="rating">${'⭐'.repeat(r.rating)}</span></li>`
            ).join("")}
          </ul>
        </div>

        <div class="ai-summary">
          <div class="pros-box">
            <h4>Pros</h4>
            <ul>${spotSummary.pros.map(p => `<li>${p}</li>`).join("")}</ul>
          </div>
          <div class="cons-box">
            <h4>Cons</h4>
            <ul>${spotSummary.cons.map(c => `<li>${c}</li>`).join("")}</ul>
          </div>
        </div>

        <div class="events-box">
          <h3>Upcoming Events:</h3>
          <ul>
            ${
              spot.events.length
                ? spot.events.map(ev => `<li>${ev}</li>`).join("")
                : "<li>No upcoming events</li>"
            }
          </ul>
        </div>
      `;

      modal.classList.add("show");
      modal.querySelector(".close-btn").onclick = () =>
        modal.classList.remove("show");
      modal.onclick = e => {
        if (e.target === modal) modal.classList.remove("show");
      };
    }

  } catch (err) {
    console.error("Error loading spots or reviews JSON:", err);
    container.innerHTML = "<p>Failed to load trending spots.</p>";
  }
});
