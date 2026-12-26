let heroT=null;
function hsGo(i,dl){const S=[...document.querySelectorAll('.hv5 .hs')],D=[...document.querySelectorAll('.hv5d button')];if(!S.length)return;let c=S.findIndex(x=>x.classList.contains('on'));if(c<0)c=0;const n=i!==null?i:(c+dl+S.length)%S.length;S.forEach((x,k)=>x.classList.toggle('on',k===n));D.forEach((x,k)=>x.classList.toggle('on',k===n))}
function hsAuto(){clearInterval(heroT);if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;heroT=setInterval(()=>{if(!document.querySelector('.hv5')){clearInterval(heroT);return}hsGo(null,1)},7000)}
function heroInit(){clearInterval(heroT);if(document.querySelector(".hv5")){hsAuto();return}const a=$('.hshot .h1'),b=$('.hshot .h2'),dt=$('#hdots');if(!a||!b)return;
 const L=heroList();if(L.length<3)return;
 if(dt)dt.innerHTML=L.map(()=>'<i></i>').join('');
 const mark=n=>{if(dt)[...dt.children].forEach((d,j)=>d.classList.toggle('on',j===n))};mark(0);
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 let i=b.offsetParent?1:0,k=0;
 heroT=setInterval(()=>{if(document.hidden||!document.body.contains(a)){if(!document.body.contains(a))clearInterval(heroT);return}
  const el=(k%2&&b.offsetParent)?b:a;k++;i=(i+1)%L.length;const x=L[i],g=el.querySelector('img'),im=new Image();
  im.onload=()=>{g.style.opacity=0;setTimeout(()=>{g.src=x.img;g.alt=x.n;el.href='#/product/'+x.id;el.querySelector('.hcap b').textContent=x.n;el.querySelector('.hcap em').textContent=M(x.p);g.style.opacity=1;mark(i)},700)};im.src=x.img},3200)}
function atc(id){const pp=P.find(x=>x.id===id);if(pp)px('AddToCart',{content_ids:[id],content_name:pp.n,content_type:'product',value:pp.p*(sel.q||1),currency:'BDT'})}
function px(ev,pr){try{if(window.fbq)pr?fbq('track',ev,pr):fbq('track',ev)}catch(e){}}
const CBG={k:'',i:0},CBQ={};
V.combo=a=>{const ids=String(a||'').split(/[+ ,]/).filter(Boolean),it=ids.map(i=>P.find(x=>x.id===i)),ok=COMBO.on&&(ids.length===2||ids.length===3)&&it.every(Boolean)&&ids.every(i=>COMBO.ids.includes(i));
if(!ok)return['Combo | Genesis Lifestyle',`<section class="w"><h1>Combo not available</h1><p class="mut">এই কম্বো এখন চালু নেই।</p><a class="bt" href="#/shop?cat=Pants">Pants দেখুন</a></section>`];
const k=ids.join(','),n=it.length,sum=it.reduce((x,y)=>x+y.p,0),d=n===3?COMBO.d3:COMBO.d2,sz=szOf(it[0].c),okz=z=>it.every(x=>!x.stock||x.stock[z]===undefined||x.stock[z]>0),nm=it.map(sn).join(' + ');
if(CBG.k!==k){CBG.k=k;CBG.i=0}
const L=[{cov:1,n:'Combo'}];it.forEach(x=>(x.imgs||[x.img]).forEach((im,j,ar)=>L.push({im,n:x.n,t:`${x.n} · ${j+1}/${ar.length}`})));
const gi=Math.min(CBG.i,L.length-1),cur=L[gi],cover=`<div class="cbki n${n}">${it.map(x=>`<img src="${x.imgs?x.imgs[0]:x.img}" alt="${esc(x.n)}">`).join('')}</div>`;
const gal=`<div class="ph">${cur.cov?cover:`<img src="${cur.im}" alt="${esc(cur.n)}">`}</div><p class="mut" style="margin:.4rem 0 0;font-size:.85rem">${cur.cov?n+' Pcs Combo · '+esc(nm):esc(cur.t)}</p><div class="gal">${L.map((x,j)=>x.cov?`<button class="th cov${j===gi?' on':''}" data-a="cgimg" data-i="${j}" aria-label="Combo cover"><span style="display:grid;grid-template-columns:repeat(${n},1fr);height:100%">${it.map(y=>`<img src="${y.imgs?y.imgs[0]:y.img}" alt="">`).join('')}</span></button>`:`<button class="th${j===gi?' on':''}" data-a="cgimg" data-i="${j}"><img src="${x.im}" alt=""></button>`).join('')}</div>`;
const msg='https://wa.me/8801608669888?text='+encodeURIComponent('Hi Genesis Lifestyle, I am interested in the '+n+' Pcs Combo: '+nm);
const qn=CBQ[k]||1,shU='https://genesislifestylebd.com/#/combo/'+ids.join('+'),note=splitDesc(it[0].desc).note;
return[n+' Pcs Combo | Genesis Lifestyle',`<section class="w pd cbd"><div>${gal}</div><div><h1>${n} Pcs Combo</h1><p class="mut">${esc(nm)}</p><p class="pr">${M(sum-d)} <s class="mut">${M(sum)}</s> <mark>Save ${M(d)}</mark></p>${comboBox(d)}<p>${n} প্যান্ট একসাথে নিলে ছাড়। সব প্যান্টে একই সাইজ যাবে।</p>${fmtDesc(splitDesc(it[0].desc).main)}${cbSlide(k,'More combos <small>এই প্যান্টগুলোর অন্য কম্বো</small>')}<div class="pdacc"><details><summary>Product details</summary>${pdInfo(it[0],[],{Code:it.map(x=>x.id).join(', '),Wash:it.map(x=>(splitDesc(x.desc).spec.match(/^Wash:\s*(.+)$/mi)||[,sn(x)])[1].trim()).join(' / ')})}</details><details><summary>Care instructions</summary>${bl(CARE[it[0].c]||CARE._)}</details><details><summary>Delivery</summary><div class="dlt"><div><small>Inside Bogura</small><b>${dv(CFG.delivery.inside)}</b></div><div><small>Outside Bogura</small><b>${dv(CFG.delivery.outside)}</b></div><div><small>Delivery time</small><b>২–৪ দিন</b></div></div>${bl(['সারা বাংলাদেশে আমাদের ডেলিভারি পার্টনার Steadfast-এর মাধ্যমে ডেলিভারি করা হয়','পেমেন্ট: ক্যাশ অন ডেলিভারি, অথবা বিকাশ দিয়ে আগে পেমেন্ট করতে পারবেন','ডেলিভারি ম্যানের সামনে প্রোডাক্ট দেখে চেক করে তারপর পেমেন্ট করতে পারবেন'])}<p class="bll"><a href="#/delivery">বিস্তারিত</a></p></details><details><summary>Exchange</summary>${bl(['সাইজ সমস্যা বা যেকোনো ত্রুটি হলে পণ্য হাতে পাওয়ার ২৪ ঘণ্টার মধ্যে ছবি ও ভিডিওসহ WhatsApp-এ জানান (01608669888)','পণ্য অব্যবহৃত ও ট্যাগসহ থাকতে হবে','আমাদের ভুল হলে ডেলিভারি চার্জ আমরা বহন করব','অন্য ক্ষেত্রে এক্সচেঞ্জের ডেলিভারি চার্জ ক্রেতাকে দিতে হবে'])}<p class="bll"><a href="#/returns">বিস্তারিত নিয়ম</a></p></details></div>${note?fmtDesc(note):''}<h3>Size</h3><div class="opt">${sz.map(z=>okz(z)?`<button data-a="cbsz" data-k="${k}" data-v="${z}" aria-pressed="${CBS[k]===z}">${z}</button>`:`<button disabled class="oos">${z}</button>`).join('')}</div><p><a href="#/size">Size guide</a></p><h3 style="margin-top:1rem">Quantity</h3><div class="qt"><button data-a="cbq-" data-k="${k}" aria-label="Decrease">−</button><span>${qn}</span><button data-a="cbq+" data-k="${k}" aria-label="Increase">+</button></div><p class="er" id="er" role="alert"></p><div class="row" style="margin-top:0"><button class="bt" data-a="cbadd" data-k="${k}">Add combo to cart</button><button class="bt o" data-a="cbadd" data-go="1" data-k="${k}">Buy now</button><a class="bt o" target="_blank" rel="noopener" href="${msg}">WhatsApp inquiry</a></div><div class="shr"><button type="button" class="shm" data-a="shtog" aria-expanded="false">শেয়ার করুন ↗</button><span class="shl" hidden><a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Genesis Lifestyle: '+n+' Pcs Combo - '+M(sum-d)+'\n'+shU)}">WhatsApp</a><a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shU)}">Facebook</a><button type="button" data-a="cpl" data-v="${shU}">লিংক কপি</button></span></div></div></section><section class="w sec"><h2>You may also like</h2><p class="mut">কম্বো না নিয়ে একটা নিতে চাইলে এখান থেকে বেছে নিন।</p>${grid(COMBO.ids.map(i=>P.find(x=>x.id===i)).filter(Boolean))}</section>`]};
function route(keep,forceHash){const raw=forceHash!==undefined?forceHash:location.hash;const[h,qs]=(raw.slice(2)||'').split('?'),[r,a]=h.split('/'),q=new URLSearchParams(qs||''),sq=q.get('q');
 if(r==='product'&&sel.id!==a)sel={id:a};let t,html;
 if(V[r])[t,html]=V[r](r==='shop'?q:a);else if(PG[r]){t=PG[r][0]+' | Genesis Lifestyle';html=`<section class="w"><h1>${PG[r][0]}</h1>${PG[r][1].map(([x,y])=>`<h2>${x}</h2><p>${mk(typeof y==='function'?y():y)}</p>`).join('')}</section>`;if(r==='about')html+=`<section class="w"><h2>আমাদের শোরুম দেখুন</h2>${vid()}</section>`}else if(r&&raw.startsWith('#/'))[t,html]=V.nf();else[t,html]=V['']();
 document.title=t;document.body.dataset.route=r||'home';$('#main').innerHTML=html;if(!keep&&(raw||'#/')!==window.__lpx){window.__lpx=raw||'#/';px('PageView');if(r==='product'){const pp=P.find(x=>x.id===a);if(pp)px('ViewContent',{content_ids:[pp.id],content_name:pp.n,content_type:'product',value:pp.p,currency:'BDT'})}if(r==='checkout'&&cart.length)px('InitiateCheckout',{value:tot().net,currency:'BDT',num_items:cart.reduce((x,i)=>x+i.q,0),content_type:'product',content_ids:cart.map(i=>i.id)})}heroInit();rvAuto();if(r==='product'&&typeof loadProductReviews==='function')loadProductReviews(a);if(r==='track')trkInit();if(r==='done')doneLive();const so=$('#so');if(so)so.value=q.get('sort')||'new';if(!keep)window.scrollTo(0,0);$('#dr').hidden=true;
 $('#dn').innerHTML=`<a href="#/">Home</a><div class="dd"><button class="tb" data-a="ddtoggle" aria-expanded="false">Categories ▾</button><div class="ddm" hidden>${SHOPNAV.map(n=>`<a href="${n[1]}">${n[0]}</a>`).join('')}</div></div><form id="sf2" class="dsf" role="search"><input id="sq2" type="search" placeholder="Search products" aria-label="Search products" autocomplete="off"><button class="dsgo" type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></form><a href="#/track">Track order</a><a href="#/contact">Contact</a><a href="#/about">About</a><a href="#/faq">FAQ</a>`;
 $('#dm').innerHTML='<button class="tb" data-a="menu">Close</button><a href="#/">Home</a><button class="tb mcat" data-a="mdcat" aria-expanded="false"><span>Categories</span><i aria-hidden="true">▾</i></button><div class="mcl" hidden>'+SHOPNAV.map(n=>`<a class="sub" href="${n[1]}">${n[0]}</a>`).join('')+'</div>'+'<a href="#/track">Track order</a><a href="#/contact">Contact</a><a href="#/about">About</a><a href="#/faq">FAQ</a>'
 try{if(location.hash!==raw)location.hash=raw}catch(e){}}
function goTo(h){try{location.hash=h}catch(e){}route(false,h)}
function add(id){if(!sel.s){const er=$('#er');if(er){er.textContent='আগে সাইজ বেছে নিন।';try{er.scrollIntoView({block:'center'})}catch(e){}}toast('আগে সাইজ বেছে নিন');return false}const p=P.find(x=>x.id===id);if(p&&p.stock&&p.stock[sel.s]!==undefined&&!(p.stock[sel.s]>0)){const er=$('#er');if(er){er.textContent='এই সাইজ স্টকে নেই।';try{er.scrollIntoView({block:'center'})}catch(e){}}toast('এই সাইজ স্টকে নেই');return false}const k=cart.find(i=>i.id===id&&i.s===sel.s&&i.c===sel.c);k?k.q+=sel.q:cart.push({id,s:sel.s,c:sel.c,q:sel.q});save();return true}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,d=b.dataset;
 if(a==='menu')$('#dr').hidden=!$('#dr').hidden;
 else if(a==='mdcat'){const l=b.nextElementSibling,o=l.hidden;l.hidden=!o;b.setAttribute('aria-expanded',String(o));b.classList.toggle('open',o)}else if(a==='ddtoggle'){const m=b.nextElementSibling,open=m.hidden;document.querySelectorAll('.ddm').forEach(x=>x.hidden=true);document.querySelectorAll('.dd>.tb').forEach(x=>x.setAttribute('aria-expanded','false'));if(open){m.hidden=false;b.setAttribute('aria-expanded','true')}}
 else if(a==='search'){$('#sf').hidden=!$('#sf').hidden;$('#sq').focus()}
 else if(a==='shtog'){const l=b.nextElementSibling;l.hidden=!l.hidden;b.setAttribute('aria-expanded',String(!l.hidden))}else if(a==='totop'){window.scrollTo({top:0,behavior:'smooth'})}else if(a==='cpl'){const t=d.v;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='কপি হয়েছে ✓';setTimeout(()=>b.textContent='লিংক কপি',2000)},()=>{try{prompt('লিংক কপি করুন:',t)}catch(e){}})}else if(a==='cpno'){const t=d.v;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy',2000)},()=>{b.textContent='Copy'})}
 else if(a==='wish'){wish=wish.includes(d.id)?wish.filter(x=>x!==d.id):[...wish,d.id];save();route(true)}
 else if(a==='size'){sel.s=d.v;route(true)}else if(a==='col'){sel.c=d.v;route(true)}
 else if(a==='fclr'){goTo(shopUrl(($('#so')||{}).value,'','',''))}else if(a==='gimg'){sel.gi=+d.i;route(true)}else if(a==='cbq+'||a==='cbq-'){CBQ[d.k]=Math.max(1,Math.min(10,(CBQ[d.k]||1)+(a==='cbq+'?1:-1)));route(true)}else if(a==='cgimg'){CBG.i=+d.i;route(true)}
 else if(a==='q+'){sel.q++;route(true)}else if(a==='q-'){sel.q=Math.max(1,sel.q-1);route(true)}
 else if(a==='cbsz'){CBS[d.k]=d.v;route(true)}else if(a==='cbadd'){const z=CBS[d.k];if(!z){toast('আগে কম্বোর সাইজ বেছে নিন।');return}d.k.split(',').forEach(id=>{const q=P.find(x=>x.id===id),c=q.cols[0],e=cart.find(i=>i.id===id&&i.s===z&&i.c===c);e?e.q+=(CBQ[d.k]||1):cart.push({id,s:z,c,q:(CBQ[d.k]||1)})});save();toast('কম্বো কার্টে যোগ হয়েছে');if(d.go)goTo('#/checkout')}else if(a==='add'){if(add(d.id)){atc(d.id);b.textContent='Added to cart';setTimeout(()=>b.textContent='Add to cart',1500)}}
 else if(a==='buy'){if(add(d.id)){atc(d.id);goTo('#/checkout')}}else if(a==='hsn'||a==='hsg'){hsGo(a==='hsg'?+d.i:null,+(d.d||0));hsAuto()}else if(a==='csel'){const w=b.closest('.csz2');w.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');w.classList.remove('need')}else if(a==='qbuy'||a==='qadd'){qCard(b,d.id,a==='qbuy')}else if(a==='qgo'){qDo(d.id,d.s,d.c,d.buy==='1')}else if(a==='qcol'){qOpen(d.id,d.buy==='1',d.v)}else if(a==='qx'){if(e.target===b||b.classList.contains('qx'))qClose()}
 else if(a==='cq+'||a==='cq-'){cart[d.n].q=Math.max(1,cart[d.n].q+(a==='cq+'?1:-1));save();route(true)}
 else if(a==='rm'){cart.splice(d.n,1);save();route(true)}
 else if(a==='cpapply'){e.preventDefault&&e.preventDefault();cpApply()}
 else if(a==='cpclear'){e.preventDefault&&e.preventDefault();CP=null;cpUpd();$('#cpi').value='';$('#cpm').textContent=''}
 else if(a==='cpbk'){const t=BK.raw;(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('নম্বর কপি হয়েছে: '+t),()=>toast('নম্বর: '+t))}
 else if(a==='slprev'||a==='slnext'){const sl=b.parentElement.querySelector('.sl'),card=sl.querySelector('.cd');if(card){const w=card.offsetWidth+16;try{sl.scrollBy({left:a==='slnext'?w:-w,behavior:'smooth'})}catch(e){sl.scrollLeft+=a==='slnext'?w:-w}}}});

(function(){let hold=0,down=false,over=false,pos=0,last=0,el=null;const SP=45,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const hd=(ms)=>{hold=Date.now()+(ms||1200)};
document.addEventListener('pointerdown',e=>{if(e.target.closest('#slnew')){down=true}});
const up=()=>{if(down){down=false;hd(1500)}};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
document.addEventListener('touchstart',e=>{if(e.target.closest('#slnew'))down=true},{passive:true});document.addEventListener('touchend',up,{passive:true});document.addEventListener('touchcancel',up,{passive:true});
const hv=window.matchMedia&&matchMedia('(hover:hover)').matches;if(hv){document.addEventListener('mouseover',e=>{over=!!e.target.closest('#slnew')});document.addEventListener('mouseout',e=>{if(!e.relatedTarget||!e.relatedTarget.closest||!e.relatedTarget.closest('#slnew'))over=false})}
document.addEventListener('wheel',e=>{if(e.target.closest('#slnew'))hd(1500)},{passive:true});
document.addEventListener('click',e=>{if(e.target.closest('.slnav')){over=false;hd(2500)}});document.addEventListener('click',e=>{const b=e.target.closest('.slnav');if(!b)return;const sl=document.getElementById('slnew');if(sl&&sl.contains(b.parentElement.querySelector('.sl'))&&b.dataset.a==='slprev'&&sl.dataset.ml&&sl.scrollLeft<sl.clientWidth*.7)sl.scrollLeft+=sl.scrollWidth/2},true);
function setup(sl){if(sl.dataset.ml)return;sl.dataset.ml=1;sl.style.scrollSnapType='none';const k=[...sl.children];k.forEach(c=>{const n=c.cloneNode(true);n.setAttribute('aria-hidden','true');n.querySelectorAll('a,button').forEach(x=>x.setAttribute('tabindex','-1'));sl.appendChild(n)});if(!document.getElementById('slfx')){const s=document.createElement('style');s.id='slfx';s.textContent='#slnew>.cd{transform:translate3d(var(--fx,0px),0,0)}';document.head.appendChild(s)}pos=sl.scrollLeft}
function tick(t){requestAnimationFrame(tick);const sl=document.getElementById('slnew');if(!sl){el=null;return}
if(sl!==el){el=sl;setup(sl);last=t;pos=sl.scrollLeft}
const dt=Math.min(t-last,100)/1000;last=t;
if(document.hidden||rm||down||over||Date.now()<hold||sl.children.length<2){pos=sl.scrollLeft;sl.style.setProperty('--fx','0px');return}
const gp=parseFloat(getComputedStyle(sl).columnGap)||0,half=(sl.scrollWidth+gp)/2;if(half<sl.clientWidth)return;
pos+=SP*dt;if(pos>=half)pos-=half;const ip=Math.floor(pos);sl.scrollLeft=ip;sl.style.setProperty('--fx',(ip-pos).toFixed(3)+'px')}
requestAnimationFrame(tick)})();
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))document.querySelectorAll('.ddm').forEach(x=>x.hidden=true)});

(function(){let I=0,L=[],zm=false;const g=()=>document.getElementById('lb');
function show(){const el=g();if(!el)return;const im=el.querySelector('img');im.src=L[I];zm=false;im.classList.remove('z');im.style.transformOrigin='';el.querySelector('.lbc').textContent=(I+1)+' / '+L.length;el.querySelector('.lbp').hidden=el.querySelector('.lbn').hidden=L.length<2}
function open(l,i){L=l;I=i;let el=g();if(!el){el=document.createElement('div');el.id='lb';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.innerHTML='<button class="lbx" aria-label="Close">✕</button><button class="lbp" aria-label="Previous">‹</button><img alt=""><button class="lbn" aria-label="Next">›</button><span class="lbc"></span>';document.body.appendChild(el)}el.hidden=false;document.body.style.overflow='hidden';show()}
function close(){const el=g();if(el)el.hidden=true;document.body.style.overflow=''}
function go(d){I=(I+d+L.length)%L.length;show()}
document.addEventListener('click',e=>{const el=g();if(el&&!el.hidden&&el.contains(e.target)){if(e.target.closest('.lbx')||e.target===el)close();else if(e.target.closest('.lbp'))go(-1);else if(e.target.closest('.lbn'))go(1);else if(e.target.tagName==='IMG'){const im=e.target,r=im.getBoundingClientRect();zm=!zm;im.classList.toggle('z',zm);im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'}return}
 const t=e.target.closest('.pd>div:first-child .ph img');if(t&&t.closest('.cbd')){const cl=[...t.closest('.cbd').querySelectorAll('.gal .th:not(.cov) img')].map(x=>x.getAttribute('src'));let ci=cl.indexOf(t.getAttribute('src'));if(ci<0)ci=0;if(cl.length)open(cl,ci);return}if(t){const p=P.find(x=>x.id===sel.id);if(p&&p.imgs&&p.imgs.length)open(p.imgs,sel.gi||0)}});
document.addEventListener('keydown',e=>{const el=g();if(!el||el.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)});
window.addEventListener('hashchange',close);
let sx=0,sy=0,inLb=false,inPd=false;document.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;const el=g();inLb=!!(el&&!el.hidden&&el.contains(e.target));inPd=!inLb&&!!e.target.closest('.pd>div:first-child .ph')},{passive:true});
document.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5)return;if(inLb&&!zm&&L.length>1)go(dx<0?1:-1);else if(inPd){const p=P.find(x=>x.id===sel.id);if(p&&p.imgs&&p.imgs.length>1){sel.gi=((sel.gi||0)+(dx<0?1:-1)+p.imgs.length)%p.imgs.length;route(true)}}},{passive:true});
})();
const shopUrl=(sort,pr,sz,col)=>{const d=($('#so')||{dataset:{}}).dataset;return`#/shop?cat=${d.cat||'all'}&sort=${sort||'new'}${d.q?'&q='+encodeURIComponent(d.q):''}${pr?'&pr='+pr:''}${sz?'&sz='+encodeURIComponent(sz):''}${col?'&col='+encodeURIComponent(col):''}`};
document.addEventListener('change',e=>{if(e.target.classList.contains('csz')){const n=+e.target.dataset.n,i=cart[n];if(i){const z=e.target.value,k=cart.find((x,j)=>j!==n&&x.id===i.id&&x.s===z&&x.c===i.c);if(k){k.q+=i.q;cart.splice(n,1)}else i.s=z;save();route(true)}return}if(e.target.id==='so'){const d=e.target.dataset;goTo(shopUrl(e.target.value,d.pr,d.sz,d.col))}else if(e.target.classList.contains('fs')){goTo(shopUrl(($('#so')||{}).value,$('#fp').value,($('#fz')||{}).value,$('#fc').value))}});
document.addEventListener('change',e=>{if(e.target.id==='di'){const v=e.target.value.trim(),t=tot(v);if($('#sv'))$('#sv').textContent=!t.isFree?'':v?'🎉 এই অর্ডারে আপনার মোট সাশ্রয়: '+M(t.disc+t.dc)+(t.disc?' (ছাড় '+M(t.disc)+' + ফ্রি ডেলিভারি '+M(t.dc)+')':' (ফ্রি ডেলিভারি)'):'ডেলিভারি ফ্রি — জেলা দিলে আপনার সাশ্রয় দেখা যাবে';$('#dl').innerHTML=v?t.ft:'জেলা দিলে দেখা যাবে';$('#tt').textContent=M(v?t.t:t.net);if($('#pay'))$('#pay').textContent=M(v?t.t:t.net);const ar=$('#ar');ar.innerHTML=v?'<option value="">উপজেলা / থানা বেছে নিন</option>'+(BD[v]||[]).map(u=>`<option value="${u}">${u}</option>`).join('')+'<option value="__o">অন্য এলাকা (নিজে লিখব)</option>':'<option value="">আগে জেলা বেছে নিন</option>';ar.disabled=!v;$('#ar2').hidden=true;$('#ar2').value=''}if(e.target.id==='ar'){$('#ar2').hidden=e.target.value!=='__o'}if(e.target.name==='pm'){const bk=e.target.value==='bkash';$('#bk').hidden=!bk;$('#po').textContent=bk?'Place order (বিকাশ পেমেন্ট করেছি)':'Place order';const d=$('#di').value.trim();$('#pay').textContent=M(d?tot(d).t:tot().net)}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target.id,er=$('#er');
 if(f==='sf'){goTo('#/shop?q='+encodeURIComponent($('#sq').value.trim()));$('#sf').hidden=true}
 if(f==='sf2'){goTo('#/shop?q='+encodeURIComponent($('#sq2').value.trim()));$('#sq2').blur()}
 if(f==='tk'){const ph=$('#tkp').value.replace(/[\s-]/g,'').replace(/^\+?88/,'');if(!/^01\d{9}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর লিখুন, যেমন 01XXXXXXXXX।';er.textContent='';await trkRun(ph);return}
 if(f==='cf'){if(!$('#cn').value.trim()||!$('#cm').value.trim()){er.textContent='আপনার নাম ও বার্তা লিখুন।';return}window.open(wa(`From ${$('#cn').value.trim()}: ${$('#cm').value.trim()}`),'_blank','noopener')}
 if(f==='ck'){if(busy)return;const v=i=>i==='ar'?($('#ar').value==='__o'?$('#ar2').value.trim():$('#ar').value.trim()):$('#'+i).value.trim(),ph=v('ph').replace(/[\s-]/g,'').replace(/^\+?88/,'');
  if(!v('nm'))return er.textContent='আপনার পুরো নাম লিখুন।';if(!/^01\d{9}$/.test(ph))return er.textContent='সঠিক মোবাইল নম্বর লিখুন, যেমন 01XXXXXXXXX।';
  if(!v('di'))return er.textContent='জেলা বেছে নিন।';if(!v('ar'))return er.textContent='উপজেলা বা থানা বেছে নিন।';if(v('ad').length<8)return er.textContent='পূর্ণ ঠিকানা লিখুন (বাড়ি/রাস্তা/গ্রাম)।';
  const pm=(document.querySelector('input[name=pm]:checked')||{}).value||'cod',trx=($('#tx')?$('#tx').value.trim().toUpperCase():'');if(pm==='bkash'&&!/^[A-Z0-9]{8,14}$/.test(trx))return er.textContent='বিকাশে টাকা পাঠিয়ে পাওয়া TrxID লিখুন (৮-১৪টি অক্ষর/সংখ্যা)।';
  busy=true;$('#po').disabled=true;$('#po').textContent='অর্ডার হচ্ছে...';const t=tot(v('di')),no='GL-'+Date.now().toString(36).toUpperCase();
  const lines=cart.map(i=>{const p=P.find(x=>x.id===i.id);return`${p.n} (${p.id}) ${i.s&&i.s!=='Free'?i.s+' ':''}${i.c} x${i.q}`});
  const itemsForDb=cart.map(i=>{const p=P.find(x=>x.id===i.id);return{id:i.id,name:p.n,qty:i.q,size:i.s,color:i.c,price:p.p}});
  const payNote=pm==='bkash'?`Payment: bKash Merchant (${BK.no}) | TrxID: ${trx} | Amount: ${M(t.t)}`:'Payment: Cash on delivery',cpNote=(t.cd?` | Combo offer: -${M(t.cd)}`:'')+(t.cpd?` | Coupon: ${CP.code} (-${M(t.cpd)})`:''),allNotes=payNote+cpNote+(v('nt')?' | Note: '+v('nt'):'');
  last={pm,trx,no,nm:v('nm'),ph,ad:v('ad'),ar:v('ar'),di:v('di'),at:Date.now(),lines,sub:t.sub,disc:t.disc||0,ft:String(t.ft),its:cart.map(i=>{const p=P.find(x=>x.id===i.id);return{n:p.n,img:(p.imgs?p.imgs[0]:p.img)||'',s:i.s,c:i.c,q:i.q,p:p.p}}),t:t.t,f:t.f,txt:`New order ${no}\n${lines.join('\n')}\nSubtotal: ${M(t.sub)}\n${t.cd?`Combo offer: -${M(t.cd)}\n`:''}${t.cpd?`Coupon ${CP.code}: -${M(t.cpd)}\n`:''}Delivery: ${t.ft}\n${payNote}\nName: ${v('nm')}\nPhone: ${ph}\nAddress: ${v('ad')}, ${v('ar')}, ${v('di')}\nNotes: ${v('nt')||'-'}`};
  const placed=await placeCheckoutOrder(
   {items:cart.map(i=>({id:i.id,qty:i.q,size:i.s,color:i.c})),
    customer:{name:v('nm'),phone:ph,district:v('di'),upazila:v('ar'),address:v('ad')},
    payment:pm,trx:pm==='bkash'?trx:'',coupon:t.cpd&&CP?CP.code:'',note:v('nt')},
   {no,nm:v('nm'),ph,fullAddr:`${v('ad')}, ${v('ar')}, ${v('di')}`,itemsForDb,sub:t.sub,f:t.f,t:t.t,disc:t.disc,cp:t.cpd?CP.code:null,notes:allNotes});
  if(placed.error){busy=false;$('#po').disabled=false;$('#po').textContent=pm==='bkash'?'Place order (বিকাশ পেমেন্ট করেছি)':'Place order';return er.textContent=placed.error}
  if(placed.no)last.no=placed.no;
  if(placed.summary){last.sub=placed.summary.subtotal;last.disc=placed.summary.discount;last.f=placed.summary.deliveryFee;last.t=placed.summary.total}
  last.saved=placed.saved;
  px('Purchase',{value:last.t,currency:'BDT',content_type:'product',content_ids:itemsForDb.map(i=>i.id),num_items:itemsForDb.reduce((x,i)=>x+i.qty,0)});
  try{localStorage.setItem('gl_lo',JSON.stringify({no:last.no,ph:last.ph}))}catch(x){}cart=[];CP=null;save();busy=false;goTo('#/done')}});
const IC={fb:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>',ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',tk:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1 0-5.2c.27 0 .53.04.77.12V9.66a5.7 5.7 0 0 0-.77-.05 5.69 5.69 0 1 0 5.69 5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48z"/></svg>',wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 1 0 20.5 3.5zM12 20.1a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3a8.1 8.1 0 1 1 6.6 3.6zm4.5-6c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.7.7-1 1.6-.9 2.5.3 1.2 1 2.3 1.9 3.2 1.2 1.2 2.7 2 4.3 2.4.6.2 1.2.3 1.8.2.8-.1 1.5-.7 1.7-1.5.1-.3.1-.6 0-.7-.1-.1-.3-.2-.5-.3z"/></svg>'};
const socHTML=()=>{const L=a=>a[1]?`<a class="soc" href="${a[1]}" target="_blank" rel="noopener" aria-label="${a[0]}">${a[2]}<span>${a[0]}</span></a>`:'';return L(['Facebook',CFG.fb,IC.fb])+L(['Instagram',CFG.ig,IC.ig])+`<a class="soc" href="${wa('Hello Genesis Lifestyle')}" target="_blank" rel="noopener" aria-label="WhatsApp">${IC.wa}<span>WhatsApp</span></a>`+L(['TikTok',CFG.tiktok,IC.tk])};
function qClose(){const el=document.getElementById('qp');if(el)el.remove();document.body.style.overflow=''}
function qDo(id,s,c,buy){const p=P.find(x=>x.id===id);if(!p)return;const bak=sel;sel={id,s,c:c||p.cols[0],q:1,gi:0};const ok=add(id);if(ok)atc(id);sel=bak;qClose();if(!ok){toast('এই সাইজ এখন স্টকে নেই।');return}if(buy)goTo('#/checkout');else toast(p.n+' কার্টে যোগ হয়েছে ✓')}
function qOpen(id,buy,col){const p=P.find(x=>x.id===id);if(!p)return;const z=szOf(p.c),c=col||p.cols[0];if(!z.length){qDo(id,'Free',c,buy);return}
 const st=x=>p.stock&&p.stock[x]!==undefined?(+p.stock[x]||0):null;qClose();const el=document.createElement('div');el.id='qp';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.className='qxb';el.dataset.a='qx';
 el.innerHTML=`<div class="qb"><button class="qx" data-a="qx" aria-label="Close">✕</button><h3>${esc(p.n)}</h3><p class="qpr">${M(p.p)}</p>${p.cols.length>1?`<div class="qh">Colour</div><div class="opt">${p.cols.map(x=>`<button data-a="qcol" data-id="${id}" data-v="${esc(x)}" data-buy="${buy?1:0}" aria-pressed="${x===c}">${esc(x)}</button>`).join('')}</div>`:''}<div class="qh">Select size ${buy?'to buy now':'to add to cart'}</div><div class="opt">${z.map(x=>st(x)===0?`<button class="oos" disabled>${x}</button>`:`<button data-a="qgo" data-id="${id}" data-s="${x}" data-c="${esc(c)}" data-buy="${buy?1:0}">${x}</button>`).join('')}</div><a class="qd" href="#/product/${id}" data-a="qx">View full details</a></div>`;
 document.body.appendChild(el);document.body.style.overflow='hidden'}
function qCard(b,id,buy){const p=P.find(x=>x.id===id);if(!p)return;const z=szOf(p.c);if(!z.length){qDo(id,'Free',p.cols[0],buy);return}const w=b.closest('.cta').querySelector('.csz2'),on=w&&w.querySelector('button[aria-pressed="true"]');if(!on){if(w){w.classList.remove('need');void w.offsetWidth;w.classList.add('need')}toast('আগে সাইজ সিলেক্ট করুন');return}qDo(id,on.dataset.s,p.cols[0],buy)}
function qQuick(id){const p=P.find(x=>x.id===id);if(!p)return;const z=szOf(p.c);if(!z.length){qDo(id,'Free',p.cols[0],false);return}const ok=z.find(x=>!p.stock||p.stock[x]===undefined||p.stock[x]>0);if(!ok){toast('এই পণ্য এখন স্টকে নেই।');return}const bak=sel;sel={id,s:ok,c:p.cols[0],q:1,gi:0};const r=add(id);if(r)atc(id);sel=bak;if(r)toast(p.n+' কার্টে যোগ হয়েছে (সাইজ '+ok+') — কার্টে সাইজ বদলানো যাবে ✓')}
function toast(t){let e=document.getElementById('tst');if(!e){e=document.createElement('div');e.id='tst';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>{e.className=''},3200)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(!a)return;const norm=h=>(h||'').replace(/^#\/?/,'');if(norm(a.getAttribute('href'))===norm(location.hash)){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}});
document.addEventListener('click',e=>{const x=e.target.closest('[data-soon]');if(x){e.preventDefault();toast(x.dataset.soon+' পেজ এখনো চালু হয়নি, শীঘ্রই আসছে। এখন Facebook বা WhatsApp-এ যোগাযোগ করুন।')}});
document.querySelectorAll('.wl').forEach(a=>a.href=wa('Hello Genesis Lifestyle'));document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.wl');if(a&&a.getAttribute('href')==='#'){a.href=wa('Hello Genesis Lifestyle');a.target='_blank';a.rel='noopener'}},true);$('#soc').innerHTML=socHTML();$('#yr').textContent=new Date().getFullYear();
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.skip');if(!a)return;e.preventDefault();const m=$('#main');if(m){m.focus({preventScroll:true});m.scrollIntoView()}});
addEventListener('hashchange',()=>route());save();route();annRender();loadAnn();loadRv();loadCombo();loadSite();loadSdk();
(function(){const s=document.createElement('style');s.textContent='.wa{padding:0!important;width:56px;height:56px;display:grid;place-items:center;font-size:0!important;background:#25D366!important;border-radius:50%!important}.wa::after{content:none!important}.wa svg{width:30px;height:30px;display:block;color:#fff}@media(max-width:720px){.wa{width:52px;height:52px}}';document.head.appendChild(s);const a=document.querySelector('a.wa');if(a){a.innerHTML=IC.wa;a.title='WhatsApp-এ মেসেজ করুন'}})();
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.wa');if(!a)return;let m='Hello Genesis Lifestyle';const q=/^#\/product\/([^?]+)/.exec(location.hash);if(q){const p=P.find(x=>x.id===decodeURIComponent(q[1]));if(p)m='Hello Genesis Lifestyle, I want to ask about '+p.n+' ('+p.id+'). '+location.href}a.href=wa(m);a.target='_blank';a.rel='noopener'},true);

/*search-suggest:start*/
/* Live search suggestions + smart ("AI") suggestions.
   Exact matches from live product list P (Supabase-refreshed, catalog fallback).
   Smart section: visitor's own recent searches + viewed products/categories/dwell
   from localStorage gl_cs_interests (same store Customer Support uses) and
   products related to the query matches. Fully client-side, no API cost. */
(function(){
'use strict';
var VAR={'punjabi':'panjabi','panjabee':'panjabi','tshirt':'t-shirt','ti-shirt':'t-shirt','walet':'wallet','jins':'jeans','pent':'pants','sart':'shirt','shart':'shirt','polo-shirt':'polo','sweater':'sweatshirt','hoddie':'hoodie'};
var POP=['Panjabi','Shirts','Polos','Winter Collection','Pants','T-shirts','Accessories'];
function sugTokens(q){return normQ(q).map(function(t){return VAR[t]||t})}
function wordsOf(p){return (p.n+' '+p.c+' '+p.id+' '+colsOf(p).join(' ')).toLowerCase().split(/[^a-z0-9-]+/).filter(Boolean)}
function inStock(p){if(!p.stock||!Object.keys(p.stock).length)return true;return Object.values(p.stock).reduce(function(a,v){return a+(+v||0)},0)>0}
function sugScore(p,q){
  var toks=sugTokens(q);if(!toks.length)return -1;
  var words=wordsOf(p),id=String(p.id||'').toLowerCase(),idFlat=id.replace(/-/g,''),score=0;
  for(var i=0;i<toks.length;i++){var t=toks[i],best=0;
    if(id===t||idFlat===t.replace(/-/g,''))best=30;
    else if(t.length>=3&&(id.indexOf(t)>-1||idFlat.indexOf(t.replace(/-/g,''))>-1))best=18;
    for(var j=0;j<words.length;j++){var w=words[j];
      if(w===t||w===t+'s'||w.replace(/s$/,'')===t)best=Math.max(best,12);
      else if(t.length>=2&&w.indexOf(t)===0)best=Math.max(best,8);
      else if(t.length>=3&&w.indexOf(t)>-1)best=Math.max(best,4);
    }
    if(!best)return -1;
    score+=best;
  }
  if(String(p.n||'').toLowerCase().indexOf(toks.join(' '))===0)score+=5;
  if(p.nw)score+=1;
  return score;
}
function sugMatch(q,limit){
  return P.map(function(p){return{p:p,s:sugScore(p,q)}}).filter(function(x){return x.s>=0})
    .sort(function(a,b){return (inStock(b.p)-inStock(a.p))||(b.s-a.s)||String(b.p.id).localeCompare(String(a.p.id),undefined,{numeric:true})})
    .slice(0,limit||8).map(function(x){return x.p});
}
function interests(){try{var v=JSON.parse(localStorage.getItem('gl_cs_interests')||'null');if(v&&typeof v==='object')return{searches:Array.isArray(v.searches)?v.searches:[],viewed:v.viewed&&typeof v.viewed==='object'?v.viewed:{},cats:v.cats&&typeof v.cats==='object'?v.cats:{}}}catch(e){}return{searches:[],viewed:{},cats:{}}}
/* aggregate analytics tracking: counts only, deduped per browser session */
var tracked={};
try{tracked=JSON.parse(sessionStorage.getItem('gl_tracked')||'{}')||{}}catch(e){tracked={}}
function track(type,data){
  try{
    var key=type+':'+((data&&(data.productId||data.q))||'').toString().toLowerCase();
    if(tracked[key])return; tracked[key]=1;
    try{sessionStorage.setItem('gl_tracked',JSON.stringify(tracked))}catch(e){}
    var payload=JSON.stringify(Object.assign({type:type},data||{}));
    if(navigator.sendBeacon&&navigator.sendBeacon('/api/track',new Blob([payload],{type:'text/plain'})))return;
    fetch('/api/track',{method:'POST',headers:{'content-type':'application/json'},body:payload,keepalive:true}).catch(function(){});
  }catch(e){}
}
window.__glTrack=track;
function trackView(){
  var m=/^#\/product\/([^?]+)/.exec(location.hash||'');
  if(!m)return;
  var id=decodeURIComponent(m[1]),p=P.find(function(x){return x.id===id});
  if(p)track('view',{productId:p.id,name:p.n});
}
addEventListener('hashchange',trackView);
function smartSuggest(q,exact,limit){
  /* "AI suggestion": score every product by visitor interest + relatedness to query matches */
  var it=interests(),seen={},out=[];
  exact.forEach(function(p){seen[p.id]=1});
  var catW={},colW={},priceRef=[];
  Object.keys(it.cats).forEach(function(c){catW[c]=(catW[c]||0)+Math.min(10,(it.cats[c]||0)/30)});
  Object.keys(it.viewed).forEach(function(id){
    var v=it.viewed[id]||{},p=P.find(function(x){return x.id===id});
    if(v.cat)catW[v.cat]=(catW[v.cat]||0)+Math.min(8,(v.secs||0)/20);
    if(p)colsOf(p).forEach(function(c){colW[c]=(colW[c]||0)+2});
  });
  it.searches.forEach(function(s){sugMatch(s,3).forEach(function(p){catW[p.c]=(catW[p.c]||0)+3})});
  exact.forEach(function(p){catW[p.c]=(catW[p.c]||0)+4;colsOf(p).forEach(function(c){colW[c]=(colW[c]||0)+2});priceRef.push(p.p)});
  var avg=priceRef.length?priceRef.reduce(function(a,b){return a+b},0)/priceRef.length:0;
  P.forEach(function(p){
    if(seen[p.id])return;
    var s=(catW[p.c]||0);
    colsOf(p).forEach(function(c){s+=(colW[c]||0)});
    if(avg&&p.p&&Math.abs(p.p-avg)/avg<=0.35)s+=2;
    if(p.nw)s+=0.5;
    if(s>0)out.push({p:p,s:s});
  });
  return out.sort(function(a,b){return (inStock(b.p)-inStock(a.p))||(b.s-a.s)||String(b.p.id).localeCompare(String(a.p.id),undefined,{numeric:true})})
    .slice(0,limit||4).map(function(x){return x.p});
}
function catSuggest(q){
  var toks=sugTokens(q);
  if(!toks.length)return POP.slice(0,5);
  var m=CATS.filter(function(c){var cl=c.toLowerCase();return toks.some(function(t){return cl.indexOf(t)>-1||t.indexOf(cl.replace(/s$/,''))>-1})});
  return m.length?m.slice(0,3):[];
}
window.__glSearchSuggest={sugMatch:sugMatch,sugScore:sugScore,smartSuggest:smartSuggest,catSuggest:catSuggest,sugTokens:sugTokens};

/* ---------- dropdown UI ---------- */
var box=null,cur=null,timer=null,active=-1;
function ensureBox(){
  if(box&&document.body.contains(box))return box;
  box=document.createElement('div');box.className='sug';box.id='sugBox';box.hidden=true;
  box.setAttribute('role','listbox');box.setAttribute('aria-label','Search suggestions');
  document.body.appendChild(box);return box;
}
function place(){
  if(!cur||!box||box.hidden)return;
  var r=cur.getBoundingClientRect(),vw=document.documentElement.clientWidth;
  var w=Math.min(Math.max(r.width,300),vw-16,440);
  box.style.width=w+'px';
  box.style.left=Math.max(8,Math.min(r.left,vw-w-8))+'px';
  box.style.top=(r.bottom+6)+'px';
}
function close(){if(box)box.hidden=true;active=-1;if(cur)cur.setAttribute('aria-expanded','false')}
function itemHTML(p){
  var img=(p.imgs&&p.imgs[0])||p.img||'';
  var th=img?'<span class="sug-th"><img src="'+esc(img)+'" alt="" loading="lazy"></span>'
    :'<span class="sug-th" style="background:'+esc(COL[(p.cols||[])[0]]||'#eee7d4')+'">'+esc(p.id)+'</span>';
  var oos=inStock(p)?'':'<span class="sug-oos">স্টক নেই</span>';
  return '<a class="sug-it" role="option" data-pid="'+esc(p.id)+'" href="#/product/'+encodeURIComponent(p.id)+'">'+th+
    '<span class="sug-tx"><b>'+esc(p.n)+'</b><small>'+esc(p.c)+' · '+esc(p.id)+(oos?' · ':'')+oos+'</small></span>'+
    '<span class="sug-pr">'+M(p.p)+(p.old&&p.old>p.p?'<s>'+M(p.old)+'</s>':'')+'</span></a>';
}
function catHTML(c){return '<a class="sug-it sug-cat" role="option" href="#/shop?cat='+encodeURIComponent(c)+'">'+esc(c)+'<small>ক্যাটাগরি</small></a>'}
function render(){
  if(!cur)return;
  var q=cur.value.trim(),b=ensureBox(),html='';
  if(!q){
    var rec=interests().searches.slice(0,5);
    if(rec.length)html+='<div class="sug-h"><span>সাম্প্রতিক সার্চ</span><button type="button" data-sug-clear="1">মুছুন</button></div>'+
      rec.map(function(s){return '<a class="sug-it sug-cat" role="option" href="#/shop?q='+encodeURIComponent(s)+'">'+esc(s)+'</a>'}).join('');
    var smart=smartSuggest('',[],4);
    if(smart.length)html+='<div class="sug-h"><span>আপনার জন্য সাজেশন</span></div>'+smart.map(itemHTML).join('');
    html+='<div class="sug-h"><span>জনপ্রিয় ক্যাটাগরি</span></div>'+catSuggest('').map(catHTML).join('');
  }else{
    var exact=sugMatch(q,7);
    if(exact.length)html+=exact.map(itemHTML).join('');
    else html+='<div class="sug-none">“'+esc(q)+'” লিখে কোনো প্রোডাক্ট পাওয়া যায়নি</div>';
    var cats=catSuggest(q);
    if(cats.length&&exact.length<4)html+=cats.map(catHTML).join('');
    var smart2=smartSuggest(q,exact,exact.length?3:4);
    if(smart2.length)html+='<div class="sug-h"><span>আপনার জন্য সাজেশন</span></div>'+smart2.map(itemHTML).join('');
    html+='<a class="sug-it sug-all" role="option" href="#/shop?q='+encodeURIComponent(q)+'">সব রেজাল্ট দেখুন →</a>';
  }
  b.innerHTML=html;b.hidden=false;active=-1;
  cur.setAttribute('aria-expanded','true');cur.setAttribute('aria-controls','sugBox');
  place();
}
function isSearch(el){return el&&(el.id==='sq'||el.id==='sq2')}
document.addEventListener('focusin',function(e){
  if(!isSearch(e.target))return;
  cur=e.target;cur.setAttribute('autocomplete','off');render();
});
document.addEventListener('input',function(e){
  if(!isSearch(e.target))return;
  cur=e.target;clearTimeout(timer);timer=setTimeout(render,120);
});
document.addEventListener('keydown',function(e){
  if(!isSearch(e.target)||!box||box.hidden)return;
  var items=[].slice.call(box.querySelectorAll('.sug-it'));
  if(e.key==='Escape'){close();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();if(!items.length)return;
    active=e.key==='ArrowDown'?(active+1)%items.length:(active-1+items.length)%items.length;
    items.forEach(function(x,i){x.classList.toggle('on',i===active)});
    items[active].scrollIntoView({block:'nearest'});return;
  }
  if(e.key==='Enter'&&active>=0&&items[active]){
    e.preventDefault();var href=items[active].getAttribute('href');close();
    if(href)goTo(href);
  }
});
document.addEventListener('mousedown',function(e){
  if(box&&!box.hidden&&!box.contains(e.target)&&e.target!==cur)close();
});
document.addEventListener('click',function(e){
  var clr=e.target.closest&&e.target.closest('[data-sug-clear]');
  if(clr){e.preventDefault();try{var it=interests();it.searches=[];localStorage.setItem('gl_cs_interests',JSON.stringify(it))}catch(x){}render();return}
  var sugIt=box&&box.contains(e.target)&&e.target.closest('.sug-it');
  if(sugIt){
    var pid=sugIt.getAttribute('data-pid'),q=cur?cur.value.trim():'';
    if(pid){var pp=P.find(function(x){return x.id===pid});track('search_click',{productId:pid,name:pp?pp.n:'',q:q});}
    else{var hm=/[?&]q=([^&]+)/.exec(sugIt.getAttribute('href')||'');if(hm)track('search',{q:decodeURIComponent(hm[1])});}
    close();
  }
});
document.addEventListener('submit',function(e){
  if(e.target.id==='sf'||e.target.id==='sf2'){
    var inp=document.getElementById(e.target.id==='sf'?'sq':'sq2');
    if(inp&&inp.value.trim())track('search',{q:inp.value.trim()});
    close();
  }
});
trackView();
addEventListener('hashchange',close);
addEventListener('resize',place);
document.addEventListener('scroll',place,true);
})();
/*search-suggest:end*/
(function(){const s=document.createElement('style');s.textContent='#dr nav{width:min(50%,260px)!important}';document.head.appendChild(s)})();
document.addEventListener('click',e=>{const d=document.getElementById('dr');if(d&&!d.hidden&&e.target===d)d.hidden=true});
(function(){const s=document.createElement('style');s.textContent='#dm .mcon{margin-top:auto;padding-top:.9rem;border-top:1px solid var(--line)}#dm .mcon p{margin:0 0 .6rem;font-size:.8rem;color:var(--mut);letter-spacing:.04em}#dm .mcs{display:flex;flex-wrap:wrap;gap:.5rem}#dm .mcs a.soc{padding:0!important;border:1px solid var(--line)!important;border-radius:50%;width:38px;height:38px;justify-content:center}#dm .mcs .soc span{display:none}#dm .mcs .soc svg{width:1.2rem;height:1.2rem}';document.head.appendChild(s);const dm=document.getElementById('dm');if(!dm)return;const add=()=>{if(dm.querySelector('.mcon'))return;const h=socHTML();if(!h)return;const d=document.createElement('div');d.className='mcon';d.innerHTML='<p>Connect with us</p><div class="mcs">'+h+'</div>';dm.appendChild(d)};add();new MutationObserver(add).observe(dm,{childList:true});const so=document.getElementById('soc');if(so)new MutationObserver(()=>{const m=dm.querySelector('.mcs');if(m)m.innerHTML=socHTML()}).observe(so,{childList:true})})();
