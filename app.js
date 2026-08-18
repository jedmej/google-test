(function () {
  "use strict";

  var PRESETS = ["#1a73e8", "#ea4335", "#f9ab00", "#34a853", "#9334e6", "#00acc1"];

  var search = document.getElementById("search-box");
  var input = document.getElementById("q");
  var clearBtn = document.getElementById("clear");
  var divider = document.getElementById("search-divider");
  var appsBtn = document.getElementById("apps-btn");
  var appsPop = document.getElementById("apps-popover");
  var avatarBtn = document.getElementById("avatar-btn");
  var accountPop = document.getElementById("account-popover");
  var settingsBtn = document.getElementById("settings-btn");
  var settingsPop = document.getElementById("settings-popover");
  var themeBtn = document.getElementById("theme-btn");
  var themePop = document.getElementById("theme-popover");
  var settingsAppearance = document.getElementById("settings-appearance");
  var customInput = document.getElementById("accent-custom");
  var modeButtons = document.querySelectorAll("[data-theme-pref]");
  var swatches = document.querySelectorAll(".swatch[data-accent]");

  function setClear(on) {
    clearBtn.classList.toggle("is-visible", on);
    divider.classList.toggle("is-visible", on);
    clearBtn.setAttribute("aria-hidden", on ? "false" : "true");
  }

  function closeAll() {
    [appsPop, accountPop, settingsPop, themePop].forEach(function (el) {
      el.classList.remove("is-open");
    });
    [appsBtn, avatarBtn, settingsBtn, themeBtn].forEach(function (el) {
      el.setAttribute("aria-expanded", "false");
    });
  }

  function toggle(btn, pop) {
    var open = !pop.classList.contains("is-open");
    closeAll();
    if (open) {
      pop.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }
  }

  function normalizeHex(value) {
    if (!value) return "#1a73e8";
    var hex = String(value).trim().toLowerCase();
    if (/^#[0-9a-f]{3}$/.test(hex)) {
      return "#" + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    return /^#[0-9a-f]{6}$/.test(hex) ? hex : "#1a73e8";
  }

  function contrastText(hex) {
    var n = normalizeHex(hex).slice(1);
    var r = parseInt(n.slice(0, 2), 16);
    var g = parseInt(n.slice(2, 4), 16);
    var b = parseInt(n.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 160 ? "#202124" : "#fff";
  }

  function readPref() {
    try {
      return localStorage.getItem("g-theme") || "light";
    } catch (e) {
      return "light";
    }
  }

  function readAccent() {
    try {
      return normalizeHex(localStorage.getItem("g-accent") || "#1a73e8");
    } catch (e) {
      return "#1a73e8";
    }
  }

  function writePref(pref) {
    try {
      localStorage.setItem("g-theme", pref);
    } catch (e) {}
  }

  function writeAccent(accent) {
    try {
      localStorage.setItem("g-accent", accent);
    } catch (e) {}
  }

  function resolveTheme(pref) {
    if (pref === "dark") return "dark";
    if (pref === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  }

  function applyTheme(pref, accent) {
    var resolved = resolveTheme(pref);
    var color = normalizeHex(accent);
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-theme-pref", pref);
    document.documentElement.style.setProperty("--accent", color);
    document.documentElement.style.setProperty("--accent-contrast", contrastText(color));
    document.documentElement.style.setProperty(
      "--accent-soft",
      "color-mix(in srgb, " + color + " 14%, transparent)"
    );

    modeButtons.forEach(function (btn) {
      btn.setAttribute("aria-checked", btn.getAttribute("data-theme-pref") === pref ? "true" : "false");
    });

    var matchedPreset = PRESETS.indexOf(color) !== -1;
    swatches.forEach(function (btn) {
      btn.setAttribute("aria-checked", normalizeHex(btn.getAttribute("data-accent")) === color ? "true" : "false");
    });
    customInput.value = color;
    document.querySelector(".swatch-custom").classList.toggle("is-selected", !matchedPreset);
    document.querySelector(".swatch-custom").setAttribute("aria-checked", matchedPreset ? "false" : "true");
  }

  applyTheme(readPref(), readAccent());

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (readPref() === "system") applyTheme("system", readAccent());
    });
  }

  input.addEventListener("input", function () {
    setClear(input.value.length > 0);
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    setClear(false);
    input.focus();
  });

  themeBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggle(themeBtn, themePop);
  });

  appsBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggle(appsBtn, appsPop);
  });

  avatarBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggle(avatarBtn, accountPop);
  });

  settingsBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggle(settingsBtn, settingsPop);
  });

  settingsAppearance.addEventListener("click", function (e) {
    e.stopPropagation();
    closeAll();
    themePop.classList.add("is-open");
    themeBtn.setAttribute("aria-expanded", "true");
    themeBtn.focus();
  });

  [appsPop, accountPop, settingsPop, themePop].forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  });

  modeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pref = btn.getAttribute("data-theme-pref");
      writePref(pref);
      applyTheme(pref, readAccent());
    });
  });

  swatches.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var accent = normalizeHex(btn.getAttribute("data-accent"));
      writeAccent(accent);
      applyTheme(readPref(), accent);
    });
  });

  customInput.addEventListener("input", function () {
    var accent = normalizeHex(customInput.value);
    writeAccent(accent);
    applyTheme(readPref(), accent);
  });

  document.addEventListener("click", closeAll);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });

  search.addEventListener("mousedown", function (e) {
    if (e.target === search) {
      e.preventDefault();
      input.focus();
    }
  });
})();
