/* Interaktywne obrazki do ciekawostek. Każda funkcja dostaje api: canvas(), slider(), btn(), hint(). */
window.VIZ=(()=>{
const TAU=Math.PI*2,PI=Math.PI,L=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>v<a?a:v>b?b:v,R01=Math.random;
const mix=(a,b,t)=>`rgb(${a.map((x,i)=>Math.round(L(x,b[i],cl(t,0,1)))).join(',')})`;
const C=(g,x,y,r,f)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fillStyle=f;g.fill()};
const T=(g,s,x,y,o={})=>{g.font=`${o.w||800} ${o.s||15}px Nunito,system-ui,sans-serif`;g.textAlign=o.a||'center';g.textBaseline=o.b||'middle';if(o.st){g.lineWidth=4;g.strokeStyle=o.st;g.strokeText(s,x,y)}g.fillStyle=o.c||'#fff';g.fillText(s,x,y)};
const RR=(g,x,y,w,h,f,r=0)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fillStyle=f;g.fill()};
const Ln=(g,p,c,w)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const sky=(g,W,H,a,b,h=H)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,W,h)};
const pl=n=>String(n).replace('.',',');
const half=(g,x,y,r,lit,dark)=>{C(g,x,y,r,dark);g.beginPath();g.arc(x,y,r,PI/2,PI*1.5);g.fillStyle=lit;g.fill()};
const phase=(g,x,y,r,phi)=>{C(g,x,y,r,'#2a2c40');const wax=phi<PI,k=Math.cos(phi);g.beginPath();if(wax)g.arc(x,y,r,-PI/2,PI/2);else g.arc(x,y,r,PI/2,PI*1.5);g.fillStyle='#f2efe4';g.fill();g.beginPath();g.ellipse(x,y,r*Math.abs(k),r,0,0,TAU);g.fillStyle=k>0?'#2a2c40':'#f2efe4';g.fill()};
const heart=(g,x,y,s,f)=>{g.beginPath();g.moveTo(x,y+s*.42);g.bezierCurveTo(x-s*1.05,y-s*.15,x-s*.5,y-s*.95,x,y-s*.38);g.bezierCurveTo(x+s*.5,y-s*.95,x+s*1.05,y-s*.15,x,y+s*.42);g.fillStyle=f;g.fill()};

function api(box){
 const cw=document.createElement('div'),ctl=document.createElement('div'),hn=document.createElement('p');
 ctl.className='ctl';hn.className='hint';box.append(cw,ctl,hn);
 const a={
  canvas(h,draw,o={}){const c=document.createElement('canvas');c.className='cv';c.style.height=h+'px';cw.appendChild(c);
   const g=c.getContext('2d'),s={t:0,dt:0};let vis=false,last=0,raf=0;a.c=c;
   const fit=()=>{const d=Math.min(2,window.devicePixelRatio||1);s.W=c.clientWidth;s.H=c.clientHeight;c.width=Math.round(s.W*d);c.height=Math.round(s.H*d);g.setTransform(d,0,0,d,0,0)};
   const fr=now=>{raf=0;s.dt=last?Math.min(.05,(now-last)/1000):0;last=now;s.t+=s.dt;if(!o.keep)g.clearRect(0,0,s.W,s.H);try{draw(g,s.W,s.H,s)}catch(e){console.error(e);return}if(vis)raf=requestAnimationFrame(fr)};
   const kick=()=>{if(!raf){last=0;raf=requestAnimationFrame(fr)}};
   const ro=new ResizeObserver(()=>{fit();kick()});ro.observe(c);
   const io=new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis)kick()});io.observe(c);
   a.pt=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top,r.width,r.height]};
   return c},
  slider(lab,min,max,val,step,fmt,on){const d=document.createElement('label');d.className='sl';d.innerHTML=`<span>${lab}: <b></b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;ctl.appendChild(d);
   const i=d.querySelector('input'),b=d.querySelector('b'),o={v:+val};const up=()=>{o.v=+i.value;const t=fmt(o.v);if(b.textContent!==t)b.textContent=t;on&&on(o.v)};
   o.set=v=>{i.value=v;up()};i.addEventListener('input',up);up();return o},
  btn(lab,on){const b=document.createElement('button');b.type='button';b.className='vb';b.textContent=lab;b.addEventListener('click',()=>on(b));ctl.appendChild(b);return b},
  hint(s){if(hn.textContent!==s)hn.textContent=s}
 };return a}

const V={
/* ---------- KOSMOS ---------- */
niebo(a){let mars=false;const P=[],cols=['#ff5a5a','#ffa33a','#ffe45a','#5ad86a','#4a8cff','#8a6bff'];
 const e=a.slider('Wysokość Słońca',3,90,55,1,v=>v+'°');
 a.btn('Zmień planetę: Ziemia / Mars',()=>{mars=!mars;P.length=0});
 a.canvas(270,(g,W,H,s)=>{const el=e.v/90,hz=H*.82;
  const top=mars?mix([196,140,92],[90,60,50],1-el):mix([30,100,230],[25,35,90],1-el);
  const bot=mars?mix([226,186,140],[110,150,205],1-el):mix([150,200,255],[255,140,70],(1-el)**2);
  sky(g,W,H,top,bot,hz);
  const an=el*PI/2,sx=W/2-Math.cos(an)*W*.4,sy=hz-Math.sin(an)*(hz-36);
  C(g,sx,sy,32,'rgba(255,240,180,.35)');C(g,sx,sy,20,mix([255,250,220],[255,170,80],1-el));
  if(s.dt)for(let k=0;k<3;k++){const tx=R01()*W,d=Math.hypot(tx-sx,hz-sy)||1;P.push({x:sx,y:sy,vx:(tx-sx)/d*170,vy:(hz-sy)/d*170,c:Math.floor(R01()*6),n:0})}
  for(let i=P.length-1;i>=0;i--){const p=P[i],sc=mars?p.c<=1:p.c>=4;
   if(sc&&p.n<3&&R01()<s.dt*1.6){const q=R01()*TAU;p.vx=Math.cos(q)*170;p.vy=Math.sin(q)*170;p.n++}
   p.x+=p.vx*s.dt;p.y+=p.vy*s.dt;if(p.y>hz||p.x<-5||p.x>W+5||p.y<-5){P.splice(i,1);continue}C(g,p.x,p.y,2.6,cols[p.c])}
  g.fillStyle=mars?'#a4482a':'#2e8b3a';g.fillRect(0,hz,W,H-hz);T(g,mars?'Mars':'Ziemia',12,hz+(H-hz)/2,{a:'left',s:14});
  a.hint(mars?'Na Marsie pył rozprasza czerwone światło, więc niebo jest rudawe, a przy zachodzącym Słońcu robi się niebieskawe.':el<.15?'Słońce nisko: światło leci długo przez powietrze, niebieskie rozprasza się po drodze, a do oczu docierają czerwienie i pomarańcze zachodu.':'Kropki to światło w różnych kolorach. Niebieskie i fioletowe odbijają się od powietrza we wszystkie strony, dlatego całe niebo świeci na niebiesko.')})},

ksiezyc(a){let play=true;const N=['nów','sierp (rośnie)','pierwsza kwadra','prawie pełnia','pełnia','po pełni','ostatnia kwadra','sierp (maleje)'];
 const d=a.slider('Dzień miesiąca księżycowego',0,29.5,3,.1,v=>pl(v.toFixed(1)));a.btn('Start / pauza',()=>play=!play);
 a.hint('Zawsze oświetlona jest połowa Księżyca zwrócona do Słońca. Krążąc wokół Ziemi, pokazuje nam z tej jasnej połowy raz mało, raz wszystko.');
 a.canvas(280,(g,W,H,s)=>{if(play&&s.dt)d.set((d.v+s.dt*2)%29.5);
  g.fillStyle='#0d1036';g.fillRect(0,0,W,H);const phi=d.v/29.5*TAU,sp=W*.58,cx=sp*.56,cy=H/2-6,Rr=Math.min(sp*.36,H*.36);
  for(let y=30;y<H-20;y+=26)Ln(g,[[0,y],[22,y]],'rgba(255,216,74,.7)',3);T(g,'Słońce',6,14,{a:'left',s:12,c:'#ffd84a'});
  g.setLineDash([4,6]);g.beginPath();g.arc(cx,cy,Rr,0,TAU);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.5;g.stroke();g.setLineDash([]);
  half(g,cx,cy,18,'#4fa3ff','#0b1a44');const an=PI-phi;half(g,cx+Rr*Math.cos(an),cy+Rr*Math.sin(an),10,'#f2efe4','#3a3a4a');
  T(g,'Ziemia',cx,cy+30,{s:12});T(g,'widok z góry',cx,H-12,{s:12,c:'#aab0d0'});
  const px=sp+(W-sp)/2,r=Math.min((W-sp)*.34,H*.28);phase(g,px,cy-6,r,phi);
  T(g,N[Math.round(d.v/29.5*8)%8],px,cy+r+20,{s:15});T(g,'tak go widać z Ziemi',px,H-12,{s:12,c:'#aab0d0'})})},

mruganie(a){let air=true;const S=[...Array(70)].map(()=>({x:R01(),y:R01()*.78,r:.8+R01()*2,p:R01()*99}));
 a.btn('Z powietrzem / w kosmosie',()=>air=!air);
 a.canvas(240,(g,W,H,s)=>{g.fillStyle=air?'#10163f':'#02030a';g.fillRect(0,0,W,H);
  for(const t of S){let b=1,jx=0,jy=0;if(air){b=.35+.65*Math.abs(Math.sin(s.t*3.1+t.p)*Math.sin(s.t*1.7+t.p*2));jx=Math.sin(s.t*9+t.p);jy=Math.cos(s.t*7+t.p)}C(g,t.x*W+jx,t.y*H+jy,t.r,`rgba(255,255,235,${b})`)}
  if(air){g.globalAlpha=.3;for(let k=0;k<4;k++){const p=[];for(let x=0;x<=W;x+=10)p.push([x,H*.8+k*9+Math.sin(x/40+s.t*2+k)*5]);Ln(g,p,'#7fb3ff',3)}g.globalAlpha=1}
  T(g,air?'Z Ziemi: światło przechodzi przez falujące powietrze':'Z kosmosu: gwiazdy świecą równo',W/2,H-14,{s:13,st:'#000'});
  a.hint(air?'Niebieskie fale na dole to powietrze. Ono cały czas faluje i lekko przesuwa promyki gwiazd.':'W kosmosie nie ma powietrza, więc nic nie zakłóca światła i gwiazdy nie mrugają.')})},

dzien(a){const sp=a.slider('Szybkość obrotu',0,3,1,.1,v=>v===0?'stop':pl(v.toFixed(1))+'×');let ang=PI;
 a.canvas(280,(g,W,H,s)=>{ang-=s.dt*sp.v*.8;if(ang<-TAU)ang+=TAU;g.fillStyle='#0d1036';g.fillRect(0,0,W,H);
  const cx=W*.6,cy=H/2,r=Math.min(H*.36,W*.25);C(g,-40,cy,120,'rgba(255,216,74,.18)');C(g,-40,cy,92,'#ffd84a');
  for(let k=-3;k<=3;k++)Ln(g,[[64,cy+k*r*.32],[cx-r-12,cy+k*r*.32]],'rgba(255,216,74,.35)',2);
  C(g,cx,cy,r,'#1d5fb8');g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.clip();
  for(let i=0;i<5;i++){const q=ang+i*1.3;C(g,cx+Math.cos(q)*r*.62,cy+Math.sin(q)*r*.62,r*(.18+.05*(i%3)),'#3fbf6a')}
  g.fillStyle='rgba(4,8,30,.62)';g.fillRect(cx,cy-r,r,r*2);g.restore();C(g,cx,cy,5,'#fff');
  const hx=cx+r*Math.cos(ang),hy=cy+r*Math.sin(ang);g.save();g.translate(hx,hy);g.rotate(ang+PI/2);RR(g,-8,-13,16,13,'#ffb703',2);g.beginPath();g.moveTo(-11,-12);g.lineTo(0,-22);g.lineTo(11,-12);g.fillStyle='#c4501b';g.fill();g.restore();
  const h=((12+(PI-ang)/TAU*24)%24+24)%24,day=Math.cos(ang)<0;
  T(g,day?'U domku jest dzień':'U domku jest noc',W-12,22,{a:'right',s:16,c:day?'#ffd84a':'#9fb3ff'});
  T(g,'godzina ok. '+Math.floor(h)+':00',W-12,44,{a:'right',s:14});T(g,'Ziemia z góry, nad biegunem',cx,H-12,{s:12,c:'#aab0d0'});
  a.hint('Słońce świeci z lewej. Ziemia kręci się raz na dobę, a domek przejeżdża z jasnej strony na ciemną.')})},

pory(a){let play=false;const M=['styczeń','luty','marzec','kwiecień','maj','czerwiec','lipiec','sierpień','wrzesień','październik','listopad','grudzień'],P=['zima','zima','wiosna','wiosna','wiosna','lato','lato','lato','jesień','jesień','jesień','zima'];
 const m=a.slider('Miesiąc',0,11.99,5.6,.01,v=>M[Math.floor(v)]);a.btn('Start / pauza',()=>play=!play);
 a.canvas(300,(g,W,H,s)=>{if(play&&s.dt)m.set((m.v+s.dt*.8)%12);g.fillStyle='#0d1036';g.fillRect(0,0,W,H);
  const cx=W/2,cy=H*.52,Rx=Math.min(W/2-42,260),Ry=Rx*.32,doy=m.v/12*365+1,an=PI+(doy-172)/365*TAU,ex=cx+Rx*Math.cos(an),ey=cy+Ry*Math.sin(an);
  g.beginPath();g.ellipse(cx,cy,Rx,Ry,0,0,TAU);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.5;g.stroke();
  const earth=()=>{const r=20,d=Math.atan2(cy-ey,cx-ex),tl=23.5*PI/180;C(g,ex,ey,r,'#0b1a44');g.beginPath();g.arc(ex,ey,r,d-PI/2,d+PI/2);g.fillStyle='#4fa3ff';g.fill();
   Ln(g,[[ex-Math.sin(tl)*32,ey+Math.cos(tl)*32],[ex+Math.sin(tl)*32,ey-Math.cos(tl)*32]],'#fff',2);C(g,ex+Math.sin(tl)*r*.62-4,ey-Math.cos(tl)*r*.62+2,3.5,'#ff4d6d')};
  const sun=()=>{C(g,cx,cy,40,'rgba(255,216,74,.2)');C(g,cx,cy,26,'#ffd84a')};
  if(ey<cy){earth();sun()}else{sun();earth()}
  const dl=12.2+4.4*Math.cos((doy-172)/365*TAU),pp=P[Math.floor(m.v)];
  T(g,'W Polsce: '+pp,14,22,{a:'left',s:17,c:'#ffd84a'});T(g,'dzień trwa ok. '+Math.round(dl)+' godz.',14,44,{a:'left',s:14});
  T(g,'czerwona kropka to Polska',W-12,H-12,{a:'right',s:12,c:'#aab0d0'});
  a.hint('Biała kreska to oś Ziemi. Zawsze pochyla się w tę samą stronę. W czerwcu nasza północna półkula jest nachylona do Słońca, a w grudniu od niego odchylona.')})},

slonce(a){let t0=-1;a.btn('Wyślij promień światła',()=>t0=0);
 a.hint('Na tym filmie 1 sekunda to 1 minuta. Prawdziwe światło leci ze Słońca do Ziemi ok. 8 minut i 20 sekund. Malutka kropka po prawej to Ziemia w tej samej skali co Słońce.');
 a.canvas(240,(g,W,H,s)=>{g.fillStyle='#0d1036';g.fillRect(0,0,W,H);const Rs=H*1.4,sx=W*.2-Rs,ex=W-40,er=Rs/109;
  const gr=g.createRadialGradient(sx,H/2,Rs*.6,sx,H/2,Rs);gr.addColorStop(0,'#fff3a0');gr.addColorStop(1,'#ff9f1c');C(g,sx,H/2,Rs+14,'rgba(255,170,40,.25)');C(g,sx,H/2,Rs,gr);
  C(g,ex,H/2,er,'#4fa3ff');T(g,'Ziemia',ex,H/2+18,{s:12});T(g,'Słońce',16,H-16,{a:'left',s:14,c:'#5a2a00'});
  if(t0>=0){t0+=s.dt;const f=Math.min(1,t0/8.33),x0=W*.2+4,x=x0+(ex-6-x0)*f;Ln(g,[[x0,H/2],[x,H/2]],'rgba(255,246,192,.5)',3);C(g,x,H/2,5,'#fff6c0');
   const sec=Math.round(f*500);T(g,`${Math.floor(sec/60)} min ${sec%60} s`,(W*.2+W)/2,40,{s:22,c:'#ffd84a'});if(f>=1)T(g,'Dotarło do Ziemi!',(W*.2+W)/2,70,{s:15})}})},

iss(a){const v=a.slider('Prędkość wystrzału',2,8.5,5,.1,x=>pl(x.toFixed(1))+' km/s');let P=null,tr=[];
 const fire=()=>{P={x:0,y:-1,vx:v.v/7.9,vy:0,go:true,v:v.v,turn:0};tr=[]};a.btn('Strzał!',fire);fire();
 a.canvas(320,(g,W,H,s)=>{g.fillStyle='#0d1036';g.fillRect(0,0,W,H);const cx=W/2,cy=H/2+8,Re=Math.min(W,H)*.3,r0=Re+16,k=Re/r0;
  C(g,cx,cy,Re+8,'rgba(79,163,255,.2)');C(g,cx,cy,Re,'#1d5fb8');C(g,cx-Re*.3,cy-Re*.2,Re*.35,'#3fbf6a');C(g,cx+Re*.35,cy+Re*.3,Re*.28,'#3fbf6a');
  g.beginPath();g.moveTo(cx-22,cy-Re+4);g.lineTo(cx,cy-r0);g.lineTo(cx+22,cy-Re+4);g.fillStyle='#8a6a4a';g.fill();RR(g,cx-12,cy-r0-6,16,8,'#333',3);
  if(P&&P.go&&s.dt){const n=30,h=s.dt*1.7/n;for(let i=0;i<n;i++){const d=Math.hypot(P.x,P.y),ac=1/(d*d);const ox=P.x,oy=P.y;P.vx-=ac*P.x/d*h;P.vy-=ac*P.y/d*h;P.x+=P.vx*h;P.y+=P.vy*h;
   let da=Math.atan2(P.y,P.x)-Math.atan2(oy,ox);if(da>PI)da-=TAU;if(da<-PI)da+=TAU;P.turn+=Math.abs(da);if(d<k){P.go=false;P.hit=true;break}if(d>3||P.turn>TAU*1.02){P.go=false;break}}tr.push([P.x,P.y])}
  if(tr.length>1)Ln(g,tr.map(([x,y])=>[cx+x*r0,cy+y*r0]),'#ffd84a',2.5);if(P)C(g,cx+P.x*r0,cy+P.y*r0,5,P.hit?'#ff6b6b':'#fff');
  const ok=P&&P.v>=7.9;T(g,ok?'Orbita!':P&&P.hit?'Spadła na Ziemię':'',W/2,22,{s:18,c:ok?'#8ef0a0':'#ffb3b3'});
  a.hint(ok?'Kula cały czas spada, ale leci tak szybko, że Ziemia zakrzywia się pod nią. To jest orbita, właśnie tak leci stacja kosmiczna (ok. 7,7 km/s).':'Za wolno: kula spada na Ziemię. Zwiększ prędkość. Przy ok. 7,9 km/s kula zacznie krążyć wokół Ziemi.')})},

dziura(a){const P=[];const GM=7e5;
 const add=(x,y,n,W,H)=>{for(let i=0;i<n;i++){const px=x+(R01()-.5)*20,py=y+(R01()-.5)*20,dx=px-W/2,dy=py-H/2,r=Math.hypot(dx,dy)||1,v=Math.sqrt(GM/r)*.95;P.push({x:px,y:py,vx:-dy/r*v,vy:dx/r*v})}};
 const c=a.canvas(300,(g,W,H,s)=>{g.fillStyle='rgba(4,4,14,.28)';g.fillRect(0,0,W,H);if(!P.length)for(let i=0;i<150;i++){const r=60+R01()*Math.min(W,H)*.45,q=R01()*TAU;add(W/2+Math.cos(q)*r,H/2+Math.sin(q)*r,1,W,H)}
  const cx=W/2,cy=H/2,rh=18;for(let i=P.length-1;i>=0;i--){const p=P[i],dx=p.x-cx,dy=p.y-cy,r=Math.hypot(dx,dy);if(r<rh){P.splice(i,1);continue}
   const ac=GM/(r*r);p.vx-=ac*dx/r*s.dt;p.vy-=ac*dy/r*s.dt;p.vx*=1-.05*s.dt;p.vy*=1-.05*s.dt;p.x+=p.vx*s.dt;p.y+=p.vy*s.dt;
   const t=cl(1-(r-rh)/150,0,1);C(g,p.x,p.y,1.8,mix([255,90,40],[255,250,210],t))}
  C(g,cx,cy,rh+6,'rgba(255,160,60,.25)');C(g,cx,cy,rh,'#000');a.hint('Kliknij w obrazek, żeby wrzucić chmurę pyłu. Im bliżej czarnej dziury, tym szybciej pył krąży i jaśniej świeci, aż zniknie na zawsze.')},{keep:true});
 c.addEventListener('pointerdown',e=>{const[x,y,W,H]=a.pt(e);add(x,y,30,W,H)})},

okragle(a){const sz=a.slider('Wielkość ciała',1,10,3,.1,v=>v<4?'mała planetoida':v<7?'duży księżyc':'planeta');const Hh=[2,3,4,5,7].map(k=>({k,p:R01()*TAU,a:.5+R01()*.5}));
 a.canvas(270,(g,W,H,s)=>{g.fillStyle='#0d1036';g.fillRect(0,0,W,H);const t=(sz.v-1)/9,Rr=L(34,Math.min(W,H)*.38,t),amp=.42*(1-t)**1.6,cx=W/2,cy=H/2;
  g.beginPath();for(let i=0;i<=140;i++){const th=i/140*TAU;let k=1;for(const h of Hh)k+=amp*h.a/h.k*1.6*Math.sin(h.k*(th+s.t*.25)+h.p);const x=cx+Math.cos(th)*Rr*k,y=cy+Math.sin(th)*Rr*k;i?g.lineTo(x,y):g.moveTo(x,y)}
  const gr=g.createRadialGradient(cx-Rr*.35,cy-Rr*.35,Rr*.1,cx,cy,Rr*1.2);gr.addColorStop(0,mix([190,180,170],[120,190,255],t));gr.addColorStop(1,mix([90,80,75],[25,70,160],t));g.fillStyle=gr;g.fill();
  T(g,t<.33?'Za mało przyciągania: kształt jak ziemniak':t<.66?'Przyciąganie zaczyna wygładzać skały':'Przyciąganie ścisnęło wszystko w kulę',W/2,H-16,{s:14});
  a.hint('Przesuń suwak. Im większe ciało, tym silniej przyciąga swoje skały do środka i tym bardziej robi się okrągłe.')})},

/* ---------- ZIEMIA ---------- */
deszcz(a){const sun=a.slider('Siła słońca',0,10,7,1,v=>v===0?'pochmurno':v+' na 10');let w=8,rain=false;const Vp=[],D=[];
 a.canvas(290,(g,W,H,s)=>{const sea=H*.76,cx=W*.62,cy=H*.2;sky(g,W,H,'#7cc4ff','#d8f0ff',sea);
  const sr=12+sun.v*1.6;C(g,W*.1,H*.15,sr+10,'rgba(255,216,74,.3)');C(g,W*.1,H*.15,sr,'#ffd84a');
  g.fillStyle='#1f7bd1';g.fillRect(0,sea,W*.7,H-sea);g.beginPath();g.moveTo(W*.7,sea);g.lineTo(W,sea-30);g.lineTo(W,H);g.lineTo(W*.7,H);g.fillStyle='#2e8b3a';g.fill();
  if(R01()<s.dt*sun.v*3)Vp.push({x:W*.05+R01()*W*.55,y:sea});
  for(let i=Vp.length-1;i>=0;i--){const p=Vp[i];p.y-=45*s.dt;p.x+=(cx-p.x)*.5*s.dt;if(p.y<cy+18){Vp.splice(i,1);w++;continue}C(g,p.x,p.y,2.5,'rgba(255,255,255,.85)')}
  if(w>36)rain=true;if(w<10)rain=false;
  if(rain&&R01()<s.dt*40){D.push({x:cx-50+R01()*100,y:cy+24});w-=.5}
  for(let i=D.length-1;i>=0;i--){const p=D[i];p.y+=260*s.dt;if(p.y>sea+(p.x>W*.7?-20:0)){D.splice(i,1);continue}Ln(g,[[p.x,p.y],[p.x-1,p.y+8]],'#1557b0',2)}
  const k=cl(w/40,0,1),cc=mix([255,255,255],[95,100,120],k),sc=.8+k*.5;[[-40,6,24],[-14,-6,30],[16,-2,28],[42,8,20]].forEach(([dx,dy,r])=>C(g,cx+dx*sc,cy+dy*sc,r*sc,cc));
  T(g,'Kropelek w chmurze: '+Math.round(w),W-12,H-14,{a:'right',s:14});T(g,rain?'Pada!':'',cx,cy-38,{s:16,c:'#0b2a66'});
  a.hint(sun.v===0?'Bez słońca woda paruje bardzo wolno i chmura nie rośnie.':'Słońce zamienia wodę w parę (białe kropki). Para leci do góry i robi chmurę. Gdy chmura nazbiera dużo wody, ciemnieje i zaczyna padać.')})},

tecza(a){const el=a.slider('Wysokość Słońca',0,60,20,1,v=>v+'°');const RB=['#e63946','#f4a261','#ffd84a','#52b788','#3a86ff','#4c3bcf','#8e44ad'];
 a.canvas(290,(g,W,H,s)=>{const Wl=W*.4;g.fillStyle='#e6f3ff';g.fillRect(0,0,Wl,H);const dx=Wl*.55,dy=H*.45,r=Math.min(Wl,H)*.3;
  C(g,dx,dy,r,'rgba(120,180,255,.35)');g.beginPath();g.arc(dx,dy,r,0,TAU);g.strokeStyle='#3a86ff';g.lineWidth=2;g.stroke();
  const ey=dy-r*.5,ex=dx-Math.sqrt(r*r-(r*.5)**2),bx=dx+r*Math.cos(.3),by=dy+r*Math.sin(.3);
  g.setLineDash([9,5]);g.lineDashOffset=-s.t*30;Ln(g,[[0,ey],[ex,ey]],'#c9a400',4);
  RB.forEach((c,i)=>{const q=PI*.68+i*.03,xx=dx+r*Math.cos(q),yy=dy+r*Math.sin(q),o=PI*.8+i*.045;Ln(g,[[ex,ey],[bx,by],[xx,yy],[xx+Math.cos(o)*90,yy+Math.sin(o)*90]],c,2.2)});g.setLineDash([]);
  T(g,'kropla deszczu',dx,H-14,{s:12,c:'#1b1d2a'});
  const x0=Wl,Wr=W-Wl,gy=H*.8,kk=(gy-14)/42;g.save();g.beginPath();g.rect(x0,0,Wr,gy);g.clip();const gr=g.createLinearGradient(0,0,0,gy);gr.addColorStop(0,'#4a90e2');gr.addColorStop(1,'#cfe8ff');g.fillStyle=gr;g.fillRect(x0,0,Wr,gy);
  const rx=x0+Wr*.6,ry=gy+el.v*kk;RB.forEach((c,i)=>{g.beginPath();g.arc(rx,ry,42*kk-i*5,PI,TAU);g.strokeStyle=c;g.lineWidth=5;g.globalAlpha=.85;g.stroke()});g.globalAlpha=1;
  C(g,x0+18,gy-el.v*kk,14,'#ffd84a');g.restore();g.fillStyle='#2e8b3a';g.fillRect(x0,gy,Wr,H-gy);
  const px=x0+Wr*.25;C(g,px,gy-34,7,'#f1c27d');RR(g,px-6,gy-27,12,20,'#c2255c',4);RR(g,px-5,gy-8,4,8,'#333');RR(g,px+1,gy-8,4,8,'#333');
  a.hint(el.v<42?'Słońce jest za twoimi plecami i nisko, więc widzisz tęczę. Kropla rozszczepia białe światło na kolory.':'Słońce jest wyżej niż 42°: tęcza schowała się pod horyzontem. Dlatego tęcze widać rano i późnym popołudniem.')})},

burza(a){const dist=a.slider('Odległość burzy',1,10,3,.5,v=>pl(v)+' km');let t0=-1,fl=0,boom=0,res=0;
 a.btn('Błysk!',()=>{t0=0;fl=1;boom=0;res=0});
 a.canvas(270,(g,W,H,s)=>{const gy=H*.8,kx=W*.1,cx=L(W*.3,W*.85,(dist.v-1)/9),cy=H*.22;let sh=boom>0?(R01()-.5)*14*boom:0;g.save();g.translate(sh,sh*.5);
  sky(g,W,H,'#20243d','#4a4f6e',gy);g.fillStyle='#24402a';g.fillRect(-10,gy,W+20,H-gy);
  if(fl>0){g.fillStyle=`rgba(255,255,255,${fl*.5})`;g.fillRect(0,0,W,H);Ln(g,[[cx,cy+20],[cx-12,cy+70],[cx+6,cy+90],[cx-10,gy]],`rgba(255,250,200,${fl})`,4);fl-=s.dt*2}
  [[-40,4,26],[-12,-8,32],[20,-2,30],[46,8,22]].forEach(([x,y,r])=>C(g,cx+x,cy+y,r,'#2f3350'));
  C(g,kx,gy-34,7,'#f1c27d');RR(g,kx-6,gy-27,12,20,'#1272c4',4);RR(g,kx-5,gy-8,4,8,'#222');RR(g,kx+1,gy-8,4,8,'#222');
  const tt=dist.v*2.9;if(t0>=0){t0+=s.dt;const f=t0/tt;g.beginPath();g.arc(cx,gy-40,f*(cx-kx),PI*.75,PI*1.25);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.stroke();
   T(g,'Liczymy: '+Math.floor(t0)+'…',W/2,H-18,{s:20,c:'#ffd84a'});if(f>=1){boom=1;res=Math.round(tt);t0=-1}}
  if(boom>0){T(g,'BUUUM!',W/2,H*.5,{s:44,c:'#ffd84a',st:'#20243d'});boom-=s.dt*.7}
  else if(res)T(g,`${res} s : 3 ≈ ${pl(Math.round(res/3*10)/10)} km`,W/2,H-18,{s:20,c:'#fff'});
  g.restore();a.hint('Naciśnij „Błysk!” i licz razem z ekranem. Światło widać od razu, a dźwięk grzmotu idzie wolniej: ok. 1 km na 3 sekundy.')})},

sol(a){let fast=false,yrs=0,salt=0;const P=[],S=[],U=[];a.btn('Przyspiesz czas',b=>{fast=!fast;b.textContent=fast?'Zwolnij':'Przyspiesz czas'});
 a.canvas(270,(g,W,H,s)=>{const sea=H*.55,sx=W*.38,k=fast?5:1;sky(g,W,H,'#8fd0ff','#e0f4ff',sea);
  g.beginPath();g.moveTo(0,sea);g.lineTo(W*.12,H*.18);g.lineTo(W*.26,sea);g.fillStyle='#8a7a6a';g.fill();
  g.fillStyle='#d9c79a';g.fillRect(0,sea,sx,H-sea);g.fillStyle='#1f7bd1';g.fillRect(sx,sea,W-sx,H-sea);
  const rv=t=>[L(W*.14,sx,t),L(H*.3,sea+6,t)+Math.sin(t*9)*6];Ln(g,[...Array(21)].map((_,i)=>rv(i/20)),'#4aa3ff',6);
  if(R01()<s.dt*6*k)P.push({t:0});for(let i=P.length-1;i>=0;i--){const p=P[i];p.t+=s.dt*.35*k;if(p.t>=1){P.splice(i,1);salt++;if(S.length<450)S.push({x:sx+R01()*(W-sx),y:sea+8+R01()*(H-sea-12)});continue}const[x,y]=rv(p.t);C(g,x,y,2.6,'#fff')}
  for(const q of S)C(g,q.x,q.y,1.6,'rgba(255,255,255,.85)');
  if(R01()<s.dt*8*k)U.push({x:sx+R01()*(W-sx),y:sea});for(let i=U.length-1;i>=0;i--){const u=U[i];u.y-=40*s.dt*k;if(u.y<sea-70){U.splice(i,1);continue}C(g,u.x,u.y,2,'rgba(30,110,220,.6)')}
  yrs+=s.dt*(fast?250000:5000);T(g,'Minęło lat: '+Math.round(yrs).toLocaleString('pl-PL'),W-12,18,{a:'right',s:14,c:'#0b2a66'});
  const lv=cl(S.length/450,0,1);RR(g,W-112,32,100,10,'rgba(0,0,0,.15)',5);RR(g,W-112,32,100*lv,10,'#fff',5);T(g,'słoność morza',W-12,54,{a:'right',s:12,c:'#0b2a66'});
  a.hint('Białe kropki to sól, którą rzeka zabiera ze skał. Niebieskie kropki to woda, która paruje z morza. Woda ucieka do nieba, a sól zostaje w morzu.')})},

wulkan(a){let p=.2,er=0;const Lv=[],Sm=[];a.btn('Pompuj magmę',()=>{if(er<=0)p=Math.min(1,p+.17)});
 a.canvas(300,(g,W,H,s)=>{const gy=H*.62,cx=W/2,top=H*.22,cw=26;sky(g,W,H,er>0?'#e0805a':'#8fd0ff','#ffe2c4',gy);
  g.fillStyle='#7a5a3a';g.fillRect(0,gy,W,H-gy);g.fillStyle='#5e4430';g.fillRect(0,gy+34,W,H);
  g.beginPath();g.moveTo(cx-W*.32,gy);g.lineTo(cx-cw,top);g.lineTo(cx+cw,top);g.lineTo(cx+W*.32,gy);g.fillStyle='#8b6b4a';g.fill();
  g.beginPath();g.ellipse(cx,H*.88,W*.22,H*.08,0,0,TAU);g.fillStyle='#e8590c';g.fill();
  const lvl=L(H*.84,top,p);g.fillStyle='#ff7a1a';g.fillRect(cx-7,lvl,14,H*.86-lvl);
  if(p>=1&&er<=0){er=3;p=0}
  if(er>0){er-=s.dt;for(let k=0;k<6;k++)Lv.push({x:cx+(R01()-.5)*20,y:top,vx:(R01()-.5)*200,vy:-200-R01()*180});if(R01()<s.dt*12)Sm.push({x:cx,y:top,r:10})}else p=Math.max(0,p-s.dt*.02);
  for(let i=Sm.length-1;i>=0;i--){const m=Sm[i];m.y-=30*s.dt;m.r+=14*s.dt;m.x+=10*s.dt;if(m.y<-40){Sm.splice(i,1);continue}C(g,m.x,m.y,m.r,'rgba(70,60,60,.45)')}
  for(let i=Lv.length-1;i>=0;i--){const q=Lv[i];q.vy+=420*s.dt;q.x+=q.vx*s.dt;q.y+=q.vy*s.dt;if(q.y>gy){Lv.splice(i,1);continue}C(g,q.x,q.y,3.5,R01()<.5?'#ffb703':'#ff4d1a')}
  RR(g,14,14,16,H*.5,'rgba(0,0,0,.2)',8);RR(g,14,14+H*.5*(1-p),16,H*.5*p,'#ff4d1a',8);T(g,'ciśnienie',36,24,{a:'left',s:12,c:'#3a2a1a'});
  T(g,er>0?'WYBUCH!':'',W-14,24,{a:'right',s:22,c:'#c4501b'});
  a.hint(er>0?'Magma wydostała się na zewnątrz. Teraz nazywamy ją lawą.':'Klikaj „Pompuj magmę”. Magma podnosi się w kominie wulkanu, a gdy ciśnienie dojdzie do góry, wulkan wybuchnie.')})},

trzesienie(a){let push=false,ten=0,off=0,sh=0;const sg=[];
 const b=a.btn('Trzymaj, żeby pchać płyty',()=>{});['pointerdown','pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>push=ev==='pointerdown'));b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')ten+=.12});
 a.canvas(300,(g,W,H,s)=>{const fy=H*.4,bot=H*.74;if(push)ten+=s.dt*.45;if(ten>=1){off+=ten*24;ten=0;sh=1}sh=Math.max(0,sh-s.dt*.8);
  const j=sh?(R01()-.5)*10*sh:0;g.save();g.translate(j,0);g.fillStyle='#8cc265';g.fillRect(-10,0,W+20,fy);g.fillStyle='#a8d080';g.fillRect(-10,fy,W+20,bot-fy);
  g.setLineDash([10,6]);Ln(g,[[-10,fy],[W+10,fy]],'#c4501b',3);g.setLineDash([]);
  const x0=W*.5,pts=[];for(let y=0;y<=bot;y+=4){const d=y-fy,b2=d<0?-1:1,f=1-Math.exp(-Math.abs(d)/40);pts.push([x0+b2*(off/2)+b2*ten*24*f/2,y])}Ln(g,pts,'#7a4d22',4);
  const house=(x,y)=>{RR(g,x-14,y-14,28,20,'#fff',3);g.beginPath();g.moveTo(x-18,y-13);g.lineTo(x,y-28);g.lineTo(x+18,y-13);g.fillStyle='#c4501b';g.fill()};
  house(W*.22-off/2,fy-30+(sh?R01()*4:0));house(W*.78+off/2,bot-30+(sh?R01()*4:0));g.restore();
  T(g,'płyta 1 ←',12,18,{a:'left',s:13,c:'#1d3a1d'});T(g,'→ płyta 2',W-12,bot-14,{a:'right',s:13,c:'#1d3a1d'});
  RR(g,12,fy+12,90,10,'rgba(0,0,0,.15)',5);RR(g,12,fy+12,90*ten,10,'#c4501b',5);T(g,'napięcie',12,fy+34,{a:'left',s:12,c:'#1d3a1d'});
  sg.push(sh*(R01()-.5)*2+(push?(R01()-.5)*.05:0));if(sg.length>W/2)sg.shift();g.fillStyle='#fff';g.fillRect(0,bot,W,H-bot);const my=(bot+H)/2;
  Ln(g,sg.map((v,i)=>[i*2,my+v*(H-bot)*.45]),'#1b1d2a',1.5);T(g,'sejsmograf',W-10,bot+12,{a:'right',s:11,c:'#5a5e72'});
  a.hint('Przytrzymaj przycisk. Płyty chcą się przesunąć, ale są zaczepione, więc brązowy płot się wygina. Gdy napięcie będzie za duże, płyty nagle przeskakują i ziemia drży.')})},

wiatr(a){let day=true;a.btn('Dzień / noc',()=>day=!day);const P=[...Array(46)].map((_,i)=>({u:i/46}));
 a.canvas(270,(g,W,H,s)=>{const gy=H*.72,mid=W/2;sky(g,W,H,day?'#69b8ff':'#141a4a',day?'#d6efff':'#36407a',gy);
  if(day)C(g,W*.85,H*.13,18,'#ffd84a');else{C(g,W*.85,H*.13,16,'#f2efe4');C(g,W*.85+7,H*.13-5,14,'#141a4a')}
  g.fillStyle='#1f7bd1';g.fillRect(0,gy,mid,H-gy);g.fillStyle='#e3c98a';g.fillRect(mid,gy,W*.1,H-gy);g.fillStyle='#2e8b3a';g.fillRect(mid+W*.1,gy-6,W,H);
  const x1=W*.2,x2=W*.8,y1=H*.22,y2=gy-14,sw=x2-x1,shh=y2-y1,per=2*(sw+shh);
  const at=u=>{let d=((u%1+1)%1)*per;if(d<sw)return[x1+d,y2];d-=sw;if(d<shh)return[x2,y2-d];d-=shh;if(d<sw)return[x2-d,y1];d-=sw;return[x1,y1+d]};
  for(const p of P){p.u+=s.dt*.07*(day?1:-1);const[x,y]=at(p.u),[x2_,y2_]=at(p.u+(day?.01:-.01));g.save();g.translate(x,y);g.rotate(Math.atan2(y2_-y,x2_-x));g.beginPath();g.moveTo(6,0);g.lineTo(-5,-4);g.lineTo(-5,4);g.fillStyle='rgba(255,255,255,.9)';g.fill();g.restore()}
  T(g,day?'ląd ok. 28°C':'ląd ok. 14°C',W*.78,H-14,{s:13});T(g,day?'morze ok. 20°C':'morze ok. 18°C',W*.22,H-14,{s:13});
  a.hint(day?'Dzień: ląd nagrzewa się szybciej. Ciepłe powietrze nad lądem unosi się, a przy ziemi napływa chłodne znad morza. Wiatr wieje od morza.':'Noc: ląd stygnie szybciej niż woda. Teraz cieplej jest nad morzem, więc wiatr wieje od lądu w stronę morza.')})},

snieg(a){let F,gr=0;const mk=()=>{F={br:[...Array(3+Math.floor(R01()*3))].map(()=>({p:.2+R01()*.7,l:.15+R01()*.35,an:.6+R01()*.5})),w:2+R01()*3,hex:R01()<.5};gr=0};mk();
 const bg=[...Array(40)].map(()=>({x:R01(),y:R01(),r:1+R01()*2}));a.btn('Nowy płatek',mk);
 const c=a.canvas(300,(g,W,H,s)=>{sky(g,W,H,'#1b3b7a','#6fa8dc');for(const b of bg){b.y+=s.dt*.05*b.r;if(b.y>1)b.y=0;C(g,b.x*W,b.y*H,b.r,'rgba(255,255,255,.6)')}
  gr=Math.min(1,gr+s.dt*.6);const R=Math.min(W,H)*.4*(1-(1-gr)**3),cx=W/2,cy=H/2;g.lineCap='round';g.strokeStyle='#fff';g.lineWidth=F.w;
  g.save();g.translate(cx,cy);g.rotate(s.t*.1);for(let k=0;k<6;k++){g.save();g.rotate(k*PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(R,0);
   for(const b of F.br){const x=b.p*R,l=b.l*R*(1-b.p*.5);g.moveTo(x,0);g.lineTo(x+Math.cos(b.an)*l,Math.sin(b.an)*l);g.moveTo(x,0);g.lineTo(x+Math.cos(b.an)*l,-Math.sin(b.an)*l)}g.stroke();g.restore()}
  if(F.hex){g.beginPath();for(let k=0;k<=6;k++){const q=k*PI/3;g.lineTo(Math.cos(q)*R*.18,Math.sin(q)*R*.18)}g.stroke()}g.restore();g.lineCap='butt';
  a.hint('Kliknij w obrazek albo w przycisk, a urośnie nowy płatek. Każdy ma sześć ramion i każdy jest trochę inny.')});
 c.addEventListener('pointerdown',mk)},

zima(a){const el=a.slider('Wysokość Słońca w południe',14,62,61,1,v=>v+'°'+(v>=55?' (lato)':v<=20?' (zima)':''));
 a.canvas(280,(g,W,H,s)=>{const gy=H*.78,e=el.v*PI/180,hx=W*.5,bw=46,half_=bw/2/Math.sin(e),dx=Math.cos(e),dy=Math.sin(e),Lg=W;
  sky(g,W,H,el.v>40?'#69b8ff':'#a9c4e0','#e6f3ff',gy);g.fillStyle=el.v>40?'#2e8b3a':'#f4f7fb';g.fillRect(0,gy,W,H-gy);
  g.beginPath();g.moveTo(hx-half_,gy);g.lineTo(hx+half_,gy);g.lineTo(hx+half_-dx*Lg,gy-dy*Lg);g.lineTo(hx-half_-dx*Lg,gy-dy*Lg);g.fillStyle='rgba(255,216,74,.55)';g.fill();
  RR(g,hx-half_,gy-3,half_*2,6,'#ff9f1c',3);
  const heat=Math.sin(e)/Math.sin(62*PI/180);RR(g,W-40,24,16,gy-48,'#fff',8);RR(g,W-40,24+(gy-48)*(1-heat),16,(gy-48)*heat,'#e03131',8);C(g,W-32,gy-20,12,'#e03131');
  T(g,'grzanie: '+Math.round(heat*100)+'%',W-52,30,{a:'right',s:14,c:'#1b1d2a'});
  T(g,'ta sama wiązka grzeje pas szeroki na '+pl((half_*2/bw).toFixed(1))+' jednostki',W/2,H-14,{s:13,c:'#1b1d2a'});
  a.hint('W Polsce latem Słońce w południe stoi ok. 61° nad ziemią, a zimą tylko ok. 14°. Nisko padające światło rozkłada się na większą powierzchnię i słabiej grzeje.')})},

/* ---------- PRZYRODA ---------- */
foto(a){const li=a.slider('Światło',0,10,7,1,v=>v===0?'ciemno':v+' na 10');let sugar=0;const B=[];
 a.canvas(280,(g,W,H,s)=>{const k=li.v/10,cx=W/2,cy=H*.46,lw=Math.min(W*.3,170),lh=lw*.5;sky(g,W,H,mix([40,50,60],[200,235,255],k),mix([60,70,60],[235,250,230],k));
  C(g,W*.9,H*.12,10+k*10,`rgba(255,216,74,${.2+k*.8})`);
  Ln(g,[[cx,H],[cx,cy+lh*.6]],'#3a7a2a',6);g.beginPath();g.moveTo(cx-lw,cy);g.quadraticCurveTo(cx,cy-lh*1.6,cx+lw,cy);g.quadraticCurveTo(cx,cy+lh*1.6,cx-lw,cy);g.fillStyle='#2b8a3e';g.fill();
  Ln(g,[[cx-lw*.9,cy],[cx+lw*.9,cy]],'#8fd18f',2);for(let i=-2;i<=2;i++)Ln(g,[[cx+i*lw*.3,cy],[cx+i*lw*.3+lw*.18,cy-lh*.5]],'#8fd18f',1.5);
  if(R01()<s.dt*k*5){B.push({x:0,y:H*(.2+R01()*.5),k:0});B.push({x:cx,y:cy,k:1,vx:40+R01()*30,vy:-30-R01()*30});B.push({x:cx,y:H,k:2})}
  for(let i=B.length-1;i>=0;i--){const p=B[i];if(p.k===0){p.x+=(cx-p.x)*s.dt*.8+20*s.dt;p.y+=(cy-p.y)*s.dt*.8;if(Math.abs(p.x-cx)<12){B.splice(i,1);continue}C(g,p.x,p.y,4,'#8a8d99')}
   else if(p.k===1){p.x+=p.vx*s.dt;p.y+=p.vy*s.dt;if(p.x>W){B.splice(i,1);continue}C(g,p.x,p.y,4,'#3a86ff')}
   else{p.y-=60*s.dt;if(p.y<cy+6){B.splice(i,1);continue}C(g,cx,p.y,3,'#74c0fc')}}
  sugar+=s.dt*k*.6;T(g,'CO₂ z powietrza',10,16,{a:'left',s:13,c:'#3a3d4a',st:'rgba(255,255,255,.7)'});T(g,'tlen (O₂)',W-10,H*.3,{a:'right',s:13,c:'#1557b0',st:'rgba(255,255,255,.7)'});T(g,'woda z korzeni',cx+10,H-14,{a:'left',s:13,c:'#1557b0',st:'rgba(255,255,255,.7)'});
  T(g,'Cukru zrobione: '+Math.floor(sugar)+' porcji',10,H-14,{a:'left',s:14,c:'#1d3a1d',st:'rgba(255,255,255,.7)'});
  a.hint(li.v===0?'W ciemności liść nie może robić cukru i nie oddaje tlenu.':'Liść łapie światło. Bierze z powietrza dwutlenek węgla (szare kropki), wodę z korzeni i robi z nich cukier, a oddaje tlen (niebieskie kropki).')})},

jesien(a){const MN=['lipiec','sierpień','wrzesień','październik','listopad','grudzień'],m=a.slider('Miesiąc',0,5,1,.05,v=>MN[Math.round(v)]);
 const Lf=[...Array(150)].map(()=>({a:R01()*TAU,r:Math.sqrt(R01()),th:2.3+R01()*2.4,h:R01(),sw:R01()*TAU}));
 a.canvas(300,(g,W,H,s)=>{const gy=H*.86,cx=W/2,cy=H*.38,rx=Math.min(W*.3,170),ry=H*.27,v=m.v;sky(g,W,H,v>4?'#b8c6d6':'#8fd0ff','#eef6ff',gy);g.fillStyle=v>4.6?'#f4f7fb':'#6aa84f';g.fillRect(0,gy,W,H-gy);
  RR(g,cx-11,cy,22,gy-cy,'#7a4d22',6);Ln(g,[[cx,cy+40],[cx-50,cy-10]],'#7a4d22',8);Ln(g,[[cx,cy+30],[cx+60,cy-20]],'#7a4d22',8);
  for(const f of Lf){const t=cl((v-1.4-f.h*.6)/1.1,0,1),tg=f.h<.5?[244,200,40]:f.h<.8?[240,130,30]:[200,50,40],col=mix([46,139,58],tg,t);
   const x0=cx+Math.cos(f.a)*f.r*rx,y0=cy+Math.sin(f.a)*f.r*ry,fa=cl((v-f.th)*1.6,0,1),x=x0+Math.sin(fa*6+f.sw)*16*fa,y=L(y0,gy-3-f.h*5,fa);
   g.beginPath();g.ellipse(x,y,7,4.5,f.sw+fa*3,0,TAU);g.fillStyle=col;g.fill()}
  a.hint(v<1.5?'Latem liście są zielone od chlorofilu.':v<3?'Jesienią drzewo przestaje robić zieleń, a spod niej wychodzą żółte i pomarańczowe barwniki.':'Drzewo zrzuca liście, bo zimą nie miałoby wody, żeby je utrzymać.')})},

zebra(a){let st=true,land=0,tr=0;const nf=()=>({x:R01(),y:R01()*.3,tx:.35+R01()*.3,ty:.4+R01()*.2,s:0,tm:0,vx:0,vy:0});const F=[...Array(12)].map(nf);
 a.btn('Paski: są / nie ma',()=>{st=!st;land=0;tr=0;F.forEach(f=>Object.assign(f,nf()))});
 a.canvas(280,(g,W,H,s)=>{const gy=H*.86;sky(g,W,H,'#ffd59e','#fff1d6',gy);g.fillStyle='#c9a86a';g.fillRect(0,gy,W,H-gy);
  const cx=W/2,cy=H*.5,bw=Math.min(W*.22,140),bh=bw*.42;
  const body=()=>{g.beginPath();g.ellipse(cx,cy,bw,bh,0,0,TAU);g.moveTo(cx+bw*.7,cy-bh*.5);g.lineTo(cx+bw*1.15,cy-bh*1.9);g.lineTo(cx+bw*1.4,cy-bh*1.7);g.lineTo(cx+bw*1.05,cy);g.closePath();
   g.ellipse(cx+bw*1.35,cy-bh*1.75,bw*.25,bh*.33,.5,0,TAU);[-.7,-.4,.45,.75].forEach(k=>g.rect(cx+bw*k-6,cy+bh*.6,12,gy-cy-bh*.6))};
  body();g.fillStyle=st?'#fff':'#9a7b5a';g.fill();if(st){g.save();body();g.clip();for(let x=cx-bw*1.2;x<cx+bw*1.7;x+=16){g.beginPath();g.moveTo(x,cy-bh*2.4);g.quadraticCurveTo(x+10,cy,x-4,gy);g.lineWidth=7;g.strokeStyle='#111';g.stroke()}g.restore()}
  for(const f of F){if(f.s===0){const dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy);f.x+=dx/d*.22*s.dt+Math.sin(s.t*20+f.tx*9)*.002;f.y+=dy/d*.22*s.dt+Math.cos(s.t*17+f.ty*9)*.002;
    if(d<.02){tr++;if(st&&R01()<.75){f.s=2;f.vx=(R01()-.5)*.6;f.vy=-.3-R01()*.2;f.tm=1}else{f.s=1;f.tm=2;land++}}}
   else if(f.s===1){f.tm-=s.dt;if(f.tm<0){f.s=2;f.vx=(R01()-.5)*.5;f.vy=-.3;f.tm=1.2}}
   else{f.x+=f.vx*s.dt;f.y+=f.vy*s.dt;f.tm-=s.dt;if(f.tm<0)Object.assign(f,nf())}
   const x=f.x*W,y=f.y*H;C(g,x,y,3.5,'#222');if(f.s!==1){C(g,x-3,y-3,2.5,'rgba(255,255,255,.7)');C(g,x+3,y-3,2.5,'rgba(255,255,255,.7)')}}
  T(g,`Muchy wylądowały ${land} razy na ${tr} prób`,12,20,{a:'left',s:14,c:'#3a2a1a'});
  a.hint(st?'Muchy gubią się nad paskami i często odlatują, zanim usiądą.':'Bez pasków muchom dużo łatwiej wylądować. Porównaj liczby!')})},

miod(a){const n=a.slider('Liczba pszczół',1,120,12,1,v=>v+'');
 a.canvas(260,(g,W,H,s)=>{sky(g,W,H,'#fff3bf','#ffe08a');const sp=n.v/12,full=Math.floor(sp),part=sp-full,cnt=Math.ceil(sp),cols=Math.min(10,Math.max(cnt,1)),sw=Math.min(70,(W-30)/cols);
  for(let i=0;i<cnt;i++){const x=15+i%cols*sw+sw/2,y=H*.62+Math.floor(i/cols)*50,f=i<full?1:part;g.beginPath();g.ellipse(x,y,sw*.34,sw*.22,0,0,TAU);g.fillStyle='#d9d9e3';g.fill();
   g.save();g.beginPath();g.ellipse(x,y,sw*.3,sw*.18,0,0,TAU);g.clip();g.fillStyle='#f0a202';g.fillRect(x-sw*.3,y+sw*.18-sw*.36*f,sw*.6,sw*.36*f);g.restore();RR(g,x-2,y+sw*.2,4,26,'#b0b0bf',2)}
  for(let i=0;i<Math.min(n.v,40);i++){const x=W/2+Math.sin(s.t*(.7+i%5*.13)+i)*W*.42,y=H*.25+Math.sin(s.t*1.3+i*2)*H*.15;g.beginPath();g.ellipse(x,y,6,4,0,0,TAU);g.fillStyle='#ffc300';g.fill();Ln(g,[[x-1,y-4],[x-1,y+4]],'#222',2);C(g,x,y-5,3,'rgba(255,255,255,.8)')}
  T(g,`${n.v} pszczół przez całe życie robi ok. ${pl(sp.toFixed(1))} łyżeczki miodu`,W/2,22,{s:15,c:'#3a2a00'});
  a.hint('Przesuń suwak. Jedna pszczoła robi przez całe życie tylko ok. 1/12 łyżeczki miodu. Jeden słoik to praca kilkuset pszczół.')})},

wielkosc(a){const rows=[['Płetwal błękitny',30,'#1272c4'],['Autobus',12,'#f0a202'],['Tyranozaur',12,'#2b8a3e'],['Słoń afrykański',7,'#8a8d99'],['Człowiek',1.8,'#c2255c']];
 a.canvas(270,(g,W,H,s)=>{sky(g,W,H,'#dff3ff','#a8dcff');const pad=14,sc=(W-pad*2)/31,rh=(H-30)/rows.length;
  rows.forEach(([n,m,c],i)=>{const y=20+i*rh,w=m*sc,x=pad+(i===0?Math.sin(s.t)*3:0);if(i===0){g.beginPath();g.ellipse(x+w*.48,y+rh*.45,w*.48,rh*.26,0,0,TAU);g.moveTo(x+w*.9,y+rh*.45);g.lineTo(x+w+6,y+rh*.15);g.lineTo(x+w+6,y+rh*.75);g.fillStyle=c;g.fill()}
   else RR(g,x,y+rh*.25,Math.max(w,6),rh*.4,c,8);if(i===0)T(g,`${n}: ok. ${m} m`,x+w*.14,y+rh*.45,{a:'left',s:13,c:'#fff'});else T(g,`${n}: ok. ${pl(m)} m`,x+Math.max(w,6)+8,y+rh*.45,{a:'left',s:13,c:'#0b2a66'})});
  a.hint('Wszystko narysowane w tej samej skali. Płetwal jest długi jak dwa i pół autobusu, a ty zmieściłbyś się wzdłuż niego ok. 16 razy.')})},

/* ---------- CIAŁO ---------- */
sen(a){const hh=v=>`${Math.floor(v)%24}:${String(Math.round(v%1*60)).padStart(2,'0')}`;const b=a.slider('Kładę się spać o',19,23,20.5,.25,hh),w=a.slider('Wstaję o',6,8.5,7,.25,hh);
 a.canvas(220,(g,W,H,s)=>{const x0=16,x1=W-16,t2x=t=>L(x0,x1,(t-18)/16),y=H*.55,hrs=w.v+24-b.v,ok=hrs>=9&&hrs<=12;
  g.fillStyle='#141a4a';g.fillRect(0,0,W,H);RR(g,x0,y-14,x1-x0,28,'#2b3196',14);RR(g,t2x(b.v),y-14,t2x(w.v+24)-t2x(b.v),28,ok?'#51cf66':'#ffa94d',14);
  for(let t=18;t<=34;t+=2){T(g,(t%24)+':00',t2x(t),y+32,{s:12,c:'#aab0d0'})}
  C(g,t2x(b.v),y-36,9,'#f2efe4');C(g,t2x(b.v)+5,y-39,8,'#141a4a');C(g,t2x(w.v+24),y-36,9,'#ffd84a');
  const hm=Math.floor(hrs)+' godz.'+(hrs%1?' '+Math.round(hrs%1*60)+' min':'');T(g,'Śpisz '+hm,W/2,28,{s:22,c:ok?'#8ef0a0':'#ffc078'});
  a.hint(ok?'Super! Tyle snu potrzebuje dziecko w twoim wieku: od 9 do 12 godzin.':hrs<9?'Trochę za mało. Dzieci w twoim wieku potrzebują od 9 do 12 godzin snu.':'To bardzo dużo snu. Zwykle wystarcza od 9 do 12 godzin.')})},

gesia(a){const t=a.slider('Temperatura',-10,30,22,1,v=>v+'°C');let cur=0;
 a.canvas(250,(g,W,H,s)=>{const sy=H*.5,tg=t.v<12?1:0;cur+=(tg-cur)*Math.min(1,s.dt*3);sky(g,W,H,t.v<12?'#bfe3ff':'#ffe8cc','#fff',sy);
  const hx=[...Array(6)].map((_,i)=>W*(i+.5)/6),bump=x=>{let m=0;for(const h of hx)m=Math.max(m,Math.exp(-((x-h)**2)/(2*14*14)));return m};
  g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,sy-cur*9*bump(x));g.lineTo(W,H);g.fillStyle='#f3b99b';g.fill();g.fillStyle='#e8957a';g.fillRect(0,sy+30,W,H);
  for(const h of hx){const an=L(1.15,.12,cur),by=sy-cur*9;Ln(g,[[h,by+16],[h,by]],'#7a4d22',2.5);Ln(g,[[h,by],[h+Math.sin(an)*46,by-Math.cos(an)*46]],'#3a2a1a',2.5);Ln(g,[[h+6,by+22],[h+20,by+2+cur*6]],'#c2255c',3)}
  T(g,cur>.5?'Brr! Gęsia skórka':'Włoski leżą płasko',W/2,24,{s:18,c:'#1b1d2a'});T(g,'czerwone kreski to malutkie mięśnie',W/2,H-14,{s:12,c:'#5a1a2a'});
  a.hint('Przesuń temperaturę w dół. Mięśnie przy włoskach się kurczą, włoski stają, a skóra robi się wypukła.')})},

serce(a){const act=a.slider('Co robisz?',0,2,0,1,v=>['odpoczywam','spaceruję','biegam'][v]);const tp=[];let tb=0,ph=0,fl=0;const E=[];
 a.btn('Stuknij przy każdym uderzeniu pulsu',()=>{const n=performance.now();if(tp.length&&n-tp[tp.length-1]>2500)tp.length=0;tp.push(n);while(tp.length>8)tp.shift();if(tp.length>=4)tb=Math.round(60000*(tp.length-1)/(tp[tp.length-1]-tp[0]));fl=1});
 a.canvas(260,(g,W,H,s)=>{const bpm=[85,110,160][act.v];ph+=s.dt*bpm/60;const f=ph%1,beat=Math.exp(-f*9);g.fillStyle='#2a0f1c';g.fillRect(0,0,W,H);
  const hx=Math.min(W*.22,120),hy=H*.5,sz=Math.min(H*.32,80)*(1+.14*beat);heart(g,hx,hy,sz*1.15,'rgba(224,49,112,.25)');heart(g,hx,hy,sz,'#e03170');
  E.push(f<.04?-1:f<.08?.6:f<.12?-.15:0);const ew=W-hx*2-20;while(E.length>ew/2)E.shift();Ln(g,E.map((v,i)=>[hx*2+10+i*2,hy+v*H*.25]),'#ff8fab',2);
  T(g,bpm+' uderzeń na minutę',W-14,26,{a:'right',s:18});if(tb)T(g,'Twój puls: ok. '+tb,W-14,H-20,{a:'right',s:18,c:'#ffd84a'});
  if(fl>0){C(g,W-30,H-50,14*fl,`rgba(255,216,74,${fl})`);fl-=s.dt*3}
  a.hint('Połóż dwa palce na szyi lub na nadgarstku. Stukaj w przycisk przy każdym uderzeniu, a po 4 stuknięciach zobaczysz swój puls.')})},

zeby(a){let run=false,el=0;const Bc=[...Array(48)].map((_,i)=>({q:i%4,x:R01(),y:R01()}));
 const st=a.btn('Start',b=>{run=!run;b.textContent=run?'Pauza':'Start'});a.btn('Od nowa',()=>{el=0;run=false;st.textContent='Start'});
 a.canvas(270,(g,W,H,s)=>{if(run)el=Math.min(120,el+s.dt);g.fillStyle='#ffe3ee';g.fillRect(0,0,W,H);const cx=W/2,cy=H*.52,mw=Math.min(W*.36,190),q=Math.min(3,Math.floor(el/30));
  g.beginPath();g.ellipse(cx,cy,mw+18,H*.36,0,0,TAU);g.fillStyle='#c2255c';g.fill();g.beginPath();g.ellipse(cx,cy,mw,H*.26,0,0,TAU);g.fillStyle='#5a0f2a';g.fill();
  const qr=[[cx-mw,cy-H*.26],[cx,cy-H*.26],[cx,cy+4],[cx-mw,cy+4]],qw=mw,qh=H*.26-4;
  [0,1,2,3].forEach(k=>{const[x,y]=qr[k];const on=run||el>0?k===q&&el<120:false;for(let i=0;i<4;i++){RR(g,x+6+i*(qw-12)/4,k<2?y+4:y+qh-30,(qw-12)/4-4,26,on?'#fff':'#f4f1e8',6)}});
  for(const b of Bc){const done=el>=(b.q+1)*30||(b.q===q&&el-q*30>b.x*30);if(done)continue;const[x,y]=qr[b.q];C(g,x+10+b.x*(qw-20),(b.q<2?y+10:y+qh-24)+b.y*14,3.5,'#5ad86a')}
  const rem=Math.ceil(120-el);T(g,el>=120?'Gotowe! Lśniące zęby':`${Math.floor(rem/60)}:${String(rem%60).padStart(2,'0')}`,cx,24,{s:22,c:'#5a0f2a'});
  T(g,el>=120?'':['góra, lewa strona','góra, prawa strona','dół, prawa strona','dół, lewa strona'][q],cx,H-14,{s:14,c:'#5a0f2a'});
  a.hint('Włącz minutnik i myj razem z nim: po 30 sekund na każdą ćwiartkę. Zielone kropki to bakterie, które znikają.')})},

/* ---------- TECHNIKA ---------- */
samolot(a){const v=a.slider('Prędkość',0,320,140,5,x=>x+' km/h');let alt=0,gx=0;
 a.canvas(280,(g,W,H,s)=>{const gy=H*.8,lift=(v.v/250)**2;alt=lift>1?Math.min(H*.45,alt+(lift-1)*90*s.dt+20*s.dt):Math.max(0,alt-50*s.dt);gx=(gx+v.v*s.dt*.8)%80;
  sky(g,W,H,'#69b8ff','#d6efff',gy);g.fillStyle='#4a4f60';g.fillRect(0,gy,W,H-gy);for(let x=-gx;x<W;x+=80)RR(g,x,gy+(H-gy)/2-2,40,4,'#fff');
  const px=W*.42,py=gy-20-alt;g.save();g.translate(px,py);g.rotate(alt>0&&lift>1?-.12:0);RR(g,-60,-10,120,20,'#fff',10);g.beginPath();g.moveTo(-10,0);g.lineTo(18,0);g.lineTo(-4,22);g.lineTo(-24,22);g.fillStyle='#c9d1e0';g.fill();
  g.beginPath();g.moveTo(-58,-6);g.lineTo(-70,-30);g.lineTo(-52,-30);g.lineTo(-40,-6);g.fillStyle='#1272c4';g.fill();for(let i=0;i<6;i++)C(g,-30+i*12,-3,2.5,'#1272c4');g.restore();
  const la=60*Math.min(lift,1.6);Ln(g,[[px,py-12],[px,py-12-la]],'#2b8a3e',5);T(g,'siła nośna',px+8,py-14-la,{a:'left',s:13,c:'#1d3a1d',st:'rgba(255,255,255,.8)'});
  Ln(g,[[px+40,py+10],[px+40,py+10+50]],'#e03131',5);T(g,'ciężar',px+48,py+56,{a:'left',s:13,c:'#5a0f0f',st:'rgba(255,255,255,.8)'});
  a.hint(v.v<250?'Za wolno: skrzydła dają za mało siły nośnej (zielona strzałka krótsza niż czerwona).':'Siła nośna jest większa niż ciężar samolotu. Startujemy!')})},

prad(a){const w=a.slider('Siła wiatru',0,10,5,1,v=>v===0?'cisza':v+' na 10');let rot=0,ep=0;const S=[...Array(14)].map(()=>({x:R01(),y:R01()*.6}));
 a.canvas(280,(g,W,H,s)=>{const gy=H*.82,tx=W*.24,ty=H*.3,hx=W*.78,k=w.v/10;rot+=s.dt*w.v*.7;ep+=s.dt*k*.35;sky(g,W,H,'#69b8ff','#e0f4ff',gy);g.fillStyle='#6aa84f';g.fillRect(0,gy,W,H-gy);
  for(const p of S){p.x+=s.dt*k*.6;if(p.x>1)p.x=0;if(k>0)Ln(g,[[p.x*W,p.y*H],[p.x*W+20+30*k,p.y*H]],'rgba(255,255,255,.7)',2)}
  g.beginPath();g.moveTo(tx-6,gy);g.lineTo(tx-3,ty);g.lineTo(tx+3,ty);g.lineTo(tx+6,gy);g.fillStyle='#e9ecf3';g.fill();
  for(let i=0;i<3;i++){g.save();g.translate(tx,ty);g.rotate(rot+i*TAU/3);g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(12,-40,2,-H*.24);g.lineTo(-4,-4);g.fillStyle='#fff';g.fill();g.restore()}C(g,tx,ty,6,'#adb5bd');
  const cab=t=>[L(tx,hx,t),gy+8];Ln(g,[cab(0),cab(1)],'#333',3);for(let i=0;i<12;i++){const t=(i/12+ep)%1,[x,y]=cab(t);C(g,x,y,3,'#ffd84a')}
  RR(g,hx-34,gy-56,68,56,'#ffe8cc',4);g.beginPath();g.moveTo(hx-42,gy-54);g.lineTo(hx,gy-84);g.lineTo(hx+42,gy-54);g.fillStyle='#c4501b';g.fill();RR(g,hx-14,gy-44,28,24,`rgba(255,216,74,${.15+k*.85})`,3);
  if(k>.1)C(g,hx,gy-32,30*k,`rgba(255,216,74,${k*.3})`);
  a.hint(w.v===0?'Brak wiatru: śmigło stoi, prąd nie płynie i w domu jest ciemno.':'Wiatr kręci śmigłem, a generator w środku zamienia ruch w prąd. Żółte kropki płyną kablem do domu i zapalają światło.')})},

internet(a){const N=[[.07,.5],[.3,.2],[.3,.8],[.5,.12],[.5,.5],[.5,.88],[.7,.2],[.7,.8],[.93,.5]],Ed=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[4,7],[5,7],[6,8],[7,8]],PC=['#ffd84a','#69b8ff','#69b8ff','#2b8a3e','#e03131','#2b8a3e'];let Pk=[],got=[];
 const send=()=>{got=[];Pk=PC.map((c,i)=>({i,c,path:[0,1+Math.floor(R01()*2),3+Math.floor(R01()*3),6+Math.floor(R01()*2),8],t:-i*.35,sp:.5+R01()*.4}));Pk.forEach(p=>{p.path[2]=p.path[1]===1?3+Math.floor(R01()*2):4+Math.floor(R01()*2);p.path[3]=p.path[2]===3?6:p.path[2]===5?7:6+Math.floor(R01()*2)})};
 a.btn('Wyślij zdjęcie',send);send();
 a.canvas(280,(g,W,H,s)=>{g.fillStyle='#10163f';g.fillRect(0,0,W,H);const P=([x,y])=>[x*W,y*(H-40)+10];for(const[i,j]of Ed)Ln(g,[P(N[i]),P(N[j])],'rgba(255,255,255,.22)',2);
  N.forEach((n,i)=>{const[x,y]=P(n);if(i&&i<8)C(g,x,y,8,'#5a6090')});
  const pic=(x,y,sz,show)=>{for(let k=0;k<6;k++)RR(g,x+(k%3)*sz/3,y+Math.floor(k/3)*sz/3,sz/3-2,sz/3-2,show(k)?PC[k]:'rgba(255,255,255,.12)',3)};
  const[ax,ay]=P(N[0]),[bx,by]=P(N[8]),sz=Math.min(54,W*.09);pic(ax-sz/2,ay-sz/3,sz,()=>true);pic(bx-sz/2,by-sz/3,sz,k=>got.includes(k));
  for(const p of Pk){if(p.done)continue;p.t+=s.dt*p.sp;if(p.t<0)continue;const seg=Math.floor(p.t),f=p.t-seg;if(seg>=4){p.done=true;got.push(p.i);continue}const[x1,y1]=P(N[p.path[seg]]),[x2,y2]=P(N[p.path[seg+1]]);RR(g,L(x1,x2,f)-7,L(y1,y2,f)-7,14,14,p.c,3)}
  T(g,'Twój komputer',ax+4,H-14,{a:'left',s:12,c:'#aab0d0'});T(g,'Komputer babci',bx-4,H-14,{a:'right',s:12,c:'#aab0d0'});
  a.hint(got.length===6?'Wszystkie paczki dotarły i zdjęcie złożyło się w całość, choć każda jechała inną drogą!':'Zdjęcie zostało pocięte na 6 paczek. Każda jedzie inną drogą przez inne komputery.')})},

magnes(a){let fl=false,x=.62,vx=0;a.btn('Obróć prawy magnes',()=>{fl=!fl;if(!fl)vx=0});
 a.canvas(220,(g,W,H,s)=>{g.fillStyle='#f4f6fb';g.fillRect(0,0,W,H);const len=.26,lx=.06,gap=x-(lx+len),att=!fl;let f=(att?-1:1)*.004/((gap+.03)**2);f=cl(f,-3,3);vx=(vx+f*s.dt)*.92;x+=vx*s.dt;
  if(x<lx+len){x=lx+len;vx=0}if(x>.98-len){x=.98-len;vx=0};const y=H/2-22,h=44;
  const mag=(x0,left,right)=>{RR(g,x0*W,y,len*W/2,h,left==='N'?'#e03131':'#1c7ed6',6);RR(g,(x0+len/2)*W,y,len*W/2,h,right==='N'?'#e03131':'#1c7ed6',6);T(g,left,(x0+len/4)*W,H/2,{s:20});T(g,right,(x0+len*.75)*W,H/2,{s:20})};
  mag(lx,'N','S');mag(x,fl?'S':'N',fl?'N':'S');T(g,att?(gap<.005?'Przyciągnęły się!':'Przyciągają się…'):'Odpychają się!',W/2,30,{s:18,c:att?'#2b8a3e':'#c2255c'});
  a.hint(att?'Różne bieguny (S i N) przyciągają się. Obróć prawy magnes, żeby zobaczyć, co zrobią takie same bieguny.':'Takie same bieguny (S i S) odpychają się. Obróć magnes z powrotem.')})},

statek(a){let ship=true,y=0;const ld=a.slider('Ładunek na statku',0,10,3,1,v=>v+' t');a.btn('Statek / bryła żelaza',()=>{ship=!ship;y=0});
 a.canvas(290,(g,W,H,s)=>{const wy=H*.4,bot=H-14;g.fillStyle='#e6f3ff';g.fillRect(0,0,W,H);g.fillStyle='#4aa3ff';g.fillRect(0,wy,W,H-wy);g.fillStyle='#c9a86a';g.fillRect(0,bot,W,14);
  const mass=4+ld.v,cx=W/2;let tgt,sank=false;
  if(ship){const hw=Math.min(W*.4,240),hh=70,dr=mass/12*hh;sank=dr>hh;tgt=sank?bot-hh-wy:dr;y+=(tgt-y)*Math.min(1,s.dt*2);const top=wy+y-hh;
   g.beginPath();g.moveTo(cx-hw/2,top);g.lineTo(cx+hw/2,top);g.lineTo(cx+hw/2-24,top+hh);g.lineTo(cx-hw/2+24,top+hh);g.fillStyle='#4a4f60';g.fill();
   for(let i=0;i<ld.v;i++)RR(g,cx-hw/2+14+(i%5)*((hw-28)/5),top-18-Math.floor(i/5)*18,(hw-28)/5-4,16,['#e03131','#f0a202','#2b8a3e','#1c7ed6'][i%4],2)}
  else{const bs=30;tgt=bot-bs-wy+bs;y+=(tgt-y)*Math.min(1,s.dt*1.5);RR(g,cx-bs/2,Math.min(wy+y-bs,bot-bs),bs,bs,'#4a4f60',3);sank=true}
  g.fillStyle='rgba(74,163,255,.45)';g.fillRect(0,wy,W,H-wy-14);
  T(g,ship?(sank?'Za ciężko! Statek zatonął':'Statek pływa: wypycha tyle wody, ile waży'):'Ta sama ilość żelaza w bryle: tonie!',W/2,22,{s:15,c:'#0b2a66'});
  a.hint(ship?'Pusty w środku statek rozpycha dużo wody, a woda wypycha go do góry. Dokładaj ładunek: przy 9 tonach statek się zanurzy za głęboko.':'Bryła jest mała i rozpycha mało wody, więc woda nie da rady jej utrzymać.')})},

gps(a){const S=[[.14,.1],[.5,.05],[.86,.12]];let ph=[.42,.68],t=0;
 const c=a.canvas(300,(g,W,H,s)=>{t+=s.dt;g.fillStyle='#d8efd0';g.fillRect(0,0,W,H);Ln(g,[[0,H*.75],[W,H*.55]],'#fff',10);Ln(g,[[W*.3,H],[W*.55,H*.2]],'#fff',8);
  const px=ph[0]*W,py=ph[1]*H,f=cl(t/1.6,0,1);S.forEach(([sx,sy],i)=>{const x=sx*W,y=sy*H,r=Math.hypot(px-x,py-y)*f;g.beginPath();g.arc(x,y,r,0,TAU);g.strokeStyle=['#e03131','#1c7ed6','#f0a202'][i];g.lineWidth=2;g.stroke();
   RR(g,x-14,y-5,28,10,'#4a4f60',2);RR(g,x-30,y-4,12,8,'#1c7ed6',1);RR(g,x+18,y-4,12,8,'#1c7ed6',1)});
  RR(g,px-8,py-14,16,28,'#1b1d2a',4);RR(g,px-6,py-11,12,19,'#69b8ff',2);if(f>=1){T(g,'Tu jesteś!',px,py-26,{s:15,c:'#1b1d2a',st:'#fff'})}
  a.hint('Kliknij gdzieś na mapie, żeby przenieść telefon. Każdy satelita mówi: „jesteś tak daleko ode mnie”. Telefon jest tam, gdzie przecinają się wszystkie trzy okręgi.')});
 c.addEventListener('pointerdown',e=>{const[x,y,W,H]=a.pt(e);ph=[x/W,cl(y/H,.3,.95)];t=0})},

zarowka(a){let led=false;const P=[];a.btn('Zwykła żarówka / LED',()=>{led=!led;P.length=0});
 a.canvas(260,(g,W,H,s)=>{g.fillStyle='#1b1d2a';g.fillRect(0,0,W,H);const cx=W/2,cy=H*.45,pl_=led?.4:.05;
  if(R01()<s.dt*60){const li=R01()<pl_,q=R01()*TAU;P.push({x:cx,y:cy,li,vx:Math.cos(q)*(li?150:40),vy:li?Math.sin(q)*150:-40-R01()*30,ph:R01()*TAU})}
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx*s.dt+(p.li?0:Math.sin(s.t*6+p.ph)*.8);p.y+=p.vy*s.dt;if(p.y<-5||p.x<-5||p.x>W+5||p.y>H+5){P.splice(i,1);continue}C(g,p.x,p.y,p.li?2.8:3,p.li?'#ffe45a':'rgba(255,90,60,.8)')}
  C(g,cx,cy,30,led?'#fff9db':'#ffd8a8');RR(g,cx-12,cy+26,24,22,'#868e96',4);
  if(!led)Ln(g,[[cx-8,cy+8],[cx-4,cy-6],[cx,cy+6],[cx+4,cy-6],[cx+8,cy+8]],'#e8590c',2);else RR(g,cx-8,cy-4,16,8,'#ffd43b',2);
  const bw=Math.min(W*.4,220);RR(g,14,H-38,bw,12,'rgba(255,90,60,.8)',6);RR(g,14,H-38,bw*pl_,12,'#ffe45a',6);
  T(g,led?'światło ok. 40%, ciepło ok. 60%':'światło ok. 5%, ciepło ok. 95%',14,H-14,{a:'left',s:13});T(g,led?'LED':'zwykła żarówka',W-14,22,{a:'right',s:16,c:'#ffd84a'});
  a.hint(led?'LED zamienia dużo więcej prądu w światło (żółte kropki), dlatego mniej się grzeje i zużywa mniej prądu.':'Zwykła żarówka większość prądu zamienia w ciepło (czerwone kropki), a tylko mało w światło.')})},

echo(a){const d=a.slider('Odległość do skały',20,340,170,10,v=>v+' m');let t0=-1,heard=0;a.btn('Krzyknij „Hej!”',()=>{t0=0;heard=0});
 a.canvas(250,(g,W,H,s)=>{const gy=H*.8,kx=40,cx=kx+(W-100)*(d.v/340)+20,sc=(cx-kx)/d.v;sky(g,W,H,'#9fd2ff','#e6f3ff',gy);g.fillStyle='#6aa84f';g.fillRect(0,gy,W,H-gy);
  g.beginPath();g.moveTo(cx,gy);g.lineTo(cx+6,H*.2);g.lineTo(W,H*.12);g.lineTo(W,gy);g.fillStyle='#868e96';g.fill();
  C(g,kx,gy-34,7,'#f1c27d');RR(g,kx-6,gy-27,12,20,'#f0a202',4);RR(g,kx-5,gy-8,4,8,'#333');RR(g,kx+1,gy-8,4,8,'#333');
  const tot=2*d.v/343;if(t0>=0){t0+=s.dt/3;const m=t0*343;let x,dir;if(m<d.v){x=kx+m*sc;dir=1}else{x=cx-(m-d.v)*sc;dir=-1}
   g.beginPath();g.arc(x-dir*20,gy-30,26,-.6,.6);if(dir<0){g.beginPath();g.arc(x+20,gy-30,26,PI-.6,PI+.6)}g.strokeStyle='#1c7ed6';g.lineWidth=3;g.stroke();if(m>=2*d.v){t0=-1;heard=2}}
  T(g,'Hej!',kx+14,gy-58,{a:'left',s:14,c:'#1b1d2a'});if(heard>0){T(g,'…hej!',kx+14,gy-80,{a:'left',s:18,c:'#1c7ed6'});heard-=s.dt*.5}
  T(g,'Echo wraca po '+pl(tot.toFixed(2))+' s',W/2,22,{s:16,c:'#0b2a66'});
  a.hint('Fala dźwięku leci do skały, odbija się i wraca (na filmie trzy razy wolniej). Gdy skała jest bliżej niż ok. 17 m, echo zlewa się z twoim głosem.')})},

/* ---------- ŚWIAT ---------- */
dino(a){const ty=a.slider('Cofnij czas',0,250,66,1,v=>v===0?'dziś':v+' mln lat temu');
 const ER=[[252,201,'trias','#f4a261'],[201,145,'jura','#52b788'],[145,66,'kreda','#2a9d8f'],[66,0,'po dinozaurach','#8d99ae']],EV=[[230,'pierwsze dinozaury'],[150,'stegozaur'],[68,'tyranozaur'],[66,'planetoida!']];
 a.canvas(270,(g,W,H,s)=>{const p=22,X=v=>p+(1-v/252)*(W-2*p),y=H*.68,v=ty.v;sky(g,W,H,v===66?'#ff9f6b':'#bfe3ff','#fff6e0');
  ER.forEach(([a1,b1,n,c])=>{RR(g,X(a1),y,X(b1)-X(a1),22,c);T(g,n,(X(a1)+X(b1))/2,y+11,{s:12,c:'#1b1d2a'})});
  EV.forEach(([m,n],i)=>{Ln(g,[[X(m),y],[X(m),y-12]],'#1b1d2a',2);T(g,n,X(m),y-20-(i%2)*14,{s:11,c:'#1b1d2a'})});
  RR(g,X(.3)-1,y-4,3,30,'#e03131');T(g,'ludzie',X(0)-2,y+36,{a:'right',s:11,c:'#e03131'});
  const mx=X(v);g.beginPath();g.moveTo(mx,y+24);g.lineTo(mx-8,y+38);g.lineTo(mx+8,y+38);g.fillStyle='#1b1d2a';g.fill();
  const dz=v>66&&v<=230,gx=W/2,gy=H*.42,bob=Math.sin(s.t*2)*2;
  if(dz){g.fillStyle='#2b8a3e';g.beginPath();g.ellipse(gx,gy+bob,46,22,0,0,TAU);g.fill();Ln(g,[[gx+30,gy-6+bob],[gx+62,gy-50+bob]],'#2b8a3e',12);C(g,gx+66,gy-54+bob,10,'#2b8a3e');Ln(g,[[gx-40,gy+bob],[gx-90,gy+14]],'#2b8a3e',10);[-24,-8,12,28].forEach(k=>RR(g,gx+k-5,gy+12+bob,10,24,'#237032',3))}
  else if(v===66){C(g,gx+60,gy-40,16,'#6b4f3a');Ln(g,[[gx+60,gy-40],[gx+120,gy-90]],'rgba(255,140,40,.7)',14)}
  else if(v>230){T(g,'jeszcze nie ma dinozaurów',gx,gy,{s:16,c:'#1b1d2a'})}
  else{C(g,gx,gy+bob,16,'#8a5a2b');C(g,gx+16,gy-8+bob,9,'#8a5a2b');C(g,gx+40,gy-24,8,'#1c7ed6');g.beginPath();g.moveTo(gx+46,gy-24);g.lineTo(gx+56,gy-22);g.lineTo(gx+46,gy-20);g.fillStyle='#f0a202';g.fill()}
  a.hint(v>230?'Ponad 230 milionów lat temu dinozaurów jeszcze nie było.':v>66?'Czasy dinozaurów! Trwały ponad 160 milionów lat.':v===66?'66 milionów lat temu w Ziemię uderzyła wielka planetoida i duże dinozaury wymarły.':v>0?'Po dinozaurach rządzą ssaki, a ptaki, potomkowie dinozaurów, latają dalej.':'Dziś. Ludzie żyją na Ziemi dopiero od ok. 300 tysięcy lat: na tej osi to cieniutka czerwona kreska na samym końcu.')})},

jezyki(a){const Wd=[['po polsku','Dzień dobry'],['po czesku','Dobrý den'],['po ukraińsku','Добрий день'],['po angielsku','Good morning'],['po niemiecku','Guten Tag'],['po francusku','Bonjour'],['po hiszpańsku','Buenos días'],['po włosku','Buongiorno'],['po japońsku','こんにちは'],['po chińsku','你好'],['po arabsku','مرحبا'],['w języku hindi','नमस्ते'],['w języku suahili','Habari']];let i=0,t=0;
 a.btn('Następny język',()=>{i=(i+1)%Wd.length;t=0});
 a.canvas(200,(g,W,H,s)=>{t+=s.dt;if(t>3.5){i=(i+1)%Wd.length;t=0}sky(g,W,H,'#c4501b','#e8743f');const sc=Math.min(1,t*4);g.save();g.translate(W/2,H*.45);g.scale(sc,sc);T(g,Wd[i][1],0,0,{s:Math.min(48,W/9)});g.restore();
  T(g,Wd[i][0],W/2,H*.75,{s:16,c:'#ffe5d8'});T(g,(i+1)+' z '+Wd.length,W-12,H-14,{a:'right',s:12,c:'#ffe5d8'});
  a.hint('Tak brzmi powitanie w różnych językach świata. Niektóre języki mają zupełnie inne litery!')})},

miliard(a){let n=0,sp=1;['1 na sekundę','1000 na sekundę','milion na sekundę'].forEach((l,k)=>a.btn(l,()=>sp=[1,1e3,1e6][k]));a.btn('Od zera',()=>n=0);
 a.canvas(200,(g,W,H,s)=>{n=Math.min(1e9,n+s.dt*sp);g.fillStyle='#2a1a12';g.fillRect(0,0,W,H);T(g,Math.floor(n).toLocaleString('pl-PL'),W/2,H*.32,{s:Math.min(44,W/11),c:'#ffd84a'});
  RR(g,20,H*.55,W-40,14,'rgba(255,255,255,.15)',7);RR(g,20,H*.55,Math.max(4,(W-40)*n/1e9),14,'#ffd84a',7);
  const left=(1e9-n)/sp,yr=left/31557600,txt=yr>=1?`ok. ${pl(yr.toFixed(1))} lat`:left>=86400?`ok. ${Math.round(left/86400)} dni`:left>=3600?`ok. ${Math.round(left/3600)} godz.`:`${Math.ceil(left)} s`;
  T(g,n>=1e9?'Miliard! Udało się.':'Do miliarda zostało: '+txt,W/2,H*.8,{s:16});
  a.hint('Licząc 1 liczbę na sekundę, bez spania i jedzenia, dojdziesz do miliarda po ok. 31 latach i 8 miesiącach. A ludzi na Ziemi jest ponad 8 miliardów!')})}
};
const MAP={1:'niebo',2:'ksiezyc',3:'mruganie',4:'dzien',5:'pory',6:'slonce',7:'iss',9:'dziura',10:'okragle',11:'deszcz',12:'tecza',13:'burza',14:'sol',15:'wulkan',16:'trzesienie',17:'wiatr',18:'snieg',19:'zima',21:'foto',22:'jesien',28:'zebra',29:'miod',30:'wielkosc',32:'sen',35:'gesia',36:'serce',37:'zeby',41:'samolot',42:'prad',43:'internet',44:'magnes',45:'statek',47:'gps',48:'zarowka',49:'echo',51:'dino',53:'jezyki',59:'miliard'};
return{MAP,mount(box,id){try{V[id](api(box))}catch(e){console.error(e);box.textContent='Nie udało się uruchomić animacji.'}}};
})();
