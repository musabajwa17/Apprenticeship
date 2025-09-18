const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Toggle mobile menu
menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("scale-100");  // Smooth scaling transition
});
//toggle for menu desktop
const toggleBtn = document.getElementById("moreToggle");
const dropdown = document.getElementById("moreDropdown");

toggleBtn.addEventListener("click", () => {
  dropdown.classList.toggle("hidden");
});

// Optional: Close dropdown if clicked outside
document.addEventListener("click", function (e) {
  if (!toggleBtn.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.classList.add("hidden");
  }
});
// Toggle "More" dropdown on mobile
function toggleDropdown() {
  const dropdown = document.getElementById("mobile-dropdown");
  dropdown.classList.toggle("hidden");
}

// Close mobile menu on link click + handle active state
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    // Remove active class from all links
    navLinks.forEach(l => l.classList.remove("active"));
    // Add active class to clicked link
    link.classList.add("active");

    // Close mobile menu on small screens
    if (window.innerWidth < 768) {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("scale-100");  // Ensure it scales back
    }
  });
});

// Set active class based on the current page (on page load)
document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    // Normalize the href (remove base URL) and compare with current path
    let linkHref = link.getAttribute("href");
    if (linkHref.startsWith("/")) {
      linkHref = linkHref.substring(1); // Remove leading slash
    }

    // Compare relative paths (without base URL)
    if (currentPath.includes(linkHref) && (currentPath.endsWith(linkHref) || currentPath.endsWith(linkHref + '/'))) {
      link.classList.add("active");
    }
  });
});

// transition of heading 
const words = ["DREAMS", "JOURNEY", "FUTURE", "PASSION"];
  const span = document.getElementById("animated-word");
  let index = 0;

  setInterval(() => {
    span.classList.add("opacity-0");

    setTimeout(() => {
      index = (index + 1) % words.length;
      span.textContent = words[index];
      span.classList.remove("opacity-0");
    }, 500); 
  }, 1000); // change every 1 seconds

  document.addEventListener("DOMContentLoaded", function () {
    const swiper = new Swiper(".mySwiper", {
      slidesPerView: 2,
      spaceBetween: 5,
      loop: true,
      loopedSlides: 10, // Force enough loop clones
      speed: 2000,
      autoplay: {
        delay: 10,
        disableOnInteraction: false,
      },
      breakpoints: {
        640: {
          slidesPerView: 3,
          spaceBetween: 5,
        },
        1024: {
          slidesPerView: 5,
          spaceBetween: 5,
        },
      },
      grabCursor: true,
      allowTouchMove: false,
    });
  });
  

  //cookies
  const cookieConsent = document.getElementById('cookieConsent');
  const cookieCloseBtn = document.getElementById('cookieCloseBtn');
  const allowAllBtn = document.getElementById('allowAllBtn');
  const declineBtn = document.getElementById('declineBtn');


  cookieCloseBtn.addEventListener('click', () => {
    cookieConsent.style.display = 'none';
  });


  allowAllBtn.addEventListener('click', () => {
    cookieConsent.style.display = 'none';
   
  });

  
  declineBtn.addEventListener('click', () => {
    cookieConsent.style.display = 'none';
  
  });

