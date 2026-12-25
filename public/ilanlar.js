(function(){
var $=function(i){return document.getElementById(i)},q=$('ilQ'),m=$('ilM'),p=$('ilP'),more=$('ilMore'),d=$('ilD');
var norm=function(s){return s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()};
var A=[].map.call($('ilG').children,function(el){return{el:el,t:norm(el.querySelector('h2').textContent+' '+el.dataset.p+' '+el.dataset.m),n:el.querySelector('.il-b p').textContent}});
A.forEach(function(a){a.el.querySelector('.pill-wa').href='https://wa.me/905322058480?text='+encodeURIComponent('Merhaba Palandöken Oto, sitenizdeki şu ilan için yazıyorum: '+a.el.querySelector('h2').textContent+' (ilan no '+a.el.dataset.i+'). Parça duruyor mu, fiyatı nedir?')});
var STEP=24,max=STEP,parca='';
function run(){
  var w=norm(q.value).split(' ').filter(Boolean),n=0;
  A.forEach(function(a){
    var ok=(!parca||a.el.dataset.p===parca)&&(!m.value||a.el.dataset.m===m.value)&&w.every(function(x){return a.t.indexOf(x)>-1||a.n.indexOf(x)>-1});
    if(ok)n++; a.el.hidden=!ok||n>max;
  });
  more.hidden=n<=max; $('ilYok').hidden=n>0;
  var b=p.querySelector('[aria-pressed=true]'),s=[m.value,q.value.trim(),parca?b.textContent.toLocaleLowerCase('tr'):''].filter(Boolean).join(' ');
  $('ilWa').href='https://wa.me/905322058480?text='+encodeURIComponent('Merhaba Palandöken Oto, şu parçayı arıyorum: '+s);
}
function sec(k){var b=p.querySelector('[data-p="'+k+'"]');if(!b)return;parca=k;[].forEach.call(p.children,function(c){c.setAttribute('aria-pressed',c===b)})}
function yeni(){max=STEP;run()}
q.addEventListener('input',yeni); m.addEventListener('change',yeni);
p.addEventListener('click',function(e){var b=e.target.closest('button');if(b){sec(b.dataset.p);yeni()}});
more.addEventListener('click',function(){max+=STEP;run()});
$('ilG').addEventListener('click',function(e){
  var b=e.target.closest('.il-img');if(!b)return;var i=b.firstElementChild;
  $('ilI').src=i.src;$('ilI').alt=i.alt;$('ilT').textContent=i.alt;$('ilDW').href=b.parentNode.querySelector('.pill-wa').href;d.showModal();
});
$('ilX').addEventListener('click',function(){d.close()});
d.addEventListener('click',function(e){if(e.target===d)d.close()});
try{var u=new URLSearchParams(location.search).get('parca');if(u&&/^[a-z]+$/.test(u))sec(u)}catch(e){}
run();
})();
