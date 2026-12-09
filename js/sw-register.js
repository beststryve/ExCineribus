if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      function promptUpdate(worker) {
        const banner = document.getElementById('sw-update-banner');
        const btn = document.getElementById('sw-reload-btn');
        if (!banner || !btn) return;
        banner.classList.remove('hidden');
        btn.onclick = () => {
          worker.postMessage({ type: 'SKIP_WAITING' });
        };
      }
      if (reg.waiting) promptUpdate(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            promptUpdate(nw);
          }
        });
      });
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    }).catch(() => {});
  });
}
