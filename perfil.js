"use strict";
/* Si alguien mete esta página dentro de un marco ajeno, se sale del marco (GitHub Pages no permite el encabezado frame-ancestors). */
if(window.top!==window.self){try{window.top.location.replace(window.self.location.href)}catch(e){document.documentElement.style.visibility="hidden"}}
/* Dirección del sitio de servicios. Vacía = todavía no es público (muestra "Muy pronto"). */
const SERVICIOS_URL='https://mydots.pages.dev/';
/* idioma de la página (es, en, zh-Hant, zh-Hans) */
const LG=document.documentElement.lang||'es';
const TX={en:{suf:'en/',pf:'profile',fn:'introduce',hola:'hello',neg:'business',dat:'data',rot:[['tools','introduce','"hello"'],['dashboards','visualize','your_data'],['automations','automate','repetitive_tasks'],['websites','publish','your_business'],['applied AI','add_ai','your_team']]},'zh-Hant':{suf:'zh-hant/',pf:'profile',fn:'introduce',hola:'你好',neg:'商業',dat:'數據',rot:[['工具','introduce','"你好"'],['儀表板','visualize','your_data'],['自動化流程','automate','repetitive_tasks'],['網站','publish','your_business'],['AI 應用','add_ai','your_team']]},'zh-Hans':{suf:'zh-hans/',pf:'profile',fn:'introduce',hola:'你好',neg:'商业',dat:'数据',rot:[['工具','introduce','"你好"'],['仪表板','visualize','your_data'],['自动化流程','automate','repetitive_tasks'],['网站','publish','your_business'],['AI 应用','add_ai','your_team']]}}[LG]||{suf:'',pf:'perfil',fn:'presentar',hola:'hola',neg:'negocio',dat:'datos',rot:[['herramientas','presentar','"hola"'],['tableros','visualizar','tus_datos'],['automatizaciones','automatizar','tareas_repetidas'],['páginas web','publicar','tu_negocio'],['IA aplicada','sumar_ia','tu_equipo']]};
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,sl=ms=>new Promise(r=>setTimeout(r,ms));
/* aparición */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
/* mail armado en el navegador */
document.querySelectorAll('.js-mail').forEach(a=>{const m=a.dataset.u+'@'+a.dataset.d;a.href='mailto:'+m+(a.dataset.s?'?subject='+encodeURIComponent(a.dataset.s):'');if(a.classList.contains('js-mailtext'))a.textContent=m});
/* puerta de servicios */
const d=document.getElementById('dServ');
if(SERVICIOS_URL){d.href=SERVICIOS_URL+TX.suf}else{d.removeAttribute('href');d.style.cursor='default';document.getElementById('soon').hidden=false}
/* foto personal: se activa cuando #foto tiene data-src */
const fo=document.getElementById('foto');if(fo&&fo.dataset.src){const im=new Image(400,400);im.src=fo.dataset.src;im.alt=fo.dataset.alt||'';im.decoding='async';fo.appendChild(im);fo.hidden=false}
/* línea Python */
const py=document.getElementById('py'),lines=py.querySelectorAll('.ln'),acc=document.querySelector('.hl .acc'),w=acc.querySelector('.w'),word=w.textContent;
const L=[['<span class="tk-p">&gt;&gt;&gt; </span>','<span class="tk-k">from</span> <span class="tk-m">martin_yu</span> <span class="tk-k">import</span> <span class="tk-m">'+TX.pf+'</span>'],['<span class="tk-p">&gt;&gt;&gt; </span>','<span class="tk-m">'+TX.pf+'</span>.<span class="tk-f">'+TX.fn+'</span>(<span class="tk-s">"'+TX.hola+'"</span>)']];
async function typeHTML(el,prefix,html){const t=document.createElement('div');t.innerHTML=html;const txt=t.textContent;
 for(let i=1;i<=txt.length;i++){let n=i;const out=document.createElement('div');(function walk(s,dd){for(const node of s.childNodes){if(n<=0)break;if(node.nodeType===3){const x=node.textContent.slice(0,n);n-=x.length;dd.appendChild(document.createTextNode(x))}else{const c=node.cloneNode(false);dd.appendChild(c);walk(node,c)}}})(t,out);el.innerHTML=prefix+out.innerHTML+'<span class="cur"></span>';await sl(i<4?55:24)}
 el.innerHTML=prefix+html}
(async()=>{if(RM){lines.forEach((l,i)=>l.innerHTML=L[i].join(''));return}
 acc.classList.add('typing');await sl(300);
 for(let i=0;i<2;i++){await typeHTML(lines[i],L[i][0],L[i][1]);await sl(240)}
 acc.classList.remove('typing');
 /* rotación al estilo MyDots: borra la palabra, reescribe la línea Python y tipea la siguiente */
 const R=TX.rot,line2=a=>'<span class="tk-m">'+TX.pf+'</span>.<span class="tk-f">'+a[1]+'</span>(<span class="'+(a[2][0]==='"'?'tk-s':'tk-a')+'">'+a[2]+'</span>)';
 const hero=document.querySelector('.hero');let onScr=true;new IntersectionObserver(es=>{onScr=es[0].isIntersecting},{threshold:0}).observe(hero);
 const idle=async()=>{while(document.hidden||!onScr)await sl(500)};
 for(let k=1;;k=(k+1)%R.length){await sl(2600);await idle();
  acc.classList.add('typing');let t=w.textContent;while(t.length){t=t.slice(0,-1);w.textContent=t||'\u00a0';await sl(28)}
  await typeHTML(lines[1],L[1][0],line2(R[k]));await sl(160);
  for(const ch of R[k][0]){t+=ch;w.textContent=t;await sl(60)}acc.classList.remove('typing')}
})();
})();


/* v1.1 · motivo 3D en canvas (sin librerías): esferas, anillos o red */
(()=>{const cv=document.getElementById('pc3d');if(!cv)return;const ctx=cv.getContext('2d');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,MOB=matchMedia('(max-width:700px)').matches;
const DPR=Math.min(devicePixelRatio||1,1.5);let W=0,H=0,S=1;
function size(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);S=Math.min(W,H)/450}
size();addEventListener('resize',size);
const A=[127,227,236],A2=[122,168,255],B=[197,155,255],B2=[255,179,154],G=[255,228,120];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
let P=[],E=[],mode='esferas',labels=[];
function fib(n,R,cx,col1,col2,grp){const out=[];const ga=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),t=ga*i;out.push({x:cx+Math.cos(t)*r*R,y:y*R,z:Math.sin(t)*r*R,c:mix(col1,col2,(y+1)/2),g:grp})}return out}
function build(m){mode=m;P=[];E=[];const k=MOB?.55:1;
 if(m==='esferas'){const R=118,d=72;const a=fib(Math.round(620*k),R,-d,A,A2,0),b=fib(Math.round(620*k),R,d,B,B2,1);
  for(const p of a){if(Math.hypot(p.x-d,p.y,p.z)<R)p.common=1}for(const p of b){if(Math.hypot(p.x+d,p.y,p.z)<R)p.common=1}
  P=a.concat(b);labels=[{t:TX.neg,x:-d-R-18,y:0,z:0,c:A},{t:TX.dat,x:d+R+18,y:0,z:0,c:B}]}
 if(m==='anillos'){const Rm=92,r=30,d=52,nu=MOB?52:84,nv=MOB?12:18;
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const u=i/nu*Math.PI*2,v=j/nv*Math.PI*2,cx=(Rm+r*Math.cos(v));
   const pa={x:-d+cx*Math.cos(u),y:cx*Math.sin(u),z:r*Math.sin(v),c:mix(A,A2,i/nu),g:0};
   const pb={x:d+cx*Math.cos(u),y:r*Math.sin(v),z:cx*Math.sin(u),c:mix(B,B2,i/nu),g:1};P.push(pa,pb)}
  for(const p of P){const o=p.g?{x:-d,ax:'z'}:{x:d,ax:'y'};const dx=p.x-o.x;let dist;
   if(p.g){const q=Math.hypot(dx,p.y)-Rm;dist=Math.hypot(q,p.z)}else{const q=Math.hypot(dx,p.z)-Rm;dist=Math.hypot(q,p.y)}if(dist<r*1.35)p.common=1}
  labels=[{t:TX.neg,x:-d-Rm-r-10,y:0,z:0,c:A},{t:TX.dat,x:d+Rm+r+10,y:0,z:0,c:B}]}
 if(m==='red'){const n=MOB?34:56;const mk=(cx,col1,col2,g)=>{const arr=[];for(let i=0;i<n;i++){const t=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),rr=60+Math.random()*48;arr.push({x:cx+rr*Math.sin(ph)*Math.cos(t),y:rr*Math.cos(ph),z:rr*Math.sin(ph)*Math.sin(t),c:mix(col1,col2,Math.random()),g,node:1})}return arr};
  const a=mk(-118,A,A2,0),b=mk(118,B,B2,1);const hub={x:0,y:0,z:0,c:G,g:2,node:1,hub:1,common:1};P=a.concat(b,[hub]);
  const link=(arr)=>{for(const p of arr){const near=arr.filter(q=>q!==p).sort((u,v)=>Math.hypot(u.x-p.x,u.y-p.y,u.z-p.z)-Math.hypot(v.x-p.x,v.y-p.y,v.z-p.z)).slice(0,2);for(const q of near)E.push([p,q,0])}};link(a);link(b);
  const near=(arr,x)=>arr.slice().sort((u,v)=>Math.abs(u.x-x)-Math.abs(v.x-x)).slice(0,5);for(const p of near(a,0))E.push([p,hub,1]);for(const p of near(b,0))E.push([p,hub,1]);
  labels=[{t:TX.neg,x:-118,y:-130,z:0,c:A},{t:TX.dat,x:118,y:-130,z:0,c:B}]}
}
build('red');
/* línea de luz: dos haces recorren un ∞ y se cruzan en el centro */
const LP=t=>({x:178*Math.sin(t),y:26*Math.cos(t)*Math.sin(t)*2,z:92*Math.sin(t)*Math.cos(t)});
let ripples=[],lastSign=0,flash=0;
let ry=0,rx=-.32,try_=0,trx=0,drag=null,last=performance.now(),vis=true,t0=performance.now();
const host=cv.closest('.hero')||cv;
host.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();if(drag){ry=drag.ry+(e.clientX-drag.x)*.008;rx=Math.max(-1,Math.min(1,drag.rx+(e.clientY-drag.y)*.006));return}try_=((e.clientX-r.left)/r.width-.5)*.6;trx=((e.clientY-r.top)/r.height-.5)*.35});
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ry,rx};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointerup',()=>drag=null);
new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:0}).observe(cv);
function proj(p,cy,sy,cx,sx){let x=p.x*cy-p.z*sy,z=p.x*sy+p.z*cy,y=p.y*cx-z*sx;z=p.y*sx+z*cx;const f=520/(520+z);return {X:W/2+x*f*S,Y:H/2+y*f*S,f,z}}
function frame(now){requestAnimationFrame(frame);if(!vis)return;const dt=Math.min(64,now-last);last=now;
 if(!drag&&!RM)ry+=dt*.00022;const Ry=ry+try_,Rx=rx+trx;const cy=Math.cos(Ry),sy=Math.sin(Ry),cx=Math.cos(Rx),sx=Math.sin(Rx);
 const tt=(now-t0)/1000,intro=RM?1:Math.min(1,tt/1.4),ease=1-Math.pow(1-intro,3),pulse=.5+.5*Math.sin(now/520);
 ctx.clearRect(0,0,W,H);
 /* núcleo */
 const c=proj({x:0,y:0,z:0},cy,sy,cx,sx);const gr=ctx.createRadialGradient(c.X,c.Y,0,c.X,c.Y,70*S*(1+.18*pulse));gr.addColorStop(0,'rgba(255,228,120,.55)');gr.addColorStop(.4,'rgba(255,228,120,.14)');gr.addColorStop(1,'rgba(255,228,120,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(c.X,c.Y,80*S,0,7);ctx.fill();
 /* aristas (modo red) */
 if(E.length){ctx.lineWidth=1;for(const [p,q,br] of E){const a=proj(p,cy,sy,cx,sx),b=proj(q,cy,sy,cx,sx);const al=(.08+.22*((a.f+b.f)/2-.7))*ease;ctx.strokeStyle=br?`rgba(255,228,120,${al*1.8})`:`rgba(${p.c.map(Math.round)},${al})`;ctx.beginPath();ctx.moveTo(a.X,a.Y);ctx.lineTo(b.X,b.Y);ctx.stroke();
   if(br&&!RM){const k=((now/1400)+(p.x>0?.5:0))%1;ctx.fillStyle='rgba(255,236,160,.9)';ctx.beginPath();ctx.arc(a.X+(b.X-a.X)*k,a.Y+(b.Y-a.Y)*k,1.8*S*1.4,0,7);ctx.fill()}}}
 /* puntos ordenados por profundidad */
 const L=P.map(p=>{const q=proj({x:p.x*ease,y:p.y*ease,z:p.z*ease},cy,sy,cx,sx);q.p=p;return q}).sort((a,b)=>b.z-a.z);
 ctx.globalCompositeOperation='lighter';
 for(const q of L){const p=q.p,dep=Math.max(0,Math.min(1,(q.f-.72)/.55));let col=p.c,al=.18+.62*dep,rad=(p.node?2.6:1.35)*q.f*S*1.6;
  if(p.common){col=mix(p.c,G,.55+.45*pulse);al=Math.min(1,al+.25);rad*=1.25}
  if(p.hub){rad=7*S;al=1;col=[255,255,255]}
  ctx.fillStyle=`rgba(${col.map(Math.round)},${al})`;ctx.beginPath();ctx.arc(q.X,q.Y,rad,0,7);ctx.fill()}

 /* línea de luz */
 if(!RM||true){const sp=RM?0:(now/1000)*(Math.PI*2/6.2);const heads=[sp,sp+Math.PI];
  /* recorrido tenue */
  ctx.lineWidth=1*S*1.4;ctx.strokeStyle='rgba(180,200,255,.07)';ctx.beginPath();for(let i=0;i<=120;i++){const q=proj(LP(i/120*Math.PI*2),cy,sy,cx,sx);i?ctx.lineTo(q.X,q.Y):ctx.moveTo(q.X,q.Y)}ctx.stroke();
  const N=MOB?40:70,D=.026;ctx.lineCap='round';
  heads.forEach((h,hi)=>{let prev=null;for(let i=N;i>=0;i--){const t=h-i*D,pt=LP(t),q=proj(pt,cy,sy,cx,sx),k=1-i/N;
    const side=Math.max(0,Math.min(1,(pt.x+178)/356)),base=hi?mix(B2,B,side):mix(A,A2,side),near=Math.max(0,1-Math.abs(pt.x)/60),col=mix(base,G,near*.85);
    if(prev){ctx.strokeStyle=`rgba(${col.map(Math.round)},${(.06+.9*k*k)*ease})`;ctx.lineWidth=(.6+5.2*k*k)*S*1.4*q.f;ctx.beginPath();ctx.moveTo(prev.X,prev.Y);ctx.lineTo(q.X,q.Y);ctx.stroke()}prev=q}
   /* cabeza */
   const hp=proj(LP(h),cy,sy,cx,sx),hg=ctx.createRadialGradient(hp.X,hp.Y,0,hp.X,hp.Y,22*S*1.4);hg.addColorStop(0,'rgba(255,255,255,.95)');hg.addColorStop(.25,'rgba(255,240,190,.55)');hg.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(hp.X,hp.Y,22*S*1.4,0,7);ctx.fill()});
  /* cruce por el centro → destello y ondas */
  const sg=Math.sign(Math.sin(sp));if(!RM&&lastSign&&sg!==lastSign){ripples.push({t:now});flash=1}lastSign=sg;
  flash=Math.max(0,flash-dt/700);
  ripples=ripples.filter(r=>now-r.t<1800);
  for(const r of ripples){const k=(now-r.t)/1800;for(let j=0;j<3;j++){const kk=Math.max(0,k-j*.12);if(kk<=0)continue;ctx.strokeStyle=j%2?`rgba(255,228,120,${(1-kk)*.6})`:`rgba(127,227,236,${(1-kk)*.55})`;ctx.lineWidth=(MOB?1:1.6)*S*1.4;ctx.beginPath();ctx.ellipse(c.X,c.Y,(14+kk*150)*S*1.4,(14+kk*150)*S*1.4*(.42+.25*Math.abs(Math.sin(Rx))),0,0,7);ctx.stroke()}}
  if(flash>0){const fg=ctx.createRadialGradient(c.X,c.Y,0,c.X,c.Y,120*S*1.4);fg.addColorStop(0,`rgba(255,250,220,${.55*flash})`);fg.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=fg;ctx.beginPath();ctx.arc(c.X,c.Y,120*S*1.4,0,7);ctx.fill()}
 }
 ctx.globalCompositeOperation='source-over';
 /* punto común brillante */
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(c.X,c.Y,(mode==='red'?0:4.5)*S*(1+.15*pulse),0,7);ctx.fill();
 /* etiquetas */
 ctx.font=`600 ${Math.round(12*Math.max(.8,S))}px "Segoe UI Variable Text","Segoe UI",system-ui,sans-serif`;ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(10,13,22,.88)';
 for(const l of labels){const q=proj(l,cy,sy,cx,sx);ctx.fillStyle=`rgba(${l.c},${.55+.45*Math.max(0,Math.min(1,(q.f-.75)/.4))})`;{const tx=l.t.toUpperCase().split('').join(String.fromCharCode(8202));ctx.strokeText(tx,q.X,q.Y+4);ctx.fillText(tx,q.X,q.Y+4)}}
 ctx.fillStyle=`rgba(255,228,120,${.7+.3*pulse})`;{const ly=c.Y+(mode==='red'?30:96)*S;ctx.strokeText('MYDOTS',c.X,ly);ctx.fillText('MYDOTS',c.X,ly)}
}
requestAnimationFrame(frame);
})();
