(function(){
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var rvs=[].slice.call(document.querySelectorAll('.rv'));
document.querySelectorAll('.van-card,.van-look').forEach(function(e){e.classList.add('rv')});
rvs=[].slice.call(document.querySelectorAll('.rv'));
function showAll(){rvs.forEach(function(e){e.classList.add('in')})}
if(reduce||!('IntersectionObserver' in window)){showAll()}else{
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -6% 0px'});
rvs.forEach(function(e){io.observe(e)});
setTimeout(showAll,6000);}
if(reduce)return;
var hero=document.getElementById('hero'),glow=hero&&hero.querySelector('.van-glow');
if(hero&&glow){var tx=.5,ty=.4,cx=.5,cy=.4,last=0,t0=performance.now(),vis=true;
hero.style.touchAction='pan-y';
hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;last=performance.now()});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(hero);
glow.style.left='0';glow.style.top='0';glow.style.marginLeft='0';glow.style.willChange='transform';
(function loop(t){if(vis){if(t-last>2500){var s=(t-t0)/1000;tx=.5+Math.sin(s*.7)*.32;ty=.45+Math.cos(s*.9)*.22}
cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;var r=hero.getBoundingClientRect();glow.style.transform='translate3d('+(cx*r.width-260)+'px,'+(cy*r.height-260)+'px,0)'}
requestAnimationFrame(loop)})(performance.now());}
document.querySelectorAll('.van-card').forEach(function(c){
c.addEventListener('click',function(){c.classList.toggle('is-on')});
c.addEventListener('keydown',function(e){if(e.key==='Enter')c.classList.toggle('is-on')});
c.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg)'});
c.addEventListener('pointerleave',function(){c.style.transform=''});});
})();
