/*
  Language and theme switching.
  This runs in <head>, before the page is drawn, so visitors never see
  the wrong theme or language flash on screen.
*/
(function () {
  "use strict";

  const TEXT = {
    en: { title: "Rinat Kalimullin", dark: "Dark", light: "Light" },
    ru: { title: "Ринат Калимуллин", dark: "Тёмная", light: "Светлая" },
  };

  const root = document.documentElement;
  const deviceIsDark = window.matchMedia("(prefers-color-scheme: dark)");

  // The visitor's choices are remembered in their browser. Some browsers block
  // this; the site still works, it just forgets the choice.
  function load(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* not remembered */ }
  }

  // Language: the saved choice, otherwise Russian for Russian browsers,
  // otherwise English.
  function startLanguage() {
    const saved = load("language");
    if (saved === "en" || saved === "ru") return saved;
    return (navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en";
  }

  root.lang = startLanguage();

  // Theme: only set when the visitor has chosen one. Without it, styles.css
  // follows the device setting.
  const savedTheme = load("theme");
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : deviceIsDark.matches;
  }

  // The buttons exist only after the page has been read.
  document.addEventListener("DOMContentLoaded", () => {
    const controls = document.querySelector(".controls");
    const themeButton = document.querySelector(".theme-button");
    const languageButtons = document.querySelectorAll("[data-set-lang]");

    // Update everything that depends on the current language and theme.
    function render() {
      const text = TEXT[root.lang];
      // A page can set its own title with data-title-en and data-title-ru on <html>.
      document.title = root.getAttribute("data-title-" + root.lang) || text.title;
      themeButton.textContent = isDark() ? text.light : text.dark;
      languageButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.setLang === root.lang));
      });
    }

    languageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        root.lang = button.dataset.setLang;
        save("language", root.lang);
        render();
      });
    });

    themeButton.addEventListener("click", () => {
      root.dataset.theme = isDark() ? "light" : "dark";
      save("theme", root.dataset.theme);
      render();
    });

    deviceIsDark.addEventListener("change", render);

    controls.hidden = false;
    render();
  });
})();
