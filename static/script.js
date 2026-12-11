/* ---------------------------------------------------------------------------
   Plain-JS replacements for the site's client components.
   No framework, no dependencies.
--------------------------------------------------------------------------- */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };
  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  /* ---------- Theme toggle ---------- */
  var themeButton = $(".theme-toggle");
  var themeInner = $(".theme-toggle-inner");

  function syncThemeButton() {
    var dark = document.documentElement.dataset.theme === "dark";
    if (themeInner) themeInner.dataset.dark = String(dark);
    if (themeButton) {
      themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      themeButton.title = dark ? "Light mode" : "Dark mode";
    }
  }

  syncThemeButton();
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme !== "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncThemeButton();
    });
  }

  /* ---------- Scroll progress ---------- */
  var progressBar = $(".scroll-progress");

  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var value = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
    progressBar.style.transform = "scaleX(" + value + ")";
  }

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);

  /* ---------- Scroll reveals ---------- */
  var reveals = $$(".reveal");

  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    reveals.forEach(function (node) {
      node.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (node) {
      revealObserver.observe(node);
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = $(".menu-toggle");
  var menuOverlay = $(".menu-overlay");
  var menuLinks = menuOverlay ? $$(".menu-links a", menuOverlay) : [];

  function setMenu(open) {
    if (!menuToggle || !menuOverlay) return;
    menuToggle.classList.toggle("is-open", open);
    menuOverlay.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuOverlay.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";

    menuLinks.forEach(function (link, index) {
      link.style.transitionDelay = (open ? 90 + index * 60 : 0) + "ms";
    });
  }

  if (menuToggle && menuOverlay) {
    menuToggle.addEventListener("click", function () {
      setMenu(!menuToggle.classList.contains("is-open"));
    });

    menuLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        // These links go to real pages, so just clean up before navigating.
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720 && menuToggle.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ---------- Magnetic button ---------- */
  $$(".magnetic").forEach(function (node) {
    node.addEventListener("mousemove", function (event) {
      if (reduceMotion.matches) return;
      var rect = node.getBoundingClientRect();
      var strength = 0.24;
      var limit = strength * 40;
      var clamp = function (value) {
        return Math.max(-limit, Math.min(limit, value));
      };
      var dx = event.clientX - (rect.left + rect.width / 2);
      var dy = event.clientY - (rect.top + rect.height / 2);

      node.style.setProperty("--tx", clamp(dx * strength) + "px");
      node.style.setProperty("--ty", clamp(dy * strength) + "px");
      node.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width) * 100 + "%");
      node.style.setProperty("--my", ((event.clientY - rect.top) / rect.height) * 100 + "%");
    });

    node.addEventListener("mouseleave", function () {
      node.style.setProperty("--tx", "0px");
      node.style.setProperty("--ty", "0px");
      node.style.setProperty("--mx", "50%");
      node.style.setProperty("--my", "50%");
    });
  });

  /* ---------- Pointer-reactive tilt cards ---------- */
  $$(".tilt-card").forEach(function (node) {
    node.addEventListener("mousemove", function (event) {
      if (reduceMotion.matches) return;
      var rect = node.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width;
      var y = (event.clientY - rect.top) / rect.height;

      node.style.setProperty("--rx", (0.5 - y) * 7 + "deg");
      node.style.setProperty("--ry", (x - 0.5) * 7 + "deg");
      node.style.setProperty("--mx", x * 100 + "%");
      node.style.setProperty("--my", y * 100 + "%");
    });

    node.addEventListener("mouseleave", function () {
      node.style.setProperty("--rx", "0deg");
      node.style.setProperty("--ry", "0deg");
      node.style.setProperty("--mx", "50%");
      node.style.setProperty("--my", "50%");
    });
  });

  /* ---------- Copy email ---------- */
  var copyButton = $("#copy-email");

  if (copyButton) {
    var email = copyButton.dataset.email;
    var copyIcon = $(".icon-copy", copyButton);
    var checkIcon = $(".icon-check", copyButton);
    var copyLabel = $(".copy-label", copyButton);
    var copyTimer = null;

    function resetCopyButton() {
      copyButton.classList.remove("is-copied");
      copyLabel.textContent = "Copy email";
      if (copyIcon) copyIcon.hidden = false;
      if (checkIcon) checkIcon.hidden = true;
    }

    copyButton.addEventListener("click", function () {
      if (!navigator.clipboard) {
        window.location.href = "mailto:" + email;
        return;
      }

      navigator.clipboard
        .writeText(email)
        .then(function () {
          copyButton.classList.add("is-copied");
          copyLabel.textContent = "Copied to clipboard";
          if (copyIcon) copyIcon.hidden = true;
          if (checkIcon) checkIcon.hidden = false;
          window.clearTimeout(copyTimer);
          copyTimer = window.setTimeout(resetCopyButton, 2200);
        })
        .catch(function () {
          window.location.href = "mailto:" + email;
        });
    });
  }

  /* ---------- Live Yangon clock ---------- */
  var clock = $(".live-clock time");

  if (clock && "Intl" in window) {
    var formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Yangon",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    var tick = function () {
      clock.textContent = formatter.format(new Date());
    };
    tick();
    window.setInterval(tick, 1000);
  }

  /* ---------- Footer year ---------- */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
