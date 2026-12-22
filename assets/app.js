(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var sunIcon = document.getElementById("icon-sun");
  var moonIcon = document.getElementById("icon-moon");

  function syncThemeIcon(theme) {
    if (!sunIcon || !moonIcon) return;
    if (theme === "dark") {
      sunIcon.style.display = "block";
      moonIcon.style.display = "none";
    } else {
      sunIcon.style.display = "none";
      moonIcon.style.display = "block";
    }
  }

  var currentTheme = root.getAttribute("data-theme") || "light";
  syncThemeIcon(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("radiocue-theme", next);
      } catch (e) {}
      syncThemeIcon(next);
    });
  }

  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("main-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var opened = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", opened ? "true" : "false");
    });
  }
})();
