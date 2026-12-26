/* Google Analytics 4 con consentimiento. Mismo archivo en neusfilba.com y ugc.neusfilba.com.
   Pon aquí tu ID de medición (G-...). Mientras esté vacío no carga nada ni muestra el aviso. */
(function () {
  var ID = '';
  if (!/^G-[A-Z0-9]+$/.test(ID)) return;
  var KEY = 'nf-analytics', choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  var on = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function track(name, params) { if (on) gtag('event', name, params || {}); }
  function start() {
    if (on) return; on = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date()); gtag('config', ID);
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
  }
  var T = {
    ca: ['Faig servir Google Analytics per saber quantes visites té la web. Només si ho acceptes.', 'Accepto', 'No, gràcies'],
    es: ['Uso Google Analytics para saber cuántas visitas tiene la web. Solo si lo aceptas.', 'Acepto', 'No, gracias'],
    en: ['I use Google Analytics to count visits to this site. Only if you accept.', 'Accept', 'No, thanks']
  };
  function ask() {
    var t = T[document.documentElement.lang.slice(0, 2)] || T.es;
    var css = document.createElement('style');
    css.textContent = '.nfc{position:fixed;z-index:60;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));max-width:420px;padding:16px;border-radius:16px;background:#141418;border:1px solid #33333c;color:#f3f3f5;font:15px/1.5 Geist,system-ui,sans-serif}.nfc p{margin:0 0 12px}.nfc div{display:flex;gap:8px}.nfc button{flex:1;min-height:44px;border-radius:999px;border:1px solid #33333c;background:#1b1b21;color:#f3f3f5;font:inherit;font-weight:600;cursor:pointer}';
    document.head.appendChild(css);
    var box = document.createElement('section'); box.className = 'nfc'; box.setAttribute('aria-label', 'Google Analytics');
    var p = document.createElement('p'); p.textContent = t[0]; var row = document.createElement('div'); box.append(p, row);
    [['no', t[2]], ['yes', t[1]]].forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = o[1];
      b.onclick = function () { try { localStorage.setItem(KEY, o[0]); } catch (e) {} box.remove(); if (o[0] === 'yes') start(); };
      row.appendChild(b);
    });
    document.body.appendChild(box);
  }
  if (choice === 'yes') start(); else if (choice !== 'no') ask();

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (/\.pdf($|\?)/i.test(a.href)) track('cv_download');
    else if (/^mailto:|linkedin\.com/i.test(a.href)) track('contact_click', { method: /^mailto:/i.test(a.href) ? 'email' : 'linkedin' });
  }, true);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#copy')) track('contact_click', { method: 'copy_email' }); }, true);
  document.addEventListener('submit', function (e) { if (e.target.querySelector('input,textarea')) track('chat_question'); }, true);
  /* UGC: solo cuentan los vídeos con sonido o controles, no los que se reproducen solos de fondo. */
  document.addEventListener('play', function (e) { var v = e.target; if (v.tagName === 'VIDEO' && !(v.muted && v.autoplay)) track('video_play', { video: (v.currentSrc || '').split('/').pop() }); }, true);
  var modal = document.getElementById('modal');
  if (modal && window.MutationObserver) new MutationObserver(function () {
    var h = document.getElementById('m-title'); if (modal.open) track('project_open', { project: h ? h.textContent : '' });
  }).observe(modal, { attributes: true, attributeFilter: ['open'] });
})();
