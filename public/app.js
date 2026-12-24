(function(){
'use strict';
const d=document,root=d.documentElement;root.classList.add('js');
const $=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const VT=!RM&&!!d.startViewTransition;
const SHOP='https://palandokenotocikma.sahibinden.com/',OC='https://antalyaoto.otocikma.com';
const P=window.PARTS||{};
const wa=t=>'https://wa.me/905322058480?text='+encodeURIComponent(t);
$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
$('#fab').href=wa('Merhaba Palandöken Oto, ');

/* üst bar gölgesi + menü */
const top=$('#top-bar');
const onScroll=()=>top.classList.toggle('scrolled',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const mb=$('#menuBtn'),nav=$('#dnav');
const closeNav=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false)};
mb.addEventListener('click',e=>{e.stopPropagation();const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
$$('a',nav).forEach(a=>a.addEventListener('click',closeNav));
d.addEventListener('click',e=>{if(!e.target.closest('#dnav'))closeNav()});

/* kaydırınca belirme (sırayla) */
if('IntersectionObserver' in window&&!RM){
  const io=new IntersectionObserver(es=>{
    const vis=es.filter(e=>e.isIntersecting);
    vis.forEach((e,i)=>{e.target.style.transitionDelay=Math.min(i*60,360)+'ms';e.target.classList.add('in');io.unobserve(e.target)});
  },{rootMargin:'0px 0px -8% 0px',threshold:.08});
  $$('[data-rv]').forEach(el=>io.observe(el));
}else $$('[data-rv]').forEach(el=>el.classList.add('in'));


/* giriş: kaydırınca logo yükselir, foto yakınlaşır */
const hx=$('.hx');
if(hx&&!RM){let tk=0;const upd=()=>{tk=0;const h=hx.offsetHeight||1;hx.style.setProperty('--p',Math.min(Math.max(scrollY/h,0),1).toFixed(3))};
  addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(upd)}},{passive:true});upd();}

/* aktif bölüm: alt çubuk + masaüstü menü */
const secs=['top','kategoriler','parcalar','tamir','markalar','nasil','sss','iletisim'].map(id=>d.getElementById(id)).filter(Boolean);
const tabMap={top:'top',kategoriler:'parcalar',parcalar:'parcalar',tamir:'tamir',markalar:'tamir',nasil:'tamir',sss:'iletisim',iletisim:'iletisim'};
let cur='';
function spy(){
  const y=innerHeight*.35;let id='top';
  for(const s of secs){if(s.getBoundingClientRect().top<=y)id=s.id}
  if(id===cur)return;cur=id;
  $$('.tabbar a[data-sec]').forEach(a=>a.classList.toggle('on',a.dataset.sec===tabMap[id]));
  $$('#dnav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id));
}
addEventListener('scroll',spy,{passive:true});spy();

/* çip filtresi: View Transition ile kartlar yer değiştirir */
const rail=$('#rail'),cards=$$('.pc',rail);
function filter(f){
  cards.forEach(c=>c.hidden=!(f==='all'||c.dataset.g===f||c.classList.contains('pc-ask')));
  rail.scrollTo({left:0});bar();
}
function pick(b){
  if(b.getAttribute('aria-selected')==='true')return;
  $$('.chips button').forEach(x=>x.setAttribute('aria-selected',x===b));
  if(VT){
    cards.forEach((c,i)=>c.style.viewTransitionName='pc'+i);
    const t=d.startViewTransition(()=>filter(b.dataset.f));
    t.finished.finally(()=>cards.forEach(c=>c.style.viewTransitionName=''));
  }else filter(b.dataset.f);
}
$$('.chips button').forEach(b=>b.addEventListener('click',()=>pick(b)));
/* kategori kartları: grubu seç + parçalara kay / detayı aç */
$$('.bento [data-cat]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
  d.getElementById('parcalar').scrollIntoView({behavior:RM?'auto':'smooth'});
  setTimeout(()=>pick($('.chips button[data-f="'+a.dataset.cat+'"]')),RM?0:600)}));
$$('.bento [data-open]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();show(a.dataset.open,true)}));
/* araç seçici */
$('#finder').addEventListener('submit',e=>{e.preventDefault();
  const b=$('#fBrand').value,p=$('#fPart').value,m=$('#fModel').value.trim();
  const msg='Merhaba Palandöken Oto, '+(b==='Diğer'?'':b+' ')+(m?m+' ':'')+'aracım için '+(p==='Diğer'?'bir parça':p.toLocaleLowerCase('tr'))+' arıyorum. Var mı?';
  window.open(wa(msg),'_blank','noopener')});
/* ray ilerleme çubuğu + oklar */
const rb=$('#railBar');
function bar(){const m=rail.scrollWidth-rail.clientWidth;const w=Math.max(rail.clientWidth/rail.scrollWidth,.12);rb.style.width=(w*100)+'%';rb.style.transform=`translateX(${m>0?(rail.scrollLeft/m)*((1-w)/w)*100:0}%)`}
rail.addEventListener('scroll',bar,{passive:true});addEventListener('resize',bar);bar();
$$('[data-rail]').forEach(b=>b.addEventListener('click',()=>rail.scrollBy({left:+b.dataset.rail*rail.clientWidth*.9,behavior:'smooth'})));

/* parça detayı (uygulama sayfası gibi) */
const dt=$('#detail'),trk=$('#dtTrack'),dots=$('#dtDots');
let openK=null,brand='',lastFocus=null;
function waMsg(){const p=P[openK];return wa(`Merhaba Palandöken Oto, ${p.n.toLocaleLowerCase('tr')} arıyorum.${brand?' Aracım: '+brand+' ':' Aracım: '}`)}
function fill(k){
  const p=P[k];openK=k;brand='';
  $('#dtName').textContent=p.n;$('#dtCrumb').textContent=p.g;
  $('#dtDesc').textContent=p.d;
  $('#dtMeta').textContent='Geniş ürün yelpazesi: birçok marka ve modele ait çok sayıda parça. Hepsi orijinal çıkma (2. el); sıfır veya yan sanayi ürün satmıyoruz. Tüm seçenekler ilanlarımızda.';
  trk.innerHTML=p.im.map((s,i)=>`<figure><img src="${s}" alt="${p.n}${i?' '+(i+1):''}"${i?' loading="lazy"':''}></figure>`).join('');
  dots.innerHTML=p.im.length>1?p.im.map((_,i)=>`<button type="button" aria-label="${i+1}. görsel"${i?'':' class="on"'}></button>`).join(''):'';
  trk.scrollLeft=0;
  $$('#dtBrands button').forEach(b=>b.setAttribute('aria-checked','false'));
  $('#dtWa').href=waMsg();$('#dtUrl').href=p.u;$('#dtPage').href=p.s;$('#dtPage').textContent=p.t+' alırken nelere bakılır?';
  dt.scrollTop=0;
}
trk.addEventListener('scroll',()=>{const i=Math.round(trk.scrollLeft/trk.clientWidth);$$('button',dots).forEach((b,j)=>b.classList.toggle('on',i===j))},{passive:true});
dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)trk.scrollTo({left:$$('button',dots).indexOf(b)*trk.clientWidth,behavior:'smooth'})});
$('#dtBrands')&&$('#dtBrands').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  const on=b.getAttribute('aria-checked')!=='true';
  $$('#dtBrands button').forEach(x=>x.setAttribute('aria-checked',x===b&&on));
  brand=on&&b.textContent!=='Diğer'?b.textContent:'';$('#dtWa').href=waMsg()});

function srcImg(k){return $(`.pc[data-k="${k}"] .pc-img img`)}
function show(k,push){
  if(!P[k])return;
  lastFocus=d.activeElement;
  const s=srcImg(k);
  const go=()=>{fill(k);dt.hidden=false;d.body.classList.add('lock');const di=$('img',trk);if(di&&VT)di.style.viewTransitionName='pimg';if(s)s.style.viewTransitionName=''};
  if(push)history.pushState({k},'','#parca-'+k);
  if(VT){if(s)s.style.viewTransitionName='pimg';root.classList.add('vt-fwd');
    const t=d.startViewTransition(go);
    t.finished.finally(()=>{root.classList.remove('vt-fwd');const di=$('img',trk);if(di)di.style.viewTransitionName='';$('#dtBack').focus({preventScroll:true})});
  }else{go();if(!RM){dt.classList.remove('anim-out');dt.classList.add('anim-in')}$('#dtBack').focus({preventScroll:true})}
}
function hide(){
  if(dt.hidden)return;
  const k=openK,s=srcImg(k),di=$('img',trk);
  const go=()=>{dt.hidden=true;d.body.classList.remove('lock');if(di)di.style.viewTransitionName='';if(s&&VT)s.style.viewTransitionName='pimg'};
  if(VT){if(di&&trk.scrollLeft<10)di.style.viewTransitionName='pimg';
    if(s&&!s.closest('.pc').hidden)s.closest('.pc').scrollIntoView({block:'nearest',inline:'nearest'});
    const t=d.startViewTransition(go);t.finished.finally(()=>{if(s)s.style.viewTransitionName='';lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})});
  }else if(!RM){dt.classList.remove('anim-in');dt.classList.add('anim-out');setTimeout(()=>{go();dt.classList.remove('anim-out')},330)}
  else go();
}
const plain=e=>!(e.metaKey||e.ctrlKey||e.shiftKey||e.button);
rail.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b&&plain(e)){e.preventDefault();show(b.dataset.open,true)}});
$('#dtBack').addEventListener('click',()=>{if(history.state&&history.state.k)history.back();else{hide();history.replaceState(null,'',location.pathname)}});
addEventListener('popstate',e=>{const k=(location.hash.match(/^#parca-(\w+)/)||[])[1];if(k&&P[k])show(k,false);else hide()});
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dt.hidden)$('#dtBack').click()});
{const k=(location.hash.match(/^#parca-(\w+)/)||[])[1];if(k&&P[k]){history.replaceState({k},'',location.hash);fill(k);dt.hidden=false;d.body.classList.add('lock')}}

/* arama */
const IMG={};Object.keys(P).forEach(k=>IMG[k]=P[k].im[0]);
const KEYS=[['arkatampon',['arka tampon']],['tampon',['ön tampon','tampon']],['beyin',['far beyni','beyin','balast','xenon beyni']],['stop',['stop','arka far','arka stop']],['far',['far','xenon','led far','sis farı']],['kapi',['kapı','kapi']],['kaput',['kaput','motor kaputu']],['bagaj',['bagaj']],['camurluk',['çamurluk','camurluk']],['ayna',['ayna','dikiz']]];
const norm=t=>t.toLocaleLowerCase('tr').replace(/[.,;:!?()]/g,' ').replace(/\s+/g,' ').trim();
const match=q=>{const n=norm(q);for(const [k,ws] of KEYS)if(ws.some(w=>n.includes(w)))return k;return null};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const row=(h,l,t,s,g)=>`<a class="ps-it" href="${h}" target="_blank" rel="noopener">${l}<span><b>${t}</b><small>${s}</small></span><span class="go">${g} →</span></a>`;
const res=$('#psRes'),inp=$('#psq');
const ocImg=(d.querySelector('a.cl[href="'+OC+'"] img')||{}).src;
function run(q){q=q.trim();if(!q){res.hidden=true;return}
  const k=match(q),sh=k?P[k].u:'https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca?storeId=919950&query_text='+encodeURIComponent(q);let h='';
  h+=k?row(sh,`<img alt="" src="${IMG[k]}">`,esc(P[k].n),'sahibinden mağazamızda','İlanlar')
     :row(sh,'<span class="ic2" style="background:#ffe800;color:#1a1a1a;font:900 18px Arial">s</span>','sahibinden mağazamızda ara','“'+esc(q)+'” için ilanlarımız','İlanlar');
  h+=row(OC,ocImg?`<img alt="" src="${ocImg}">`:'<span class="ic2" style="background:#e00;color:#fff">o</span>','otocikma mağazamız','Mağazada “'+esc(q)+'” diye aratabilirsin','Mağaza');
  h+=row(wa('Merhaba Palandöken Oto, '+q+' arıyorum. Var mı, durumu ve fiyatı nedir?'),'<span class="ic2" style="background:#25D366;color:#fff;font:900 15px Arial">W</span>','Bulamadın mı? WhatsApp\'tan sor','İlana koymadığımız çok parça var','Sor');
  res.innerHTML=h;res.hidden=false}
$('#psForm').addEventListener('submit',e=>{e.preventDefault();run(inp.value)});
d.addEventListener('click',e=>{if(!e.target.closest('.srch-wrap'))res.hidden=true});
d.addEventListener('keydown',e=>{if(e.key==='Escape')res.hidden=true});
$('#srchBtn').addEventListener('click',()=>{d.getElementById('parcalar').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>inp.focus({preventScroll:true}),RM?0:550)});
})();
