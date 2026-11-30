(function(){
const SHOP='https://palandokenotocikma.sahibinden.com/',OC='https://antalyaoto.otocikma.com',IMG={"far": "/img/parca-far.webp", "kapi": "/img/parca-kapi.webp", "kaput": "/img/parca-kaput.webp", "bagaj": "/img/parca-bagaj.webp", "camurluk": "/img/parca-camurluk.webp", "stop": "/img/parca-stop.webp", "ayna": "/img/parca-ayna.webp", "beyin": "/img/parca-beyin.webp", "tampon": "/img/parca-tampon.webp", "arkatampon": "/img/parca-arkatampon.webp"};
const wa=t=>'https://wa.me/905322058480?text='+encodeURIComponent(t);
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
document.getElementById('fab').href=wa('Merhaba Palandöken Oto, ');
const bg=document.getElementById('burger'),nl=document.getElementById('navLinks');
bg.addEventListener('click',()=>{const o=nl.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nl.classList.remove('open');bg.setAttribute('aria-expanded',false)}));
// tabs
document.querySelectorAll('.tabs').forEach(t=>{const tgt=document.getElementById(t.dataset.for);
 const apply=v=>{t.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===v));
  if(t.dataset.for==='bgrid')tgt.querySelectorAll('.bg-set').forEach(s=>s.hidden=s.dataset.v!==v);
  };
 t.addEventListener('click',e=>{const b=e.target.closest('button');if(b)apply(b.dataset.v)});
 apply(t.querySelector('[aria-selected=true]').dataset.v);});
// arama
const NAMES={far:'Ön far',kapi:'Kapı',kaput:'Kaput',bagaj:'Bagaj kapağı',camurluk:'Çamurluk',stop:'Stop lambası',ayna:'Yan ayna',beyin:'Far beyni',tampon:'Ön tampon',arkatampon:'Arka tampon'};
const PURL={"far": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-elektrik/far?storeId=919950", "kapi": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-kaporta-karoser/kapi?storeId=919950", "kaput": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-kaporta-karoser?storeId=919950&query_text=kaput", "bagaj": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-kaporta-karoser/bagaj?storeId=919950", "camurluk": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-kaporta-karoser?storeId=919950&query_text=%C3%A7amurluk", "stop": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-elektrik/stop?storeId=919950", "ayna": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-kaporta-karoser/dis-ayna-komple?storeId=919950", "beyin": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-elektrik/beyin?storeId=919950", "tampon": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-kaporta-karoser/tampon-on?storeId=919950", "arkatampon": "https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca-otomobil-arazi-araci-kaporta-karoser?storeId=919950&query_text=arka%20tampon"};
const CNT={far:182,kapi:183,kaput:85,bagaj:38,camurluk:116,stop:47,ayna:7,beyin:25,tampon:43,arkatampon:10};
const norm=t=>t.toLocaleLowerCase('tr').replace(/[.,;:!?()]/g,' ').replace(/\s+/g,' ').trim();
const KEYS=[['arkatampon',['arka tampon']],['tampon',['ön tampon','tampon']],['beyin',['far beyni','beyin','balast','xenon beyni']],['stop',['stop','arka far','arka stop']],['far',['far','xenon','led far','sis farı']],['kapi',['kapı','kapi']],['kaput',['kaput','motor kaputu']],['bagaj',['bagaj']],['camurluk',['çamurluk','camurluk']],['ayna',['ayna','dikiz']]];
const match=q=>{const n=norm(q);for(const [k,ws] of KEYS)if(ws.some(w=>n.includes(w)))return k;return null};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const row=(h,l,t,s,g)=>`<a class="ps-it" href="${h}" target="_blank" rel="noopener">${l}<span><b>${t}</b><small>${s}</small></span><span class="go">${g}</span></a>`;
const res=document.getElementById('psRes'),inp=document.getElementById('psq');
const ocImg=(document.querySelector('a.cl[href="'+OC+'"] img')||{}).src;
function run(q){q=q.trim();if(!q){res.hidden=true;return}
 const k=match(q),sh=k&&PURL[k]?PURL[k]:'https://www.sahibinden.com/otomotiv-ekipmanlari-yedek-parca?storeId=919950&query_text='+encodeURIComponent(q);let h='';
 h+=k?row(sh,`<img alt="" src="${IMG[k]}">`,esc(NAMES[k])+` <span style="opacity:.7;font-weight:500">(toplam ${CNT[k]} ilan)</span>`,'sahibinden mağazamızda “'+esc(q)+'”','İlanlar')
     :row(sh,'<span class="ic2" style="background:#ffe800;color:#1a1a1a;font:900 18px Arial">s</span>','sahibinden mağazamızda ara','“'+esc(q)+'” için ilanlarımız','İlanlar');
 h+=row(OC,ocImg?`<img alt="" src="${ocImg}">`:'<span class="ic2" style="background:#e00;color:#fff">o</span>','otocikma mağazamız','993 ilan. Mağazada “'+esc(q)+'” diye aratabilirsin','Mağaza');
 h+=row(wa('Merhaba Palandöken Oto, '+q+' arıyorum. Var mı, durumu ve fiyatı nedir?'),'<span class="ic2" style="background:#25D366;color:#fff;font:900 15px Arial">W</span>','Bulamadın mı? WhatsApp\'tan sor','İlana koymadığımız çok parça var','Sor');
 res.innerHTML=h;res.hidden=false}
document.getElementById('psForm').addEventListener('submit',e=>{e.preventDefault();run(inp.value)});
document.addEventListener('click',e=>{if(!e.target.closest('.hero-copy'))res.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')res.hidden=true});
})();
