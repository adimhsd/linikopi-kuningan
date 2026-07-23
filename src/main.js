import './style.css'
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyBoG6-osaJi6pNGBXTFqCLX__mVTrPYvRQ",
  authDomain: "linikopi-kuningan.firebaseapp.com",
  projectId: "linikopi-kuningan",
  storageBucket: "linikopi-kuningan.firebasestorage.app",
  messagingSenderId: "615074051132",
  appId: "1:615074051132:web:01e306a4fad9269b92ff39",
  measurementId: "G-ZDRS3RXMPQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let analytics;
try {
  analytics = getAnalytics(app);
} catch (error) {
  console.warn("Firebase Analytics could not be initialized (likely blocked by browser settings or running offline):", error);
}

// --- Interactive UI Logic ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const mobileToggle = document.getElementById("mobile-toggle");
  const navbarMenu = document.getElementById("navbar-menu");
  
  if (mobileToggle && navbarMenu) {
    mobileToggle.addEventListener("click", () => {
      navbarMenu.classList.toggle("active");
      const icon = mobileToggle.querySelector("i");
      if (icon) {
        if (navbarMenu.classList.contains("active")) {
          icon.className = "fa-solid fa-xmark";
        } else {
          icon.className = "fa-solid fa-bars";
        }
      }
    });

    // Close menu when clicking nav link
    const navLinksList = navbarMenu.querySelectorAll(".nav-link");
    navLinksList.forEach(link => {
      link.addEventListener("click", () => {
        navbarMenu.classList.remove("active");
        const icon = mobileToggle.querySelector("i");
        if (icon) {
          icon.className = "fa-solid fa-bars";
        }
      });
    });
  }

  // 2. Header Scroll Effect
  const mainHeader = document.getElementById("main-header");
  window.addEventListener("scroll", () => {
    if (mainHeader) {
      if (window.scrollY > 50) {
        mainHeader.classList.add("scrolled");
      } else {
        mainHeader.classList.remove("scrolled");
      }
    }
  });

  // 3. Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".scroll-reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // Apply reveal class immediately to elements in view
  setTimeout(() => {
    revealElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        element.classList.add("revealed");
      }
    });
  }, 100);

  // 4. Menu Category Tab Switching
  const tabBtns = document.querySelectorAll(".tab-btn");
  const menuItemCards = document.querySelectorAll(".menu-item-card");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Set active button
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-category");

      // Filter cards
      menuItemCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
          card.classList.remove("hidden");
          // Re-trigger layout/animation state
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          card.classList.add("hidden");
        }
      });
    });
  });

  // 5. WhatsApp Direct Ordering
  const orderButtons = document.querySelectorAll(".btn-order-item");
  const phoneNumber = "6281234567890"; // WhatsApp Business Lini Kopi Kuningan

  orderButtons.forEach(button => {
    button.addEventListener("click", () => {
      const itemName = button.getAttribute("data-item");
      const message = `Halo Lini Kopi Kuningan, saya tertarik untuk memesan menu *${itemName}*. Apakah menu ini tersedia untuk dipesan sekarang?`;
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
      
      // Open in new window
      window.open(whatsappUrl, "_blank");
    });
  });

  // 6. Scroll Spy for Active Navigation Link
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";
    const scrollPosition = window.scrollY + 200; // Offset for navbar height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => {
        console.log('Service Worker registered successfully with scope:', reg.scope);
      })
      .catch(err => {
        console.error('Service Worker registration failed:', err);
      });
  });
}

