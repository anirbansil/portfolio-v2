(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky nav background on scroll
  var nav = document.getElementById("site-nav");
  function onScroll() {
    if (window.scrollY > 12) {
      nav.classList.add("bg-ink/85", "backdrop-blur", "border-border");
    } else {
      nav.classList.remove("bg-ink/85", "backdrop-blur", "border-border");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu toggle
  var menuToggle = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var isOpen = !mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden");
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.querySelector("i").className = isOpen ? "fa-solid fa-bars" : "fa-solid fa-xmark";
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.add("hidden");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.querySelector("i").className = "fa-solid fa-bars";
      });
    });
  }

  // Scrollspy: highlight active nav link
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav-link");
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              var match = link.getAttribute("href") === "#" + id;
              link.classList.toggle("text-heading", match);
              link.classList.toggle("text-muted", !match);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) { spy.observe(section); });
  }

  // Reveal-on-scroll
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var revealer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { revealer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Hero role rotator
  var roles = [
    "Laravel & WordPress Expert",
    "Full-Stack Web Architect",
    "Backend Systems Engineer",
    "AI-Augmented Developer"
  ];
  var roleEl = document.getElementById("role-rotator");
  if (roleEl) {
    var idx = 0;
    setInterval(function () {
      idx = (idx + 1) % roles.length;
      roleEl.style.opacity = 0;
      setTimeout(function () {
        roleEl.textContent = roles[idx];
        roleEl.style.opacity = 1;
      }, 300);
    }, 3200);
    roleEl.style.transition = "opacity 0.3s ease";
  }

  // Work screenshot lightbox
  var lightbox = document.getElementById("work-lightbox");
  var lightboxImg = document.getElementById("work-lightbox-img");
  var lightboxImgWrap = document.getElementById("work-lightbox-imgwrap");
  var lightboxTitle = document.getElementById("work-lightbox-title");
  var lightboxDesc = document.getElementById("work-lightbox-desc");
  var lightboxHint = document.getElementById("work-lightbox-hint");
  var lightboxClose = document.getElementById("work-lightbox-close");
  var lightboxGate = document.getElementById("work-lightbox-gate");
  var lightboxForm = document.getElementById("work-lightbox-form");
  var lightboxPassword = document.getElementById("work-lightbox-password");
  var lightboxError = document.getElementById("work-lightbox-error");

  var PROTECTED_HASH = "a9f3b3bfc5a755909c04be823d6b23a673b7f56a92c91f33f245ecbc2aa9c79d";
  var UNLOCK_KEY = "portfolioProtectedUnlocked";
  var currentCard = null;

  function isSessionUnlocked() {
    try { return sessionStorage.getItem(UNLOCK_KEY) === "1"; } catch (e) { return false; }
  }

  function setSessionUnlocked() {
    try { sessionStorage.setItem(UNLOCK_KEY, "1"); } catch (e) {}
  }

  async function sha256Hex(text) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function unblurAllThumbs() {
    document.querySelectorAll('.work-card[data-locked="true"]').forEach(function (card) {
      var img = card.querySelector(".locked-thumb");
      var badge = card.querySelector(".absolute.inset-0");
      if (img) img.classList.remove("locked-thumb");
      if (badge) badge.remove();
    });
  }

  function showGate() {
    lightboxGate.classList.remove("hidden");
    lightboxGate.classList.add("flex");
    lightboxImgWrap.classList.add("hidden");
    lightboxHint.classList.add("hidden");
    lightboxError.classList.add("hidden");
    lightboxPassword.value = "";
  }

  function hideGate() {
    lightboxGate.classList.add("hidden");
    lightboxGate.classList.remove("flex");
    lightboxImgWrap.classList.remove("hidden");
    lightboxHint.classList.remove("hidden");
  }

  function openLightbox(card) {
    currentCard = card;
    lightboxImg.src = card.getAttribute("data-full");
    lightboxImg.alt = card.getAttribute("data-title") || "";
    lightboxTitle.textContent = card.getAttribute("data-title") || "";
    lightboxDesc.textContent = card.getAttribute("data-desc") || "";

    var isLocked = card.getAttribute("data-locked") === "true";
    if (isLocked && !isSessionUnlocked()) {
      showGate();
    } else {
      hideGate();
    }

    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.style.overflow = "";
    currentCard = null;
  }

  document.querySelectorAll(".work-card").forEach(function (card) {
    card.addEventListener("click", function () { openLightbox(card); });
  });

  if (lightboxForm) {
    lightboxForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var entered = lightboxPassword.value || "";
      sha256Hex(entered).then(function (hash) {
        if (hash === PROTECTED_HASH) {
          setSessionUnlocked();
          unblurAllThumbs();
          hideGate();
        } else {
          lightboxError.classList.remove("hidden");
          lightboxPassword.value = "";
          lightboxPassword.focus();
        }
      });
    });
  }

  if (isSessionUnlocked()) unblurAllThumbs();

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });
})();
