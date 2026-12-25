/* The evening: the sky darkens as you scroll, the bulb comes on at the word demo, and a brain made of light turns in the opening */
(function(){
var d=document,$=function(s){return d.querySelector(s)},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var top=$('.top'),sky=$('.evening'),play=$('.play'),was='',busy=false;
function draw(){busy=false;if(!sky)return;
var end=play?play.offsetTop+innerHeight*.05:innerHeight*1.6,t=Math.min(1,Math.max(0,scrollY/end)).toFixed(3);if(t!==was){sky.style.setProperty('--t',was=t);sky.classList.toggle('late',t>=1)}}
function wake(){if(top)top.classList.toggle('solid',scrollY>24);if(!busy){busy=true;requestAnimationFrame(draw)}}
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);wake();draw();
if(play&&window.IntersectionObserver)new IntersectionObserver(function(l){play.classList.toggle('glowing',l[0].isIntersecting)},{rootMargin:'0px 0px -38% 0px'}).observe(play);
var hero=$('.hero'),cv=$('.net');if(!hero||!cv||!cv.getContext||!window.IntersectionObserver||!window.ResizeObserver)return;
var g=cv.getContext('2d'),W=0,H=0,R=0,X=0,Y=0,seen=true,last=0,raf=0,mx=0,my=0,ax=0,ay=0,px=-999,py=-999,rnd=function(a,b){return a+Math.random()*(b-a)};
var glow=d.createElement('canvas');glow.width=glow.height=64;(function(){var c=glow.getContext('2d'),r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,250,235,1)');r.addColorStop(.16,'rgba(255,226,160,.85)');r.addColorStop(.45,'rgba(255,170,90,.24)');r.addColorStop(1,'rgba(255,150,80,0)');c.fillStyle=r;c.fillRect(0,0,64,64)})();
function stamp(x,y,r,a){g.globalAlpha=a;g.drawImage(glow,x-r,y-r,r*2,r*2)}
/* the shape: x across, y up, z to the front. Two halves, a flat underside, the lobes at the sides, the small brain at the back */
function skin(u,part){var x=u[0],y=u[1],z=u[2],p;
if(part){p=[x*.54,y*.33,z*.42];return[p[0],p[1]-.6,p[2]-.63]}
var w=.8*(1-.16*Math.max(0,z)*Math.max(0,z)),h=y>0?.84:.5,l=1.14;p=[x*w,y*h,z*l];
if(y<.1){var t=Math.exp(-Math.pow((z-.2)/.42,2))*Math.min(1,Math.abs(x)*1.5)*Math.min(1,(.1-y)*2.4);p[1]-=.17*t;p[0]*=1+.07*t}
var f=Math.exp(-Math.pow(x/.13,2))*(y>-.15?1:.2);p[1]-=.13*f*Math.max(0,y+.3);p[2]*=1-.05*f;return p}
function wave(p){var a=p[0],b=p[1],c=p[2];return Math.sin(6.1*a+2.3*Math.sin(4.3*b+1)+1.2*c)+Math.sin(6.7*b+2.2*Math.sin(4.1*c+2))+Math.sin(6.3*c+2.1*Math.sin(5.1*a+b*2))}
function stripe(p){return Math.sin(p[1]*34+2*Math.sin(p[0]*3))}
function unit(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
var P=[],N=[],folds=[],body=[];
(function(){var cell={},gap=.043,key=function(p){return Math.round(p[0]/gap)+','+Math.round(p[1]/gap)+','+Math.round(p[2]/gap)};
function near(p,id){var a=Math.round(p[0]/gap),b=Math.round(p[1]/gap),c=Math.round(p[2]/gap);for(var i=-1;i<2;i++)for(var j=-1;j<2;j++)for(var k=-1;k<2;k++){var l=cell[(a+i)+','+(b+j)+','+(c+k)];if(l)for(var n=0;n<l.length;n++)if(l[n][3]!==id&&Math.hypot(l[n][0]-p[0],l[n][1]-p[1],l[n][2]-p[2])<gap)return true}return false}
function normal(u,part){var e=.02,t=unit(Math.abs(u[1])<.9?[u[2],0,-u[0]]:[1,0,0]),b=[u[1]*t[2]-u[2]*t[1],u[2]*t[0]-u[0]*t[2],u[0]*t[1]-u[1]*t[0]],
o=skin(u,part),q=skin(unit([u[0]+t[0]*e,u[1]+t[1]*e,u[2]+t[2]*e]),part),r=skin(unit([u[0]+b[0]*e,u[1]+b[1]*e,u[2]+b[2]*e]),part),a=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],c=[r[0]-o[0],r[1]-o[1],r[2]-o[2]],
n=unit([a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]]);if(n[0]*u[0]+n[1]*u[1]+n[2]*u[2]<0)n=[-n[0],-n[1],-n[2]];return{n:n,t:t,b:b,a:a,c:c}}
var id=0;for(var s=0;s<3400;s++){var part=s>2800?1:0,m=part?s-2800:s,M=part?600:2800,yy=1-2*(m+.5)/M,rr=Math.sqrt(1-yy*yy),th=m*2.39996,u=[Math.cos(th)*rr,yy,Math.sin(th)*rr];if(u[0]<.03)continue;if(part&&(u[1]>.62||u[2]>.55))continue;
var F=part?stripe:wave,line=[],own=[];id++;
for(var k=0;k<64;k++){var p=skin(u,part);if(u[0]<.02||(k?near(p,id):near(p,-1)))break;var q=normal(u,part),e=.015,v=F(p),da=F([p[0]+q.a[0]*e/.02,p[1]+q.a[1]*e/.02,p[2]+q.a[2]*e/.02])-v,db=F([p[0]+q.c[0]*e/.02,p[1]+q.c[1]*e/.02,p[2]+q.c[2]*e/.02])-v,l=Math.hypot(da,db)||1,st=.03;
line.push([p,q.n]);own.push([p[0],p[1],p[2],id]);u=unit([u[0]+(q.t[0]*-db+q.b[0]*da)/l*st,u[1]+(q.t[1]*-db+q.b[1]*da)/l*st,u[2]+(q.t[2]*-db+q.b[2]*da)/l*st])}
if(line.length<7)continue;own.forEach(function(p){(cell[key(p)]=cell[key(p)]||[]).push(p)});
[1,-1].forEach(function(o){var f=[];line.forEach(function(a){f.push(P.length);P.push([a[0][0]*o,a[0][1],a[0][2]]);N.push([a[1][0]*o,a[1][1],a[1][2]])});folds.push(f)})}
for(var i=0;i<420;i++){var y1=1-2*(i+.5)/420,r1=Math.sqrt(1-y1*y1),t1=i*2.39996,w=[Math.cos(t1)*r1,y1,Math.sin(t1)*r1],z=skin(w,0);body.push([z[0]*.85,z[1]*.85,z[2]*.88]);if(i%4===0){z=skin(w,1);body.push([z[0]*.75,(z[1]+.6)*.66-.6,(z[2]+.63)*.7-.63,.11])}}
for(i=0;i<9;i++)body.push([0,-.5-i*.07,-.3-i*.022,.115-i*.003]);
/* the stem: a few lines running down */
for(i=0;i<9;i++){var q9=i/9*6.283,f9=[];for(var h9=0;h9<14;h9++){var r9=.125-h9*.0022;f9.push(P.length);P.push([Math.cos(q9)*r9,-.62-h9*.035,-.33-h9*.011+Math.sin(q9)*r9]);N.push([Math.cos(q9),0,Math.sin(q9)])}folds.push(f9)}})();
var S=P.map(function(){return[0,0,0]}),runs=[],words=[];
['Attention','Transformer','LoRA','RAG','word2vec','Prompting'].forEach(function(w,i){words.push({w:w,i:i,hot:0,x:0,y:0,a:rnd(0,6.28)})});
function face(){return'600 '+Math.round(Math.max(13,Math.min(17,R*.062)))+'px "Google Sans",system-ui,sans-serif'}
function lay(){var b=hero.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.75);if(Math.abs(b.width-W)<1&&Math.abs(b.height-H)<1)return;
W=b.width;H=b.height;cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0);var s=hero.querySelector('.say').getBoundingClientRect(),a=hero.querySelector('.acts').getBoundingClientRect();
if(W>=600){var l=s.right-b.left,r=Math.min(W,s.left-b.left+1290);X=(l+r)/2+4;R=Math.min((r-l)*.385,H*.36);Y=H*.49}
else{var t=a.bottom-b.top;X=W/2;R=Math.min(W*.36,(H-t)*.36);Y=t+(H-t)*.45}
var L=W>=600?[[-1.02,-.94],[.6,-1.12],[1.24,-.3],[-1.3,.34],[1.02,.76],[-.62,1.04]]:[[-.8,-.98],[.6,-1.08],[1.1,.34],[-1.1,.5],[.74,1.0],[-.56,1.1]];words.forEach(function(w,i){g.font=face();var m=g.measureText(w.w).width/2+26;w.bx=Math.max(m,Math.min(W-m,X+L[i][0]*R));w.by=Y+L[i][1]*R});
paint(performance.now(),0)}
function send(w){w.hot=1;var best=[],n=0;while(n++<60){var f=folds[Math.random()*folds.length|0],s=S[f[0]];if(s[2]>.25)best.push([Math.hypot(s[0]-w.x,s[1]-w.y),f])}best.sort(function(a,b){return a[0]-b[0]});best.slice(0,2).forEach(function(b){runs.push({w:w,f:b[1],t:0,go:0})})}
function spark(f){if(runs.length<70)runs.push({f:f,t:0,go:1})}
function paint(now,dt){var t=now/1000,i,j;ax+=(mx-ax)*Math.min(1,dt*3);ay+=(my-ay)*Math.min(1,dt*3);
var a=-1.02+Math.sin(t*.32)*.5+ax*.5,e=.2+Math.sin(t*.23)*.07+ay*.25,ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e),bob=Math.sin(t*.8)*R*.018,cy=Y+bob;
function at(p,o){var x=p[0]*ca+p[2]*sa,z=-p[0]*sa+p[2]*ca,y=p[1]+.1,k;o[0]=x;o[1]=y*ce-z*se;o[2]=y*se+z*ce;k=1+o[2]*.13;o[0]=X+o[0]*R*k;o[1]=cy-o[1]*R*k;return o}
g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);
g.globalCompositeOperation='lighter';stamp(X,cy,R*2.2,.42);g.globalCompositeOperation='source-over';
/* a dark body, so the light reads on a bright sky */
g.globalAlpha=1;g.fillStyle='rgba(24,13,32,.86)';g.beginPath();var o=[0,0,0];for(i=0;i<body.length;i++){at(body[i],o);var r=R*(body[i][3]||.135);g.moveTo(o[0]+r,o[1]);g.arc(o[0],o[1],r,0,6.29)}g.fill();
for(i=0;i<P.length;i++){at(P[i],S[i]);var n=N[i];S[i][2]=(n[1]*se+(-n[0]*sa+n[2]*ca)*ce)}
var B=[[],[],[],[],[]];for(i=0;i<folds.length;i++){var f=folds[i];for(j=1;j<f.length;j++){var z=S[f[j]][2];if(z<-.05)continue;B[Math.min(4,Math.max(0,z*5|0))].push(f[j-1],f[j])}}
g.lineCap='round';g.strokeStyle='#ffd9a6';for(i=0;i<5;i++){g.globalAlpha=[.34,.44,.56,.7,.86][i];g.lineWidth=Math.max(.8,R/290)*[.9,1,1.1,1.25,1.4][i];g.beginPath();for(j=0;j<B[i].length;j+=2){var p=S[B[i][j]],q=S[B[i][j+1]];g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1])}g.stroke()}
/* the words, and the signals they send */
g.font=face();g.textBaseline='middle';
words.forEach(function(w){w.x=w.bx+Math.sin(t*.5+w.a)*7;w.y=w.by+Math.cos(t*.43+w.a)*7;w.hot=Math.max(0,w.hot-dt*.7);var m=g.measureText(w.w).width/2+13,h=16;w.m=m;g.globalAlpha=1;g.beginPath();if(g.roundRect)g.roundRect(w.x-m,w.y-h,m*2,h*2,h);else g.rect(w.x-m,w.y-h,m*2,h*2);g.fillStyle='rgba(24,13,32,.78)';g.fill();g.strokeStyle='#ffd9a6';g.globalAlpha=.4+w.hot*.6;g.lineWidth=1+w.hot*.6;g.stroke();g.globalAlpha=1;g.fillStyle=w.hot>.2?'#ffe3ad':'#f8f9f6';g.textAlign='center';g.fillText(w.w,w.x,w.y+1)});
g.globalCompositeOperation='lighter';
runs=runs.filter(function(s){var f=s.f;if(!s.go){s.t+=dt*1.25;var w=s.w,e=S[f[0]],dx=e[0]-w.x,dy=e[1]-w.y,l=Math.hypot(dx,dy)||1,u=Math.min(w.m/Math.max(.01,Math.abs(dx/l)),17/Math.max(.01,Math.abs(dy/l))),x0=w.x+dx/l*u,y0=w.y+dy/l*u,k=Math.min(1,s.t),c=k*k*(3-2*k),hx=x0+(e[0]-x0)*c,hy=y0+(e[1]-y0)*c;
g.globalAlpha=.7*(1-k*.4);g.strokeStyle='#ffd9a6';g.lineWidth=1.3;g.beginPath();g.moveTo(x0,y0);g.lineTo(hx,hy);g.stroke();stamp(hx,hy,11,1);if(s.t>=1){s.go=1;s.t=0;for(var n=0;n<5;n++){var q=folds[Math.random()*folds.length|0],z=S[q[0]];if(z[2]>0&&Math.hypot(z[0]-e[0],z[1]-e[1])<R*.7)spark(q)}}return true}
s.t+=dt*26;var h=Math.min(f.length-1,s.t|0),b=Math.max(0,h-9);if(b>=f.length-1||s.t-9>=f.length-1)return false;b=Math.max(0,Math.min(f.length-2,s.t-9|0));var p=S[f[h]];if(p[2]>-.05){g.strokeStyle='#fff0cf';g.globalAlpha=.95;g.lineWidth=Math.max(1.6,R/120);g.beginPath();g.moveTo(S[f[b]][0],S[f[b]][1]);for(var i=b+1;i<=h;i++)g.lineTo(S[f[i]][0],S[f[i]][1]);g.stroke();stamp(p[0],p[1],R*.06+4,.95)}return true});
if(dt&&Math.random()<dt*13)spark(folds[Math.random()*folds.length|0]);
if(dt&&Math.hypot(px-X,py-cy)<R*1.2&&Math.random()<dt*26)for(i=0;i<40;i++){var c=folds[Math.random()*folds.length|0],y=S[c[0]];if(y[2]>0&&Math.hypot(y[0]-px,y[1]-py)<R*.3){spark(c);break}}
g.globalAlpha=1;g.globalCompositeOperation='source-over'}
var turn=0;function next(){if(seen&&!d.hidden)send(words[turn++%words.length])}
function loop(now){raf=0;if(!seen||d.hidden)return;paint(now,Math.min(.05,(now-last)/1000));last=now;raf=requestAnimationFrame(loop)}
function run(){if(!calm&&!raf&&seen&&!d.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
lay();new ResizeObserver(lay).observe(hero);if(d.fonts)d.fonts.ready.then(function(){W=0;lay()});
new IntersectionObserver(function(l){seen=l[0].isIntersecting;run()}).observe(hero);d.addEventListener('visibilitychange',run);
hero.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var b=hero.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;mx=(px/b.width-.5)*2;my=(py/b.height-.5)*2});
hero.addEventListener('pointerleave',function(){px=-999;mx=my=0});
if(!calm){hero.addEventListener('pointerdown',function(e){var b=hero.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;words.forEach(function(w){if(Math.abs(w.x-x)<w.m+6&&Math.abs(w.y-y)<24)send(w)})});setTimeout(next,700);setInterval(next,1200)}
run()})();
