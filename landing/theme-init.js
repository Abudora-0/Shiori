// Runs before the first paint so a chosen theme does not flash.
try {
  const saved = sessionStorage.getItem("theme");
  if (saved) document.documentElement.dataset.theme = saved;
} catch {}
