(() => {
  let theme = 'light';
  try { if (localStorage.getItem('nr-link-theme') === 'dark') theme = 'dark'; } catch {}
  document.documentElement.dataset.theme = theme;
})();
