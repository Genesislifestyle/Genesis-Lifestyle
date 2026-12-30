/* Genesis Lifestyle Customer Support chat widget.
   Rendered only when admin toggle is ON and a usable API key is configured
   (checked via /api/ai/config — keys never reach the browser).
   Browsing interests (recent searches + viewed products/dwell) stay in this
   browser's localStorage and are sent only with chat/suggestion requests. */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var waNum = function () {
    try { if (typeof SET !== 'undefined' && SET.contact && SET.contact.whatsapp) return SET.contact.whatsapp; } catch (e) {}
    try { if (typeof CFG !== 'undefined' && CFG.wa) return CFG.wa; } catch (e) {}
    return '8801608669888';
  };
  var waLink = function (t) { return 'https://wa.me/' + waNum() + '?text=' + encodeURIComponent(t); };
  var money = function (n) { return '৳' + Number(n || 0).toLocaleString('en-IN'); };

  /* ---------- interest tracking (client-side only) ---------- */
  var LS_KEY = 'gl_cs_interests';
  function loadInterests() {
    try {
      var v = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (v && typeof v === 'object') return {
        searches: Array.isArray(v.searches) ? v.searches.slice(0, 5) : [],
        viewed: v.viewed && typeof v.viewed === 'object' ? v.viewed : {},
        cats: v.cats && typeof v.cats === 'object' ? v.cats : {}
      };
    } catch (e) {}
    return { searches: [], viewed: {}, cats: {} };
  }
  function saveInterests(it) { try { localStorage.setItem(LS_KEY, JSON.stringify(it)); } catch (e) {} }
  function recordSearch(q) {
    q = String(q || '').trim().slice(0, 60);
    if (q.length < 2) return;
    var it = loadInterests();
    it.searches = [q].concat(it.searches.filter(function (x) { return x.toLowerCase() !== q.toLowerCase(); })).slice(0, 5);
    saveInterests(it);
  }
  function productCat(id) {
    try {
      if (typeof P !== 'undefined' && Array.isArray(P)) {
        var p = P.find(function (x) { return x.id === id; });
        if (p) return p.c || p.category || '';
      }
    } catch (e) {}
    return '';
  }
  var dwell = null; // {id, cat, since}
  function flushDwell() {
    if (!dwell) return;
    var secs = Math.min(300, Math.round((Date.now() - dwell.since) / 1000));
    var d = dwell; dwell = null;
    if (secs < 2) return;
    var it = loadInterests();
    var prev = it.viewed[d.id] || { cat: d.cat, secs: 0 };
    prev.cat = d.cat || prev.cat || '';
    prev.secs = Math.min(600, (prev.secs || 0) + secs);
    prev.at = Date.now();
    it.viewed[d.id] = prev;
    var ids = Object.keys(it.viewed).sort(function (a, b) { return (it.viewed[b].at || 0) - (it.viewed[a].at || 0); });
    ids.slice(15).forEach(function (id) { delete it.viewed[id]; });
    if (prev.cat) it.cats[prev.cat] = Math.min(3600, (it.cats[prev.cat] || 0) + secs);
    saveInterests(it);
  }
  function trackRoute() {
    flushDwell();
    var h = location.hash || '';
    var qm = h.match(/[?&]q=([^&]+)/);
    if (qm) { try { recordSearch(decodeURIComponent(qm[1].replace(/\+/g, ' '))); } catch (e) {} }
    var pm = h.match(/^#\/product\/([A-Za-z0-9_-]+)/);
    if (pm) dwell = { id: pm[1], cat: productCat(pm[1]), since: Date.now() };
  }
  window.addEventListener('hashchange', trackRoute);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) flushDwell();
    else if (!dwell) trackRoute();
  });
  var searchTimer = null;
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'INPUT') return;
    var ph = (el.placeholder || '') + ' ' + (el.id || '');
    if (!/search|sq/i.test(ph)) return;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { recordSearch(el.value); }, 900);
  });
  trackRoute();

  function interestsPayload() {
    flushDwell();
    var it = loadInterests();
    var viewed = Object.keys(it.viewed).map(function (id) {
      return { id: id, cat: it.viewed[id].cat || '', secs: it.viewed[id].secs || 0 };
    }).sort(function (a, b) { return b.secs - a.secs; }).slice(0, 10);
    return { searches: it.searches.slice(0, 5), viewed: viewed, cats: it.cats };
  }
  function hasInterests(p) {
    return p.searches.length || p.viewed.length || Object.keys(p.cats).length;
  }

  (function loadCfg(tries) {
    fetch('/api/ai/config', { headers: { accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (cfg && cfg.ready) init(cfg);
        else if (tries < 2) setTimeout(function () { loadCfg(tries + 1); }, 3000);
      })
      .catch(function () { if (tries < 2) setTimeout(function () { loadCfg(tries + 1); }, 3000); });
  })(0);

  function init(cfg) {
    var style = document.createElement('style');
    style.textContent =
      '.cspanel,.cspanel *,.csbtn{box-sizing:border-box}' +
      '.csbtn{position:fixed;right:1rem;bottom:calc(5.4rem + env(safe-area-inset-bottom,0px));z-index:20;border:0;border-radius:99px;background:#111;color:#F3D27A;display:flex;align-items:center;justify-content:center;width:52px;height:52px;padding:0;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)}' +
      '.csbtn svg{width:26px;height:26px}' +
      'body[data-route="cart"] .csbtn,body[data-route="checkout"] .csbtn{bottom:calc(9.6rem + env(safe-area-inset-bottom,0px))}' +
      '@media(max-width:760px){body[data-route="product"] .csbtn{bottom:calc(9.6rem + env(safe-area-inset-bottom,0px))}body[data-route="product"] .cspanel{bottom:calc(13.8rem + env(safe-area-inset-bottom,0px));height:min(460px,58vh)}}' +
      '.cspanel{position:fixed;right:1rem;bottom:calc(9.6rem + env(safe-area-inset-bottom,0px));z-index:30;width:min(380px,calc(100vw - 2rem));height:min(560px,74vh);background:#fff;color:#161616;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-size:.95rem}' +
      'body[data-route="cart"] .cspanel,body[data-route="checkout"] .cspanel{bottom:calc(13.8rem + env(safe-area-inset-bottom,0px));height:min(460px,58vh)}' +
      '.cshd{flex-shrink:0;background:#111;color:#fff;padding:.8rem 1rem;display:flex;align-items:center;gap:.6rem;min-width:0;max-width:100%}' +
      '.cshd b{flex:1;min-width:0;font-size:1rem;overflow-wrap:anywhere}.cshd small{display:block;color:#F3D27A;font-weight:400}' +
      '.cshd button{background:none;border:0;color:#fff;font-size:1.15rem;cursor:pointer;padding:.2rem .4rem}' +
      '.csmsgs{flex:1;min-height:0;min-width:0;width:100%;max-width:100%;overflow-y:auto;overflow-x:hidden;padding:.9rem;display:flex;flex-direction:column;gap:.55rem;background:#F7F4EE}' +
      '.csmsgs>*{min-width:0;max-width:100%;flex:0 0 auto}' +
      '.csm{max-width:85%;min-width:0;padding:.6rem .8rem;border-radius:14px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}' +
      '.csm a{overflow-wrap:anywhere;word-break:break-all}' +
      '.csm.bot{background:#fff;border:1px solid #E7DFCE;border-bottom-left-radius:4px;align-self:flex-start}' +
      '.csm.me{background:#111;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}' +
      '.csdots{display:flex;gap:4px;align-items:center;padding:.75rem .9rem}' +
      '.csdots i{width:7px;height:7px;border-radius:50%;background:#999;animation:csbounce 1.2s infinite}' +
      '.csdots i:nth-child(2){animation-delay:.15s}.csdots i:nth-child(3){animation-delay:.3s}' +
      '@keyframes csbounce{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-5px);opacity:1}}' +
      '.cschips{flex-shrink:0;display:flex;gap:.45rem;flex-wrap:wrap;min-width:0;max-width:100%;overflow:hidden;padding:.55rem .9rem;background:#F7F4EE}' +
      '.cschips button{border:1px solid #D9B65A;background:#fff;border-radius:99px;padding:.4rem .8rem;cursor:pointer;font-size:.85rem;max-width:100%;white-space:normal;text-align:left;overflow-wrap:anywhere}' +
      '.cscards{display:flex;flex:0 0 auto;align-items:stretch;gap:.6rem;width:100%;max-width:100%;min-width:0;height:308px;min-height:308px;overflow-x:auto;overflow-y:hidden;padding:.2rem .1rem .5rem;align-self:stretch;scrollbar-width:thin;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}' +
      '.cscard{flex:0 0 160px;width:160px;height:292px;min-height:292px;background:#fff;color:#111;border:1px solid #E7DFCE;border-radius:12px;overflow:hidden;display:flex;flex-direction:column}' +
      '.cscard img{flex:0 0 auto;width:100%;height:118px;min-height:118px;aspect-ratio:4/3;object-fit:cover;display:block;background:#eee;cursor:pointer}' +
      '.cscard .csbd{padding:.5rem .55rem;display:flex;flex-direction:column;gap:.25rem;flex:1 1 auto;min-height:0;min-width:0}.cscard .csbd>*{flex:0 0 auto}' +
      '.cscard .csnm{color:#111;font-weight:600;font-size:.86rem;line-height:19px;height:38px;min-height:38px;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.cscard .cspr{color:#111;font-weight:700;font-size:.95rem;line-height:20px;height:20px;margin:0}.cscard .cspr s{color:#888;font-weight:400;font-size:.82rem;margin-left:.3rem}' +
      '.cscard .cssz{color:#666;font-size:.78rem;line-height:17px;height:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.cscard .csrow{display:flex;gap:.4rem;margin-top:auto;padding-top:.35rem;height:40px}' +
      '.cscard button{flex:1;height:34px;border-radius:8px;padding:.45rem .2rem;border:1px solid #111;cursor:pointer;font-size:.8rem;font-weight:600;background:#fff}' +
      '.cscard button.ord{background:#111;color:#F3D27A}' +
      '.csord{background:#fff;border:1px solid #D9B65A;border-radius:12px;padding:.8rem;align-self:stretch;width:100%;max-width:100%;min-width:0;overflow-wrap:anywhere}' +
      '.csord p{display:flex;justify-content:space-between;gap:1rem;margin:.3rem 0;min-width:0}.csord p span,.csord p b{min-width:0;overflow-wrap:anywhere}' +
      '.csord .csrow{display:flex;gap:.5rem;margin-top:.7rem}' +
      '.csord button{flex:1;border-radius:10px;padding:.65rem;border:1px solid #111;cursor:pointer;font-weight:600}' +
      '.csord .ok{background:#111;color:#F3D27A}.csord .no{background:#fff}' +
      '.csfoot{flex-shrink:0;display:flex;gap:.5rem;padding:.7rem;border-top:1px solid #eee;background:#fff;min-width:0;max-width:100%}' +
      '.csfoot textarea{flex:1;min-width:0;width:100%;border:1px solid #ddd;border-radius:12px;padding:.6rem;resize:none;font:inherit;max-height:90px}' +
      '.csfoot button{background:#111;color:#F3D27A;border:0;border-radius:12px;padding:0 1.1rem;font-weight:700;cursor:pointer}' +
      '.csfoot button:disabled{opacity:.5}' +
      '.cspdbtn{white-space:normal;overflow-wrap:anywhere}' +
      '@media (max-width:480px){.cspanel{right:.5rem;width:calc(100vw - 1rem);max-width:calc(100vw - 1rem)}.csbtn{right:.75rem}}';
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.className = 'csbtn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Customer Support');
    btn.title = 'Customer Support';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.6"/></svg>';
    document.body.appendChild(btn);

    var panel = null, history = [], busy = false, greeted = false, productContext = '';
    btn.addEventListener('click', function () { panel ? close() : open(); });

    /* Product page: Customer Support button beside WhatsApp inquiry */
    function injectProductButton() {
      var m = (location.hash || '').match(/^#\/product\/([A-Za-z0-9_-]+)/);
      if (!m) return;
      var links = document.querySelectorAll('.pd .row a');
      links.forEach(function (a) {
        if (!/WhatsApp inquiry/i.test(a.textContent || '')) return;
        if (a.parentNode.querySelector('.cspdbtn')) return;
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'bt o cspdbtn'; b.textContent = 'Customer Support';
        b.addEventListener('click', function () { openForProduct(m[1]); });
        a.parentNode.insertBefore(b, a.nextSibling);
      });
    }
    new MutationObserver(injectProductButton).observe(document.body, { childList: true, subtree: true });
    injectProductButton();

    function openForProduct(id) {
      productContext = id;
      if (!panel) open();
      var name = '';
      try {
        var p = typeof P !== 'undefined' && P.find(function (x) { return x.id === id; });
        if (p) name = p.n || p.name || '';
      } catch (e) {}
      send('আমি এই প্রোডাক্টটা সম্পর্কে জানতে চাই' + (name ? ': ' + name : '') + ' (' + id + ')', id);
    }
    window.GenesisSupport = { open: function (id) { id ? openForProduct(id) : (panel || open()); } };

    function open() {
      panel = document.createElement('div');
      panel.className = 'cspanel'; panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Customer Support');
      panel.innerHTML =
        '<div class="cshd"><b>' + esc(cfg.name || 'Sajid') + '<small>Customer Support · Genesis Lifestyle</small></b>' +
        '<button type="button" data-x="min" aria-label="Minimise">−</button>' +
        '<button type="button" data-x="close" aria-label="Close">✕</button></div>' +
        '<div class="csmsgs"></div>' +
        '<div class="cschips">' +
        '<button type="button">পাঞ্জাবি কী কী আছে?</button>' +
        '<button type="button">ডেলিভারি চার্জ কত?</button>' +
        '<button type="button">আমি অর্ডার করতে চাই</button></div>' +
        '<form class="csfoot"><textarea rows="1" maxlength="1000" placeholder="মেসেজ লিখুন…" aria-label="Message"></textarea>' +
        '<button type="submit">➤</button></form>';
      document.body.appendChild(panel);
      panel.querySelector('[data-x="min"]').addEventListener('click', close);
      panel.querySelector('[data-x="close"]').addEventListener('click', close);
      panel.querySelectorAll('.cschips button').forEach(function (b) {
        b.addEventListener('click', function () { send(b.textContent); });
      });
      var form = panel.querySelector('form'), ta = panel.querySelector('textarea');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var t = ta.value.trim(); if (!t || busy) return;
        ta.value = ''; send(t);
      });
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
      });
      if (!greeted) {
        greeted = true;
        addMsg('bot', cfg.greeting || 'আসসালামু আলাইকুম! আমি Genesis Lifestyle থেকে সাজিদ বলছি। কীভাবে সাহায্য করতে পারি?');
        showSuggestions();
      } else {
        history.forEach(function (m) {
          addMsg(m.role === 'user' ? 'me' : 'bot', m.display || m.content, true);
          if (m.products && m.products.length) addCards(m.products, true);
        });
        var box = msgsBox(); if (box) box.scrollTop = box.scrollHeight;
      }
      ta.focus();
    }
    function close() { if (panel) { panel.remove(); panel = null; } }
    function msgsBox() { return panel && panel.querySelector('.csmsgs'); }
    function addMsg(who, text, noScroll) {
      var box = msgsBox(); if (!box) return null;
      var d = document.createElement('div');
      d.className = 'csm ' + who; d.textContent = text;
      box.appendChild(d);
      if (!noScroll) box.scrollTop = box.scrollHeight;
      return d;
    }
    function addTyping() {
      var box = msgsBox(); if (!box) return null;
      var d = document.createElement('div');
      d.className = 'csm bot csdots'; d.setAttribute('aria-label', 'Typing');
      d.innerHTML = '<i></i><i></i><i></i>';
      box.appendChild(d); box.scrollTop = box.scrollHeight;
      return d;
    }
    function addCards(products, noScroll) {
      var box = msgsBox(); if (!box || !products || !products.length) return;
      var row = document.createElement('div');
      row.className = 'cscards';
      products.forEach(function (p) {
        var card = document.createElement('div');
        card.className = 'cscard';
        card.innerHTML =
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' +
          '<div class="csbd"><div class="csnm">' + esc(p.name) + '</div>' +
          '<div class="cspr">' + money(p.price) +
          (p.oldPrice ? '<s>' + money(p.oldPrice) + '</s>' : '') + '</div>' +
          (p.sizes && p.sizes.length ? '<div class="cssz">Size: ' + esc(p.sizes.join(', ')) + '</div>' : '') +
          (p.colors && p.colors.length ? '<div class="cssz">' + esc(p.colors.join(', ')) + '</div>' : '') +
          '<div class="csrow"><button type="button" class="view">দেখুন</button>' +
          '<button type="button" class="ord">অর্ডার করুন</button></div></div>';
        card.querySelector('.view').addEventListener('click', function () {
          location.hash = p.url || ('#/product/' + p.id);
        });
        card.querySelector('img').addEventListener('click', function () {
          location.hash = p.url || ('#/product/' + p.id);
        });
        card.querySelector('.ord').addEventListener('click', function () {
          send('আমি এই প্রোডাক্টটা অর্ডার করতে চাই: ' + p.name + ' (' + p.id + ')', p.id);
        });
        row.appendChild(card);
      });
      box.appendChild(row);
      if (!noScroll) {
        box.scrollTop = box.scrollHeight;
        if (window.requestAnimationFrame) requestAnimationFrame(function () { box.scrollTop = box.scrollHeight; });
      }
    }
    function showSuggestions() {
      var payload = interestsPayload();
      if (!hasInterests(payload)) return;
      fetch('/api/ai/suggest', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ interests: payload })
      }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.products || !j.products.length || !panel) return;
          addMsg('bot', 'আপনার পছন্দ হতে পারে এমন কিছু প্রোডাক্ট দেখুন');
          addCards(j.products);
        }).catch(function () {});
    }
    function fallback(text) {
      var d = addMsg('bot', text);
      if (d) {
        var a = document.createElement('a');
        a.href = waLink('Hello Genesis Lifestyle, আমার সাহায্য দরকার।');
        a.target = '_blank'; a.rel = 'noopener';
        a.textContent = ' WhatsApp-এ মেসেজ করুন →';
        a.style.fontWeight = '700';
        d.appendChild(document.createElement('br')); d.appendChild(a);
        var box = msgsBox(); if (box) box.scrollTop = box.scrollHeight;
      }
    }

    function send(text, forProductId) {
      if (busy) return;
      if (!panel) open();
      if (forProductId) productContext = forProductId;
      busy = true;
      addMsg('me', text);
      history.push({ role: 'user', content: text });
      var typing = addTyping();
      var sendBtn = panel && panel.querySelector('.csfoot button');
      if (sendBtn) sendBtn.disabled = true;
      fetch('/api/ai/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          messages: history.slice(-20).map(function (m) { return { role: m.role, content: m.content }; }),
          interests: interestsPayload(),
          productId: productContext || ''
        })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (typing) typing.remove();
          if (!res.ok || !res.j.reply) {
            fallback(res.j && res.j.error === 'rate_limited'
              ? 'একটু বেশি মেসেজ হয়ে গেছে কিছুক্ষণ পরে আবার চেষ্টা করুন'
              : 'দুঃখিত এখন উত্তর দিতে পারছি না');
            return;
          }
          handleReply(res.j.reply, res.j.products || []);
        })
        .catch(function () { if (typing) typing.remove(); fallback('দুঃখিত সংযোগে সমস্যা হচ্ছে'); })
        .finally(function () { busy = false; if (sendBtn) sendBtn.disabled = false; });
    }

    function handleReply(reply, products) {
      var order = null;
      var m = reply.match(/```order\s*([\s\S]*?)```/);
      var display = reply.replace(/```products\s*[\s\S]*?```/g, '').trim();
      if (m) {
        try { order = JSON.parse(m[1]); } catch (e) { order = null; }
        display = display.replace(m[0], '').trim();
      }
      if (display) addMsg('bot', display);
      if (products && products.length) addCards(products);
      history.push({ role: 'assistant', content: reply,
        display: display || 'অর্ডারের বিবরণ নিচে দেখুন', products: products || [] });
      if (order && order.items && order.customer) showSummary(order);
    }

    function showSummary(order) {
      var box = msgsBox(); if (!box) return;
      var card = document.createElement('div');
      card.className = 'csord'; card.textContent = 'অর্ডারের হিসাব যাচাই হচ্ছে…';
      box.appendChild(card); box.scrollTop = box.scrollHeight;
      fetch('/api/ai/order', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(order)
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || !res.j.summary) {
            card.remove();
            fallback((res.j && res.j.message) || 'অর্ডারের তথ্য ঠিকমতো পাইনি আবার বলুন');
            return;
          }
          var s = res.j.summary;
          card.innerHTML = '<b>অর্ডারের বিবরণ</b>' +
            s.items.map(function (i) {
              return '<p><span>' + esc(i.name) + (i.size && i.size !== 'Free' ? ' · ' + esc(i.size) : '') +
                (i.color ? ' · ' + esc(i.color) : '') + ' × ' + i.qty + '</span><span>' + money(i.price * i.qty) + '</span></p>';
            }).join('') +
            '<p><span>Subtotal</span><span>' + money(s.subtotal) + '</span></p>' +
            (s.discount ? '<p><span>Combo ছাড়</span><span>-' + money(s.discount) + '</span></p>' : '') +
            '<p><span>ডেলিভারি</span><span>' + (s.deliveryFree ? 'FREE' : money(s.deliveryFee)) + '</span></p>' +
            '<p><b>সর্বমোট (ক্যাশ অন ডেলিভারি)</b><b>' + money(s.total) + '</b></p>' +
            '<p style="display:block">' + esc(s.customer.name) + ' · ' + esc(s.customer.phone) + '<br>' +
            esc(s.customer.address) + ', ' + esc(s.customer.upazila) + ', ' + esc(s.customer.district) + '</p>' +
            '<div class="csrow"><button type="button" class="ok">✓ অর্ডার নিশ্চিত করুন</button>' +
            '<button type="button" class="no">বাতিল</button></div>';
          box.scrollTop = box.scrollHeight;
          card.querySelector('.no').addEventListener('click', function () {
            card.remove(); addMsg('bot', 'ঠিক আছে অর্ডার করা হয়নি আর কিছু জানতে চাইলে বলুন');
          });
          card.querySelector('.ok').addEventListener('click', function () {
            var okBtn = card.querySelector('.ok'), noBtn = card.querySelector('.no');
            okBtn.disabled = true; noBtn.disabled = true; okBtn.textContent = 'অর্ডার হচ্ছে…';
            var payload = JSON.parse(JSON.stringify(order)); payload.confirm = true;
            fetch('/api/ai/order', {
              method: 'POST', headers: { 'content-type': 'application/json' },
              body: JSON.stringify(payload)
            }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
              .then(function (res2) {
                if (!res2.ok || !res2.j.orderNumber) {
                  okBtn.disabled = false; noBtn.disabled = false; okBtn.textContent = '✓ অর্ডার নিশ্চিত করুন';
                  fallback('দুঃখিত অর্ডারটি জমা দেওয়া যায়নি WhatsApp-এ অর্ডার করুন অথবা আবার চেষ্টা করুন');
                  return;
                }
                card.remove();
                addMsg('bot', 'ধন্যবাদ আপনার অর্ডার জমা হয়েছে ✓\nঅর্ডার নম্বর: ' + res2.j.orderNumber +
                  '\nসর্বমোট: ' + money(s.total) + ' (ক্যাশ অন ডেলিভারি)\nআমরা ফোনে নিশ্চিত করে পাঠিয়ে দেব সাধারণত ২–৪ দিনে পৌঁছাবে');
                history.push({ role: 'assistant', content: 'Order placed: ' + res2.j.orderNumber });
              })
              .catch(function () {
                okBtn.disabled = false; noBtn.disabled = false; okBtn.textContent = '✓ অর্ডার নিশ্চিত করুন';
                fallback('দুঃখিত সংযোগে সমস্যা হচ্ছে');
              });
          });
        })
        .catch(function () { card.remove(); fallback('দুঃখিত সংযোগে সমস্যা হচ্ছে'); });
    }
  }
})();
