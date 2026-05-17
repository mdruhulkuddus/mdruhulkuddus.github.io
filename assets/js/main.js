/* ===========================================================
   main.js – theme toggle, mobile nav, reveal animations,
   skill bars, current year
   =========================================================== */

(function () {
  const STORAGE_KEY = "rk-portfolio-theme";

  // Apply stored theme as early as possible (called from inline script in <head>)
  function applyStoredTheme() {
    try {
      const t = localStorage.getItem(STORAGE_KEY);
      if (t === "light") document.documentElement.setAttribute("data-theme", "light");
    } catch (e) { /* noop */ }
  }
  applyStoredTheme();

  function setTheme(t) {
    if (t === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try { localStorage.setItem(STORAGE_KEY, t); } catch (e) {}
    updateToggleLabel();
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function updateToggleLabel() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const icons = window.__SITE__ && window.__SITE__.ICONS;
    const dark = currentTheme() === "dark";
    const label = btn.querySelector(".theme-toggle-label");
    const iconBox = btn.querySelector(".theme-toggle-icon");
    if (label) label.textContent = dark ? "Dark mode" : "Light mode";
    if (iconBox && icons) iconBox.innerHTML = dark ? icons.moon : icons.sun;
  }

  function wireThemeToggle() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    updateToggleLabel();
    btn.addEventListener("click", () => {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  function wireMobileNav() {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navbarLinks");
    if (!hamburger || !navLinks) return;

    function open() {
      navLinks.classList.add("open");
      hamburger.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
    }
    function close() {
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }
    hamburger.addEventListener("click", () => {
      if (navLinks.classList.contains("open")) close(); else open();
    });
    // close on nav link click (mobile)
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        if (window.innerWidth <= 820) close();
      });
    });
    // close on outside click
    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      if (e.target.closest("#navbarLinks") || e.target.closest("#hamburger")) return;
      close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    // close menu when crossing breakpoint up to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) close();
    });
  }

  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || els.length === 0) {
      els.forEach(el => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(el => io.observe(el));
  }

  function setupSkillBars() {
    const bars = document.querySelectorAll(".skill-bar .fill[data-pct]");
    if (bars.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      bars.forEach(b => b.style.width = b.dataset.pct + "%");
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.style.width = el.dataset.pct + "%";
          io.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(b => io.observe(b));
  }

  function setYear() {
    document.querySelectorAll("[data-year]").forEach(el => {
      el.textContent = new Date().getFullYear();
    });
  }

  let initialized = false;
  function onReady() {
    if (initialized) return;
    initialized = true;
    wireThemeToggle();
    wireMobileNav();
    setupReveal();
    setupSkillBars();
    setYear();
  }

  document.addEventListener("sidebar:ready", onReady);
  // Fallback in case sidebar.js never fires the event
  if (document.readyState !== "loading") {
    setTimeout(onReady, 0);
  } else {
    document.addEventListener("DOMContentLoaded", onReady);
  }
})();
