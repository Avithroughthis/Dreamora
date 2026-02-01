document.addEventListener("DOMContentLoaded", () => {

  let map, hotelsLayer, hospitalsLayer, restaurantsLayer;
  let airportsLayer, busStopsLayer, trainStationsLayer;
  let selectedHotel = null;

  // === Sidebar & Overlay ===
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const openBtn = document.getElementById("openSidebar");
  const closeBtn = document.getElementById("closeSidebar");
  const logoutBtn = document.getElementById("logoutBtn");
  const backBtn = document.getElementById("backBtn");

  openBtn?.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
  });

  closeBtn?.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });

  overlay?.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });

  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "../auth/auth.html";
  });

  backBtn?.addEventListener("click", () => {
    window.location.href = "../booking.html";
  });

  // === Transport & Class ===
  const transportSelect = document.getElementById("transportType");
  const classSelect = document.getElementById("transportClass");

  const classOptions = {
    plane: ["Economy", "Business", "First Class"],
    train: ["Sleeper", "AC 3 Tier", "AC 2 Tier", "AC First Class"],
    bus: ["Seater", "Sleeper", "Luxury"]
  };

  function populateClassOptions(selectedTransport) {
    classSelect.innerHTML = '<option value="">Select Class</option>';
    classOptions[selectedTransport]?.forEach(cls => {
      const opt = document.createElement("option");
      opt.value = cls.toLowerCase().replace(/\s/g,'');
      opt.textContent = cls;
      classSelect.appendChild(opt);
    });
  }

  // === Pre-select transport from bookings page query param ===
  const urlParams = new URLSearchParams(window.location.search);
  const transportFromQuery = urlParams.get("transport");
  if (transportFromQuery && classOptions[transportFromQuery]) {
    transportSelect.value = transportFromQuery;
    populateClassOptions(transportFromQuery);
    classSelect.selectedIndex = 1;
  }

  transportSelect?.addEventListener("change", () => {
    populateClassOptions(transportSelect.value);
  });

  // === Load user info ===
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if(currentUser){
    passengerName.value = currentUser.displayName || "";
    passengerEmail.value = currentUser.email || "";
    passengerMobile.value = currentUser.mobile || "";
  }

  // === Ticket submit ===
  ticketForm.addEventListener("submit", e => {
    e.preventDefault();

    const ticket = {
      transport: transportSelect.value,
      class: classSelect.value,
      departure: document.getElementById("departure").value,
      destination: document.getElementById("destination").value,
      date: document.getElementById("travelDate").value,
      time: document.getElementById("travelTime").value,
      passenger: passengerName.value,
      email: passengerEmail.value,
      mobile: passengerMobile.value,
      bookedAt: new Date().toISOString()
    };

    const key = `${currentUser.username}_tickets`;
    const tickets = JSON.parse(localStorage.getItem(key) || "[]");
    tickets.push(ticket);
    localStorage.setItem(key, JSON.stringify(tickets));

    document.getElementById("ticketUI").classList.add("hide");
    document.getElementById("mapPanel").classList.add("active");

    initMap(ticket.destination);
  });

  closeMap.onclick = ()=>{
    mapPanel.classList.remove("active");
    ticketUI.classList.remove("hide");
  };

});
