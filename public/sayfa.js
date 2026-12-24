(function(){var b=document.getElementById('menuBtn'),n=document.getElementById('dnav'),t=document.getElementById('top-bar');
function s(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(e){e.stopPropagation();s(!n.classList.contains('open'))});
document.addEventListener('click',function(e){if(!e.target.closest('#dnav')||e.target.closest('a'))s(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')s(false)});
function g(){t.classList.toggle('scrolled',scrollY>8)}addEventListener('scroll',g,{passive:true});g()})();
