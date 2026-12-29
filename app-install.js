// IELTS Go — Android + iOS install support.
// Registers the service worker and shows an "App install করুন" button:
//  - Android/Chrome: native install prompt (beforeinstallprompt)
//  - iOS Safari: instructions (Share -> Add to Home Screen)
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone || location.pathname.endsWith('login.html')) return; // already installed

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let deferredPrompt = null;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = '📱 App install করুন';
  btn.setAttribute('aria-label', 'IELTS Go app install করুন');
  btn.style.cssText =
    'position:fixed;left:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:80;' +
    'border:0;cursor:pointer;font:inherit;font-weight:800;font-size:15px;color:#fff;' +
    'background:linear-gradient(135deg,#12A173,#0B5C43);padding:13px 20px;border-radius:999px;' +
    'box-shadow:0 16px 34px rgba(11,92,67,.38);display:none';
  document.body.appendChild(btn);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    btn.style.display = 'block';
  });

  if (isIOS) {
    // iOS has no install prompt API — show the button with instructions.
    btn.style.display = 'block';
  }

  btn.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice.catch(() => null);
      if (choice && choice.outcome === 'accepted') btn.style.display = 'none';
      deferredPrompt = null;
      return;
    }
    if (isIOS) {
      alert(
        'iPhone-এ app install করতে:\n\n' +
        '1. নিচের Share button (⬆️) চাপো\n' +
        '2. "Add to Home Screen" বেছে নাও\n' +
        '3. "Add" চাপো\n\n' +
        'তাহলেই IELTS Go app home screen-এ চলে আসবে 🎉'
      );
    }
  });

  window.addEventListener('appinstalled', () => {
    btn.style.display = 'none';
  });
})();
