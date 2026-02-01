const track = document.querySelector('.carousel-track');
const panels = document.querySelectorAll('.carousel-panel');
const bgImages = document.querySelectorAll('.background-blur img');
const prevBtn = document.querySelector('.bg-arrow.prev');
const nextBtn = document.querySelector('.bg-arrow.next');

let index = 0;
const panelWidth = 420 + 24;
const intervalTime = 5000;
let slideInterval;

function showSlide(i) {
  if (i < 0) index = panels.length - 1;
  else if (i >= panels.length) index = 0;
  else index = i;

  bgImages.forEach((img, k) => img.classList.toggle('active', k === index));
  panels.forEach((p, k) => p.classList.toggle('active', k === index));
  track.style.transform = `translateX(${-index * panelWidth}px)`;
}

function nextSlide() { showSlide(index + 1); }
function prevSlide() { showSlide(index - 1); }

function startAutoSlide() { slideInterval = setInterval(nextSlide, intervalTime); }
function stopAutoSlide() { clearInterval(slideInterval); }

showSlide(index);
startAutoSlide();

nextBtn.addEventListener('click', () => {
  stopAutoSlide();
  nextSlide();
  startAutoSlide();
});

prevBtn.addEventListener('click', () => {
  stopAutoSlide();
  prevSlide();
  startAutoSlide();
});

// === Typing Text Animation ===
const typingText = document.querySelector(".typing-text");

const texts = [
  "Discover the World.",
  "Find Your Next Adventure.",
  "Travel. Dream. Explore.",
];

let textIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function type() {
  currentText = texts[textIndex];

  if (!isDeleting && charIndex <= currentText.length) {
    typingText.textContent = currentText.substring(0, charIndex++);
  } else if (isDeleting && charIndex >= 0) {
    typingText.textContent = currentText.substring(0, charIndex--);
  }

  if (charIndex === currentText.length + 1 && !isDeleting) {
    isDeleting = true;
    setTimeout(type, 1500); // pause before deleting
    return;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
  }

  const typingSpeed = isDeleting ? 60 : 100;
  setTimeout(type, typingSpeed);
}

type();

console.clear();

gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {

  // === GSAP Scroll Animation for Scroll Section Only ===
  gsap.timeline({
    scrollTrigger: {
      trigger: ".scroll-section .wrapper",
      start: "top top",
      end: "+=850%",
      pin: true,
      scrub: true,
      markers: false
    }
  })
  .to(".scroll-section .image-container img", {
    scale: 2,
    z: 350,
    transformOrigin: "center center",
    ease: "power1.inOut"
  })
  .to(
    ".scroll-section .section.hero",
    {
      scale: 1.1,
      transformOrigin: "center center",
      ease: "power1.inOut"
    },
    "<"
  );

});

// === Parallax Text Scroll Animation ===
gsap.timeline({
  scrollTrigger: {
    trigger: ".parallax-text",
    start: "top top",
    end: "bottom bottom",
    scrub: true,
  }
})
.to(".parallax-text h2", {
  y: 0,
  opacity: 1,
  ease: "power2.out",
  duration: 1
})
.to(".parallax-text p", {
  y: 0,
  opacity: 1,
  stagger: 0.2,
  ease: "power2.out",
  duration: 1
}, "<");

// === Optional Parallax Float ===
gsap.to(".parallax-text", {
  yPercent: -90,
  ease: "none",
  scrollTrigger: {
    trigger: ".parallax-text",
    start: "top bottom",
    end: "bottom top",
    scrub: 1.5
  }
});

gsap.utils.toArray(".destination-card").forEach((card) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const loginBtn = document.querySelector(".login-btn");
  const dashboardBtn = document.getElementById("dashboardBtn");

  if (currentUser) {
    // Hide login button and show dashboard button
    if (loginBtn) loginBtn.style.display = "none";
    if (dashboardBtn) dashboardBtn.style.display = "inline-block";
  } else {
    // Show login and hide dashboard
    if (loginBtn) loginBtn.style.display = "inline-block";
    if (dashboardBtn) dashboardBtn.style.display = "none";
  }
});
