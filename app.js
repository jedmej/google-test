(function () {
  "use strict";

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

  function setClear(on) {
    clearBtn.classList.toggle("is-visible", on);
    divider.classList.toggle("is-visible", on);
    clearBtn.setAttribute("aria-hidden", on ? "false" : "true");
  }

  function closeAll() {
    [appsPop, accountPop, settingsPop].forEach(function (el) {
      el.classList.remove("is-open");
    });
    [appsBtn, avatarBtn, settingsBtn].forEach(function (el) {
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

  input.addEventListener("input", function () {
    setClear(input.value.length > 0);
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    setClear(false);
    input.focus();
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

  appsPop.addEventListener("click", function (e) {
    e.stopPropagation();
  });
  accountPop.addEventListener("click", function (e) {
    e.stopPropagation();
  });
  settingsPop.addEventListener("click", function (e) {
    e.stopPropagation();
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
