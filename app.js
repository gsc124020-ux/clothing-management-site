(() => {
  const menuToggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#site-menu");
  const screens = [...document.querySelectorAll("[data-screen]")];
  const main = document.querySelector("#main-content");
  const screenNames = new Set(screens.map((screen) => screen.dataset.screen));

  function setMenuOpen(open) {
    menu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  function showScreen() {
    const requestedScreen = window.location.hash.slice(1);
    const activeScreen = screenNames.has(requestedScreen) ? requestedScreen : "clothes";

    for (const screen of screens) {
      const isActive = screen.dataset.screen === activeScreen;
      screen.hidden = !isActive;
      screen.setAttribute("aria-hidden", String(!isActive));
    }

    setMenuOpen(false);
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menu.hidden);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("hashchange", () => {
    showScreen();
    main.focus({ preventScroll: true });
  });

  showScreen();
})();
