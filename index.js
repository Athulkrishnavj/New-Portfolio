document.addEventListener("DOMContentLoaded", function () {
  // DOM Elements
  const preloader = document.querySelector(".preloader");
  const navLinks = document.querySelectorAll(".nav-link");
  const hamburger = document.querySelector(".hamburger");
  const navList = document.querySelector(".nav-list");
  const header = document.querySelector(".header");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const progressFill = document.querySelectorAll(".progress-fill");
  const contactForm = document.getElementById("contactForm");
  const backToTopBtn = document.querySelector(".back-to-top");
  const yearElement = document.getElementById("year");
  const sections = document.querySelectorAll("section");

  if (hamburger && navList) {
    // Apply the transition on page load
    navList.style.transition = "left 0.3s ease-in-out";

    hamburger.addEventListener("click", function (event) {
      event.stopPropagation();

      const isActive = navList.style.left === "0px";

      if (isActive) {
        navList.style.left = "-100%";
        this.classList.remove("active");
        document.body.classList.remove("no-scroll");
      } else {
        navList.style.left = "0";
        this.classList.add("active");
        document.body.classList.add("no-scroll");
      }
    });

    document.addEventListener("click", function (event) {
      const isClickInsideNav = navList.contains(event.target);
      const isClickInsideHamburger = hamburger.contains(event.target);

      if (!isClickInsideNav && !isClickInsideHamburger) {
        navList.style.left = "-100%";
        hamburger.classList.remove("active");
        document.body.classList.remove("no-scroll");
      }
    });
  }

  // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (navList.classList.contains("active")) {
        hamburger.classList.remove("active");
        navList.classList.remove("active");
        document.body.classList.remove("no-scroll");
      }
    });
  });

  // Header Scroll Effect
  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 100) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  // Projects Filter
  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        filterBtns.forEach((button) => button.classList.remove("active"));
        this.classList.add("active");

        const filterValue = this.getAttribute("data-filter");

        projectCards.forEach((card) => {
          if (
            filterValue === "all" ||
            card.getAttribute("data-category") === filterValue
          ) {
            card.style.display = "block";
            card.classList.add("fade-in");
          } else {
            card.style.display = "none";
            card.classList.remove("fade-in");
          }
        });
      });
    });
  }

  // Progress Bars
  progressFill.forEach((fill) => {
    const width = fill.getAttribute("data-width");
    fill.style.width = width + "%";
  });

  // Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const subject = document.getElementById("subject").value;
      const message = document.getElementById("message").value;

      if (!name || !email || !message) {
        alert("Please fill in all required fields");
        return;
      }

      alert("Thank you for your message! I will get back to you soon.");
      this.reset();
    });
  }

  // Back to Top Button
  if (backToTopBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 200) {
        backToTopBtn.style.opacity = "1";
        backToTopBtn.style.visibility = "visible";
      } else {
        backToTopBtn.style.opacity = "0";
        backToTopBtn.style.visibility = "hidden";
      }
    });

    backToTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // Set current year in footer
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Active Navigation on Scroll
  if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener("scroll", function () {
      let current = "";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 300) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
    });
  }

  // Preloader
  if (preloader) {
    window.addEventListener("load", function () {
      setTimeout(() => {
        preloader.classList.add("loaded");
      }, 1000);
    });
  }

  // Scroll Reveal Animation
  if (typeof ScrollReveal !== "undefined") {
    ScrollReveal({
      origin: "bottom",
      distance: "60px",
      duration: 1000,
      delay: 200,
      reset: false,
    })
      .reveal(".section-header", {
        origin: "top",
        interval: 100,
      })
      .reveal(".about-image, .about-text", {
        interval: 100,
      })
      .reveal(".project-card", {
        interval: 200,
      })
      .reveal(".skills-info, .skills-progress", {
        interval: 100,
      })
      .reveal(".tool-item", {
        interval: 100,
        origin: "bottom",
      })
      .reveal(".contact-info, .contact-form", {
        interval: 100,
      });
  }
});

// Typing Animation
document.addEventListener("DOMContentLoaded", function () {
  var typed = new Typed(".profession", {
    strings: ["Frontend Developer", "UI/UX Designer", "Web Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true,
  });
});
