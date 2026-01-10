export const themeScript = `
  (function() {
    try {
      var theme = localStorage.getItem('theme');
      var html = document.documentElement;
      if (theme === 'light' || theme === 'dark') {
        html.classList.add(theme);
      } else {
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        html.classList.add(prefersDark ? 'dark' : 'light');
      }
    } catch (e) {
      document.documentElement.classList.add('dark');
    }
  })();
`

