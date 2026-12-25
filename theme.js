/* The evening: the sky darkens as you scroll, the bulb comes on at the word demo, and a small neural network lives behind the portrait */
(function(){
var d=document,$=function(s){return d.querySelector(s)},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var top=$('.top'),sky=$('.evening'),play=$('.play'),was='',busy=false;
function draw(){busy=false;if(!sky)return;
var end=play?play.offsetTop+innerHeight*.05:innerHeight*1.6,t=Math.min(1,Math.max(0,scrollY/end)).toFixed(3);if(t!==was){sky.style.setProperty('--t',was=t);sky.classList.toggle('late',t>=1)}}
function wake(){if(top)top.classList.toggle('solid',scrollY>24);if(!busy){busy=true;requestAnimationFrame(draw)}}
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);wake();draw();
if(play&&window.IntersectionObserver)new IntersectionObserver(function(l){play.classList.toggle('glowing',l[0].isIntersecting)},{rootMargin:'0px 0px -38% 0px'}).observe(play);
var hero=$('.hero'),cv=$('.net');if(!hero||!cv||!cv.getContext||!window.IntersectionObserver||!window.ResizeObserver)return;
var g=cv.getContext('2d'),W=0,H=0,layers=[],nodes=[],edges=[],sparks=[],seen=true,last=0,raf=0,mx=-999,my=-999,rnd=function(a,b){return a+Math.random()*(b-a)};
var glow=d.createElement('canvas');glow.width=glow.height=64;(function(){var c=glow.getContext('2d'),r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,250,235,1)');r.addColorStop(.16,'rgba(255,226,160,.85)');r.addColorStop(.45,'rgba(255,170,90,.24)');r.addColorStop(1,'rgba(255,150,80,0)');c.fillStyle=r;c.fillRect(0,0,64,64)})();
function stamp(x,y,r,a){g.globalAlpha=a;g.drawImage(glow,x-r,y-r,r*2,r*2)}
function lay(){var b=hero.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.5);if(Math.abs(b.width-W)<1&&Math.abs(b.height-H)<1)return;
W=b.width;H=b.height;cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0);
/* wide screens: beside the words, from top to bottom of the opening; phones: from the buttons down */
var wide=W>=600,say=hero.querySelector('.say').getBoundingClientRect(),act=hero.querySelector('.acts').getBoundingClientRect(),
from=wide?say.right-b.left+18:act.bottom-b.top+30,to=wide?W*1.01:H-26,lo=wide?H*.15:14,hi=wide?H*.94:W-14,n=Math.max(4,Math.round((to-from)/(wide?96:62))),many=wide?[5,7,8,7,8,6]:[5,7,6,7];
layers=[];for(var i=0;i<n;i++){var l=[],c=many[i%many.length],u=from+(to-from)*i/(n-1);for(var j=0;j<c;j++){var v=lo+(hi-lo)*(j+.5)/c+rnd(-.24,.24)*(hi-lo)/c,a=u+rnd(-15,15);l.push({bx:wide?a:v,by:wide?v:a,x:0,y:0,r:rnd(1.9,3.7),hot:0,a:rnd(0,6.28),s:rnd(.25,.6),out:[]})}layers.push(l)}
nodes=[].concat.apply([],layers);edges=[];sparks=[];
layers.slice(0,-1).forEach(function(l,i){l.forEach(function(m){layers[i+1].slice().sort(function(p,q){return Math.hypot(p.bx-m.bx,p.by-m.by)-Math.hypot(q.bx-m.bx,q.by-m.by)}).slice(0,3).forEach(function(q){var e={m:m,q:q,hot:0};edges.push(e);m.out.push(e)})})});
paint(performance.now(),0)}
function send(e,p){if(sparks.length<130)sparks.push({e:e,t:0,p:p,len:Math.hypot(e.q.bx-e.m.bx,e.q.by-e.m.by)})}
function fire(m,p){m.hot=1;m.out.slice().sort(function(){return Math.random()-.5}).slice(0,p>.72?2:1).forEach(function(e){send(e,p)})}
function signal(){if(seen&&!d.hidden)(layers[0]||[]).forEach(function(m){fire(m,1)})}
function paint(now,dt){var t=now/1000;g.clearRect(0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.lineWidth=1;
nodes.forEach(function(m){m.x=m.bx+Math.sin(t*m.s+m.a)*9;m.y=m.by+Math.cos(t*m.s*.8+m.a*2)*8;var r=Math.hypot(m.x-mx,m.y-my);if(r<150){m.hot=Math.max(m.hot,1-r/150);if(Math.random()<dt*1.6)fire(m,.7)}m.hot=Math.max(0,m.hot-dt*1.15)});
g.beginPath();edges.forEach(function(e){g.moveTo(e.m.x,e.m.y);g.lineTo(e.q.x,e.q.y)});g.strokeStyle='rgba(255,236,216,.32)';g.stroke();g.strokeStyle='#ffe9bd';
edges.forEach(function(e){e.hot=Math.max(0,e.hot-dt*1.3);if(e.hot>.03){g.globalAlpha=e.hot*.75;g.lineWidth=1+e.hot*.8;g.beginPath();g.moveTo(e.m.x,e.m.y);g.lineTo(e.q.x,e.q.y);g.stroke()}});
g.fillStyle='#fff3e2';g.globalAlpha=.9;g.beginPath();nodes.forEach(function(m){g.moveTo(m.x+m.r,m.y);g.arc(m.x,m.y,m.r,0,6.29)});g.fill();
g.globalCompositeOperation='lighter';nodes.forEach(function(m){if(m.hot>.03)stamp(m.x,m.y,9+m.hot*17,m.hot)});
var due=[];sparks=sparks.filter(function(s){s.t+=dt*300/Math.max(40,s.len);var m=s.e.m,q=s.e.q,k=Math.min(1,s.t);s.e.hot=Math.max(s.e.hot,s.p*.8);stamp(m.x+(q.x-m.x)*k,m.y+(q.y-m.y)*k,9*s.p+3,1);if(s.t<1)return true;due.push([q,s.p*.95]);return false});
due.forEach(function(x){if(x[0].hot<.85){if(x[1]>.3)fire(x[0],x[1]);else x[0].hot=1}});g.globalAlpha=1}
function loop(now){raf=0;if(!seen||d.hidden)return;paint(now,Math.min(.05,(now-last)/1000));last=now;raf=requestAnimationFrame(loop)}
function run(){if(!calm&&!raf&&seen&&!d.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
lay();new ResizeObserver(lay).observe(hero);if(d.fonts)d.fonts.ready.then(function(){W=0;lay()});
new IntersectionObserver(function(l){seen=l[0].isIntersecting;run()}).observe(hero);d.addEventListener('visibilitychange',run);
hero.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var b=hero.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top});
hero.addEventListener('pointerleave',function(){mx=-999});
if(!calm){hero.addEventListener('pointerdown',function(e){var b=hero.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;nodes.forEach(function(m){if(Math.hypot(m.x-x,m.y-y)<90)fire(m,1)})});setTimeout(signal,900);setInterval(signal,3800)}
run()})();
