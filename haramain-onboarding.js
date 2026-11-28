/* Haramain onboarding — seven scenes that play like a short film (slow camera movement, auto-advance),
   swipe or tap Next to move, Skip jumps to the last page. Shown whenever the sign-in page would show. */
(function () {
  'use strict';
  var STEPS = [
    { img: 'p_plane', pos: '38% 50%', a: 'Welcome to', b: 'Haramain', t: 'Your companion for Hajj and Umrah: guidance, worship tools and a Pi wallet in one app.' },
    { img: 'p_kaaba', pos: '50% 40%', a: 'Makkah,', b: 'step by step', t: 'Each ritual explained in order, with Tawaf and Sa\'i counters and prayer times for the Haram.' },
    { img: 'p_madinah', pos: '50% 40%', a: 'Madinah,', b: 'with clear guidance', t: 'Visit the Prophet\'s Mosque ﷺ with duas, the Holy Quran and practical guidance.' },
    { img: 'p_w_shop', pos: '50% 40%', still: 1, a: 'Haramain Wallet', b: 'pay in Pi', t: 'Pay shops and hotels around the Haram by scanning a QR code, with a receipt for every payment.' },
    { img: 'p_w_family', pos: '50% 40%', still: 1, a: 'Send Pi', b: 'to your family', t: 'Send and receive Pi by @username in seconds. Every transfer is recorded on the Pi blockchain.' },
    { img: 'p_w_group', pos: '50% 40%', still: 1, a: 'Share costs', b: 'with your group', t: 'Split transport, meals and accommodation, and see who has paid.' },
    { img: 'p_night', pos: '30% 50%', still: 1, live: 1, a: 'Haramain Pi', b: 'live and verified', t: 'See the live Pi rate in your currency. Every Haramain receipt can be verified on the Pi blockchain.' }
  ];
  var DUR = 6500, root = 'onboarding/';
  // live Pi rate shown on the phone in the last scene (real data from /pi-price; nothing shown until it arrives)
  var PHONE = '<div class="hob-phone" aria-hidden="true"><div class="hob-ph-scr"><div class="hob-ph-hd"><img src="logo.svg" alt=""><b>Haramain Wallet</b></div>' +
    '<div class="hob-ph-bd"><div class="hob-ph-row"><span class="hob-ph-l">Pi rate</span><span class="hob-ph-live"><i></i>Live</span></div>' +
    '<div class="hob-ph-one" dir="ltr">1 π =</div><div class="hob-ph-big" id="hob-ph-big" dir="ltr">…</div>' +
    '<div class="hob-ph-chg" id="hob-ph-chg" dir="ltr"></div><svg class="hob-ph-sp" id="hob-ph-sp" viewBox="0 0 100 34" preserveAspectRatio="none"></svg>' +
    '<div class="hob-ph-alt" id="hob-ph-alt" dir="ltr"></div><div class="hob-ph-up"><span>Updated</span> <b id="hob-ph-up" dir="ltr">…</b></div></div></div></div>';
  function fmt(v, c) {
    if (v == null || !isFinite(v)) return '…';
    var d = v < 1 ? 4 : v < 100 ? 2 : 0;
    try { return new Intl.NumberFormat('en', { style: 'currency', currency: c, minimumFractionDigits: d, maximumFractionDigits: d }).format(v); } catch (e) { return v.toFixed(d) + ' ' + c; }
  }
  function paintRate() {
    var P = window.PiPrice, d = P && P.get(); if (!d || !d.usd) return;
    var loc = (P.local && P.local().code) || 'USD', main = loc === 'USD' ? 'SAR' : loc, mv = P.rateIn(main), alt = main === 'USD' ? null : d.usd;
    if (mv == null) { main = 'USD'; mv = d.usd; alt = d.sar; }
    var q = function (id) { return document.getElementById(id); };
    if (!q('hob-ph-big')) return;
    q('hob-ph-big').textContent = fmt(mv, main);
    q('hob-ph-alt').textContent = alt ? '1 π = ' + fmt(alt, main === 'USD' ? 'SAR' : 'USD') : '';
    var ch = +d.change24h || 0; q('hob-ph-chg').textContent = (ch >= 0 ? '▲ ' : '▼ ') + Math.abs(ch).toFixed(2) + '% · 24h';
    q('hob-ph-chg').className = 'hob-ph-chg ' + (ch >= 0 ? 'hob-up' : 'hob-dn');
    var t = d.updated ? new Date(d.updated) : new Date(); q('hob-ph-up').textContent = isNaN(t) ? '' : t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    var sp = d.spark || [];
    if (sp.length > 2) { var mn = Math.min.apply(0, sp), mx = Math.max.apply(0, sp), r = (mx - mn) || 1;
      var pts = sp.map(function (v, k) { return (k / (sp.length - 1) * 100).toFixed(2) + ',' + (30 - (v - mn) / r * 26).toFixed(2); }).join(' ');
      q('hob-ph-sp').innerHTML = '<polyline points="0,34 ' + pts + ' 100,34" fill="rgba(25,186,113,.16)" stroke="none"/><polyline points="' + pts + '" fill="none" stroke="#19BA71" stroke-width="1.6" vector-effect="non-scaling-stroke"/>'; }
  }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function build() {
    var landing = document.getElementById('landing');
    if (!landing || getComputedStyle(landing).display === 'none') return;
    var el = document.createElement('section'); el.id = 'hob'; el.setAttribute('aria-label', 'Welcome to Haramain');
    el.innerHTML =
      '<div class="hob-media">' + STEPS.map(function (s, i) { return '<div class="hob-img' + (i === 0 ? ' on' : '') + '"><i style="background-image:url(' + root + s.img + '-bg.webp)"></i><img alt="" decoding="async" style="object-position:' + s.pos + '" ' + (i < 2 ? 'src' : 'data-src') + '="' + root + s.img + '.webp?v=6">' + (s.live ? PHONE : '') + '</div>'; }).join('') +
        '<div class="hob-shade"></div></div>' +
      '<header class="hob-top"><div class="hob-brand"><img src="logo.svg" alt=""><b>Haramain</b></div>' +
        '<div class="hob-right"><span class="hob-count" id="hob-count" dir="ltr">1 / ' + STEPS.length + '</span><button type="button" class="hob-skip">Skip</button></div></header>' +
      '<div class="hob-panel">' +
        '<div class="hob-copy" data-hmi-ctx="onb">' + STEPS.map(function (s, i) { return '<div class="hob-txt' + (i === 0 ? ' on' : '') + '"><h2>' + s.a + '<span>' + s.b + '</span></h2><p>' + s.t + '</p></div>'; }).join('') + '</div>' +
        '<div class="hob-bars" aria-hidden="true">' + STEPS.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
        '<div class="hob-actions"><button type="button" class="hob-next" aria-label="Next">Next <span>→</span></button></div>' +
        '<div class="hob-final"><button type="button" class="hob-pi"><span>π</span> Sign in with Pi</button><button type="button" class="hob-guest">Continue as guest</button></div>' +
        '<p class="hob-legal" dir="ltr"><span class="hob-full"><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms-of-service">Terms of Service</a><br></span>© 2026 Haramain</p>' +
      '</div>';
    document.body.appendChild(el);
    document.documentElement.classList.add('hob-on');

    var imgs = el.querySelectorAll('.hob-img'), txts = el.querySelectorAll('.hob-txt'), bars = el.querySelectorAll('.hob-bars b');
    var i = 0, t0 = performance.now(), paused = false, pausedAt = 0, raf = 0;
    function load(k) { var im = imgs[k] && imgs[k].querySelector('img'); if (im && im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } }
    function go(k) {
      k = Math.max(0, Math.min(STEPS.length - 1, k)); if (k === i && k !== 0) return;
      imgs[i].classList.remove('on'); txts[i].classList.remove('on');
      i = k; load(i); load(i + 1);
      imgs[i].classList.remove('kb'); void imgs[i].offsetWidth; imgs[i].classList.add('on', reduce || STEPS[i].still ? 'still' : 'kb');
      txts[i].classList.add('on');
      el.querySelector('#hob-count').textContent = (i + 1) + ' / ' + STEPS.length;
      el.classList.toggle('last', i === STEPS.length - 1);
      t0 = performance.now();
    }
    function tick(now) {
      var p = paused ? (pausedAt - t0) / DUR : (now - t0) / DUR;
      bars.forEach(function (b, k) { b.style.width = (k < i ? 100 : k > i ? 0 : Math.min(100, p * 100)) + '%'; });
      if (!paused && p >= 1 && i < STEPS.length - 1) go(i + 1);
      raf = requestAnimationFrame(tick);
    }
    imgs[0].classList.add(reduce || STEPS[0].still ? 'still' : 'kb'); load(1);
    raf = requestAnimationFrame(tick);

    function close() { cancelAnimationFrame(raf); el.classList.add('out'); document.documentElement.classList.remove('hob-on'); setTimeout(function () { el.remove(); }, 380); }
    el.querySelector('.hob-skip').onclick = function () { go(STEPS.length - 1); };
    el.querySelector('.hob-next').onclick = function () { go(i + 1); };
    el.querySelector('.hob-pi').onclick = function () { close(); try { piLogin(); } catch (e) {} };
    el.querySelector('.hob-guest').onclick = function () { close(); try { guestLogin(); } catch (e) {} };
    // swipe + hold to pause
    var sx = 0, sy = 0, st = 0;
    el.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); paused = true; pausedAt = performance.now(); }, { passive: true });
    el.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      t0 += performance.now() - pausedAt; paused = false;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(i + (dx < 0 ? 1 : -1));
    }, { passive: true });
    document.addEventListener('keydown', function k(e) { if (!document.body.contains(el)) return document.removeEventListener('keydown', k); if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
    if (window.PiPrice) { try { PiPrice.watch(); } catch (e) {} }
    var rt = setInterval(function () { if (!document.body.contains(el)) return clearInterval(rt); paintRate(); }, 2000); paintRate();
    window.HOB = { go: go };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 30); }); else setTimeout(build, 30);
})();
