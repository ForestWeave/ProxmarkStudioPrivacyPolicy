/* Proxmark Studio — Privacy Policy
   Small progressive enhancements: theme switch and table-of-contents spy.
   No network requests, no storage beyond the visitor's theme preference. */

(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var THEME_COLORS = { light: "#f6f5f1", dark: "#0a0f0e" };

  function storedTheme() {
    try {
      return localStorage.getItem("pm-theme");
    } catch (error) {
      return null;
    }
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;

    if (themeMeta) {
      themeMeta.setAttribute("content", THEME_COLORS[theme]);
    }

    if (toggle) {
      var isDark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    if (persist) {
      try {
        localStorage.setItem("pm-theme", theme);
      } catch (error) {
        /* Private mode — the theme simply will not persist. */
      }
    }
  }

  applyTheme(root.dataset.theme === "dark" ? "dark" : "light", false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  }

  /* Follow the operating-system theme until the visitor makes a choice. */
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  function onSystemThemeChange(event) {
    if (!storedTheme()) {
      applyTheme(event.matches ? "dark" : "light", false);
    }
  }
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onSystemThemeChange);
  } else if (typeof media.addListener === "function") {
    media.addListener(onSystemThemeChange);
  }

  /* Highlight the section currently in view in the contents list. */
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.toc a[href^="#"]')
  );
  var sections = tocLinks
    .map(function (link) {
      return document.getElementById(link.hash.slice(1));
    })
    .filter(Boolean);

  if (!sections.length) {
    return;
  }

  var frame = 0;

  function updateCurrentSection() {
    frame = 0;

    var threshold = 140;
    var current = sections[0];
    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 8;

    if (atBottom) {
      current = sections[sections.length - 1];
    } else {
      sections.forEach(function (section) {
        var top = section.getBoundingClientRect().top;
        if (top - threshold <= 0) {
          current = section;
        }
      });
    }

    tocLinks.forEach(function (link) {
      if (current && link.hash === "#" + current.id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function scheduleUpdate() {
    if (!frame) {
      frame = window.requestAnimationFrame(updateCurrentSection);
    }
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("hashchange", scheduleUpdate);
  updateCurrentSection();
})();
