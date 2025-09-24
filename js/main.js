// main.js - Gestion des interactions : menu burger et bascule de thème.
document.addEventListener('DOMContentLoaded', () => {

  // =========================
  // 1. GESTION DU MENU BURGER
  // =========================
  const burgerBtn = document.getElementById('burger-btn');
  const siteNav = document.getElementById('site-nav');

  if (burgerBtn && siteNav) {
    burgerBtn.addEventListener('click', () => {
      const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', !isExpanded);
      siteNav.classList.toggle('open');
    });
  }

  // ==================================
  // 2. GESTION DU THÈME (CLAIR/SOMBRE)
  // ==================================
  const themeToggles = document.querySelectorAll('.theme-toggle');

  // Applique le thème sauvegardé au chargement
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  }

  // Met à jour l'icône et l'état ARIA des boutons
  const updateThemeUI = () => {
    const isDark = document.body.classList.contains('dark');
    themeToggles.forEach(toggle => {
      toggle.setAttribute('aria-pressed', isDark);
      toggle.textContent = isDark ? '☀️' : '🌙';
    });
  };

  // Initialise l'UI
  updateThemeUI();

  // Ajoute l'événement de clic à tous les boutons de thème
  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeUI();
    });
  });

  // ==================================================
  // 3. FERMETURE DU MENU SUR REDIMENSIONNEMENT LARGE
  // ==================================================
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      if (siteNav && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

});