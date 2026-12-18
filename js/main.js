/* =============================================================
   KAAM-J GRAPHICS: site behaviour
   1. Footer year
   2. Header background on scroll
   3. Mobile menu (open / close / keyboard)
   4. Highlight the nav link for the section in view
   5. Hero showcase (featured designs or placeholders)
   6. About tabs
   7. Enquiry form (WhatsApp / email)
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
  /* ---------- 7. Enquiry form ----------
     No server needed: the form checks the fields, then opens WhatsApp
     (or the visitor's email app) with the brief written out, ready to
     send. Nothing leaves the visitor's device until they tap Send there.
     To change the number or email address, edit the two lines below.   */
  const WHATSAPP = "233534701148";            // Ghana code 233 + number without the first 0
  const EMAIL    = "akpahmichael145@gmail.com";

  const form = document.getElementById("enquiry");
  if (form) {
    const el = (id) => document.getElementById(id);
    const required = ["f-name", "f-type", "f-brief"];
    const dateInput = el("f-date");

    // Deadlines can't be in the past (local date, not UTC)
    const now = new Date();
    dateInput.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

    const setError = (id, show) => {
      el(id).setAttribute("aria-invalid", String(show));
      el(id + "-err").hidden = !show;
      if (show) el(id).setAttribute("aria-describedby", id + "-err");
      else el(id).removeAttribute("aria-describedby");
    };
    required.forEach((id) => el(id).addEventListener("input", () => {
      if (el(id).value.trim()) setError(id, false);
    }));
    el("f-type").addEventListener("change", () => { if (el("f-type").value) setError("f-type", false); });

    const niceDate = (value) => {
      if (!value) return "";
      const [y, m, d] = value.split("-").map(Number);
      return new Date(y, m - 1, d).toLocaleDateString("en-GB",
        { weekday: "short", day: "numeric", month: "long", year: "numeric" });
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      required.forEach((id) => {
        const bad = !el(id).value.trim();
        setError(id, bad);
        if (bad && !firstBad) firstBad = el(id);
      });
      if (firstBad) { firstBad.focus(); return; }

      const name   = el("f-name").value.trim();
      const type   = el("f-type").value;
      const date   = niceDate(dateInput.value);
      const urgent = el("f-urgent").checked;
      const brief  = el("f-brief").value.trim();

      const lines = [
        "Hello KAAM-J GRAPHICS, I'd like to start a project.",
        "",
        "Name: " + name,
        "Design type: " + type,
      ];
      if (date) lines.push("Needed by: " + date);
      if (urgent) lines.push("Urgent: yes, within 24 hours");
      lines.push("", "Brief:", brief, "", "(Sent from the KAAM-J GRAPHICS website)");
      const text = lines.join("\n");

      const via = e.submitter && e.submitter.dataset.send === "email" ? "email" : "whatsapp";
      if (via === "email") {
        const subject = "Project enquiry: " + type + " (" + name + ")";
        window.location.href = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      } else {
        window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      }
    });
  }

})();
