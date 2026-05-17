/* ===========================================================
   Renderer – builds the fixed top navbar AND the left sidebar.
   Targets: <nav id="navbar"> and <aside id="sidebar">
   =========================================================== */

(function () {
  const PROFILE = {
    name: "Md. Ruhul Kuddus",
    initials: "RK",
    role: "Full-Stack Software Engineer",
    company: "DSi (DS Innovators)",
    location: "Dhaka, Bangladesh",
    tagline: "Builds with Laravel, Spring Boot & React.",
    statusText: "Currently at DSi · Open to opportunities",
    email: "ruhulkuddus.cse@gmail.com",
    github: "https://github.com/mdruhulkuddus",
    linkedin: "https://linkedin.com/in/mdruhulkuddus",
  };

  const NAV = [
    { href: "index.html",          label: "Home" },
    { href: "about.html",          label: "About" },
    { href: "experience.html",     label: "Experience" },
    { href: "projects.html",       label: "Projects" },
    { href: "skills.html",         label: "Skills" },
    { href: "education.html",      label: "Education" },
    { href: "certifications.html", label: "Certifications" },
    { href: "achievements.html",   label: "Achievements" },
    { href: "cv.html",             label: "CV" },
    { href: "contact.html",        label: "Contact" },
  ];

  const ICONS = {
    pin: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.66 5.58.66 11.86c0 5.02 3.25 9.27 7.76 10.77.57.1.78-.25.78-.55v-1.94c-3.16.69-3.82-1.36-3.82-1.36-.51-1.31-1.26-1.66-1.26-1.66-1.03-.71.08-.7.08-.7 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.95.1-.74.4-1.24.72-1.53-2.52-.29-5.17-1.26-5.17-5.61 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3.01 0 0 .96-.31 3.13 1.16a10.8 10.8 0 0 1 5.7 0c2.17-1.47 3.13-1.16 3.13-1.16.62 1.57.23 2.72.11 3.01.73.79 1.17 1.8 1.17 3.04 0 4.36-2.65 5.31-5.18 5.6.41.35.78 1.04.78 2.1v3.11c0 .3.21.66.79.55 4.5-1.5 7.75-5.75 7.75-10.77C23.34 5.58 18.27.5 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.86 3.38-1.86 3.61 0 4.28 2.38 4.28 5.47v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  };

  function currentPage() {
    let path = window.location.pathname.split("/").pop();
    if (!path || path === "" || path === "/") return "index.html";
    return path;
  }

  function buildNavbar() {
    const active = currentPage();
    const links = NAV.map(n => {
      const cls = n.href === active ? "active" : "";
      return `<a href="${n.href}" class="${cls}">${n.label}</a>`;
    }).join("");

    return `
      <div class="navbar-inner">
        <a href="index.html" class="navbar-brand">${PROFILE.name}<span class="accent">.dev</span></a>
        <div class="navbar-right">
          <div class="navbar-links" id="navbarLinks">${links}</div>
          <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
            <span class="theme-toggle-icon">${ICONS.moon}</span>
            <span class="theme-toggle-label">Dark mode</span>
          </button>
          <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">${ICONS.menu}</button>
        </div>
      </div>
    `;
  }

  function buildSidebar() {
    return `
      <div class="profile">
        <div class="avatar" aria-label="Profile photo">
          <span class="avatar-initials">${PROFILE.initials}</span>
          <img class="avatar-img" src="assets/img/profile-image.JPG" alt="${PROFILE.name}" onerror="this.remove();">
        </div>
        <div class="profile-name">${PROFILE.name}</div>
        <div class="profile-role">${PROFILE.role}</div>
        <div class="profile-meta">
          <div class="row">${ICONS.briefcase}<span>${PROFILE.company}</span></div>
          <div class="row">${ICONS.pin}<span>${PROFILE.location}</span></div>
        </div>
        <div class="tagline">"${PROFILE.tagline}"</div>
        <div class="status"><span class="dot"></span>${PROFILE.statusText}</div>
        <div class="socials">
          <a href="${PROFILE.github}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">${ICONS.github}</a>
          <a href="${PROFILE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">${ICONS.linkedin}</a>
          <a href="mailto:${PROFILE.email}" aria-label="Email" title="Email">${ICONS.mail}</a>
        </div>
      </div>
    `;
  }

  function init() {
    const nav = document.getElementById("navbar");
    if (nav) nav.innerHTML = buildNavbar();
    const sb = document.getElementById("sidebar");
    if (sb) sb.innerHTML = buildSidebar();
    window.__SITE__ = { PROFILE, NAV, ICONS };
    document.dispatchEvent(new CustomEvent("sidebar:ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
