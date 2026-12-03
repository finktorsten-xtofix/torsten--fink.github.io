/* Offline-Modus der Golf-Rechner: speichert erst nach Klick (Service Worker /sw.js). */
(function () {
  var box = document.getElementById('offline-box');
  if (!box) return;
  var en = document.documentElement.lang === 'en';
  if (!('serviceWorker' in navigator) || !('caches' in window)) {
    // iPhone und iPad: Chrome, Edge und Firefox dürfen dort keinen Service Worker nutzen, nur Safari.
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios) {
      box.querySelector('p').textContent = en
        ? 'On iPhone and iPad, saving for offline only works in Safari. Open this page there and the button appears here.'
        : 'Offline speichern klappt auf iPhone und iPad nur in Safari. Öffne diese Seite dort, dann erscheint hier die Schaltfläche.';
      box.querySelector('button').hidden = true;
      box.hidden = false;
    }
    return;
  }
  var CACHE = 'tf-golf-offline-v1';
  var T = en ? {
    off: 'Signal can be weak on the course. One tap saves the five golf calculators in this browser, after that they open without reception too.',
    save: 'Save for offline', busy: 'Saving …',
    on: 'Saved for offline. The five golf calculators now open without a connection. On your phone you can add this page to the home screen via the browser menu.',
    del: 'Remove offline copy', fail: 'Saving did not work. Please try again with a connection.'
  } : {
    off: 'Auf manchen Plätzen ist das Netz schwach. Ein Tipp speichert die fünf Golf-Rechner in diesem Browser, danach öffnen sie sich auch ohne Empfang.',
    save: 'Offline speichern', busy: 'Wird gespeichert …',
    on: 'Offline gespeichert. Die fünf Golf-Rechner öffnen sich jetzt auch ohne Netz. Auf dem Handy kannst du die Seite über das Menü deines Browsers zum Startbildschirm hinzufügen.',
    del: 'Offline-Speicher löschen', fail: 'Das Speichern hat nicht geklappt. Bitte mit Verbindung noch einmal versuchen.'
  };
  var text = box.querySelector('p'), btn = box.querySelector('button');
  function track(name) { try { if (window.umami) window.umami.track(name); } catch (e) {} }
  function show(state) {
    btn.disabled = false;
    if (state === 'on') { text.textContent = T.on; btn.textContent = T.del; btn.className = 'quiet'; btn.dataset.state = 'on'; }
    else { text.textContent = state === 'fail' ? T.fail : T.off; btn.textContent = T.save; btn.className = ''; btn.dataset.state = 'off'; }
    box.hidden = false;
  }
  function isOn() {
    return navigator.serviceWorker.getRegistration('/').then(function (r) {
      return r ? caches.has(CACHE) : false;
    });
  }
  btn.addEventListener('click', function () {
    btn.disabled = true;
    if (btn.dataset.state === 'on') {
      navigator.serviceWorker.getRegistration('/')
        .then(function (r) { return r ? r.unregister() : true; })
        .then(function () { return caches.keys(); })
        .then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf('tf-golf-offline-') === 0; }).map(function (k) { return caches.delete(k); })); })
        .then(function () { track('offline-off'); show('off'); }, function () { show('on'); });
    } else {
      btn.textContent = T.busy;
      navigator.serviceWorker.register('/sw.js', { scope: '/' })
        .then(function () { return navigator.serviceWorker.ready; })
        .then(function () { return caches.has(CACHE); })
        .then(function (ok) { if (ok) { track('offline-on'); show('on'); } else { show('fail'); } }, function () { show('fail'); });
    }
  });
  isOn().then(function (on) { show(on ? 'on' : 'off'); }, function () { show('off'); });
})();
