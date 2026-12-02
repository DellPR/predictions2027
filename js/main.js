/* Dell Technologies · Predictions 2027 – idioma e contagem do embargo */
(function () {
  'use strict';

  // ---------- Idioma (PT / ES) ----------
  var TITLES = {
    pt: 'Dell Technologies · Predictions 2027 · Sala de Imprensa',
    es: 'Dell Technologies · Predictions 2027 · Sala de Prensa'
  };
  var buttons = document.querySelectorAll('.lang button');

  function setLang(lang, updateUrl) {
    if (lang !== 'es') lang = 'pt';
    document.body.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'es' ? 'es' : 'pt-BR';
    document.title = TITLES[lang];
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.set === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('dt-pred27-lang', lang); } catch (e) {}
    if (updateUrl && window.history && history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.toString());
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.set, true); });
  });

  // Prioridade: ?lang=es  >  escolha salva  >  idioma do navegador
  var params = new URLSearchParams(window.location.search);
  var saved = null;
  try { saved = localStorage.getItem('dt-pred27-lang'); } catch (e) {}
  var browser = (navigator.language || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'pt';
  setLang(params.get('lang') || saved || browser, false);

  // ---------- Contagem regressiva do embargo ----------
  // 8 de dezembro de 2026, 04:00 BRT (UTC-3) = 07:00 UTC
  var EMBARGO_END = Date.UTC(2026, 11, 8, 7, 0, 0);
  var cd = document.getElementById('cd');
  var dEl = document.getElementById('cd-d');
  var hEl = document.getElementById('cd-h');
  var mEl = document.getElementById('cd-m');
  var timer;

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    var diff = EMBARGO_END - Date.now();
    if (diff <= 0) {
      if (cd) cd.style.display = 'none';
      clearInterval(timer);
      return;
    }
    dEl.textContent = Math.floor(diff / 864e5);
    hEl.textContent = pad(Math.floor(diff / 36e5) % 24);
    mEl.textContent = pad(Math.floor(diff / 6e4) % 60);
  }

  if (cd && dEl && hEl && mEl) {
    tick();
    timer = setInterval(tick, 30000);
  }

  // ---------- Baixar todas as imagens (.zip gerado no navegador) ----------
  var allBtn = document.getElementById('dl-all');

  function triggerDownload(href, name) {
    var a = document.createElement('a');
    a.href = href;
    a.download = name || '';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function downloadOneByOne(files) {
    files.forEach(function (f, i) {
      setTimeout(function () { triggerDownload(f); }, i * 500);
    });
  }

  if (allBtn) {
    allBtn.addEventListener('click', function () {
      var files = Array.prototype.map.call(
        document.querySelectorAll('a[href^="downloads/images/"][download]'),
        function (a) { return a.getAttribute('href'); }
      );
      if (!window.JSZip || !window.fetch) { downloadOneByOne(files); return; }

      allBtn.disabled = true;
      allBtn.setAttribute('aria-busy', 'true');
      var zip = new JSZip();
      Promise.all(files.map(function (f) {
        return fetch(f).then(function (r) {
          if (!r.ok) throw new Error(f);
          return r.blob();
        }).then(function (b) { zip.file(f.split('/').pop(), b); });
      }))
        .then(function () { return zip.generateAsync({ type: 'blob' }); })
        .then(function (blob) {
          var url = URL.createObjectURL(blob);
          triggerDownload(url, 'Dell-Technologies_Predictions-2027_Imagens.zip');
          setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
        })
        .catch(function () { downloadOneByOne(files); })
        .then(function () {
          allBtn.disabled = false;
          allBtn.removeAttribute('aria-busy');
        });
    });
  }
})();
