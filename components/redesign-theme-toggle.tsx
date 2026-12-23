"use client";

import styles from "./portfolio-redesign.module.css";

export function RedesignThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.portfolioTheme === "dark" ? "light" : "dark";
    root.dataset.portfolioTheme = theme;

    try {
      window.localStorage.setItem("pk-redesign-theme", theme);
    } catch {
      // The current page can still switch themes if storage is blocked.
    }
  }

  return (
    <button className={styles.themeToggle} type="button" onClick={toggleTheme}>
      <span className={styles.themeSaber} aria-hidden="true" />
      <span className={styles.darkModeLabel}>Dark Side<span className="sr-only"> (switch to dark mode)</span></span>
      <span className={styles.lightModeLabel}>Light Side<span className="sr-only"> (switch to light mode)</span></span>
    </button>
  );
}
