/* =========================================================================
   O'ZAIT — main.js
   Vanilla JS, no dependencies.
   Handles: data binding from js/data.js, sticky header, mobile nav,
   scroll reveal, stat counters, quality tabs, lot-code trace lookup,
   newsletter, placeholder links.
   ========================================================================= */
(() => {
  "use strict";

  /* -----------------------------------------------------------------------
     Helpers
     ----------------------------------------------------------------------- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

  const escapeRegExp = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  /* -----------------------------------------------------------------------
     Data access (js/data.js must be loaded first)
     ----------------------------------------------------------------------- */
  const DATA = (typeof window !== "undefined" && window.OZ_DATA) || {};

  /** Look up a value from OZ_DATA, with a safe fallback. */
  const data = (key, fallback) => {
    if (!DATA || DATA[key] == null) return fallback;
    return DATA[key];
  };

  /** Lot-code prefix ("OZ" by default). */
  const lotPrefix = () => String(data("lotCodePrefix", "OZ"));

  /** Deterministic demo lot code used in the trace panel. */
  const demoLotCode = () => `${lotPrefix()}-SR-G014-261018-T03-L1`;

  /* -----------------------------------------------------------------------
     Toast — lightweight inline feedback for placeholder links
     ----------------------------------------------------------------------- */
  let toastEl = null;
  let toastTimer = 0;

  function toast(message, duration = 3200) {
    if (!toastEl) {
      const style = document.createElement("style");
      style.textContent = `
        .oz-toast {
          position: fixed;
          left: 50%;
          bottom: 24px;
          transform: translate(-50%, 14px);
          z-index: 9500;
          max-width: calc(100vw - 32px);
          background: #1b2415;
          color: #f2ecdd;
          font: 500 13px/1.45 "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          letter-spacing: .01em;
          padding: 12px 20px;
          border-radius: 999px;
          border: 1px solid rgba(201, 164, 92, .45);
          box-shadow: 0 22px 50px -24px rgba(0, 0, 0, .7);
          opacity: 0;
          pointer-events: none;
          transition: opacity .35s ease, transform .35s ease;
        }
        .oz-toast.is-visible {
          opacity: 1;
          transform: translate(-50%, 0);
        }
        @media (prefers-reduced-motion: reduce) {
          .oz-toast { transition: none; }
        }
      `;
      document.head.appendChild(style);

      toastEl = document.createElement("div");
      toastEl.className = "oz-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }

    toastEl.textContent = message;

    if (!toastEl.classList.contains("is-visible")) {
      // Force a reflow so the transition plays on first show.
      void toastEl.offsetWidth;
      toastEl.classList.add("is-visible");
    }

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), duration);
  }

  /* -----------------------------------------------------------------------
     Data binding — populate every [data-oz="…"] from js/data.js
     ----------------------------------------------------------------------- */
  function initDataBindings() {
    if (!DATA) return;

    $$("[data-oz]").forEach((el) => {
      const key = el.dataset.oz;
      if (!key) return;

      const value = DATA[key];
      if (value == null || value === "") return;

      const text = String(value);
      const href = el.getAttribute("href") || "";

      // mailto: — rewrite both visible text and href
      if (href.toLowerCase().startsWith("mailto:")) {
        el.textContent = text;
        el.setAttribute("href", "mailto:" + text);
        return;
      }

      // tel: — rewrite both visible text and href (digits only, keep leading +)
      if (href.toLowerCase().startsWith("tel:")) {
        el.textContent = text;
        const digits = String(DATA.phoneHref || text).replace(/[^\d+]/g, "");
        el.setAttribute("href", "tel:" + digits);
        return;
      }

      el.textContent = text;
    });

    // Sync the trace panel's demo code (input placeholder + demo button).
    const code = demoLotCode();
    const lotInput = $("#lotInput");
    const fillDemo = $("#fillDemo");
    if (lotInput) lotInput.setAttribute("placeholder", code);
    if (fillDemo) fillDemo.textContent = code;
  }

  /* -----------------------------------------------------------------------
     Sticky header
     ----------------------------------------------------------------------- */
  function initHeader() {
    const header = $("#siteHeader");
    if (!header) return;

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* -----------------------------------------------------------------------
     Mobile navigation
     ----------------------------------------------------------------------- */
  function initNav() {
    const toggle = $("#navToggle");
    const nav = $("#primaryNav");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close after choosing a destination.
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));

    // Escape closes and returns focus.
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Click outside closes.
    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      setOpen(false);
    });

    // Reset when returning to desktop widths.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && nav.classList.contains("is-open")) setOpen(false);
    });
  }

  /* -----------------------------------------------------------------------
     Scroll reveal (IntersectionObserver + sibling stagger)
     ----------------------------------------------------------------------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;

    // Stagger direct .reveal siblings so grids arrive in sequence.
    els.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;

      const sibs = Array.from(parent.children).filter((c) => c.classList.contains("reveal"));
      if (sibs.length < 2) return;

      const index = sibs.indexOf(el);
      const delay = clamp(index * 60, 0, 420);
      if (delay > 0) {
        el.style.transitionDelay = delay + "ms";
        el.dataset.revealDelay = String(delay);
      }
    });

    const showAll = () => els.forEach((el) => el.classList.add("is-visible"));

    if (!("IntersectionObserver" in window) || reduceMotion) {
      showAll();
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;

        el.classList.add("is-visible");
        io.unobserve(el);

        // Clear the inline delay once the reveal finishes so hover
        // transitions (transform, shadow, colour) stay snappy.
        const delay = parseInt(el.dataset.revealDelay || "0", 10);
        if (delay) {
          setTimeout(() => {
            el.style.transitionDelay = "";
            el.style.willChange = "auto";
          }, delay + 900);
        } else {
          setTimeout(() => {
            el.style.willChange = "auto";
          }, 900);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    });

    els.forEach((el) => io.observe(el));
  }

  /* -----------------------------------------------------------------------
     Animated stat counters
     ----------------------------------------------------------------------- */
  function initCounters() {
    const els = $$(".stat-n[data-count]");
    if (!els.length) return;

    // Pull real counter targets from OZ_DATA where a matching [data-oz]
    // sits in the same card (e.g. the numbers strip at the bottom).
    const syncTargets = () => {
      $$(".num").forEach((num) => {
        const ozEl = num.querySelector("[data-oz]");
        const statEl = num.querySelector(".stat-n[data-count]");
        if (!ozEl || !statEl) return;

        const key = ozEl.dataset.oz;
        const val = parseFloat(String(DATA[key] ?? ""));
        if (!Number.isFinite(val) || val <= 0) return;

        statEl.dataset.count = String(val);
        statEl.textContent = "0"; // will animate in when scrolled to
      });
    };
    syncTargets();

    const numberFormat = (value, decimals) => new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);

    const animate = (el) => {
      const target   = parseFloat(el.dataset.count || "0") || 0;
      const decimals = parseInt(el.dataset.decimals || "0", 10) || 0;
      const suffix   = el.dataset.suffix || "";

      if (reduceMotion || target === 0) {
        el.textContent = numberFormat(target, decimals) + suffix;
        return;
      }

      const duration = 1500;
      const start = performance.now();

      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        el.textContent = numberFormat(target * eased, decimals) + suffix;

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = numberFormat(target, decimals) + suffix;
        }
      };

      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      els.forEach(animate);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    els.forEach((el) => io.observe(el));
  }

  /* -----------------------------------------------------------------------
     Quality tabs (chemistry / fatty acids / sensory)
     ----------------------------------------------------------------------- */
  function initTabs() {
    const list = $(".tab-list");
    if (!list) return;

    const tabs = $$(".tab", list);
    if (!tabs.length) return;

    const activate = (tab) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        const panelId = t.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;

        t.classList.toggle("is-active", selected);
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;

        if (panel) {
          panel.hidden = !selected;
          panel.classList.toggle("is-active", selected);
        }
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activate(tab));

      tab.addEventListener("keydown", (e) => {
        const i = tabs.indexOf(tab);
        let next = null;

        switch (e.key) {
          case "ArrowRight": next = tabs[(i + 1) % tabs.length]; break;
          case "ArrowLeft":  next = tabs[(i - 1 + tabs.length) % tabs.length]; break;
          case "Home":       next = tabs[0]; break;
          case "End":        next = tabs[tabs.length - 1]; break;
          default: return;
        }

        e.preventDefault();
        next.focus();
        activate(next);
      });
    });
  }

  /* -----------------------------------------------------------------------
     Lot-code trace lookup (demo)
     ----------------------------------------------------------------------- */
  const CULTIVARS = {
    SR: "Sourani",
    KS: "Kaissy",
    ZT: "Zaity",
    DB: "Doebli"
  };

  /** Demo record body — reused for whichever prefix OZ_DATA specifies. */
  const DEMO_RECORD = {
    cultivar: "Sourani",
    grove: "G014",
    gps: "35.012° N, 37.043° E",
    harvestDate: "18 October 2026",
    treeToMill: "7 h 20 min",
    malax: "26.4 °C",
    tank: "T03",
    line: "L1",
    acidity: "0.31%",
    peroxide: "6.8 mEq O₂/kg",
    polyphenols: "412 mg/kg",
    coa: "COA-2610-G014-03"
  };

  /** Demo lot map — keyed by the full code with the current prefix. */
  const DEMO_LOTS = (() => {
    const code = demoLotCode();
    const map = {};
    map[code] = DEMO_RECORD;
    return map;
  })();

  function formatLotDate(yymmdd) {
    if (!/^\d{6}$/.test(yymmdd)) return null;

    const yy = parseInt(yymmdd.slice(0, 2), 10);
    const mm = parseInt(yymmdd.slice(2, 4), 10) - 1;
    const dd = parseInt(yymmdd.slice(4, 6), 10);

    if (mm < 0 || mm > 11 || dd < 1 || dd > 31) return null;

    const d = new Date(Date.UTC(2000 + yy, mm, dd));
    if (Number.isNaN(d.getTime())) return null;

    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    });
  }

  function parseLot(code) {
    const prefix = escapeRegExp(lotPrefix());
    const re = new RegExp(
      `^${prefix}-([A-Z]{2})-G(\\d{2,4})-(\\d{6})-T(\\d{1,3})-L(\\d{1,3})$`
    );
    const m = code.match(re);
    if (!m) return null;

    const [, cultivarCode, grove, date, tank, line] = m;
    const harvestDate = formatLotDate(date);
    if (!harvestDate) return null;

    return {
      cultivar: CULTIVARS[cultivarCode] || cultivarCode,
      cultivarCode,
      grove: "G" + grove,
      harvestDate,
      tank: "T" + tank,
      line: "L" + line
    };
  }

  function lotCardHtml(code, d, isDemo) {
    const rows = [
      ["Lot code", code],
      ["Cultivar", d.cultivar],
      ["Grove", d.grove + (d.gps ? ` · ${d.gps}` : "")],
      ["Harvest date", d.harvestDate],
      ["Tree → mill", d.treeToMill || "—"],
      ["Malaxation", d.malax ? `${d.malax} (≤27 °C)` : "—"],
      ["Tank / line", `${d.tank} / ${d.line}`],
      ["Free acidity", d.acidity || "—"],
      ["Peroxide value", d.peroxide || "—"],
      ["Polyphenols", d.polyphenols || "—"],
      ["COA reference", d.coa || "—"]
    ];

    return `
      <div class="lot-card">
        <h3>${escapeHtml(d.cultivar)} · Grove ${escapeHtml(d.grove)}</h3>
        <dl>
          ${rows.map(([k, v]) =>
            `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`
          ).join("")}
        </dl>
        ${isDemo
          ? '<p class="fineprint">Demo record — connect this lookup to your live lot database before launch.</p>'
          : ""}
        <a class="text-link" href="#" data-placeholder>Download lab report (PDF) →</a>
      </div>
    `;
  }

  function lotNotFoundHtml(code, p) {
    return `
      <div class="lot-card">
        <h3>${escapeHtml(p.cultivar)} · Grove ${escapeHtml(p.grove)}</h3>
        <dl>
          <div><dt>Lot code</dt><dd>${escapeHtml(code)}</dd></div>
          <div><dt>Harvest date</dt><dd>${escapeHtml(p.harvestDate)}</dd></div>
          <div><dt>Tank / line</dt><dd>${escapeHtml(p.tank)} / ${escapeHtml(p.line)}</dd></div>
        </dl>
        <p class="fineprint">Format valid — this code isn’t in the demo database. Connect the lookup to your live lot records before launch.</p>
      </div>
    `;
  }

  function initLotLookup() {
    const form   = $("#lotForm");
    const input  = $("#lotInput");
    const result = $("#lotResult");
    if (!form || !input || !result) return;

    const run = () => {
      const code = (input.value || "").trim().toUpperCase();

      if (!code) {
        result.innerHTML = '<p class="lot-empty">Enter a lot code to trace.</p>';
        return;
      }

      const demo = DEMO_LOTS[code];
      if (demo) {
        result.innerHTML = lotCardHtml(code, demo, true);
        return;
      }

      const parsed = parseLot(code);
      if (parsed) {
        result.innerHTML = lotNotFoundHtml(code, parsed);
        return;
      }

      result.innerHTML =
        `<p class="lot-empty">That doesn’t match the ${escapeHtml(lotPrefix())}-… lot format. Check the neck label on your bottle.</p>`;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      run();
    });

    // Demo shortcut inside the hint line.
    const fillBtn = $("#fillDemo");
    if (fillBtn) {
      fillBtn.addEventListener("click", () => {
        input.value = demoLotCode();
        input.focus();
        run();
      });
    }
  }

  /* -----------------------------------------------------------------------
     Newsletter form
     ----------------------------------------------------------------------- */
  function initNewsletter() {
    const form  = $("#newsletterForm");
    const email = $("#nlEmail");
    const msg   = $("#nlMsg");
    if (!form || !email || !msg) return;

    const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = email.value.trim();

      if (!validEmail(value)) {
        msg.textContent = "Please enter a valid email address.";
        msg.classList.add("is-error");
        email.focus();
        return;
      }

      msg.classList.remove("is-error");
      msg.textContent = "Thanks — you’re on the list. (Demo form — connect your email provider before launch.)";
      form.reset();
    });

    email.addEventListener("input", () => {
      if (msg.classList.contains("is-error") && validEmail(email.value.trim())) {
        msg.textContent = "";
        msg.classList.remove("is-error");
      }
    });
  }

  /* -----------------------------------------------------------------------
     Placeholder links — links that point at assets you haven't made yet
     ----------------------------------------------------------------------- */
  function initPlaceholders() {
    document.addEventListener("click", (e) => {
      const ph = e.target.closest("[data-placeholder]");
      if (!ph) return;

      e.preventDefault();
      toast("Demo link — replace with the real asset before launch.");
    });
  }

  /* -----------------------------------------------------------------------
     Footer year
     ----------------------------------------------------------------------- */
  function initYear() {
    const el = $("#year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* -----------------------------------------------------------------------
     Boot
     ----------------------------------------------------------------------- */
  function init() {
    initDataBindings(); // must run first so counters/tabs read final values
    initHeader();
    initNav();
    initReveal();
    initCounters();
    initTabs();
    initLotLookup();
    initNewsletter();
    initPlaceholders();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();