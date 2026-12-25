(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var media = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function getActiveTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") {
      return attr;
    }
    return media && media.matches ? "dark" : "light";
  }

  function updateButton(theme) {
    if (!toggle) {
      return;
    }
    var isDark = theme === "dark";
    var label = isDark ? "تغییر به تم روشن" : "تغییر به تم تاریک";
    toggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  function syncGiscus(theme) {
    var iframe = document.querySelector("iframe.giscus-frame");
    if (!iframe || !iframe.contentWindow) {
      return;
    }
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: theme === "dark" ? "dark" : "light" } } },
      "https://giscus.app"
    );
  }

  updateButton(getActiveTheme());

  if (toggle) {
    var switchTimer = null;
    toggle.addEventListener("click", function () {
      var next = getActiveTheme() === "dark" ? "light" : "dark";
      root.classList.add("theme-switching");
      root.setAttribute("data-theme", next);
      clearTimeout(switchTimer);
      switchTimer = setTimeout(function () {
        root.classList.remove("theme-switching");
      }, 250);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      updateButton(next);
      syncGiscus(next);
    });
  }

  if (media && media.addEventListener) {
    media.addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) {
        var current = getActiveTheme();
        updateButton(current);
        syncGiscus(current);
      }
    });
  }
})();
