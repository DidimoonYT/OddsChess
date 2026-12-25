// Вкладки скриншотов и просмотр картинки в полном размере.
(function () {
  'use strict';

  var tabs = document.querySelectorAll('.tab');
  var galleries = {
    desktop: document.getElementById('tab-desktop'),
    mobile: document.getElementById('tab-mobile')
  };

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var name = tab.getAttribute('data-tab');
      tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
      Object.keys(galleries).forEach(function (key) {
        if (galleries[key]) galleries[key].classList.toggle('active', key === name);
      });
    });
  });

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = lightbox ? lightbox.querySelector('img') : null;

  function close() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  }

  if (lightbox) {
    lightbox.addEventListener('click', close);
    var closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    document.querySelectorAll('.gallery img, .hero-shots img, .online-shot img').forEach(function (img) {
      img.addEventListener('click', function () {
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || '';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });
  }

  // Счётчик скачиваний из GitHub Releases (как на сайте WIFI-audio)
  var api = 'https://api.github.com/repos/DidimoonYT/OddsChess/releases';
  var fmt = function (n) { return new Intl.NumberFormat('ru-RU').format(n); };
  function showCount(el, text) {
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
  }
  fetch(api, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (res) { return res.ok ? res.json() : Promise.reject(new Error('api')); })
    .then(function (releases) {
      var assets = releases.flatMap(function (r) { return r.assets || []; });
      var sum = function (ext) {
        return assets
          .filter(function (a) { return a.name.toLowerCase().endsWith(ext); })
          .reduce(function (total, a) { return total + (a.download_count || 0); }, 0);
      };
      var win = sum('.exe');
      var apk = sum('.apk');
      showCount(document.getElementById('dlTotalValue'), fmt(win + apk));
      var totalEl = document.getElementById('dlTotal');
      if (totalEl) totalEl.hidden = false;
      showCount(document.getElementById('dlWin'), 'Скачано ' + fmt(win) + ' раз');
      showCount(document.getElementById('dlApk'), 'Скачано ' + fmt(apk) + ' раз');
    })
    .catch(function () {});
})();
