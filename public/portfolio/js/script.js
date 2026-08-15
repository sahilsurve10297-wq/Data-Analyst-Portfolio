/* =========================================================
   script.js  -  site behaviour (plain JavaScript, no libraries)
   ---------------------------------------------------------
   1. Theme toggle (saved in localStorage)
   2. Mobile hamburger menu
   3. Scroll reveal with IntersectionObserver
   4. Hero analytics visual
   5. Lightbox (click / prev / next / Escape / arrows / swipe)
   6. Contact form validation (frontend only)
   7. Footer year + page init
   ========================================================= */

/* ---------- 1. THEME ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("ss-theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.textContent = theme === "dark" ? "\u2600" : "\u263D";
    btn.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " mode");
  }
}

function initTheme() {
  const saved = localStorage.getItem("ss-theme") || "light";
  applyTheme(saved);
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }
}

/* ---------- 2. MOBILE MENU ---------- */
function initMenu() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "\u2715" : "\u2630";
  });

  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "\u2630";
    });
  });
}

/* ---------- 3. SCROLL REVEAL ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
}

/* ---------- 4. HERO ANALYTICS VISUAL ---------- */
/* Illustrative only - shows chart-building skill, no fake business numbers. */
function initHeroChart() {
  const bars = document.querySelectorAll(".bar");
  if (!bars.length) return;
  const heights = [45, 70, 55, 88, 62, 96];
  window.setTimeout(function () {
    bars.forEach(function (bar, i) {
      bar.style.height = (heights[i % heights.length]) + "%";
    });
  }, 250);
}

/* ---------- 5. LIGHTBOX ---------- */
let lbImages = [];
let lbIndex = 0;

function buildLightbox() {
  if (document.getElementById("lightbox")) return;
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.id = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Image viewer");
  lb.innerHTML =
    '<button class="lb-btn lb-close" id="lb-close" aria-label="Close image viewer">&times;</button>' +
    '<button class="lb-btn lb-prev" id="lb-prev" aria-label="Previous image">&#8249;</button>' +
    '<img id="lb-img" src="" alt="">' +
    '<button class="lb-btn lb-next" id="lb-next" aria-label="Next image">&#8250;</button>' +
    '<div class="lb-caption" id="lb-caption"></div>';
  document.body.appendChild(lb);

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", function () { stepLightbox(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { stepLightbox(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

  /* Touch swipe for mobile */
  let startX = 0;
  lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) stepLightbox(diff > 0 ? -1 : 1);
  });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function openLightbox(images, index) {
  buildLightbox();
  lbImages = images || [];
  if (!lbImages.length) return;
  lbIndex = index || 0;
  showLightboxImage();
  const lb = document.getElementById("lightbox");
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("lb-close").focus();
}

function showLightboxImage() {
  const item = lbImages[lbIndex];
  document.getElementById("lb-img").src = item.src;
  document.getElementById("lb-img").alt = item.alt || "";
  document.getElementById("lb-caption").textContent =
    (item.alt || "") + "  (" + (lbIndex + 1) + " / " + lbImages.length + ")";
  const multiple = lbImages.length > 1;
  document.getElementById("lb-prev").style.display = multiple ? "block" : "none";
  document.getElementById("lb-next").style.display = multiple ? "block" : "none";
}

function stepLightbox(direction) {
  lbIndex = (lbIndex + direction + lbImages.length) % lbImages.length;
  showLightboxImage();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- 6. CONTACT FORM (frontend only) ---------- */
/* This is a static website, so nothing is actually sent anywhere.
   TO CONNECT A REAL BACKEND LATER, pick one:
   - Formspree : set the <form> action to https://formspree.io/f/YOUR_ID
                 and method="POST", then remove e.preventDefault() below.
   - EmailJS   : include their script and call emailjs.sendForm(...) inside
                 the success branch of this function.
   - Netlify Forms / Google Forms also work with a static site.        */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  function setError(fieldId, hasError) {
    const field = document.getElementById(fieldId).closest(".form-field");
    field.classList.toggle("invalid", hasError);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameBad = name.value.trim().length < 2;
    const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const msgBad = message.value.trim().length < 10;

    setError("name", nameBad);
    setError("email", emailBad);
    setError("message", msgBad);

    const status = document.getElementById("form-status");
    if (nameBad || emailBad || msgBad) {
      status.classList.remove("show");
      return;
    }

    status.textContent =
      "Thanks " + name.value.trim() +
      "! Your message is validated. This static site has no backend yet — " +
      "please email sahilsurve113@gmail.com directly, or connect Formspree/EmailJS in js/script.js.";
    status.classList.add("show");
    form.reset();
  });
}

/* ---------- 7. INIT ---------- */
document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  initMenu();
  initHeroChart();
  initContactForm();

  /* Profile photo fallback: if images/profile/profile.jpg is missing,
     the "SS" initials placeholder stays visible. */
  const avatarImg = document.getElementById("profile-img");
  if (avatarImg) {
    avatarImg.onerror = function () { avatarImg.remove(); };
  }

  /* Project cards */
  if (document.getElementById("featured-projects")) {
    renderProjectCards("featured-projects", 4);
  }
  if (document.getElementById("all-projects")) {
    renderProjectCards("all-projects");
    initProjectFilter();
  }

  /* Project detail pages set window.PROJECT_SLUG before this runs */
  if (window.PROJECT_SLUG) {
    renderProjectDetail(window.PROJECT_SLUG);
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  buildLightbox();
  initReveal();
});
