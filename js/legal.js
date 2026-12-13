/* =========================================================================
   O'ZAIT — legal.js
   Scroll-spy for the sticky "On this page" table of contents.
   Progressive enhancement — pages work without it.
   ========================================================================= */
(() => {
  "use strict";

  const toc = document.querySelector(".legal-toc");
  if (!toc) return;

  const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
  if (!links.length) return;

  const sections = links
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (!sections.length) return;

  // Header height is read on every update, so if the sticky header grows
  // or shrinks (e.g. logo swap), the TOC offset stays correct.
  const header = document.getElementById("siteHeader");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setActive = (id) => {
    links.forEach((a) => {
      const active = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", active);
      if (active) {
        a.setAttribute("aria-current", "location");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  };

  let ticking = false;

  const update = () => {
    ticking = false;

    const offset = (header ? header.offsetHeight : 0) + 56;
    let current = sections[0].id;

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) {
        current = section.id;
      } else {
        break;
      }
    }

    // If the page is scrolled to the very bottom, activate the last section.
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1].id;

    setActive(current);
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("hashchange", onScroll);

  // Smooth scroll with header offset for in-page TOC links.
  links.forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();

      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        ((header ? header.offsetHeight : 0) + 20);

      window.scrollTo({
        top,
        behavior: reduceMotion ? "auto" : "smooth"
      });

      history.replaceState(null, "", "#" + id);
      setActive(id);

      // Move focus for screen readers without a visual jump.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  update();
})();