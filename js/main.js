/* =============================================================
   KAAM-J GRAPHICS: site behaviour
   1. Footer year
   2. Header background on scroll
   3. Mobile menu (open / close / keyboard)
   4. Current page in the menu (set in the HTML)
   5. Hero showcase (featured designs or placeholders)
   6. About tabs
   7. Enquiry form (WhatsApp / email)
   8. Photo collage (deal-in, photo swaps, tilt)
   9. Scroll reveal
   10. Christmas snow (Home hero, December to 6 January)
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


  /* ---------- 4. Active nav link ----------
     Each page marks its own menu item in the HTML with aria-current="page",
     so this works even without JavaScript. Nothing to do here.            */


  /* ---------- 5. Hero showcase ----------
     Uses designs marked featured: true in js/projects.js.
     Two slowly drifting columns, on every screen size (items duplicated
     so the loop is seamless).                                           */
  const showcase = document.getElementById("hero-showcase");
  if (showcase) {
    const featured = (window.PROJECTS || []).filter((p) => p.featured);

    // Placeholder shapes (common flyer / social / poster ratios)
    const placeholders = ["4 / 5", "1 / 1", "1 / 1.414", "4 / 5", "9 / 16", "1 / 1"];

    const makeImg = (p, eager, sizes) => {
      const img = document.createElement("img");
      const sources = window.kjImageFor ? window.kjImageFor(p) : { src: p.image };
      img.src = sources.src;
      if (sources.srcset) {
        img.srcset = sources.srcset;
        img.sizes = sizes;
      }
      img.alt = p.title;
      img.width = p.width;
      img.height = p.height;
      img.loading = eager ? "eager" : "lazy";
      img.decoding = "async";
      return img;
    };

    const makeItem = (p, i) => {
      const fig = document.createElement("figure");
      if (p) {
        fig.className = "showcase-item";
        fig.appendChild(makeImg(p, i < 2, "(min-width: 960px) 20vw, 45vw"));
      } else {
        fig.className = "showcase-placeholder";
        fig.style.aspectRatio = placeholders[i % placeholders.length];
        fig.setAttribute("aria-hidden", "true");
        fig.innerHTML = "<span>Your design</span><span>" + placeholders[i % placeholders.length].replace(/ /g, "") + "</span>";
      }
      return fig;
    };

    const buildColumns = () => {
      const items = featured.length ? featured : placeholders.map(() => null);
      [0, 1].forEach((c) => {
        const col = document.createElement("div");
        col.className = "showcase-col";
        col.dataset.col = c;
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
        showcase.appendChild(col);
      });
    };

    buildColumns();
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

  /* ---------- 8. Photo collage ----------
     - Photos are "dealt" onto the page when the collage scrolls into view.
     - Every few seconds one frame swaps to another photo behind a red wipe.
     - On a computer, a photo tilts toward the mouse.
     Swaps pause while the mouse is over the collage, while it is off screen,
     and when the visitor prefers reduced motion.
     To add a photo: save it in assets/images/profile/ (name.webp at 900px wide
     and name-480.webp at 480px), then add a line below. "focus" is where the
     face is, as fractions of the photo's width and height (0.5 = middle).   */
  const PHOTOS = [
    { file: "michael-stairs",      focus: [0.40, 0.40], alt: "Michael smiling by a staircase, in a beige polo with a lanyard and a bag on one shoulder" },
    { file: "michael-steps",       focus: [0.48, 0.33], alt: "Michael sitting on concrete steps, smiling" },
    { file: "michael-hackathon",   focus: [0.48, 0.35], alt: "Michael in a SecureAI Hackathon T-shirt in a sunny corridor" },
    { file: "michael-campus",      focus: [0.43, 0.33], alt: "Michael standing outdoors on campus in a white jersey" },
    { file: "michael-thumbs-up",   focus: [0.58, 0.29], alt: "Michael giving a thumbs up in a bright patterned shirt" },
    { file: "michael-lab",         focus: [0.43, 0.57], alt: "Michael standing in front of the KNUST Multipurpose Laboratory building" },
    { file: "michael-pensa",       focus: [0.43, 0.29], alt: "Michael smiling with hands clasped, in a bright patterned shirt" },
    { file: "michael-pensa-side",  focus: [0.39, 0.17], alt: "Michael looking off to the side, in a bright patterned shirt" },
    { file: "michael-pensa-smile", focus: [0.47, 0.14], alt: "Michael standing on a stone platform, in a bright patterned shirt" },
  ];
  const collage = document.querySelector(".collage");
  if (collage) {
    const DIR = "assets/images/profile/";
    const grid = collage.querySelector(".collage-grid");
    const tiles = [...grid.querySelectorAll(".ph")];
    const byFile = Object.fromEntries(PHOTOS.map((p) => [p.file, p]));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionOn = document.documentElement.classList.contains("motion");

    // Frame each photo so the face sits about 40% down the tile, whatever its shape
    const place = (img) => {
      const photo = byFile[img.dataset.photo];
      const w = img.parentElement.clientWidth, h = img.parentElement.clientHeight;
      if (!photo || !w || !h) return;
      const scale = Math.max(w / 3, h / 4);              // all photos are 3:4
      const dw = 3 * scale, dh = 4 * scale;
      const fit = (v, min) => Math.min(0, Math.max(min, v));
      const x = fit(w / 2 - photo.focus[0] * dw, w - dw);
      const y = fit(h * 0.4 - photo.focus[1] * dh, h - dh);
      img.style.objectPosition = x.toFixed(1) + "px " + y.toFixed(1) + "px";
    };
    tiles.forEach((tile) => {
      const img = tile.querySelector("img");
      const m = img.getAttribute("src").match(/([\w-]+?)(?:-480)?\.webp$/);
      tile.dataset.photo = img.dataset.photo = m ? m[1] : "";
    });
    const placeAll = () => grid.querySelectorAll("img").forEach(place);
    placeAll();
    if ("ResizeObserver" in window) new ResizeObserver(placeAll).observe(grid);

    // Photos waiting their turn (not currently on screen)
    const queue = PHOTOS.map((p) => p.file).filter((f) => !tiles.some((t) => t.dataset.photo === f));
    const order = [2, 4, 1, 3, 0];                        // which frame changes next
    let step = 0, busy = false, hovering = false, onScreen = false;

    async function swap(tile, photo) {
      busy = true;
      const old = tile.querySelector("img");
      const img = new Image();
      img.srcset = DIR + photo.file + "-480.webp 480w, " + DIR + photo.file + ".webp 900w";
      img.sizes = old.sizes;
      img.src = DIR + photo.file + "-480.webp";
      img.alt = photo.alt;
      img.width = 900; img.height = 1200;
      img.className = "ph-next";
      img.dataset.photo = photo.file;
      try { await img.decode(); } catch (e) { /* show it anyway */ }
      tile.appendChild(img);
      place(img);

      const vertical = Math.random() < 0.5;
      const wipe = document.createElement("span");
      wipe.className = "ph-wipe " + (vertical ? "is-y" : "is-x");
      tile.appendChild(wipe);
      const w = tile.clientWidth, h = tile.clientHeight;
      const timing = { duration: 1100, easing: "cubic-bezier(0.77, 0, 0.18, 1)" };

      const reveal = img.animate([
        { clipPath: vertical ? "inset(100% 0 0 0)" : "inset(0 100% 0 0)", transform: "scale(1.15)" },
        { clipPath: "inset(0 0 0 0)", transform: "scale(1)" },
      ], timing);
      wipe.animate(vertical
        ? [{ transform: "translateY(0)" }, { transform: "translateY(" + (-h) + "px)" }]
        : [{ transform: "translateX(-6px)" }, { transform: "translateX(" + w + "px)" }], timing);
      old.animate([
        { transform: "scale(1)", filter: "brightness(1)" },
        { transform: "scale(1.08)", filter: "brightness(0.55)" },
      ], timing);

      try { await reveal.finished; } catch (e) { /* cancelled */ }
      old.remove();
      wipe.remove();
      img.className = "";
      queue.push(tile.dataset.photo);
      tile.dataset.photo = photo.file;
      busy = false;
    }

    if (motionOn) {
      setInterval(() => {
        if (busy || hovering || !onScreen || document.hidden || reduce.matches || !queue.length) return;
        if (!collage.classList.contains("is-settled")) return;
        swap(tiles[order[step++ % order.length]], byFile[queue.shift()]);
      }, 3400);

      // Deal the photos in when the collage first appears; track whether it's on screen
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            onScreen = entry.isIntersecting;
            if (onScreen && !collage.classList.contains("is-dealt")) {
              collage.classList.add("is-dealt");
              setTimeout(() => collage.classList.add("is-settled"), 1800);
            }
          });
        }, { threshold: 0.2 }).observe(collage);
      } else {
        collage.classList.add("is-dealt", "is-settled");
        onScreen = true;
      }

      // Tilt toward the mouse (computers only)
      grid.addEventListener("pointerenter", () => { hovering = true; });
      grid.addEventListener("pointerleave", () => { hovering = false; });
      tiles.forEach((tile) => {
        tile.addEventListener("pointermove", (e) => {
          if (!finePointer.matches || reduce.matches || !collage.classList.contains("is-settled")) return;
          const r = tile.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          tile.style.transform = "perspective(800px) rotateY(" + (px * 10).toFixed(2) + "deg) rotateX(" + (-py * 10).toFixed(2) + "deg) scale(1.02)";
        });
        tile.addEventListener("pointerleave", () => { tile.style.transform = ""; });
      });
    }
  }


  /* ---------- 9. Scroll reveal ----------
     Sections fade up as they enter the screen, in a quick cascade.
     Off when the visitor prefers reduced motion (no "motion" class).  */
  if (document.documentElement.classList.contains("motion") && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll([
      ".section-label", ".section-title", ".section-intro", ".initial",
      ".about-body > *", "#filters", "#gallery",
      ".service", ".process-title", ".process-steps li", ".tier", ".notes > div", ".pricing-cta",
      ".contact-lead", ".contact-list li", ".contact-place", ".enquiry", ".footer-top > *",
    ].join(","));
    targets.forEach((el) => el.setAttribute("data-reveal", ""));

    const revealer = new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        revealer.unobserve(el);
        const delay = Math.min(i++, 6) * 90;
        el.style.setProperty("--rd", delay + "ms");
        el.classList.add("is-revealed");
        // Hand the element back to its own styles once it has arrived
        setTimeout(() => {
          el.removeAttribute("data-reveal");
          el.classList.remove("is-revealed");
          el.style.removeProperty("--rd");
        }, 1100 + delay);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    targets.forEach((el) => revealer.observe(el));
  }


  /* ---------- 10. Christmas snow ----------
     While the "festive" class is on (1 December to 6 January, see <head>),
     small squares, the shape of the blue square in the logo, drift down
     behind the Home hero: mostly off-white, a few red and blue.
     Off for reduced motion; pauses when the hero is off screen or the
     tab is hidden.                                                      */
  const root = document.documentElement;
  const hero = document.querySelector(".hero");
  if (hero && root.classList.contains("festive") && root.classList.contains("motion") &&
      "IntersectionObserver" in window && "ResizeObserver" in window) {
    const canvas = document.createElement("canvas");
    canvas.className = "hero-snow";
    canvas.setAttribute("aria-hidden", "true");
    hero.prepend(canvas);
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, last = 0, running = false, onScreen = true;
    const flakes = [];

    const makeFlake = (fromTop) => {
      const pick = Math.random();
      const brand = pick < 0.07 ? "#3b4dff" : pick < 0.17 ? "#fe100e" : "";
      return {
        x: Math.random() * w,
        y: fromTop ? -12 - Math.random() * 60 : Math.random() * h,
        size: 1.5 + Math.random() * 3.5,
        speed: 14 + Math.random() * 30,          // pixels per second
        sway: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 1.2,
        colour: brand || "#f2efe9",
        alpha: brand ? 0.9 : 0.3 + Math.random() * 0.5,
      };
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(50, Math.round((w * h) / 22000));
      while (flakes.length < count) flakes.push(makeFlake(false));
      flakes.length = count;
    };

    const frame = (time) => {
      if (!running) return;
      const dt = Math.min(0.05, (time - (last || time)) / 1000);
      last = time;
      ctx.clearRect(0, 0, w, h);
      flakes.forEach((f) => {
        f.y += f.speed * dt;
        f.phase += dt * 0.8;
        f.angle += f.spin * dt;
        if (f.y > h + 12) Object.assign(f, makeFlake(true));
        ctx.save();
        ctx.translate(f.x + Math.sin(f.phase) * f.sway, f.y);
        ctx.rotate(f.angle);
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.colour;
        ctx.fillRect(-f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      });
      window.requestAnimationFrame(frame);
    };

    const update = () => {
      const want = onScreen && !document.hidden;
      if (want && !running) { running = true; last = 0; window.requestAnimationFrame(frame); }
      else if (!want) running = false;
    };

    resize();
    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }).observe(hero);
    document.addEventListener("visibilitychange", update);
    update();
  }

})();
