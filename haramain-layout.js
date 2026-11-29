/* Haramain layout: a calmer arrangement of the existing screens.
   Home: wallet card, main actions, services, prayer, today, tools. Header: name, alerts, profile.
   Profile: grouped list rows. Nothing here adds or removes a feature. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var CHEV = '<svg class="hl-chev" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>';
  var MAIN = [['💎', 'Wallet', "goS('payments')"], ['📖', 'Quran', "goS('quran')"], ['🕰️', 'Prayer times', "hmOpen('worship')"], ['🧭', 'Qibla', "hmOpen('worship','qibla')"]];
  var SVC = [['🕋', 'Tawaf', "hmOpen('worship','tawaf')"], ['🤲', 'Duas', "hmOpen('worship','dua-lib')"], ['📜', '40 Hadith', "goS('hadith')"], ['💬', 'Ask', "goS('ai')"],
    ['📋', 'Checklist', "goS('checklist')"], ['📍', 'Live location', "openTracker()"], ['🤝', 'Zakat', "oUtil('zakat');goS('payments')"], ['🆘', 'Emergency', "hmOpen('emergency')"]];
  var LANGS = [['en', 'English'], ['ar', 'العربية'], ['ha', 'Hausa'], ['ur', 'اردو'], ['id', 'Bahasa Indonesia'], ['tr', 'Türkçe']];

  function tile(t) { return '<button type="button" class="hl-t" onclick="' + t[2] + '"><i>' + t[0] + '</i><span>' + esc(t[1]) + '</span></button>'; }
  function row(ic, label, action, extra) {
    return '<button type="button" class="hl-row" onclick="' + action + '"><i>' + ic + '</i><span class="hl-lbl">' + esc(label) + '</span>' + (extra || '') + CHEV + '</button>';
  }
  function group(title, rows) { return '<div class="hl-gt">' + esc(title) + '</div><div class="hl-g">' + rows.join('') + '</div>'; }
  function curLangName() { var l = 'en'; try { l = localStorage.getItem('hm_v1_lang') || 'en'; } catch (e) {} for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === l) return LANGS[i][1]; return 'English'; }

  /* header: name on the left, alerts and profile on the right */
  function header() {
    var r = document.querySelector('#hdr .hdr-r'); if (!r || $('hl-av')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'hl-av'; b.className = 'hl-av'; b.setAttribute('aria-label', 'Profile');
    b.onclick = function () { try { goS('profile'); } catch (e) {} };
    r.appendChild(b); paintAv();
  }
  function paintAv() {
    var b = $('hl-av'); if (!b) return;
    var u = (typeof user !== 'undefined' && user && user.username && !user.guest) ? user.username : '';
    b.textContent = u ? u.charAt(0).toUpperCase() : '👤';
  }

  /* home order */
  function home() {
    var top = $('hh-top'), dash = $('s-dashboard'); if (!top || !dash || $('hl-main')) return !!$('hl-main');
    var qa = top.querySelector('.hh-qa'), qh = qa && qa.previousElementSibling;
    var box = document.createElement('div');
    box.innerHTML = '<div class="hl-card hl-main" id="hl-main">' + MAIN.map(tile).join('') + '</div>' +
      '<div class="hl-card hl-svc" id="hl-svc">' + SVC.map(tile).join('') + '</div>';
    var pic = $('hh-picard'); if (!pic) return false;
    pic.after(box.children[0]); $('hl-main').after(box.children[0]);
    if (qa) qa.style.display = 'none'; if (qh && qh.classList.contains('hh-sec')) qh.style.display = 'none';
    // prayer right after the services, then today, hadith and the tools
    var np = $('next-prayer-card'), pl = np && np.previousElementSibling;
    var after = $('hl-svc');
    if (np) { if (pl && pl.classList.contains('sec-label')) pl.style.display = 'none'; after.after(np); after = np; }
    var today = $('hm-today'); if (today) { after.after(today); after = today; }
    var days = top.querySelector('.hh-days'); if (days) { after.after(days); after = days; var dua = days.querySelector('.hh-dua'); if (dua) dua.style.display = 'none'; }
    var habit = $('hm-habit'); if (habit) { after.after(habit); after = habit; }
    // the tools search and groups follow
    var sec = Array.prototype.slice.call(top.querySelectorAll('.hh-sec')).filter(function (s) { return /All tools/.test(s.textContent) || s.querySelector('h3'); }).pop();
    ['hh-q2', 'hh-chips', 'nv-home'].forEach(function (id) { var e = $(id); if (e && sec) dash.appendChild(e); });
    if (sec) { var h = sec; dash.insertBefore(h, $('hh-q2')); }
    // the old duplicate blocks stay hidden: Arafat countdown (Today shows the same days), old quick action grid
    var hc = dash.querySelector('.hc-grid'); if (hc && hc.closest('.card')) hc.closest('.card').style.display = 'none';
    var oq = dash.querySelector('.qa-grid'); if (oq) { oq.style.display = 'none'; var ol = oq.previousElementSibling; if (ol && ol.classList.contains('sec-label')) ol.style.display = 'none'; }
    // weather and progress go last, after the tools
    var w = $('weather-widget'); if (w) { var wl = w.previousElementSibling; if (wl && wl.classList.contains('sec-label')) dash.appendChild(wl); dash.appendChild(w); }
    var pr = Array.prototype.slice.call(dash.querySelectorAll('.sec-label')).filter(function (s) { return /progress/i.test(s.textContent); })[0];
    if (pr) { var pc = pr.nextElementSibling; dash.appendChild(pr); if (pc) dash.appendChild(pc); }
    return true;
  }

  /* profile as grouped rows */
  function profile() {
    var p = $('s-profile'); if (!p || $('hl-prof')) return;
    var tg = p.querySelector('.tgrid'), legal = p.querySelector('.hm-legal');
    var safety = tg ? Array.prototype.slice.call(tg.querySelectorAll('.tc')).map(function (c) {
      var ic = c.querySelector('.tc-icon'), nm = c.querySelector('.tc-name'), on = c.getAttribute('onclick') || '';
      var tag = c.querySelector('.tc-tag');
      return row(ic ? ic.textContent : '•', nm ? nm.textContent : '', on, tag ? '<em class="hl-tag">' + esc(tag.textContent) + '</em>' : '');
    }) : [];
    var html = '<div id="hl-prof">' +
      (safety.length ? group('Safety & identity', safety) : '') +
      group('Account', [
        row('🧾', 'Transaction history', "document.getElementById('tx-list').scrollIntoView({behavior:'smooth',block:'start'})"),
        row('🎁', 'Daily reward', "(document.querySelector('#s-profile .rew-card')||document.body).scrollIntoView({behavior:'smooth',block:'center'})"),
        row('⭐', 'Supporter Pass', "(document.querySelector('#s-profile .prem-card')||document.body).scrollIntoView({behavior:'smooth',block:'center'})")]) +
      group('Preferences', [
        row('🌐', 'Language', 'hlLang()', '<span class="hl-val" id="hl-lang-v">' + esc(curLangName()) + '</span>'),
        row('🔔', 'Notifications', "goS('notifs')")]) +
      group('About', [
        row('🕋', 'About Haramain', "openModal('modal-about')"),
        row('📋', 'Terms of Service', "location.href='/terms-of-service'"),
        row('🔒', 'Privacy Policy', "location.href='/privacy-policy'"),
        row('✉️', 'Contact us', "location.href='mailto:support.haramain@gmail.com'")]) +
      '</div>';
    var anchor = p.querySelector('.tiles') || p.querySelector('.prof-hero');
    if (anchor) anchor.insertAdjacentHTML('afterend', html);
    if (tg) { tg.style.display = 'none'; var tl = tg.previousElementSibling; if (tl && tl.classList.contains('sec-label')) tl.style.display = 'none'; }
    if (legal) legal.style.display = 'none';
  }

  window.hlLang = function () {
    var cur = 'en'; try { cur = localStorage.getItem('hm_v1_lang') || 'en'; } catch (e) {}
    var w = document.createElement('div'); w.className = 'hl-sheet'; w.setAttribute('role', 'dialog');
    w.innerHTML = '<div class="hl-sh"><div class="hl-sh-h"><b>Language</b><button type="button" class="hl-x" aria-label="Close">✕</button></div>' +
      LANGS.map(function (l) { return '<button type="button" class="hl-opt' + (l[0] === cur ? ' on' : '') + '" data-l="' + l[0] + '"><span dir="auto">' + esc(l[1]) + '</span><i></i></button>'; }).join('') + '</div>';
    w.setAttribute('data-noi18n', '');
    w.addEventListener('click', function (e) {
      if (e.target === w || e.target.closest('.hl-x')) { w.remove(); return; }
      var o = e.target.closest('.hl-opt'); if (!o) return;
      try { setLang(o.getAttribute('data-l'), null); } catch (x) {}
      var s = $('hdr-lang'); if (s) s.value = o.getAttribute('data-l');
      var v = $('hl-lang-v'); if (v) v.textContent = o.querySelector('span').textContent;
      w.remove();
    });
    document.body.appendChild(w);
  };

  /* About: version from the installed app files */
  function aboutVersion() {
    var el = $('about-ver'); if (!el || !window.caches) return;
    caches.keys().then(function (k) { var m = k.map(function (n) { return /^haramain-v(\d+)$/.exec(n); }).filter(Boolean).sort(function (a, b) { return b[1] - a[1]; })[0]; if (m) el.textContent = 'Version 1.' + m[1]; }).catch(function () {});
  }

  function run() {
    try { header(); paintAv(); } catch (e) {}
    try { home(); } catch (e) {}
    try { profile(); } catch (e) {}
  }
  function start() {
    run(); aboutVersion();
    var n = 0, t = setInterval(function () { run(); if (++n > 40 || ($('hl-main') && $('hl-prof') && $('hl-av'))) clearInterval(t); }, 250);
    setInterval(paintAv, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 400); }); else setTimeout(start, 400);
})();
