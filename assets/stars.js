/* Links as a constellation: each link is a bright star, joined by a line with light running along it.
   Points are [x%, y%, label side]; a point without a side is only a small star that gives the figure its shape. */
function constellation(host,wide,tall){
if(!host||host.querySelector('.sky-lines'))return;
var d=document,NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,links=[].slice.call(host.querySelectorAll('a')),at=[],
el=function(n,c,p){var e=d.createElementNS(NS,n);if(c)e.setAttribute('class',c);p.appendChild(e);return e},svg=d.createElementNS(NS,'svg');
svg.setAttribute('class','sky-lines');svg.setAttribute('aria-hidden','true');host.insertBefore(svg,host.firstChild);host.classList.add('constellation');
links.forEach(function(a,i){var s=d.createElement('i');s.className='star';s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="-12 -12 24 24"><path d="M0-12C.8-2.4 2.4-.8 12 0 2.4.8.8 2.4 0 12-.8 2.4-2.4.8-12 0-2.4-.8-.8-2.4 0-12Z"/></svg>';a.insertBefore(s,a.firstChild);a.style.setProperty('--i',i);
var on=function(v){return function(){[].forEach.call(svg.querySelectorAll('.seg'),function(g){if(+g.getAttribute('data-a')===i||+g.getAttribute('data-b')===i)g.classList.toggle('lit',v)})}};
a.addEventListener('pointerenter',on(true));a.addEventListener('pointerleave',on(false));a.addEventListener('focus',on(true));a.addEventListener('blur',on(false))});
var reach;function draw(){var w=host.clientWidth,h=host.clientHeight,pts=tall&&w<700?tall:wide,n=0,P=pts.map(function(p){return[p[0]*w/100,p[1]*h/100,p[2]]}),own=[];at=[];
svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.innerHTML='';var path='M'+P.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('L'),L=0;
P.forEach(function(p,i){if(p[2]){own[i]=n;var a=links[n++];if(a){a.style.left=p[0]+'px';a.style.top=p[1]+'px';a.setAttribute('data-side',p[2]);at.push(p)}}});
for(var i=1;i<P.length;i++){L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])}
var base=el('path','base',svg);base.setAttribute('d',path);base.style.setProperty('--l',Math.ceil(L));
/* a link lights the whole way to its neighbours */
var from=0,last=-1;for(i=0;i<P.length;i++){if(own[i]===undefined&&i<P.length-1)continue;if(i>from){var g=el('path','seg',svg);g.setAttribute('d','M'+P.slice(from,i+1).map(function(p){return p[0]+' '+p[1]}).join('L'));g.setAttribute('data-a',last);g.setAttribute('data-b',own[i]===undefined?-1:own[i])}from=i;last=own[i]===undefined?-1:own[i]}
['beam halo','beam'].forEach(function(c){var b=el('path',c,svg);b.setAttribute('d',path);b.style.setProperty('--l',Math.ceil(L))});
P.forEach(function(p,i){if(!p[2]){var c=el('circle','dot',svg);c.setAttribute('cx',p[0]);c.setAttribute('cy',p[1]);c.setAttribute('r',i%2?2.6:2);c.style.setProperty('--i',i)}});reach=el('path','reach',svg)}
draw();if(window.ResizeObserver)new ResizeObserver(draw).observe(host);
/* your pointer joins the figure */
if(!calm){host.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||!reach)return;var b=host.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;reach.setAttribute('d',at.slice().sort(function(p,q){return Math.hypot(p[0]-x,p[1]-y)-Math.hypot(q[0]-x,q[1]-y)}).slice(0,2).map(function(p){return'M'+x.toFixed(1)+' '+y.toFixed(1)+'L'+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(''));reach.style.opacity=1});
host.addEventListener('pointerleave',function(){if(reach)reach.style.opacity=0})}
if(window.IntersectionObserver)new IntersectionObserver(function(l){if(l[0].isIntersecting)host.classList.add('lit-up');host.classList.toggle('awake',l[0].isIntersecting)},{threshold:.25}).observe(host);else host.classList.add('lit-up')}
