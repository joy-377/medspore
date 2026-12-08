try {
  const preference = JSON.parse(localStorage.getItem('medspore-v1-state') || '{}').settings?.theme;
  document.documentElement.dataset.theme = preference === 'light' || preference === 'dark'
    ? preference
    : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
} catch {}
