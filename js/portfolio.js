/* =============================================================
   KAAM-J GRAPHICS: portfolio gallery
   Used on the Home, Portfolio and Services pages.
   Builds galleries from js/projects.js, then handles:
   1. Image sources (responsive sizes)
   2. Category filters (portfolio.html; ?filter=church opens on a category)
   3. "Show all" button (tutorial's "See more", made functional)
      Home shows a fixed number instead: <ul id="gallery" data-limit="6">
   4. Lightbox viewer: arrows, keyboard, swipe
   5. Design previews on the Services page
   ============================================================= */

(function () {
  "use strict";

  const PROJECTS   = window.PROJECTS || [];
  const CATEGORIES = window.CATEGORIES || {};
  const INITIAL    = 12;                       // designs shown before "Show all"

  /* ---------- 1. Image sources ----------
     Projects with `file` have three prepared sizes; the browser picks
     the smallest one that still looks sharp on the visitor's screen.  */
  const DIR = "assets/images/portfolio/";
  function imageFor(p) {
    if (p.file) {
      return {
        src: DIR + p.file + "-900.webp",
        srcset: DIR + p.file + "-480.webp 480w, " + DIR + p.file + "-900.webp 900w, " +
                DIR + p.file + ".webp " + p.width + "w",
        full: DIR + p.file + ".webp"
      };
    }
    return { src: p.image, srcset: "", full: p.image };
  }
  window.kjImageFor = imageFor;                // shared with main.js (hero showcase)

  const gallery  = document.getElementById("gallery");       // Home and Portfolio pages
  const filters  = document.getElementById("filters");       // Portfolio page only
  const moreBtn  = document.getElementById("gallery-more");  // Portfolio page only
  if (!PROJECTS.length) return;
  const LIMIT = gallery && gallery.dataset.limit ? Number(gallery.dataset.limit) : 0;

  let activeFilter = "all";
  let showAll = false;
  let visible = [];                            // projects currently shown, in order

  const arrowIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  if (gallery) {
    /* ---------- Build one gallery card ---------- */
    function card(p, i, n) {
      const img = imageFor(p);
      const li = document.createElement("li");
      li.className = "gallery-item";
      li.style.setProperty("--i", n);
      li.innerHTML =
        '<button class="work" type="button" data-index="' + i + '">' +
          '<span class="work-media">' +
            '<img src="' + img.src + '"' +
              (img.srcset ? ' srcset="' + img.srcset + '" sizes="(min-width: 960px) 30vw, (min-width: 600px) 45vw, 50vw"' : "") +
              ' width="' + p.width + '" height="' + p.height + '"' +
              ' alt="' + escapeAttr(p.title + ", " + (p.type || "design")) + '" loading="lazy" decoding="async">' +
            '<span class="work-layer" aria-hidden="true"><span>View project</span>' + arrowIcon + "</span>" +
          "</span>" +
          '<span class="work-caption">' +
            '<span class="work-type">' + escapeHTML(CATEGORIES[p.category] || p.type || "") + "</span>" +
            '<span class="work-title">' + escapeHTML(p.title) + "</span>" +
          "</span>" +
        "</button>";
      return li;
    }

    /* ---------- 2 & 3. Render with current filter / limit ---------- */
    function render() {
      const matches = PROJECTS
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => activeFilter === "all" || p.category === activeFilter);

      const shown = LIMIT ? matches.slice(0, LIMIT) : showAll ? matches : matches.slice(0, INITIAL);
      visible = (LIMIT ? shown : matches).map(({ i }) => i);   // what the viewer browses

      if (ro) ro.disconnect();                   // stop watching the old cards
      gallery.innerHTML = "";
      const frag = document.createDocumentFragment();
      shown.forEach(({ p, i }, n) => frag.appendChild(card(p, i, n % INITIAL)));
      gallery.appendChild(frag);

      layout();
      if (moreBtn) {
        moreBtn.hidden = matches.length - shown.length <= 0;
        moreBtn.textContent = "Show all " + matches.length + " designs";
      }
    }

    // Filter buttons: "All" plus every category that has at least one design
    const counts = PROJECTS.reduce((acc, p) => ((acc[p.category] = (acc[p.category] || 0) + 1), acc), {});
    const filterList = [["all", "All", PROJECTS.length]].concat(
      Object.keys(CATEGORIES).filter((k) => counts[k]).map((k) => [k, CATEGORIES[k], counts[k]])
    );
    if (filters) filters.innerHTML = filterList.map(([key, label, n]) =>
      '<button class="filter-btn" type="button" data-filter="' + key + '" aria-pressed="' + (key === "all") + '">' +
        escapeHTML(label) + "<sup>" + String(n).padStart(2, "0") + "</sup></button>"
    ).join("");

    function setFilter(key) {
      if (!filters) return;
      if (!filters.querySelector('[data-filter="' + key + '"]')) key = "all";
      if (key === activeFilter) return;
      activeFilter = key;
      showAll = false;
      filters.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
      render();
    }

    if (filters) filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (btn) setFilter(btn.dataset.filter);
    });

    // Append the remaining designs (already-visible ones stay put, no flicker)
    if (moreBtn) moreBtn.addEventListener("click", () => {
      showAll = true;
      const firstNew = gallery.children.length;
      const frag = document.createDocumentFragment();
      visible.slice(firstNew).forEach((i, n) => frag.appendChild(card(PROJECTS[i], i, n)));
      gallery.appendChild(frag);
      layout();
      moreBtn.hidden = true;
      const target = gallery.children[firstNew];
      if (target) target.querySelector(".work").focus({ preventScroll: true });
    });

    /* Masonry sizing: each card spans enough 4px grid rows to fit its
       image + caption. Recalculated whenever a card changes size.      */
    const ROW = 4;
    function sizeItem(li) {
      const inner = li.firstElementChild;
      const gapY = parseFloat(getComputedStyle(gallery).getPropertyValue("--gap-y")) * 16 || 24;
      li.style.setProperty("--span", Math.ceil((inner.getBoundingClientRect().height + gapY) / ROW));
    }
    const ro = "ResizeObserver" in window
      ? new ResizeObserver((entries) => entries.forEach((e) => sizeItem(e.target.parentElement)))
      : null;
    function layout() {
      [...gallery.children].forEach((li) => {
        sizeItem(li);
        if (ro) ro.observe(li.firstElementChild);
      });
    }
    window.addEventListener("resize", layout);

    // "See examples" links on the Services page arrive as portfolio.html?filter=church
    const wanted = new URLSearchParams(window.location.search).get("filter");
    if (wanted && filters && filters.querySelector('[data-filter="' + wanted + '"]')) setFilter(wanted);
    else render();
  }


  /* ---------- 4. Lightbox viewer ---------- */
  const lb      = document.getElementById("lightbox");
  if (!lb) return;                             // every page that shows designs includes the viewer
  const lbImg   = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbMeta  = document.getElementById("lb-meta");
  const lbDesc  = document.getElementById("lb-desc");
  const lbCount = document.getElementById("lb-count");
  let pos = 0;                                 // position inside `viewList`
  let viewList = [];                           // designs the viewer browses through
  let opener = null;

  function show(newPos) {
    pos = (newPos + viewList.length) % viewList.length;  // wraps around
    const p = PROJECTS[viewList[pos]];
    const img = imageFor(p);

    lbImg.classList.add("is-loading");
    lbImg.onload = () => lbImg.classList.remove("is-loading");
    lbImg.width = p.width;
    lbImg.height = p.height;
    lbImg.src = img.full;
    lbImg.alt = p.title;

    lbTitle.textContent = p.title;
    lbMeta.textContent = p.type || CATEGORIES[p.category] || "";
    lbDesc.textContent = p.description || "";
    lbDesc.hidden = !p.description;
    lbCount.textContent = String(pos + 1).padStart(2, "0") + " / " + String(viewList.length).padStart(2, "0");

    // Preload neighbours so next/previous feel instant
    [pos + 1, pos - 1].forEach((k) => {
      const n = PROJECTS[viewList[(k + viewList.length) % viewList.length]];
      new Image().src = imageFor(n).full;
    });
  }

  // list = which designs the viewer can browse (default: the gallery's current filter)
  function open(projectIndex, trigger, list) {
    opener = trigger;
    viewList = (list || visible).slice();
    show(Math.max(0, viewList.indexOf(projectIndex)));
    if (typeof lb.showModal === "function") lb.showModal();
    else lb.setAttribute("open", "");
    document.body.classList.add("nav-open");   // lock page scroll
  }

  function close() {
    if (lb.open) lb.close();
  }

  lb.addEventListener("close", () => {
    document.body.classList.remove("nav-open");
    if (opener) opener.focus({ preventScroll: true });
  });

  if (gallery) gallery.addEventListener("click", (e) => {
    const btn = e.target.closest(".work");
    if (btn) open(Number(btn.dataset.index), btn);
  });

  document.getElementById("lb-prev").addEventListener("click", () => show(pos - 1));
  document.getElementById("lb-next").addEventListener("click", () => show(pos + 1));
  document.getElementById("lb-close").addEventListener("click", close);

  // Click on the dark area around the image closes the viewer
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-stage")) close(); });

  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); show(pos + 1); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); show(pos - 1); }
  });

  // Swipe left / right on touch screens
  let startX = null, startY = 0;
  lb.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(pos + (dx < 0 ? 1 : -1));
    startX = null;
  });


  /* ---------- 5. Design previews (pricing tiers and service cards) ----------
     Fills each [data-previews="file,file,..."] strip with thumbnails; clicking
     one opens the viewer on that strip's designs. Thumbnails share one height
     and keep their true shape (no cropping). data-basis (optional) pads shorter
     sets with empty space so strips in different cards line up exactly.
     On phones, each strip shows its first design only.                       */
  document.querySelectorAll("[data-previews]").forEach((strip) => {
    const list = strip.dataset.previews.split(",")
      .map((f) => PROJECTS.findIndex((p) => p.file === f.trim()))
      .filter((i) => i >= 0);
    if (!list.length) return;
    const ratios = list.map((i) => PROJECTS[i].width / PROJECTS[i].height);
    const basis = parseFloat(strip.dataset.basis) || 0;
    const columnsFor = (rs, total) => {
      const cols = rs.map((r) => r.toFixed(3) + "fr");
      if (total) {
        // Always four columns (so every strip has the same gaps); empty ones take the slack
        const sum = rs.reduce((a, b) => a + b, 0);
        const fillers = Math.max(1, 4 - rs.length);
        const each = Math.max(0, total - sum) / fillers;
        for (let k = 0; k < fillers; k++) cols.push(each.toFixed(3) + "fr");
      }
      return cols.join(" ");
    };
    strip.style.setProperty("--cols", columnsFor(ratios, basis));
    // Phones show only the first design of each strip, larger (see style.css);
    // tapping it opens the viewer, which still steps through all of them.
    strip.style.setProperty("--cols-phone", columnsFor(ratios.slice(0, 1), 1.6));
    list.forEach((i) => {
      const p = PROJECTS[i];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tier-thumb";
      btn.setAttribute("aria-label", "View " + p.title);
      btn.innerHTML = '<img src="' + imageFor(p).src.replace("-900.webp", "-480.webp") + '" alt="" ' +
        'width="' + p.width + '" height="' + p.height + '" loading="lazy" decoding="async">';
      btn.addEventListener("click", () => open(i, btn, list));
      strip.appendChild(btn);
    });
  });


  /* ---------- helpers ---------- */
  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function escapeAttr(s) { return escapeHTML(s); }
})();
