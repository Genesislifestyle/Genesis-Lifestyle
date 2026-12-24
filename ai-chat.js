/* Genesis Lifestyle AI customer-support assistant widget.
   Rendered only when admin toggle is ON and an API key is configured
   (checked via /api/ai/config — the key itself never reaches the browser). */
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

  fetch('/api/ai/config', { headers: { accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (cfg) { if (cfg && cfg.ready) init(cfg); })
    .catch(function () { /* assistant unavailable: site works as before */ });

  function init(cfg) {
    var style = document.createElement('style');
    style.textContent =
      '.aibtn{position:fixed;right:1rem;bottom:calc(5.4rem + env(safe-area-inset-bottom,0px));z-index:20;width:52px;height:52px;border:0;border-radius:50%;background:#111;color:#F3D27A;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)}' +
      '.aibtn svg{width:26px;height:26px}' +
      'body[data-route="cart"] .aibtn,body[data-route="checkout"] .aibtn{bottom:calc(9.6rem + env(safe-area-inset-bottom,0px))}' +
      '.aipanel{position:fixed;right:1rem;bottom:calc(9.4rem + env(safe-area-inset-bottom,0px));z-index:30;width:min(370px,calc(100vw - 2rem));height:min(540px,72vh);background:#fff;color:#161616;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-size:.95rem}' +
      'body[data-route="cart"] .aipanel,body[data-route="checkout"] .aipanel{bottom:calc(13.4rem + env(safe-area-inset-bottom,0px));height:min(460px,58vh)}' +
      '.aihd{background:#111;color:#fff;padding:.8rem 1rem;display:flex;align-items:center;gap:.6rem}' +
      '.aihd b{flex:1;font-size:1rem}.aihd small{display:block;color:#F3D27A;font-weight:400}' +
      '.aihd button{background:none;border:0;color:#fff;font-size:1.15rem;cursor:pointer;padding:.2rem .4rem}' +
      '.aimsgs{flex:1;overflow-y:auto;padding:.9rem;display:flex;flex-direction:column;gap:.55rem;background:#F7F4EE}' +
      '.aim{max-width:86%;padding:.6rem .8rem;border-radius:14px;line-height:1.45;white-space:pre-wrap;word-break:break-word}' +
      '.aim.bot{background:#fff;border:1px solid #E7DFCE;border-bottom-left-radius:4px;align-self:flex-start}' +
      '.aim.me{background:#111;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}' +
      '.aim.typing{color:#777}' +
      '.aichips{display:flex;gap:.45rem;flex-wrap:wrap;padding:.55rem .9rem;background:#F7F4EE}' +
      '.aichips button{border:1px solid #D9B65A;background:#fff;border-radius:99px;padding:.4rem .8rem;cursor:pointer;font-size:.85rem}' +
      '.aiord{background:#fff;border:1px solid #D9B65A;border-radius:12px;padding:.8rem;align-self:stretch}' +
      '.aiord p{display:flex;justify-content:space-between;gap:1rem;margin:.3rem 0}' +
      '.aiord .row{display:flex;gap:.5rem;margin-top:.7rem}' +
      '.aiord button{flex:1;border-radius:10px;padding:.65rem;border:1px solid #111;cursor:pointer;font-weight:600}' +
      '.aiord .ok{background:#111;color:#F3D27A}.aiord .no{background:#fff}' +
      '.aifoot{display:flex;gap:.5rem;padding:.7rem;border-top:1px solid #eee;background:#fff}' +
      '.aifoot textarea{flex:1;border:1px solid #ddd;border-radius:12px;padding:.6rem;resize:none;font:inherit;max-height:90px}' +
      '.aifoot button{background:#111;color:#F3D27A;border:0;border-radius:12px;padding:0 1.1rem;font-weight:700;cursor:pointer}' +
      '.aifoot button:disabled{opacity:.5}';
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.className = 'aibtn'; btn.type = 'button';
    btn.setAttribute('aria-label', cfg.name || 'AI assistant');
    btn.title = cfg.name || 'AI assistant';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.6"/></svg>';
    document.body.appendChild(btn);

    var panel = null, history = [], busy = false, greeted = false;
    btn.addEventListener('click', function () { panel ? close() : open(); });

    function open() {
      panel = document.createElement('div');
      panel.className = 'aipanel'; panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', cfg.name || 'AI assistant');
      panel.innerHTML =
        '<div class="aihd"><b>' + esc(cfg.name || 'Genesis Assistant') + '<small>AI সহকারী · Genesis Lifestyle</small></b>' +
        '<button type="button" data-x="min" aria-label="Minimise">−</button>' +
        '<button type="button" data-x="close" aria-label="Close">✕</button></div>' +
        '<div class="aimsgs"></div>' +
        '<div class="aichips">' +
        '<button type="button">পাঞ্জাবির দাম কত?</button>' +
        '<button type="button">ডেলিভারি চার্জ কত?</button>' +
        '<button type="button">আমি অর্ডার করতে চাই</button></div>' +
        '<form class="aifoot"><textarea rows="1" maxlength="1000" placeholder="মেসেজ লিখুন… / Type a message…" aria-label="Message"></textarea>' +
        '<button type="submit">➤</button></form>';
      document.body.appendChild(panel);
      panel.querySelector('[data-x="min"]').addEventListener('click', close);
      panel.querySelector('[data-x="close"]').addEventListener('click', close);
      panel.querySelectorAll('.aichips button').forEach(function (b) {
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
      if (!greeted) { greeted = true; addMsg('bot', cfg.greeting || 'আসসালামু আলাইকুম! কীভাবে সাহায্য করতে পারি?'); }
      else history.forEach(function (m) { addMsg(m.role === 'user' ? 'me' : 'bot', m.display || m.content, true); });
      ta.focus();
    }
    function close() { if (panel) { panel.remove(); panel = null; } }
    function msgsBox() { return panel && panel.querySelector('.aimsgs'); }
    function addMsg(who, text, noScroll) {
      var box = msgsBox(); if (!box) return null;
      var d = document.createElement('div');
      d.className = 'aim ' + who; d.textContent = text;
      box.appendChild(d);
      if (!noScroll) box.scrollTop = box.scrollHeight;
      return d;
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

    function send(text) {
      if (busy) return;
      if (!panel) open();
      busy = true;
      addMsg('me', text);
      history.push({ role: 'user', content: text });
      var typing = addMsg('bot', 'লিখছে…'); if (typing) typing.classList.add('typing');
      var sendBtn = panel && panel.querySelector('.aifoot button');
      if (sendBtn) sendBtn.disabled = true;
      fetch('/api/ai/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-20).map(function (m) {
          return { role: m.role, content: m.content }; }) })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (typing) typing.remove();
          if (!res.ok || !res.j.reply) {
            fallback(res.j && res.j.error === 'rate_limited'
              ? 'একটু বেশি মেসেজ হয়ে গেছে, কিছুক্ষণ পরে আবার চেষ্টা করুন।'
              : 'দুঃখিত, এখন উত্তর দিতে পারছি না।');
            return;
          }
          handleReply(res.j.reply);
        })
        .catch(function () { if (typing) typing.remove(); fallback('দুঃখিত, সংযোগে সমস্যা হচ্ছে।'); })
        .finally(function () { busy = false; if (sendBtn) sendBtn.disabled = false; });
    }

    function handleReply(reply) {
      var order = null;
      var m = reply.match(/```order\s*([\s\S]*?)```/);
      var display = reply;
      if (m) {
        try { order = JSON.parse(m[1]); } catch (e) { order = null; }
        display = reply.replace(m[0], '').trim();
      }
      if (display) addMsg('bot', display);
      history.push({ role: 'assistant', content: reply, display: display || 'অর্ডারের বিবরণ নিচে দেখুন।' });
      if (order && order.items && order.customer) showSummary(order);
    }

    function showSummary(order) {
      var box = msgsBox(); if (!box) return;
      var card = document.createElement('div');
      card.className = 'aiord'; card.textContent = 'অর্ডারের হিসাব যাচাই হচ্ছে…';
      box.appendChild(card); box.scrollTop = box.scrollHeight;
      fetch('/api/ai/order', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(order)
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || !res.j.summary) {
            card.remove();
            fallback((res.j && res.j.message) || 'অর্ডারের তথ্য ঠিকমতো পাইনি, আবার বলুন।');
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
            '<div class="row"><button type="button" class="ok">✓ অর্ডার নিশ্চিত করুন</button>' +
            '<button type="button" class="no">বাতিল</button></div>';
          box.scrollTop = box.scrollHeight;
          card.querySelector('.no').addEventListener('click', function () {
            card.remove(); addMsg('bot', 'ঠিক আছে, অর্ডার করা হয়নি। আর কিছু জানতে চাইলে বলুন।');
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
                  fallback('দুঃখিত, অর্ডারটি জমা দেওয়া যায়নি। WhatsApp-এ অর্ডার করুন, অথবা আবার চেষ্টা করুন।');
                  return;
                }
                card.remove();
                addMsg('bot', 'ধন্যবাদ! আপনার অর্ডার জমা হয়েছে ✓\nঅর্ডার নম্বর: ' + res2.j.orderNumber +
                  '\nসর্বমোট: ' + money(s.total) + ' (ক্যাশ অন ডেলিভারি)\nআমরা ফোনে নিশ্চিত করে পাঠিয়ে দেব, সাধারণত ২–৪ দিনে পৌঁছাবে।');
                history.push({ role: 'assistant', content: 'Order placed: ' + res2.j.orderNumber });
              })
              .catch(function () {
                okBtn.disabled = false; noBtn.disabled = false; okBtn.textContent = '✓ অর্ডার নিশ্চিত করুন';
                fallback('দুঃখিত, সংযোগে সমস্যা হচ্ছে।');
              });
          });
        })
        .catch(function () { card.remove(); fallback('দুঃখিত, সংযোগে সমস্যা হচ্ছে।'); });
    }
  }
})();
