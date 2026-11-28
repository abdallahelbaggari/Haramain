/* Haramain offline screen. A small banner while the phone is offline; the full screen appears only when
   something the user tapped needs the internet. Closes by itself when the connection returns. */
(function () {
  'use strict';
  if (window.OFFL) return;
  var C = {"name": "Haramain", "logo": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxMzkyNUYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwNzQ2MkYiLz48L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJnZCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI0YzRDI3RSIvPjxzdG9wIG9mZnNldD0iLjU1IiBzdG9wLWNvbG9yPSIjRDNBNDQ1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjQTk3QTIyIi8+PC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0ia2IiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxRTFFMUUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwQjBCMEIiLz48L2xpbmVhckdyYWRpZW50PgogICAgPHJhZGlhbEdyYWRpZW50IGlkPSJnbG93IiBjeD0iLjUiIGN5PSIuMzgiIHI9Ii41NSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkZGRkZGIiBzdG9wLW9wYWNpdHk9Ii4xNiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0ZGRkZGRiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIxMTYiIGZpbGw9InVybCgjYmcpIi8+CiAgPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIxMTYiIGZpbGw9InVybCgjZ2xvdykiLz4KICA8IS0tIGFyY2ggKG1paHJhYikgLS0+CiAgPHBhdGggZD0iTTEzNiA0MTAgVjIxNCBDMTM2IDE0MCAxOTYgOTIgMjU2IDY0IEMzMTYgOTIgMzc2IDE0MCAzNzYgMjE0IFY0MTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNnZCkiIHN0cm9rZS13aWR0aD0iMjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgogIDxwYXRoIGQ9Ik0xNjggNDEwIFYyMjYgQzE2OCAxNzIgMjEwIDEzNiAyNTYgMTE0IEMzMDIgMTM2IDM0NCAxNzIgMzQ0IDIyNiBWNDEwIiBmaWxsPSJub25lIiBzdHJva2U9InVybCgjZ2QpIiBzdHJva2Utd2lkdGg9IjYiIG9wYWNpdHk9Ii41NSIvPgogIDwhLS0gS2FhYmEgLS0+CiAgPHBhdGggZD0iTTE5NiAyNjIgTDI4MiAyNjIgTDI4MiAzODYgTDE5NiAzODYgWiIgZmlsbD0idXJsKCNrYikiLz4KICA8cGF0aCBkPSJNMjgyIDI2MiBMMzE4IDI0NiBMMzE4IDM2OCBMMjgyIDM4NiBaIiBmaWxsPSIjMEEwQTBBIi8+CiAgPHBhdGggZD0iTTE5NiAyNjIgTDIzMiAyNDYgTDMxOCAyNDYgTDI4MiAyNjIgWiIgZmlsbD0iIzJGMkYyRiIvPgogIDxwYXRoIGQ9Ik0xOTYgMjg0IEwyODIgMjg0IEwyODIgMzAwIEwxOTYgMzAwIFoiIGZpbGw9InVybCgjZ2QpIi8+CiAgPHBhdGggZD0iTTI4MiAyODQgTDMxOCAyNjggTDMxOCAyODQgTDI4MiAzMDAgWiIgZmlsbD0iI0I4OEEzMCIvPgogIDxyZWN0IHg9IjI1MiIgeT0iMzE4IiB3aWR0aD0iMjAiIGhlaWdodD0iNDQiIHJ4PSIyIiBmaWxsPSJ1cmwoI2dkKSIvPgogIDwhLS0gZ3JvdW5kIGxpbmUgLS0+CiAgPHBhdGggZD0iTTEyMCA0MTAgSDM5MiIgc3Ryb2tlPSJ1cmwoI2dkKSIgc3Ryb2tlLXdpZHRoPSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+Cjwvc3ZnPgo=", "font": "'DM Sans','Segoe UI',Arial,sans-serif", "bg": "radial-gradient(420px 360px at 50% 36%,#E3F6EC,#F7FBF9 72%)", "bgDark": "radial-gradient(420px 360px at 50% 36%,#123426,#08140F 72%)", "ink": "#0B2A1C", "mut": "#4A6457", "a1": "#19BA71", "a2": "#0A6B45", "acc": "#E9C46A", "head": "#0A6B45", "extraCss": "#offline-badge{display:none !important}", "deco": "<path d=\"M40 70a20 20 0 1 0 14 34a16 16 0 1 1 -14 -34z\" fill=\"#E9C46A\"/><g transform=\"translate(176 52)\"><g class=\"o-sw\"><path d=\"M14 0 v8\" stroke=\"#E9C46A\" stroke-width=\"2\"/><path d=\"M4 8h20l-2 6H6z\" fill=\"#E9C46A\"/><rect x=\"6\" y=\"14\" width=\"16\" height=\"22\" rx=\"4\" fill=\"#E9C46A\" opacity=\".55\"/><circle cx=\"14\" cy=\"25\" r=\"4\" fill=\"#fff\"/><path d=\"M4 36h20l-3 5H7z\" fill=\"#E9C46A\"/></g></g>", "lang": function () { return localStorage.getItem('hm_v1_lang') || localStorage.getItem('hmw_v1_lang') || 'en'; }, "dark": function () { return document.documentElement.classList.contains('dk'); }};
  var T = {"en": {"off": "Offline", "pill": "Offline · saved content available", "title": "You're offline", "try": "Try again", "auto": "Reconnects automatically", "cont": "Continue offline", "avail": "Available offline", "back": "Back online ✓", "msg": "Check your internet connection. Saved guides, duas and prayer times are still available.", "list": "Prayer times · Duas · Hajj guide · Quran you opened"}, "ar": {"off": "غير متصل", "pill": "غير متصل · المحتوى المحفوظ متاح", "title": "أنت غير متصل", "try": "حاول مجددًا", "auto": "يعاد الاتصال تلقائيًا", "cont": "المتابعة دون اتصال", "avail": "متاح دون اتصال", "back": "عاد الاتصال ✓", "msg": "تحقق من اتصالك بالإنترنت. الأدلة والأدعية ومواقيت الصلاة المحفوظة لا تزال متاحة.", "list": "مواقيت الصلاة · الأدعية · دليل الحج · السور التي فتحتها"}, "ha": {"off": "Babu intanet", "pill": "Babu intanet · abubuwan da aka ajiye suna nan", "title": "Babu intanet", "try": "Sake gwadawa", "auto": "Zai sake haɗawa da kansa", "cont": "Ci gaba ba tare da intanet ba", "avail": "Ana samu ba tare da intanet ba", "back": "Intanet ya dawo ✓", "msg": "Duba haɗin intanet ɗinka. Jagorori, addu'o'i da lokutan sallah da aka ajiye suna nan.", "list": "Lokutan sallah · Addu'o'i · Jagorar Hajji · Alkur'ani da ka buɗe"}, "ur": {"off": "آف لائن", "pill": "آف لائن · محفوظ مواد دستیاب ہے", "title": "آپ آف لائن ہیں", "try": "دوبارہ کوشش کریں", "auto": "خود بخود دوبارہ جڑ جائے گا", "cont": "آف لائن جاری رکھیں", "avail": "آف لائن دستیاب", "back": "دوبارہ آن لائن ✓", "msg": "اپنا انٹرنیٹ کنکشن چیک کریں۔ محفوظ گائیڈز، دعائیں اور نماز کے اوقات اب بھی دستیاب ہیں۔", "list": "نماز کے اوقات · دعائیں · حج گائیڈ · کھولی گئی سورتیں"}, "id": {"off": "Offline", "pill": "Offline · konten tersimpan tersedia", "title": "Anda sedang offline", "try": "Coba lagi", "auto": "Tersambung kembali otomatis", "cont": "Lanjutkan offline", "avail": "Tersedia offline", "back": "Kembali online ✓", "msg": "Periksa koneksi internet Anda. Panduan, doa, dan waktu salat yang tersimpan tetap tersedia.", "list": "Waktu salat · Doa · Panduan haji · Surah yang dibuka"}, "tr": {"off": "Çevrimdışı", "pill": "Çevrimdışı · kayıtlı içerik kullanılabilir", "title": "Çevrimdışısınız", "try": "Tekrar dene", "auto": "Otomatik olarak yeniden bağlanır", "cont": "Çevrimdışı devam et", "avail": "Çevrimdışı kullanılabilir", "back": "Yeniden çevrimiçi ✓", "msg": "İnternet bağlantınızı kontrol edin. Kayıtlı rehberler, dualar ve namaz vakitleri kullanılabilir.", "list": "Namaz vakitleri · Dualar · Hac rehberi · Açtığınız sureler"}};
  var inFrame = false; try { inFrame = window.parent !== window && !!window.parent.OFFL; } catch (e) {}
  function lang() { var l = 'en'; try { l = C.lang(); } catch (e) {} return T[l] ? l : 'en'; }
  function t(k) { var L = T[lang()]; return (L && L[k]) || T.en[k]; }
  function dark() { try { return C.dark(); } catch (e) { return false; } }
  var lastTap = 0, shown = false, wasOff = false, dismissedAt = 0, poll = 0, el = null, pill = null;

  function css() {
    if (document.getElementById('offl-css')) return;
    var s = document.createElement('style'); s.id = 'offl-css';
    s.textContent =
      '#offl{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px 28px calc(24px + env(safe-area-inset-bottom));font-family:' + C.font + ';background:' + C.bg + ';color:' + C.ink + ';opacity:0;transition:opacity .3s ease}' +
      '#offl.on{opacity:1}#offl.dk{background:' + C.bgDark + ';color:#E8F0EC}' +
      '#offl .o-top{position:absolute;top:calc(14px + env(safe-area-inset-top));left:18px;right:18px;display:flex;align-items:center;justify-content:space-between}' +
      '#offl .o-b{display:flex;gap:10px;align-items:center;font-weight:700;font-size:19px}#offl .o-b img{width:38px;height:38px;border-radius:11px}' +
      '#offl .o-pill,#offl-pill{font-size:12px;font-weight:700;padding:6px 12px;border-radius:99px;display:inline-flex;gap:6px;align-items:center;background:#FDECEC;color:#B42318}' +
      '#offl .o-pill i,#offl-pill i{width:8px;height:8px;border-radius:50%;background:currentColor;animation:offlP 1.4s ease-in-out infinite}' +
      '@keyframes offlP{50%{opacity:.25}}' +
      '#offl svg.o-ill{width:min(62vw,250px);height:auto}' +
      '#offl .o-w{animation:offlW 2.2s ease-in-out infinite}#offl .o-w2{animation-delay:.35s}' +
      '@keyframes offlW{0%,100%{opacity:.35}50%{opacity:1}}' +
      '#offl .o-sw{transform-origin:14px 0;animation:offlS 3.2s ease-in-out infinite}@keyframes offlS{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}' +
      '#offl h2{font-family:Lora,Georgia,"Times New Roman",serif;font-size:28px;margin:14px 0 0;font-weight:700;color:inherit}' +
      '#offl p{margin:10px auto 0;font-size:15px;line-height:1.55;max-width:30ch;color:' + C.mut + '}#offl.dk p{color:#BFD3C8}' +
      '#offl .o-try{margin-top:24px;width:100%;max-width:300px;height:52px;border-radius:16px;border:0;color:#fff;font:inherit;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;background:linear-gradient(135deg,' + C.a1 + ',' + C.a2 + ');box-shadow:0 12px 24px -12px ' + C.a2 + '}' +
      '#offl .o-try.busy span{display:inline-block;animation:offlR .8s linear infinite}@keyframes offlR{to{transform:rotate(360deg)}}' +
      '#offl .o-auto{margin-top:12px;font-size:12.5px;display:flex;align-items:center;gap:8px;color:' + C.mut + '}#offl.dk .o-auto{color:#BFD3C8}#offl .o-auto i{width:8px;height:8px;border-radius:50%;background:' + C.acc + '}' +
      '#offl .o-cont{margin-top:14px;background:none;border:0;font:inherit;font-size:14px;font-weight:600;color:' + C.a2 + ';text-decoration:underline;cursor:pointer}#offl.dk .o-cont{color:' + C.a1 + '}' +
      '#offl .o-saved{position:absolute;left:18px;right:18px;bottom:calc(20px + env(safe-area-inset-bottom));max-width:480px;margin:0 auto;border-radius:18px;padding:14px 16px;display:flex;gap:12px;align-items:center;text-align:start;font-size:13px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.08);color:' + C.mut + '}' +
      '#offl.dk .o-saved{background:rgba(255,255,255,.06);box-shadow:none;color:#BFD3C8}#offl .o-saved b{display:block;font-size:14px;color:' + C.ink + '}#offl.dk .o-saved b{color:#E8F0EC}' +
      '#offl .o-shake{animation:offlK .4s}@keyframes offlK{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
      '@media (max-height:640px){#offl .o-saved{display:none}#offl svg.o-ill{width:170px}}' +
      '#offl-pill{position:fixed;left:50%;top:calc(70px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482999;box-shadow:0 6px 18px rgba(0,0,0,.15);font-family:' + C.font + ';pointer-events:none}' +
      '#offl-toast{position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483001;background:' + C.a2 + ';color:#fff;font:600 14px ' + C.font + ';padding:12px 18px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.25);transition:opacity .3s}' +
      (C.extraCss || '');
    document.head.appendChild(s);
  }

  function ill() {
    var w = dark() ? '#2B3B35' : '#CBD5D0';
    return '<svg class="o-ill" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="104" fill="' + (dark() ? 'rgba(255,255,255,.05)' : '#fff') + '" stroke="' + C.acc + '" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 7"/>' +
      '<g transform="translate(70 40)"><rect width="100" height="168" rx="18" fill="#0E1714"/><rect x="6" y="8" width="88" height="152" rx="13" fill="' + (dark() ? '#16231E' : '#F3F7F5') + '"/><rect x="6" y="8" width="88" height="40" rx="13" fill="' + C.head + '"/><rect x="6" y="34" width="88" height="14" fill="' + C.head + '"/>' +
      '<image href="' + C.logo + '" x="16" y="16" width="22" height="22"/><rect x="44" y="22" width="40" height="6" rx="3" fill="#fff" opacity=".7"/>' +
      '<g transform="translate(50 104)" fill="none" stroke-linecap="round" stroke-width="6"><path class="o-w" d="M-30 -10a42 42 0 0 1 60 0" stroke="' + w + '"/><path class="o-w o-w2" d="M-19 1a27 27 0 0 1 38 0" stroke="' + w + '"/><circle cx="0" cy="14" r="5" fill="' + w + '" stroke="none"/><line x1="-26" y1="-24" x2="26" y2="28" stroke="' + C.acc + '"/></g>' +
      '<rect x="22" y="138" width="56" height="8" rx="4" fill="' + (dark() ? '#24332D' : '#DDE6E2') + '"/></g>' + C.deco + '</svg>';
  }

  function build() {
    css();
    el = document.createElement('div'); el.id = 'offl'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-live', 'polite');
    el.setAttribute('data-noi18n', ''); el.className = 'notranslate' + (dark() ? ' dk' : '');
    var rtl = lang() === 'ar' || lang() === 'ur'; el.dir = rtl ? 'rtl' : 'ltr';
    el.innerHTML = '<div class="o-top"><div class="o-b"><img src="' + C.logo + '" alt="">' + C.name + '</div><span class="o-pill"><i></i>' + t('off') + '</span></div>' +
      ill() + '<h2>' + t('title') + '</h2><p>' + t('msg') + '</p>' +
      '<button type="button" class="o-try"><span>↻</span>' + t('try') + '</button>' +
      '<div class="o-auto"><i></i>' + t('auto') + '</div>' +
      '<button type="button" class="o-cont">' + t('cont') + '</button>' +
      '<div class="o-saved"><span style="font-size:22px">📥</span><div><b>' + t('avail') + '</b>' + t('list') + '</div></div>';
    document.body.appendChild(el);
    el.querySelector('.o-try').onclick = function () { check(true); };
    el.querySelector('.o-cont').onclick = function () { dismissedAt = Date.now(); hide(); };
    requestAnimationFrame(function () { el.classList.add('on'); });
  }

  function show() {
    if (inFrame) { try { window.parent.OFFL.show(); } catch (e) {} return; }
    if (shown || Date.now() - dismissedAt < 30000) return;
    shown = true; build();
    clearInterval(poll); poll = setInterval(function () { check(false); }, 5000);
  }
  function hide() {
    if (!el) return; clearInterval(poll); shown = false;
    var e = el; el = null; e.classList.remove('on'); setTimeout(function () { e.remove(); }, 320);
  }
  function toast(msg) {
    css(); var d = document.createElement('div'); d.id = 'offl-toast'; d.setAttribute('data-noi18n', ''); d.className = 'notranslate'; d.textContent = msg;
    var old = document.getElementById('offl-toast'); if (old) old.remove();
    document.body.appendChild(d); setTimeout(function () { d.style.opacity = '0'; setTimeout(function () { d.remove(); }, 320); }, 2400);
  }
  function probe() {
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 5000);
    return realFetch(location.origin + '/__online?' + Date.now(), { method: 'HEAD', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function () { clearTimeout(to); return true; }, function () { clearTimeout(to); return false; });
  }
  function check(byUser) {
    var b = el && el.querySelector('.o-try'); if (byUser && b) b.classList.add('busy');
    probe().then(function (ok) {
      if (b) b.classList.remove('busy');
      if (ok) { online(); }
      else if (byUser && el) { var h = el.querySelector('h2'); h.classList.remove('o-shake'); void h.offsetWidth; h.classList.add('o-shake'); }
    });
  }
  function setPill(on) {
    if (inFrame) return;
    if (on && !pill) { css(); pill = document.createElement('div'); pill.id = 'offl-pill'; pill.setAttribute('data-noi18n', ''); pill.className = 'notranslate'; pill.innerHTML = '<i></i>' + t('off'); pill.title = t('pill'); document.body.appendChild(pill); }
    if (!on && pill) { pill.remove(); pill = null; }
  }
  function online() {
    setPill(false); var was = shown || wasOff; hide(); wasOff = false; dismissedAt = 0;
    if (was && !inFrame) toast(t('back'));
  }
  function offline() { wasOff = true; setPill(true); }

  // a failed request soon after a tap means the user asked for something that needs the internet
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  document.addEventListener('pointerdown', function () { lastTap = Date.now(); }, true);
  document.addEventListener('click', function () { lastTap = Date.now(); }, true);
  if (realFetch) {
    window.fetch = function () {
      var p = realFetch.apply(window, arguments);
      p.catch(function (err) {
        if (err && err.name === 'AbortError') return;
        if (Date.now() - lastTap > 4000) return;
        if (navigator.onLine === false) { offline(); show(); return; }
        probe().then(function (ok) { if (!ok) { offline(); show(); } });
      });
      return p;
    };
  }
  window.addEventListener('offline', offline);
  window.addEventListener('online', function () { check(false); });
  function init() { if (navigator.onLine === false) offline(); }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);

  window.OFFL = { show: show, hide: hide, check: function () { check(true); } };
})();
