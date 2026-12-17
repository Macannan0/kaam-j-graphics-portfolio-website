/* =============================================================
   KAAM-J GRAPHICS: site behaviour
   1. Footer year
   2. Header background on scroll
   3. Mobile menu (open / close / keyboard)
   4. Highlight the nav link for the section in view
   5. Hero showcase (featured designs or placeholders)
   6. About tabs
   ============================================================= */

(function () {
  "use strict";

  /* ---------- 1. Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ---------- 2. Header background on scroll ---------- */
  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });


  /* ---------- 3. Mobile menu ----------
     Tutorial used openmenu()/closemenu() with inline onclick.
     Here: one toggle button, ARIA state for screen readers,
     closes on link click, backdrop click, or Escape key.      */
  const toggle   = document.getElementById("menu-toggle");
  const nav      = document.getElementById("site-nav");
  const backdrop = document.getElementById("nav-backdrop");
  const desktop  = window.matchMedia("(min-width: 960px)");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    backdrop.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) nav.querySelector("a").focus({ preventScroll: true });
  }

  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  backdrop.addEventListener("click", () => setMenu(false));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  // If the window is widened to desktop while the menu is open, reset it
  desktop.addEventListener("change", (e) => { if (e.matches) setMenu(false); });


  /* ---------- 4. Active nav link ---------- */
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    }, { rootMargin: "-45% 0px -50% 0px" });   // a section counts as "current" near mid-screen
    sections.forEach((s) => observer.observe(s));
  }


  /* ---------- 5. Hero showcase ----------
     Uses designs marked featured: true in js/projects.js.
     Items are split across two columns and duplicated so the
     drifting animation loops seamlessly.                      */
  const showcase = document.getElementById("hero-showcase");
  if (showcase) {
    const featured = (window.PROJECTS || []).filter((p) => p.featured);
    const cols = [...showcase.querySelectorAll(".showcase-col")];

    // Placeholder shapes (common flyer / social / poster ratios)
    const placeholders = ["4 / 5", "1 / 1", "1 / 1.414", "4 / 5", "9 / 16", "1 / 1"];

    const makeItem = (p, i) => {
      const fig = document.createElement("figure");
      if (p) {
        fig.className = "showcase-item";
        const img = document.createElement("img");
        const sources = window.kjImageFor ? window.kjImageFor(p) : { src: p.image };
        img.src = sources.src;
        if (sources.srcset) {
          img.srcset = sources.srcset;
          img.sizes = "(min-width: 960px) 20vw, 45vw";
        }
        img.alt = p.title;
        img.width = p.width;
        img.height = p.height;
        img.loading = i < 2 ? "eager" : "lazy";
        img.decoding = "async";
        fig.appendChild(img);
      } else {
        fig.className = "showcase-placeholder";
        fig.style.aspectRatio = placeholders[i % placeholders.length];
        fig.setAttribute("aria-hidden", "true");
        fig.innerHTML = "<span>Your design</span><span>" + placeholders[i % placeholders.length].replace(/ /g, "") + "</span>";
      }
      return fig;
    };

    const items = featured.length ? featured : placeholders.map(() => null);
    cols.forEach((col, c) => {
      const track = document.createElement("div");
      track.className = "showcase-track";
      const colItems = items.filter((_, i) => i % 2 === c);
      // Render twice for a seamless loop; second copy hidden from screen readers
      [0, 1].forEach((copy) => {
        colItems.forEach((p, i) => {
          const el = makeItem(p, i * 2 + c);
          if (copy) el.setAttribute("aria-hidden", "true");
          track.appendChild(el);
        });
      });
      col.appendChild(track);
    });
  }

  /* ---------- 6. About tabs ----------
     Tutorial used opentab() with inline onclick. Here: proper ARIA
     tabs, with Left/Right/Home/End keys moving between tabs.        */
  const tabs = [...document.querySelectorAll('.tab[role="tab"]')];
  function selectTab(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      selectTab(tabs[(next + tabs.length) % tabs.length], true);
    });
  });
})();
