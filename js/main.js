/* Navigator International — site scripts (no dependencies) */
(function () {
  "use strict";

  /* ---------- Desktop mega menu: show description of hovered item ---------- */
  document.querySelectorAll(".mega").forEach(function (panel) {
    var items = panel.querySelectorAll(".mega__list li");
    var desc = panel.querySelector(".mega__desc p");
    function activate(li) {
      items.forEach(function (el) { el.classList.toggle("is-active", el === li); });
      desc.textContent = li.getAttribute("data-desc");
    }
    items.forEach(function (li) {
      li.addEventListener("mouseenter", function () { activate(li); });
      li.addEventListener("focusin", function () { activate(li); });
    });
    // Reset to first item each time the menu closes
    panel.parentElement.addEventListener("mouseleave", function () { if (items[0]) activate(items[0]); });
  });

  /* ---------- Mobile drawer ---------- */
  var drawer = document.getElementById("mobile-drawer");
  var openBtn = document.querySelector(".menu-btn");
  if (drawer && openBtn) {
    var closeBtn = drawer.querySelector(".drawer-close");
    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      document.body.classList.toggle("no-scroll", open);
      openBtn.setAttribute("aria-expanded", String(open));
      if (open) closeBtn.focus(); else openBtn.focus();
    }
    openBtn.addEventListener("click", function () { setOpen(true); });
    closeBtn.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });
    drawer.querySelectorAll(".mobile-group__toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.parentElement;
        var wasOpen = group.classList.contains("is-open");
        drawer.querySelectorAll(".mobile-group").forEach(function (g) {
          g.classList.remove("is-open");
          g.querySelector(".mobile-group__toggle").setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          group.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- Carousels (home hero card + reviews) ----------
     Add more elements with [data-slide] inside a [data-carousel] to get more slides. */
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var slides = root.querySelectorAll("[data-slide]");
    var i = 0;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) { s.classList.toggle("is-active", idx === i); });
    }
    var prev = root.querySelector(".carousel__arrow.prev");
    var next = root.querySelector(".carousel__arrow.next");
    if (prev) prev.addEventListener("click", function () { show(i - 1); });
    if (next) next.addEventListener("click", function () { show(i + 1); });
    show(0);
  });

  /* ---------- About page: office map ---------- */
  var footprint = document.querySelector("[data-footprint]");
  if (footprint) {
    var markers = footprint.querySelectorAll(".map-marker");
    var offices = footprint.querySelectorAll(".office-btn");
    function select(n) {
      markers.forEach(function (m, idx) { m.classList.toggle("is-active", idx === n); });
      offices.forEach(function (o, idx) {
        o.classList.toggle("is-active", idx === n);
        o.setAttribute("aria-pressed", String(idx === n));
      });
    }
    markers.forEach(function (m, idx) { m.addEventListener("click", function () { select(idx); }); });
    offices.forEach(function (o, idx) { o.addEventListener("click", function () { select(idx); }); });
    select(0);
  }

  /* ---------- Contact form (front-end only) ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      // TODO: connect to a form handler (e.g. Jotform, Formspree, or your own endpoint).
      e.preventDefault();
      form.hidden = true;
      document.getElementById("form-success").hidden = false;
    });
  }

  /* ---------- Hill AFB gallery: auto-scroll + lightbox ---------- */
  var gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    var track = gallery.querySelector(".gallery__track");
    var original = Array.prototype.slice.call(track.children);
    var count = original.length;
    // Duplicate the items so the scroll can loop seamlessly
    original.forEach(function (node) {
      var clone = node.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.tabIndex = -1;
      track.appendChild(clone);
    });

    var lightbox = document.getElementById("lightbox");
    var lbImg = lightbox.querySelector("img");
    var lbCap = lightbox.querySelector(".lb-caption");
    var lbCount = lightbox.querySelector(".lb-count");
    var current = null;
    var paused = false;
    var SPEED = 30; // px per second
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gallery.addEventListener("mouseenter", function () { paused = true; });
    gallery.addEventListener("mouseleave", function () { paused = false; });
    gallery.addEventListener("focusin", function () { paused = true; });
    gallery.addEventListener("focusout", function () { paused = false; });

    var last = performance.now();
    var pos = 0;
    function tick(now) {
      var dt = (now - last) / 1000;
      last = now;
      if (!paused && current === null && !reduceMotion) {
        var half = track.scrollWidth / 2;
        pos += SPEED * dt;
        if (pos >= half) pos -= half;
        track.scrollLeft = pos;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    function openAt(n) {
      current = (n + count) % count;
      var img = original[current].querySelector("img");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt;
      lbCount.textContent = "(" + (current + 1) + " / " + count + ")";
      lightbox.classList.add("is-open");
      document.body.classList.add("no-scroll");
    }
    function close() {
      current = null;
      lightbox.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
    }

    Array.prototype.forEach.call(track.children, function (fig, idx) {
      fig.addEventListener("click", function () { openAt(idx % count); });
      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(idx % count); }
      });
    });
    lightbox.addEventListener("click", close);
    lightbox.querySelector("figure").addEventListener("click", function (e) { e.stopPropagation(); });
    lightbox.querySelector(".lightbox__close").addEventListener("click", function (e) { e.stopPropagation(); close(); });
    lightbox.querySelector(".lightbox__prev").addEventListener("click", function (e) { e.stopPropagation(); openAt(current - 1); });
    lightbox.querySelector(".lightbox__next").addEventListener("click", function (e) { e.stopPropagation(); openAt(current + 1); });
    document.addEventListener("keydown", function (e) {
      if (current === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") openAt(current + 1);
      if (e.key === "ArrowLeft") openAt(current - 1);
    });
  }
})();
