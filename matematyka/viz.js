/* Interaktywne obrazki i gry do książki o matematyce. Każda funkcja dostaje api: canvas(), slider(), btn(), hint(). */
window.VIZ=(()=>{
const TAU=Math.PI*2,PI=Math.PI,L=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>v<a?a:v>b?b:v,R01=Math.random;
const mix=(a,b,t)=>`rgb(${a.map((x,i)=>Math.round(L(x,b[i],cl(t,0,1)))).join(',')})`;
const C=(g,x,y,r,f)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fillStyle=f;g.fill()};
const T=(g,s,x,y,o={})=>{let fs=o.s||15;const F=()=>`${o.w||800} ${fs}px Nunito,system-ui,sans-serif`;g.font=F();const cw=g.canvas.width/(g.getTransform().a||1),al=o.a||'center',room=(al==='center'?2*Math.min(x,cw-x):al==='left'?cw-x:x)-6,tw=g.measureText(s).width;if(tw>room&&room>30){fs=Math.max(8,fs*room/tw);g.font=F()}g.textAlign=o.a||'center';g.textBaseline=o.b||'middle';if(o.st){g.lineWidth=4;g.strokeStyle=o.st;g.strokeText(s,x,y)}g.fillStyle=o.c||'#fff';g.fillText(s,x,y)};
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
 const a={box,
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


const tap=(a,fn)=>a.c.addEventListener('pointerdown',e=>{const[x,y,W,H]=a.pt(e);fn(x,y,W,H,e)});
const inPoly=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const poly=(g,P,f,s,w)=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||2;g.stroke()}};
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const BG='#fdfbf4',INK='#1b1d2a';
const bg=(g,W,H,c=BG)=>{g.fillStyle=c;g.fillRect(0,0,W,H)};
const V={
/* ---------- LICZBY ---------- */
bloki(a){const n=a.slider('Liczba',0,999,347,1,v=>v);
 a.canvas(270,(g,W,H)=>{bg(g,W,H);const v=Math.round(n.v),h=Math.floor(v/100),d=Math.floor(v/10)%10,j=v%10,u=Math.max(2,Math.min((W-40)/70,(H-70)/21.5)),y0=40;
  let x=16;for(let i=0;i<h;i++){const cx=x+(i%5)*10.6*u,cy=y0+Math.floor(i/5)*10.6*u;RR(g,cx,cy,10*u,10*u,'#1c5fb8',3);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;for(let k=1;k<10;k++){Ln(g,[[cx+k*u,cy],[cx+k*u,cy+10*u]],'rgba(255,255,255,.35)',1);Ln(g,[[cx,cy+k*u],[cx+10*u,cy+k*u]],'rgba(255,255,255,.35)',1)}}
  x+=Math.min(h,5)*10.6*u+(h?8:0);for(let i=0;i<d;i++){RR(g,x+i*1.4*u,y0,u,10*u,'#2b8a3e',2);for(let k=1;k<10;k++)Ln(g,[[x+i*1.4*u,y0+k*u],[x+i*1.4*u+u,y0+k*u]],'rgba(255,255,255,.4)',1)}
  x+=d*1.4*u+(d?8:0);for(let i=0;i<j;i++)RR(g,x+(i%3)*1.4*u,y0+Math.floor(i/3)*1.4*u,u,u,'#e8590c',2);
  T(g,`${h} setek, ${d} dziesiątek, ${j} jedności`,W/2,18,{s:16,c:INK});T(g,`${h}·100 + ${d}·10 + ${j} = ${v}`,W/2,H-16,{s:16,c:'#1c5fb8'});
  a.hint('Niebieskie kwadraty to setki (po 100 kosteczek), zielone słupki to dziesiątki, a pomarańczowe kostki to jedności.')})},

rzymskie(a){const R=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
 const n=a.slider('Liczba',1,2100,2026,1,v=>v);
 a.canvas(240,(g,W,H)=>{bg(g,W,H,'#f3efe2');let v=n.v;const parts=[];for(const[k,s]of R)while(v>=k){parts.push([k,s]);v-=k}
  const rom=parts.map(p=>p[1]).join('');T(g,rom,W/2,H*.32,{s:Math.min(60,W/Math.max(4,rom.length*.75)),c:'#8a1c1c',w:800});
  const bw=Math.min(70,(W-20)/parts.length);parts.forEach(([k,s],i)=>{const x=W/2+(i-(parts.length-1)/2)*bw;RR(g,x-bw/2+3,H*.58,bw-6,58,'#fff',8);T(g,s,x,H*.58+20,{s:18,c:'#8a1c1c'});T(g,String(k),x,H*.58+43,{s:Math.min(14,bw/3.2),c:INK})});
  a.hint('I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Pod każdym kawałkiem widać, ile jest wart. Gdy mniejszy znak stoi przed większym, odejmujemy.')})},

pary(a){const n=a.slider('Ile kulek',1,20,7,1,v=>v);
 a.canvas(220,(g,W,H,s)=>{bg(g,W,H);const v=n.v,pr=Math.floor(v/2),odd=v%2,cols=Math.ceil(v/2),sp=Math.min(44,(W-40)/Math.max(cols,1)),x0=W/2-(cols-1)*sp/2;
  for(let i=0;i<pr;i++){const x=x0+i*sp;RR(g,x-sp*.4,H*.3-6,sp*.8,H*.34+12,'#e7f5ff',10);C(g,x,H*.3+8,sp*.32,'#1c5fb8');C(g,x,H*.6,sp*.32,'#1c5fb8')}
  if(odd){const x=x0+pr*sp;C(g,x,H*.3+8+Math.sin(s.t*5)*4,sp*.32,'#e03131')}
  T(g,odd?`${v} jest nieparzysta: jedna kulka nie ma pary`:`${v} jest parzysta: każda kulka ma parę`,W/2,H-18,{s:16,c:odd?'#c92a2a':'#2b8a3e'});
  a.hint('Przesuń suwak i ułóż kulki w pary. Jeśli jedna zostaje sama, liczba jest nieparzysta.')})},

zera(a){let z=0;const N={0:'jeden',3:'tysiąc',6:'milion',9:'miliard',12:'bilion',15:'biliard',18:'trylion',21:'tryliard',24:'kwadrylion'};
 a.btn('Dopisz zero',()=>{if(z<24)z++});a.btn('Od nowa',()=>z=0);
 a.canvas(220,(g,W,H)=>{bg(g,W,H,'#13306a');const num='1'+'0'.repeat(z),GP={3:'tysięcy',6:'milionów',9:'miliardów',12:'bilionów',15:'biliardów',18:'trylionów',21:'tryliardów',24:'kwadrylionów'},name=z===1?'dziesięć':z===2?'sto':z%3===0?N[z]:(z%3===1?'dziesięć ':'sto ')+GP[z-z%3];
  const f=fmt(num);T(g,f,W/2,H*.4,{s:Math.min(52,W*1.6/f.length),c:'#ffd84a'});T(g,name,W/2,H*.68,{s:22});T(g,`zer: ${z}`,W/2,H-18,{s:14,c:'#a5d8ff'});
  a.hint('Każde zero na końcu sprawia, że liczba jest 10 razy większa. Co trzy zera liczba dostaje nową nazwę.')})},

sito(a){const st=Array(101).fill(0);let q=[],done={};const run=p=>{if(done[p])return;done[p]=1;for(let k=p*2;k<=100;k+=p)q.push([k,p])};
 [2,3,5,7].forEach(p=>a.btn('Skreśl wielokrotności '+p,()=>run(p)));a.btn('Od nowa',()=>{st.fill(0);q=[];done={}});
 const col={2:'#ffc9c9',3:'#ffe8cc',5:'#d3f9d8',7:'#d0ebff'};let acc=0;
 a.canvas(330,(g,W,H,s)=>{acc+=s.dt;while(acc>.03&&q.length){acc-=.03;const[k,p]=q.shift();if(!st[k])st[k]=p}if(!q.length)acc=0;bg(g,W,H);
  const cw=Math.min((W-20)/10,(H-30)/10),x0=(W-cw*10)/2,all=done[2]&&done[3]&&done[5]&&done[7]&&!q.length;
  for(let i=1;i<=100;i++){const x=x0+((i-1)%10)*cw,y=4+Math.floor((i-1)/10)*cw,p=st[i],pr=all&&i>1&&!p;RR(g,x+2,y+2,cw-4,cw-4,i===1?'#e9ecef':p?col[p]:pr?'#1c5fb8':'#fff',6);
   T(g,String(i),x+cw/2,y+cw/2,{s:Math.min(15,cw*.4),c:pr?'#fff':p?'#868e96':INK});if(p)Ln(g,[[x+6,y+cw-6],[x+cw-6,y+6]],'#868e96',1.5)}
  T(g,all?'Zostały same liczby pierwsze! Jest ich 25.':'Skreślaj po kolei wielokrotności 2, 3, 5 i 7',W/2,H-12,{s:14,c:INK});
  a.hint('To sito Eratostenesa, sposób na liczby pierwsze sprzed ponad 2000 lat. Liczba 1 nie jest pierwsza, dlatego jest szara.')})},

krokodyl(a){let A,B,ans=null,pts=0,cnt=0,tm=0;const nw=()=>{A=10+Math.floor(R01()*990);B=R01()<.15?A:Math.max(1,A+Math.floor((R01()-.5)*(R01()<.5?40:400)));ans=null};nw();
 const go=k=>{if(ans)return;const ok=(k==='<'&&A<B)||(k==='>'&&A>B)||(k==='='&&A===B);ans={k,ok};cnt++;if(ok)pts++;tm=1.6};
 ['<','=','>'].forEach(k=>a.btn('  '+k+'  ',()=>go(k)));
 a.canvas(240,(g,W,H,s)=>{if(ans){tm-=s.dt;if(tm<=0)nw()}bg(g,W,H,'#e6fcf5');T(g,fmt(A),W*.2,H*.45,{s:40,c:INK});T(g,fmt(B),W*.8,H*.45,{s:40,c:INK});
  const cx=W/2,cy=H*.45,dir=A>B?-1:A<B?1:0,open=ans?.5:.12+Math.sin(s.t*3)*.05,sh=ans?dir:0;
  g.save();g.translate(cx,cy);if(sh<0)g.scale(-1,1);
  if(ans&&dir===0){RR(g,-40,-6,80,12,'#2b8a3e',6);T(g,'=',0,-30,{s:30,c:'#2b8a3e'})}else{const op=open*60;g.beginPath();g.moveTo(-30,0);g.lineTo(40,-op);g.lineTo(40,-op+12);g.lineTo(-14,0);g.lineTo(40,op-12);g.lineTo(40,op);g.closePath();g.fillStyle='#2b8a3e';g.fill();C(g,-6,-op*.45-6,5,'#fff');C(g,-5,-op*.45-6,2.5,INK);
   for(let k=0;k<4;k++){g.beginPath();g.moveTo(4+k*9,-op*(.25+k*.2)+2);g.lineTo(8+k*9,-op*(.25+k*.2)+10);g.lineTo(12+k*9,-op*(.25+k*.2)+2);g.fillStyle='#fff';g.fill()}}
  g.restore();
  if(ans)T(g,ans.ok?'Brawo! '+fmt(A)+' '+(A<B?'<':A>B?'>':'=')+' '+fmt(B):'Ups! Krokodyl otwiera paszczę do większej liczby',W/2,H-40,{s:16,c:ans.ok?'#2b8a3e':'#c92a2a'});
  T(g,`Punkty: ${pts} z ${cnt}`,W/2,H-14,{s:13,c:'#5a5e72'});
  a.hint('Krokodyl jest głodny i zawsze otwiera paszczę w stronę większej liczby. Wybierz znak: <, = albo >.')})},

os(a){const st=a.slider('Start',0,10,2,1,v=>v),sk=a.slider('Długość skoku',1,6,3,1,v=>v),n=a.slider('Liczba skoków',1,6,4,1,v=>v);let t=0,key='';
 a.canvas(240,(g,W,H,s)=>{const k=st.v+'|'+sk.v+'|'+n.v;if(k!==key){key=k;t=0}t+=s.dt*1.4;bg(g,W,H,'#e7f5ff');const mx=46,x0=16,X=v=>x0+v*(W-2*x0)/mx,y=H*.7;
  Ln(g,[[x0,y],[W-x0,y]],INK,2);for(let i=0;i<=mx;i++){Ln(g,[[X(i),y-(i%5?4:8)],[X(i),y+(i%5?4:8)]],INK,1.5);if(i%5===0||W>700)T(g,String(i),X(i),y+20,{s:i%5?10:12,c:INK})}
  const jn=Math.min(n.v,Math.floor(t)),f=Math.min(1,t-jn);for(let i=0;i<Math.min(n.v,Math.ceil(t));i++){const a1=X(st.v+i*sk.v),a2=X(st.v+(i+1)*sk.v),ff=i<jn?1:f;g.beginPath();g.moveTo(a1,y);for(let q=0;q<=20*ff;q++){const u=q/20;g.lineTo(L(a1,a2,u),y-Math.sin(u*PI)*40)}g.strokeStyle='#e8590c';g.lineWidth=2.5;g.stroke()}
  const cur=jn>=n.v?st.v+n.v*sk.v:st.v+jn*sk.v+f*sk.v,fx=X(cur),fy=jn>=n.v?y:y-Math.sin(f*PI)*40;C(g,fx,fy-10,10,'#2b8a3e');C(g,fx-4,fy-18,3.5,'#fff');C(g,fx+4,fy-18,3.5,'#fff');
  T(g,`${st.v} + ${n.v} · ${sk.v} = ${st.v+n.v*sk.v}`,W/2,26,{s:20,c:'#1c5fb8'});
  a.hint('Żabka startuje z wybranej liczby i skacze w prawo. Kilka takich samych skoków to mnożenie!')})},

/* ---------- DODAWANIE ---------- */
ramka(a){const A=a.slider('Pierwsza liczba',1,9,8,1,v=>v),B=a.slider('Druga liczba',1,9,5,1,v=>v);let t=0,key='';
 a.canvas(230,(g,W,H,s)=>{const k=A.v+'|'+B.v;if(k!==key){key=k;t=0}t+=s.dt*6;bg(g,W,H);const cw=Math.min(44,(W-60)/10),fw=cw*5,x1=W/2-fw-12,x2=W/2+12,y=48;
  const fr=(x)=>{for(let r=0;r<2;r++)for(let c=0;c<5;c++){g.strokeStyle='#adb5bd';g.lineWidth=2;g.strokeRect(x+c*cw,y+r*cw,cw,cw)}};fr(x1);fr(x2);
  const tot=A.v+B.v,sh=Math.min(tot,Math.floor(t));for(let i=0;i<sh;i++){const fx=i<10?x1:x2,j=i%10;C(g,fx+(j%5)*cw+cw/2,y+Math.floor(j/5)*cw+cw/2,cw*.36,i<A.v?'#e8590c':'#1c5fb8')}
  const need=10-A.v,r=tot-10;T(g,`${A.v} + ${B.v} = ${A.v} + ${Math.min(need,B.v)}${r>0?' + '+r:''} = ${tot}`,W/2,y+cw*2+40,{s:20,c:INK});
  if(r>0)T(g,`najpierw do 10, potem jeszcze ${r}`,W/2,y+cw*2+70,{s:14,c:'#5a5e72'});
  a.hint('Pomarańczowe kropki to pierwsza liczba, niebieskie druga. Niebieskie najpierw dopełniają ramkę do 10, a reszta wskakuje do drugiej ramki.')})},

gauss(a){const n=a.slider('Do ilu dodajemy',2,14,6,1,v=>'1 + … + '+v);let two=false;a.btn('Pokaż / schowaj drugie schody',()=>two=!two);
 a.canvas(280,(g,W,H)=>{bg(g,W,H);const N=n.v,u=Math.min((W-40)/(N+1),(H-70)/N),x0=(W-u*(N+1))/2,y0=24;
  for(let i=0;i<N;i++)for(let k=0;k<=i;k++)RR(g,x0+k*u+1,y0+(N-1-i)*u+1,u-2,u-2,'#e8590c',3);
  if(two)for(let i=0;i<N;i++)for(let k=0;k<N-i;k++)RR(g,x0+(i+1+k)*u+1,y0+(N-1-i)*u+1,u-2,u-2,'#1c5fb8',3);
  T(g,two?`Dwa schodki to prostokąt ${N} · ${N+1} = ${N*(N+1)}, więc jeden to ${N*(N+1)/2}`:`1 + 2 + … + ${N} = ${N*(N+1)/2}`,W/2,H-18,{s:16,c:INK});
  a.hint('Pomarańczowe schodki to suma 1 + 2 + … Dołóż drugie, odwrócone schodki, a powstanie prostokąt. Połowa prostokąta to nasza suma.')})},

roznica(a){const A=a.slider('Większa liczba',10,100,52,1,v=>v),B=a.slider('Mniejsza liczba',0,99,48,1,v=>v);
 a.canvas(220,(g,W,H)=>{bg(g,W,H,'#fff4e6');let b=Math.min(B.v,A.v),e=A.v;const lo=Math.floor(b/10)*10,hi=Math.ceil(e/10)*10||10,X=v=>20+(v-lo)/(hi-lo||1)*(W-40),y=H*.62;
  Ln(g,[[16,y],[W-16,y]],INK,2);for(let v=lo;v<=hi;v++){if(hi-lo>40&&v%5)continue;Ln(g,[[X(v),y-(v%10?4:9)],[X(v),y+(v%10?4:9)]],INK,1.5);if(v%10===0)T(g,String(v),X(v),y+22,{s:13,c:INK})}
  const stops=[b];let c=b;if(c%10&&Math.ceil(c/10)*10<=e){c=Math.ceil(c/10)*10;stops.push(c)}while(c+10<=e){c+=10;stops.push(c)}if(c<e)stops.push(e);
  for(let i=1;i<stops.length;i++){const x1=X(stops[i-1]),x2=X(stops[i]);g.beginPath();g.moveTo(x1,y);g.quadraticCurveTo((x1+x2)/2,y-60,x2,y);g.strokeStyle='#d9480f';g.lineWidth=2.5;g.stroke();T(g,'+'+(stops[i]-stops[i-1]),(x1+x2)/2,y-38,{s:14,c:'#d9480f'})}
  C(g,X(b),y,6,'#1c5fb8');C(g,X(e),y,6,'#2b8a3e');T(g,`${e} − ${b} = ${e-b}`,W/2,24,{s:22,c:INK});
  a.hint('Różnicę łatwo policzyć, skacząc od mniejszej liczby do większej: najpierw do pełnej dziesiątki, potem dziesiątkami, na końcu resztę.')})},

termometr(a){const st=a.slider('Temperatura na początku',-10,20,3,1,v=>v+'°C'),ch=a.slider('Zmiana',-15,15,-5,1,v=>(v>0?'+':'')+v+' stopni');let cur=null;
 a.canvas(300,(g,W,H,s)=>{const tg=st.v+ch.v;if(cur===null)cur=st.v;cur+=(tg-cur)*Math.min(1,s.dt*2);bg(g,W,H,'#f1f7ff');const tx=W*.3,top=24,bot=H-50,Y=v=>L(bot,top,(v+25)/50);
  RR(g,tx-10,top-6,20,bot-top+18,'#fff',10);g.strokeStyle='#adb5bd';g.lineWidth=2;g.strokeRect(tx-10,top-6,20,bot-top+18);C(g,tx,bot+18,18,'#e03131');RR(g,tx-6,Y(cur),12,bot+10-Y(cur),'#e03131',4);
  for(let v=-25;v<=25;v+=5){Ln(g,[[tx+12,Y(v)],[tx+(v%10?18:24),Y(v)]],INK,1.5);if(v%10===0||v===-25||v===25)T(g,v+'°',tx+30,Y(v),{a:'left',s:12,c:v<0?'#1c5fb8':INK})}
  Ln(g,[[tx-40,Y(0)],[tx+12,Y(0)]],'#1c5fb8',2);T(g,'zero',tx-44,Y(0),{a:'right',s:12,c:'#1c5fb8'});
  T(g,`${st.v}°C ${ch.v<0?'−':'+'} ${Math.abs(ch.v)} = ${tg}°C`,W*.68,H*.4,{s:24,c:tg<0?'#1c5fb8':'#c92a2a'});T(g,tg<0?'mróz!':tg===0?'woda zamarza':'na plusie',W*.68,H*.4+32,{s:15,c:'#5a5e72'});
  a.hint('Poniżej zera są liczby ujemne. Gdy temperatura spada poniżej 0, liczymy w dół: 3, 2, 1, 0, −1, −2…')})},

liczydlo(a){const v=[2,5,4],tg={n:0};let pos=[0,0,0];const nt=()=>tg.n=100+Math.floor(R01()*900);a.btn('Nowe zadanie',nt);a.btn('Wyzeruj',()=>v.fill(0));nt();
 const c=a.canvas(260,(g,W,H,s)=>{bg(g,W,H,'#f8f0e3');const rx=60,rw=W-rx-30,bw=Math.min(26,rw/14),names=['setki','dziesiątki','jedności'],cols=['#c92a2a','#1c5fb8','#2b8a3e'];RR(g,rx-12,14,rw+24,H-80,'#8a5a2b',10);RR(g,rx,24,rw,H-100,'#fff6e6',6);
  for(let r=0;r<3;r++){const y=44+r*(H-120)/2.2;Ln(g,[[rx,y],[rx+rw,y]],'#868e96',3);T(g,names[r],rx-16,y,{a:'right',s:12,c:INK});pos[r]+=(v[r]-pos[r])*Math.min(1,s.dt*8);
   for(let i=0;i<9;i++){const bx=i<v[r]?rx+8+i*bw:rx+rw-8-(9-i)*bw;C(g,bx+bw/2,y,bw*.45,cols[r])}}
  const num=v[0]*100+v[1]*10+v[2];T(g,'Na liczydle: '+num,W/2,H-46,{s:20,c:INK});T(g,'Ułóż liczbę: '+tg.n+(num===tg.n?'  Brawo!':''),W/2,H-18,{s:16,c:num===tg.n?'#2b8a3e':'#d9480f'});
  a.hint('Kliknij koralik w rzędzie, żeby przesunąć go w lewo (do liczenia). Kliknij przy prawym końcu, żeby oddać koraliki. Ułóż liczbę z zadania.');a.geo={rx,rw,bw,H}});
 tap(a,(x,y)=>{const{rx,rw,bw,H}=a.geo;for(let r=0;r<3;r++){const yy=44+r*(H-120)/2.2;if(Math.abs(y-yy)<bw){if(x<rx+8+v[r]*bw)v[r]=cl(Math.floor((x-rx-8)/bw),0,9);else{const j=9-Math.ceil((rx+rw-8-x)/bw);v[r]=cl(Math.max(j,v[r])+1,0,9)}}}})},

magiczny(a){const G=Array(9).fill(0);let sel=-1;a.btn('Podpowiedź: środek',()=>{for(let i=0;i<9;i++)if(G[i]===5)G[i]=0;G[4]=5});a.btn('Wyczyść',()=>G.fill(0));
 a.canvas(320,(g,W,H)=>{bg(g,W,H,'#fff4e6');const cs=Math.min(64,(H-100)/3.4,(W-120)/4.4),x0=W/2-cs*1.5-30,y0=16;
  const L3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],sm=L3.map(l=>l.reduce((t,i)=>t+G[i],0)),full=l=>l.every(i=>G[i]);
  for(let i=0;i<9;i++){const x=x0+(i%3)*cs,y=y0+Math.floor(i/3)*cs;RR(g,x+3,y+3,cs-6,cs-6,i===sel?'#ffd8a8':'#fff',10);g.strokeStyle='#d9480f';g.lineWidth=2;g.strokeRect(x+3,y+3,cs-6,cs-6);if(G[i])T(g,String(G[i]),x+cs/2,y+cs/2,{s:cs*.5,c:INK})}
  for(let r=0;r<3;r++)T(g,String(sm[r]),x0+cs*3+22,y0+r*cs+cs/2,{s:18,c:full(L3[r])?(sm[r]===15?'#2b8a3e':'#c92a2a'):'#adb5bd'});
  for(let c2=0;c2<3;c2++)T(g,String(sm[3+c2]),x0+c2*cs+cs/2,y0+cs*3+18,{s:18,c:full(L3[3+c2])?(sm[3+c2]===15?'#2b8a3e':'#c92a2a'):'#adb5bd'});
  T(g,String(sm[6]),x0+cs*3+22,y0+cs*3+18,{s:16,c:full(L3[6])?(sm[6]===15?'#2b8a3e':'#c92a2a'):'#adb5bd'});
  const py=y0+cs*3+44,pw=Math.min(40,(W-20)/9);for(let k=1;k<=9;k++){const used=G.includes(k),x=W/2+(k-5)*pw;RR(g,x-pw/2+3,py,pw-6,pw-6,used?'#e9ecef':'#d9480f',8);T(g,String(k),x,py+(pw-6)/2,{s:18,c:used?'#adb5bd':'#fff'})}
  const win=sm.every(v=>v===15)&&G.every(Boolean);T(g,win?'Brawo! Wszystkie sumy to 15!':sel>=0?'Teraz wybierz liczbę z dołu':'Kliknij kratkę, potem liczbę',W/2,H-12,{s:15,c:win?'#2b8a3e':INK});
  a.geo={cs,x0,y0,py,pw,W};a.hint('Wpisz liczby od 1 do 9 tak, żeby każdy wiersz, kolumna i przekątna dawały 15. Zielona suma jest dobra, czerwona jeszcze nie.')});
 tap(a,(x,y)=>{const{cs,x0,y0,py,pw,W}=a.geo;const cx=Math.floor((x-x0)/cs),cy=Math.floor((y-y0)/cs);if(cx>=0&&cx<3&&cy>=0&&cy<3){const i=cy*3+cx;if(G[i]&&sel===i){G[i]=0}sel=i;return}
  if(y>py&&y<py+pw&&sel>=0){const k=Math.round((x-W/2)/pw)+5;if(k>=1&&k<=9){for(let i=0;i<9;i++)if(G[i]===k)G[i]=0;G[sel]=k;sel=-1}}})},

/* ---------- MNOŻENIE ---------- */
tablica(a){const r=a.slider('Rzędy',1,10,4,1,v=>v),c=a.slider('W rzędzie',1,10,3,1,v=>v);a.btn('Obróć',()=>{const t=r.v;r.set(c.v);c.set(t)});
 a.canvas(280,(g,W,H)=>{bg(g,W,H);const u=Math.min((W-40)/10,(H-60)/10),x0=W/2-c.v*u/2,y0=12;for(let i=0;i<r.v;i++){for(let k=0;k<c.v;k++)C(g,x0+k*u+u/2,y0+i*u+u/2,u*.36,i%2?'#2b8a3e':'#69db7c')}
  T(g,`${r.v} · ${c.v} = ${r.v*c.v}`,W/2,H-34,{s:20,c:INK});T(g,Array(r.v).fill(c.v).join(' + ')+' = '+r.v*c.v,W/2,H-12,{s:Math.min(13,W/Math.max(20,r.v*4.5)),c:'#5a5e72'});
  a.hint('Mnożenie to rzędy z taką samą liczbą kropek. Naciśnij „Obróć”: liczba kropek się nie zmienia!')})},

tabliczka(a){let r=7,c=8;const cv=a.canvas(340,(g,W,H)=>{bg(g,W,H);const cs=Math.min((W-20)/11,(H-50)/11),x0=(W-cs*11)/2,y0=6;
  for(let i=0;i<=10;i++)for(let k=0;k<=10;k++){if(!i&&!k)continue;const x=x0+k*cs,y=y0+i*cs,head=!i||!k,inR=i&&k&&i<=r&&k<=c,sel=i===r&&k===c;
   RR(g,x+1,y+1,cs-2,cs-2,sel?'#2b8a3e':head?'#d3f9d8':inR?'#b2f2bb':i===k?'#fff9db':'#fff',4);T(g,String(head?(i||k):i*k),x+cs/2,y+cs/2,{s:Math.min(14,cs*.42),c:sel?'#fff':INK,w:head||sel?800:600})}
  T(g,`${r} · ${c} = ${r*c}`,W/2,H-16,{s:20,c:'#2b8a3e'});a.geo={cs,x0,y0};
  a.hint('Kliknij dowolną kratkę. Zielony prostokąt pokazuje, ile to jest. Żółta przekątna to liczby pomnożone przez siebie.')});
 tap(a,(x,y)=>{const{cs,x0,y0}=a.geo;const k=Math.floor((x-x0)/cs),i=Math.floor((y-y0)/cs);if(i>=1&&i<=10&&k>=1&&k<=10){r=i;c=k}})},

palce9(a){const n=a.slider('9 razy',1,10,4,1,v=>v);
 a.canvas(250,(g,W,H)=>{bg(g,W,H,'#fff4e6');const fw=Math.min(34,(W-60)/11),gap=fw*1.2,x0=W/2-(fw*10+gap)/2,base=H*.7,lens=[.55,.8,.9,.85,.7,.7,.85,.9,.8,.55];
  for(let i=0;i<10;i++){const x=x0+i*fw+(i>4?gap:0),b=i===n.v-1,len=(b?.3:lens[i])*H*.55;RR(g,x+3,base-len,fw-6,len+10,b?'#d9480f':'#f1c27d',fw/2-3);if(!b)RR(g,x+fw*.28,base-len+5,fw*.44,fw*.36,'#fff4e6',6);T(g,String(i+1),x+fw/2,base+24,{s:12,c:INK})}
  RR(g,x0-6,base,fw*5+12,H*.2,'#f1c27d',14);RR(g,x0+fw*5+gap-6,base,fw*5+12,H*.2,'#f1c27d',14);
  const l=n.v-1,p=10-n.v;T(g,`po lewej ${l} → dziesiątki,  po prawej ${p} → jedności`,W/2,18,{s:14,c:INK});T(g,`9 · ${n.v} = ${9*n.v}`,W/2,44,{s:22,c:'#2b8a3e'});
  a.hint('Wybierz liczbę. Palec o tym numerze się zgina (pomarańczowy). Palce po lewej to dziesiątki wyniku, a po prawej jedności.')})},

cukierki(a){const n=a.slider('Cukierki',1,30,14,1,v=>v),k=a.slider('Dzieci',1,6,3,1,v=>v);let t=0,key='';a.btn('Rozdaj jeszcze raz',()=>t=0);
 a.canvas(280,(g,W,H,s)=>{const kk=n.v+'|'+k.v;if(kk!==key){key=kk;t=0}t+=s.dt*5;bg(g,W,H,'#fff0f6');const per=Math.floor(n.v/k.v),rest=n.v%k.v,dealt=Math.min(per*k.v,Math.floor(t)),cs=['#e03131','#f08c00','#2b8a3e','#1c5fb8','#ae3ec9','#0c8599'];
  const pw=(W-20)/k.v;for(let i=0;i<k.v;i++){const x=10+i*pw+pw/2,y=H*.36;C(g,x,y-34,12,'#f1c27d');RR(g,x-10,y-22,20,22,cs[i],6);g.beginPath();g.ellipse(x,y+28,pw*.4,14,0,0,TAU);g.fillStyle='#fff';g.fill();
   const mine=Math.floor(dealt/k.v)+(i<dealt%k.v?1:0);for(let j=0;j<mine;j++)C(g,x-pw*.3+(j%6)*pw*.12,y+24+Math.floor(j/6)*9-6,4,'#ff6b6b')}
  const left=n.v-dealt;g.beginPath();g.ellipse(W/2,H*.8,60,18,0,0,TAU);g.fillStyle='#e9ecef';g.fill();for(let j=0;j<left;j++)C(g,W/2-48+(j%12)*8.5,H*.8-4+Math.floor(j/12)*7,3.5,'#ff6b6b');
  T(g,dealt>=per*k.v?`${n.v} : ${k.v} = ${per}${rest?' reszty '+rest:''}`:'Rozdajemy po kolei…',W/2,H-12,{s:18,c:INK});
  a.hint('Cukierki rozdajemy po jednym, po kolei każdemu dziecku. W misce zostaje reszta, której nie da się podzielić po równo.')})},

pizza(a){const n=a.slider('Na ile kawałków',1,12,8,1,v=>v);let eat=new Set(),last=0;
 const cv=a.canvas(280,(g,W,H)=>{if(n.v!==last){last=n.v;eat=new Set()}bg(g,W,H,'#fff4e6');const cx=W/2,cy=H/2-10,r=Math.min(W,H)*.38;C(g,cx,cy,r+8,'#e8a656');
  for(let i=0;i<n.v;i++){const a1=-PI/2+i*TAU/n.v,a2=a1+TAU/n.v;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,a1,a2);g.closePath();g.fillStyle=eat.has(i)?'#f3e3c9':'#f59f00';g.fill();g.strokeStyle='#e8a656';g.lineWidth=3;g.stroke();
   if(!eat.has(i))for(let k=0;k<2;k++){const am=L(a1,a2,.3+k*.4),rr=r*(.45+k*.25);C(g,cx+Math.cos(am)*rr,cy+Math.sin(am)*rr,r*.07,'#c92a2a')}}
  T(g,`zjedzone: ${eat.size}/${n.v}   zostało: ${n.v-eat.size}/${n.v}`,W/2,H-14,{s:16,c:INK});a.geo={cx,cy,r};
  a.hint('Kliknij kawałek, żeby go zjeść. Im na więcej części pokroisz pizzę, tym mniejszy jest każdy kawałek.')});
 tap(a,(x,y)=>{const{cx,cy,r}=a.geo,dx=x-cx,dy=y-cy;if(Math.hypot(dx,dy)>r)return;let an=Math.atan2(dy,dx)+PI/2;if(an<0)an+=TAU;const i=Math.floor(an/(TAU/n.v));eat.has(i)?eat.delete(i):eat.add(i)})},

cechy(a){const n=a.slider('Liczba',1,999,456,1,v=>v);a.btn('Losuj liczbę',()=>n.set(1+Math.floor(R01()*999)));
 a.canvas(270,(g,W,H)=>{bg(g,W,H);const v=n.v,ds=String(v).split('').map(Number),sum=ds.reduce((x,y)=>x+y,0),last=v%10;T(g,String(v),W/2,40,{s:44,c:INK});
  const R4=[[2,v%2===0,`ostatnia cyfra ${last} ${last%2?'nie jest':'jest'} parzysta`],[3,sum%3===0,`suma cyfr ${ds.join('+')}=${sum}`],[5,last%5===0,`kończy się na ${last}`],[9,sum%9===0,`suma cyfr ${sum}`],[10,last===0,`kończy się na ${last}`]];
  const rh=(H-90)/5;R4.forEach(([d,ok,why],i)=>{const y=80+i*rh+rh/2;C(g,30,y,rh*.32,ok?'#2b8a3e':'#dee2e6');T(g,ok?'✓':'✗',30,y,{s:rh*.4,c:ok?'#fff':'#868e96'});const nr=W<480;T(g,`przez ${d}: ${ok?'tak':'nie'}`,54,nr?y-8:y,{a:'left',s:16,c:INK});T(g,why,nr?54:W-14,nr?y+10:y,{a:nr?'left':'right',s:nr?12:13,c:'#5a5e72'})});
  a.hint('Bez dzielenia sprawdzisz, przez co dzieli się liczba. Wystarczy spojrzeć na ostatnią cyfrę albo dodać wszystkie cyfry.')})},

szachownica(a){const n=a.slider('Pole',1,64,10,1,v=>v);
 a.canvas(320,(g,W,H)=>{bg(g,W,H,'#f8f0e3');const cs=Math.min((H-20)/8,(W*.5-20)/8),x0=12,y0=10;for(let i=0;i<64;i++){const x=x0+(i%8)*cs,y=y0+(7-Math.floor(i/8))*cs;RR(g,x,y,cs,cs,(i%8+Math.floor(i/8))%2?'#f3d9b1':'#b5835a');
   if(i<n.v){g.globalAlpha=.2+.8*(i/63);RR(g,x+2,y+2,cs-4,cs-4,'#2b8a3e',3);g.globalAlpha=1}}
  const bn=2n**BigInt(n.v-1),tot=2n**BigInt(n.v)-1n,tx=x0+cs*8+16,mg=Number(bn)*.025;const ms=mg<1000?Math.round(mg)+' g':mg<1e6?(mg/1000).toFixed(1).replace('.',',')+' kg':fmt(Math.round(mg/1e6))+' t';
  T(g,`Pole ${n.v}`,tx,40,{a:'left',s:18,c:INK});T(g,fmt(bn.toString()),tx,74,{a:'left',s:Math.min(22,(W-tx)/Math.max(8,fmt(bn.toString()).length*.62)),c:'#2b8a3e'});T(g,'ziarenek ryżu',tx,98,{a:'left',s:14,c:'#5a5e72'});
  T(g,'to waży ok. '+ms,tx,132,{a:'left',s:15,c:INK});T(g,'razem na polach 1–'+n.v+':',tx,166,{a:'left',s:13,c:'#5a5e72'});T(g,fmt(tot.toString()),tx,188,{a:'left',s:Math.min(15,(W-tx)/Math.max(8,fmt(tot.toString()).length*.62)),c:INK});
  a.hint('Na każdym polu ziarenek jest dwa razy więcej niż na poprzednim. Przesuń suwak do końca szachownicy!')})},

/* ---------- KSZTAŁTY ---------- */
prostokat(a){const w=a.slider('Szerokość',1,10,5,1,v=>v+' cm'),h=a.slider('Wysokość',1,8,3,1,v=>v+' cm');
 a.canvas(280,(g,W,H)=>{bg(g,W,H);const u=Math.min((W-80)/10,(H-80)/8),x0=W/2-w.v*u/2,y0=(H-30)/2-h.v*u/2;for(let i=0;i<w.v;i++)for(let k=0;k<h.v;k++)RR(g,x0+i*u+1,y0+k*u+1,u-2,u-2,w.v===h.v?'#ffd8e8':'#fff0f6',2);
  g.strokeStyle='#c2255c';g.lineWidth=4;g.strokeRect(x0,y0,w.v*u,h.v*u);T(g,w.v+' cm',W/2,y0-12,{s:14,c:'#c2255c'});T(g,h.v+' cm',x0-10,y0+h.v*u/2,{a:'right',s:14,c:'#c2255c'});
  T(g,`${w.v===h.v?'Kwadrat! ':'Prostokąt. '}Obwód: ${2*(w.v+h.v)} cm, pole: ${w.v*h.v} kratek`,W/2,H-14,{s:16,c:INK});
  a.hint('Zmieniaj boki. Gdy oba są równe, prostokąt staje się kwadratem. Obwód to droga dookoła, a pole to liczba kratek w środku.')})},

mrowka(a){const S=[['prostokąt 3 × 5',[[0,0],[5,0],[5,3],[0,3]]],['kwadrat 4 × 4',[[0,0],[4,0],[4,4],[0,4]]],['literka L',[[0,0],[2,0],[2,3],[5,3],[5,5],[0,5]]],['schodki',[[0,0],[2,0],[2,2],[4,2],[4,4],[6,4],[6,6],[0,6]]]];let si=0,t=0;
 a.btn('Zmień kształt',()=>{si=(si+1)%S.length;t=0});
 a.canvas(280,(g,W,H,s)=>{bg(g,W,H);const P=S[si][1],mx=Math.max(...P.map(p=>p[0])),my=Math.max(...P.map(p=>p[1])),u=Math.min((W-60)/mx,(H-70)/my),x0=W/2-mx*u/2,y0=14,Q=P.map(([x,y])=>[x0+x*u,y0+y*u]);
  poly(g,Q,'#fff0f6','#c2255c',3);const segs=P.map((p,i)=>{const q=P[(i+1)%P.length];return Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1])}),tot=segs.reduce((x,y)=>x+y,0);
  t=Math.min(tot,t+s.dt*1.6);let d=t,i=0;while(i<segs.length-1&&d>segs[i]){d-=segs[i];i++}const p=Q[i],q=Q[(i+1)%Q.length],f=Math.min(1,d/segs[i]);
  const done=[];let acc=0;for(let k=0;k<segs.length;k++){if(acc+segs[k]<=t+1e-6){const a1=Q[k],b1=Q[(k+1)%Q.length];Ln(g,[a1,b1],'#f08c00',5);T(g,segs[k]+' cm',(a1[0]+b1[0])/2,(a1[1]+b1[1])/2+(a1[1]===b1[1]?(a1[1]<=y0+1?-12:14):0)+(a1[0]===b1[0]?0:0),{s:12,c:'#c2255c',st:BG})}acc+=segs[k]}
  const ax=L(p[0],q[0],f),ay=L(p[1],q[1],f);C(g,ax,ay,6,'#1b1d2a');C(g,ax-7,ay,4,'#1b1d2a');C(g,ax+7,ay,5,'#1b1d2a');
  T(g,t>=tot?`${S[si][0]}: obwód = ${tot} cm`:`${S[si][0]}: mrówka przeszła ${Math.floor(t)} cm`,W/2,H-14,{s:14,c:INK});
  a.hint('Mrówka idzie dookoła figury. Długość jej drogi to obwód. Zmień kształt i sprawdź, ile przejdzie.')})},

kratki(a){const cw=12,ch=8;const G=Array(cw*ch).fill(0);for(let y=2;y<5;y++)for(let x=3;x<7;x++)G[y*cw+x]=1;let paint=-1;a.btn('Wyczyść',()=>G.fill(0));
 const c=a.canvas(300,(g,W,H)=>{bg(g,W,H);const u=Math.min((W-20)/cw,(H-50)/ch),x0=(W-u*cw)/2,y0=8;let area=0,per=0;
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const on=G[y*cw+x];RR(g,x0+x*u+1,y0+y*u+1,u-2,u-2,on?'#f06595':'#f8f9fa',3);if(on){area++;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=cw||ny>=ch||!G[ny*cw+nx])per++})}}
  T(g,`Pole: ${area} kratek    Obwód: ${per} boków kratek`,W/2,H-16,{s:16,c:INK});a.geo={u,x0,y0};
  a.hint('Klikaj albo przeciągaj palcem po kratkach, żeby rysować. Spróbuj zrobić dwie figury z tym samym polem, ale innym obwodem!')});
 const hit=(e,start)=>{const[x,y]=a.pt(e),{u,x0,y0}=a.geo,cx=Math.floor((x-x0)/u),cy=Math.floor((y-y0)/u);if(cx<0||cy<0||cx>=cw||cy>=ch)return;const i=cy*cw+cx;if(start)paint=G[i]?0:1;if(paint>=0)G[i]=paint};
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);hit(e,true)});c.addEventListener('pointermove',e=>{if(paint>=0)hit(e)});c.addEventListener('pointerup',()=>paint=-1)},

parkietaz(a){const K=['trójkąty','kwadraty','sześciokąty','pięciokąty'];let k=2;a.btn('Zmień kształt',()=>k=(k+1)%4);
 a.canvas(280,(g,W,H)=>{bg(g,W,H);const cols=['#f06595','#ffd43b','#74c0fc','#8ce99a'];g.save();g.beginPath();g.rect(0,0,W,H-34);g.clip();
  if(k===0){const s=46,h=s*Math.sqrt(3)/2;for(let r=-1;r<H/h+1;r++)for(let i=-1;i<W/s*2+2;i++){const x=i*s/2,y=r*h,up=(i+r)%2===0;poly(g,up?[[x,y+h],[x+s/2,y],[x+s,y+h]]:[[x,y],[x+s,y],[x+s/2,y+h]],cols[(i+r*3)&3],'#fff',2)}}
  else if(k===1){const s=44;for(let y=0;y<H;y+=s)for(let x=0;x<W;x+=s)poly(g,[[x,y],[x+s,y],[x+s,y+s],[x,y+s]],cols[((x+y)/s)&3],'#fff',2)}
  else if(k===2){const r=28,w=r*Math.sqrt(3);for(let row=-1;row<H/(r*1.5)+1;row++)for(let i=-1;i<W/w+1;i++){const cx=i*w+(row%2?w/2:0),cy=row*r*1.5;poly(g,[...Array(6)].map((_,j)=>[cx+r*Math.cos(PI/6+j*PI/3),cy+r*Math.sin(PI/6+j*PI/3)]),cols[(i+row)&3],'#fff',2)}}
  else{const cx=W/2,cy=(H-34)/2,s=Math.min(70,H*.28),R=s/(2*Math.sin(PI/5));for(let j=0;j<3;j++){const ang=-PI/2+j*108*PI/180,ccx=cx+Math.cos(ang+54*PI/180)*R*0,base=j*108*PI/180;
    const P=[[cx,cy]];let dir=base,x=cx,y=cy;for(let q=0;q<4;q++){x+=Math.cos(dir)*s;y+=Math.sin(dir)*s;P.push([x,y]);dir+=72*PI/180}poly(g,P,cols[j],'#fff',2)}
   g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,s*.8,-36*PI/180,0);g.closePath();g.fillStyle='#e03131';g.fill();T(g,'dziura!',cx+s*.9,cy-s*.4,{a:'left',s:16,c:'#c92a2a'})}
  g.restore();T(g,k===3?'Pięciokąty nie pasują: zostaje dziura':`${K[k]} pasują do siebie bez dziur`,W/2,H-14,{s:16,c:k===3?'#c92a2a':'#2b8a3e'});
  a.hint('Pszczoły wybierają sześciokąty: pasują bez dziur, a ścianki są najkrótsze. Sprawdź, co się stanie z pięciokątami.')})},

lustro(a){const n=6,m=8;const G=Array(n*m).fill(0);const mot=()=>{G.fill(0);[[5,1],[4,1],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[5,4],[4,4],[3,5],[4,5],[5,5],[4,6],[5,6]].forEach(([x,y])=>G[y*n+x]=1)};mot();
 a.btn('Motyl',mot);a.btn('Wyczyść',()=>G.fill(0));
 a.canvas(300,(g,W,H)=>{bg(g,W,H);const u=Math.min((W-40)/(n*2),(H-40)/m),x0=W/2-n*u,y0=6;for(let y=0;y<m;y++)for(let x=0;x<n;x++){const on=G[y*n+x];RR(g,x0+x*u+1,y0+y*u+1,u-2,u-2,on?'#c2255c':'#f8f9fa',3);RR(g,x0+(2*n-1-x)*u+1,y0+y*u+1,u-2,u-2,on?'#f783ac':'#f1f3f5',3)}
  g.setLineDash([6,5]);Ln(g,[[W/2,0],[W/2,y0+m*u+6]],'#1c5fb8',3);g.setLineDash([]);T(g,'oś symetrii',W/2,H-14,{s:14,c:'#1c5fb8'});a.geo={u,x0,y0};
  a.hint('Klikaj kratki po lewej stronie. Prawa strona sama rysuje się jak w lustrze.')});
 tap(a,(x,y)=>{const{u,x0,y0}=a.geo,cx=Math.floor((x-x0)/u),cy=Math.floor((y-y0)/u);if(cx>=0&&cx<n&&cy>=0&&cy<m)G[cy*n+cx]^=1})},

kolo(a){let sq=false,t=0;a.btn('Koło / kwadratowe koło',()=>{sq=!sq;t=0});
 a.canvas(250,(g,W,H,s)=>{t+=s.dt;bg(g,W,H,'#e7f5ff');const gy=H*.78,r=Math.min(40,H*.18),x0=40,span=W-x0-60;g.fillStyle='#868e96';g.fillRect(0,gy,W,H-gy);
  if(!sq){const dist=(t*60)%span,th=dist/r,cx=x0+dist,cy=gy-r;Ln(g,[[x0,gy+3],[x0+Math.min(dist,TAU*r),gy+3]],'#e03131',5);
   C(g,cx,cy,r,'#343a40');C(g,cx,cy,r-6,'#dee2e6');for(let k=0;k<6;k++){const q=th+k*PI/3;Ln(g,[[cx,cy],[cx+Math.cos(q)*(r-6),cy+Math.sin(q)*(r-6)]],'#495057',2)}C(g,cx,cy,5,'#e03131');
   Ln(g,[[x0,gy-r],[W,gy-r]],'rgba(224,49,49,.35)',1.5);T(g,dist>=TAU*r?'Jeden obrót: czerwona linia jest ok. 3,14 razy dłuższa niż średnica':'Oś koła jedzie cały czas na tej samej wysokości',W/2,22,{s:14,c:INK})}
  else{const sd=2*r*.9,d=sd/Math.SQRT2,steps=(t*1.2)%(span/sd),k=Math.floor(steps),f=steps-k,phi=3*PI/4-f*PI/2,px=x0+(k+1)*sd,cx=px+d*Math.cos(phi),cy=gy-d*Math.sin(phi),rot=(3*PI/4-phi);
   g.save();g.translate(cx,cy);g.rotate(rot);RR(g,-sd/2,-sd/2,sd,sd,'#343a40',4);RR(g,-sd/2+6,-sd/2+6,sd-12,sd-12,'#dee2e6',3);g.restore();C(g,cx,cy,5,'#e03131');
   const tr=[];for(let q=0;q<=40;q++){const ph=3*PI/4-q/40*PI/2;tr.push([px+d*Math.cos(ph),gy-d*Math.sin(ph)])}Ln(g,tr,'rgba(224,49,49,.5)',2);T(g,'Kwadratowe koło podskakuje na każdym rogu!',W/2,22,{s:14,c:INK})}
  a.hint('Czerwona kropka to oś koła. W okrągłym kole jedzie równo, w kwadratowym podskakuje. Czerwona linia pod kołem pokazuje, ile koło przejedzie w jednym obrocie.')})},

katy(a){const k=a.slider('Kąt',0,360,60,1,v=>v+'°');
 a.canvas(260,(g,W,H)=>{bg(g,W,H);const cx=W/2,cy=H*.55,r=Math.min(W,H)*.34,v=k.v,an=-v*PI/180;
  g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r*.4,0,an,true);g.closePath();g.fillStyle='rgba(194,37,92,.2)';g.fill();Ln(g,[[cx,cy],[cx+r,cy]],INK,4);Ln(g,[[cx,cy],[cx+Math.cos(an)*r,cy+Math.sin(an)*r]],'#c2255c',4);C(g,cx,cy,6,INK);
  if(v===90){g.strokeStyle='#c2255c';g.lineWidth=2;g.strokeRect(cx,cy-22,22,22)}
  const nm=v===0?'kąt zerowy':v<90?'kąt ostry':v===90?'kąt prosty (jak róg kartki)':v<180?'kąt rozwarty':v===180?'kąt półpełny (prosta linia)':v<360?'kąt wklęsły':'kąt pełny (cały obrót)';T(g,nm,W/2,22,{s:18,c:'#c2255c'});
  a.hint('Przesuwaj suwak, a różowe ramię się obraca. Zatrzymaj je na 90°: to kąt prosty.')})},

szescian(a){let rx=-.5,ry=.6,vx=.3,vy=.5,drag=null;const F=[[[0,0,1],[1,0,0],[0,1,0],1],[[0,0,-1],[1,0,0],[0,1,0],6],[[1,0,0],[0,0,1],[0,1,0],2],[[-1,0,0],[0,0,1],[0,1,0],5],[[0,1,0],[1,0,0],[0,0,1],3],[[0,-1,0],[1,0,0],[0,0,1],4]];
 const PP={1:[[0,0]],2:[[-.5,-.5],[.5,.5]],3:[[-.5,-.5],[0,0],[.5,.5]],4:[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]],5:[[-.5,-.5],[.5,-.5],[0,0],[-.5,.5],[.5,.5]],6:[[-.5,-.5],[.5,-.5],[-.5,0],[.5,0],[-.5,.5],[.5,.5]]};
 const rot=([x,y,z])=>{let c=Math.cos(ry),s=Math.sin(ry);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(rx);s=Math.sin(rx);[y,z]=[y*c-z*s,y*s+z*c];return[x,y,z]};
 a.btn('Rzuć kostką',()=>{vx=(R01()-.5)*14;vy=(R01()-.5)*14});
 const c=a.canvas(280,(g,W,H,s)=>{if(!drag){rx+=vx*s.dt;ry+=vy*s.dt;vx*=1-1.2*s.dt;vy*=1-1.2*s.dt;if(Math.abs(vx)<.15)vx=.15*Math.sign(vx||1);if(Math.abs(vy)<.2)vy=.2*Math.sign(vy||1)}
  bg(g,W,H,'#fff0f6');const sc=Math.min(W,H)*.26,cx=W/2,cy=H/2-10,pr=p=>{const q=rot(p),k=5/(5-q[2]);return[cx+q[0]*sc*k,cy-q[1]*sc*k]};let front=null,fz=-9;
  for(const[n,u,v,val]of F){const nz=rot(n)[2];if(nz>fz){fz=nz;front=val}if(nz<=0.01)continue;const cor=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([p,q])=>pr(n.map((c0,i)=>c0+u[i]*p+v[i]*q)));
   poly(g,cor,mix([255,255,255],[230,200,210],1-nz),'#c2255c',2);for(const[px,py]of PP[val]){const[x,y]=pr(n.map((c0,i)=>c0+u[i]*px*1.15+v[i]*py*1.15));C(g,x,y,sc*.11*(.6+.4*nz),val===1?'#e03131':INK)}}
  T(g,`Z przodu: ${front}, z tyłu: ${7-front}. Razem 7!`,W/2,H-14,{s:16,c:INK});
  a.hint('Przeciągnij kostkę palcem albo myszą, żeby ją obrócić. Sześcian ma 6 ścian, 12 krawędzi i 8 wierzchołków. Przeciwległe ściany zawsze dają razem 7.')});
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]});c.addEventListener('pointermove',e=>{if(!drag)return;ry+=(e.clientX-drag[0])*.01;rx+=(e.clientY-drag[1])*.01;drag=[e.clientX,e.clientY]});c.addEventListener('pointerup',()=>{drag=null;vx=.15;vy=.2})},

mocny(a){let push=0,tg=0;a.btn('Naciśnij z boku',b=>{tg=tg?0:1;b.textContent=tg?'Puść':'Naciśnij z boku'});
 a.canvas(260,(g,W,H,s)=>{push+=(tg-push)*Math.min(1,s.dt*3);bg(g,W,H);const gy=H*.82,sd=Math.min(110,W*.22),q=push*sd*.55,x1=W*.27,x2=W*.7;g.fillStyle='#dee2e6';g.fillRect(0,gy,W,H-gy);
  const S=[[x1-sd/2,gy],[x1+sd/2,gy],[x1+sd/2+q,gy-Math.sqrt(Math.max(0,sd*sd-q*q))],[x1-sd/2+q,gy-Math.sqrt(Math.max(0,sd*sd-q*q))]];poly(g,S,null,'#c2255c',7);S.forEach(([x,y])=>C(g,x,y,7,INK));
  const sh=push>.5?Math.sin(s.t*40)*1.5*push:0,Tq=[[x2-sd/2,gy],[x2+sd/2,gy],[x2+sh,gy-sd*.87]];poly(g,Tq,null,'#2b8a3e',7);Tq.forEach(([x,y])=>C(g,x,y,7,INK));
  if(tg){const ax=S[3][0]-30;Ln(g,[[ax-30,S[3][1]],[ax,S[3][1]]],'#e03131',5);Ln(g,[[x2-sd/2-60,gy-sd*.5],[x2-sd/2-24,gy-sd*.5]],'#e03131',5)}
  T(g,push>.5?'Kwadrat się przekrzywił':'kwadrat',x1,gy+22,{s:14,c:'#c2255c'});T(g,push>.5?'Trójkąt się nie dał!':'trójkąt',x2,gy+22,{s:14,c:'#2b8a3e'});
  a.hint('Naciśnij przycisk: obie ramki popychamy z boku. Kwadratowa ramka się składa, a trójkątna trzyma kształt. Dlatego mosty budujemy z trójkątów.')})},

tangram(a){const P0=[[[0,0],[4,0],[2,2]],[[0,0],[2,2],[0,4]],[[4,2],[4,4],[2,4]],[[2,2],[3,1],[3,3]],[[0,4],[1,3],[2,4]],[[2,2],[3,3],[2,4],[1,3]],[[3,1],[4,0],[4,2],[3,3]]],CO=['#f06595','#4dabf7','#ffd43b','#69db7c','#ff922b','#9775fa','#20c997'];
 const PC=P0.map((p,i)=>{const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cy=p.reduce((s,q)=>s+q[1],0)/p.length;return{pts:p.map(([x,y])=>[x-cx,y-cy]),x:cx,y:cy,r:0,c:CO[i]}});let sel=-1,drag=null;
 const scat=()=>PC.forEach((p,i)=>{p.x=1+(i%4)*3.2+R01()*.5;p.y=1.2+Math.floor(i/4)*3.4;p.r=Math.floor(R01()*8)*PI/4});const home=()=>PC.forEach((p,i)=>{const q=P0[i];p.x=q.reduce((s,v)=>s+v[0],0)/q.length;p.y=q.reduce((s,v)=>s+v[1],0)/q.length;p.r=0});
 a.btn('Rozsyp',scat);a.btn('Obróć wybrany',()=>{if(sel>=0)PC[sel].r+=PI/4});a.btn('Złóż kwadrat',home);
 const wp=(p,u,ox,oy)=>p.pts.map(([x,y])=>[ox+(p.x+x*Math.cos(p.r)-y*Math.sin(p.r))*u,oy+(p.y+x*Math.sin(p.r)+y*Math.cos(p.r))*u]);
 const c=a.canvas(320,(g,W,H)=>{bg(g,W,H,'#f8f9fa');const u=Math.min(W/14,H/8),ox=(W-14*u)/2,oy=(H-8*u)/2;a.geo={u,ox,oy};g.setLineDash([5,5]);poly(g,[[ox+9.5*u,oy+2*u],[ox+13.5*u,oy+2*u],[ox+13.5*u,oy+6*u],[ox+9.5*u,oy+6*u]],null,'#adb5bd',2);g.setLineDash([]);
  T(g,'tu ułóż kwadrat',ox+11.5*u,oy+6.5*u,{s:12,c:'#868e96'});PC.forEach((p,i)=>poly(g,wp(p,u,ox,oy),p.c,i===sel?INK:'#fff',i===sel?3:2));
  a.hint('Przeciągaj kawałki palcem lub myszą. Wybrany kawałek obrócisz przyciskiem. Spróbuj złożyć kwadrat w ramce, a potem wymyśl własne zwierzę!')});
 scat();
 c.addEventListener('pointerdown',e=>{const[x,y]=a.pt(e),{u,ox,oy}=a.geo;sel=-1;for(let i=PC.length-1;i>=0;i--)if(inPoly(x,y,wp(PC[i],u,ox,oy))){sel=i;const p=PC.splice(i,1)[0];PC.push(p);sel=PC.length-1;drag=[x,y];c.setPointerCapture(e.pointerId);break}});
 c.addEventListener('pointermove',e=>{if(!drag||sel<0)return;const[x,y]=a.pt(e),{u}=a.geo;PC[sel].x+=(x-drag[0])/u;PC[sel].y+=(y-drag[1])/u;drag=[x,y]});
 c.addEventListener('pointerup',()=>{if(sel>=0&&drag){const p=PC[sel];p.x=Math.round(p.x*4)/4;p.y=Math.round(p.y*4)/4}drag=null})},

/* ---------- MIERZENIE ---------- */
zegar(a){const NOM=['dwunasta','pierwsza','druga','trzecia','czwarta','piąta','szósta','siódma','ósma','dziewiąta','dziesiąta','jedenasta'],LOC=['dwunastej','pierwszej','drugiej','trzeciej','czwartej','piątej','szóstej','siódmej','ósmej','dziewiątej','dziesiątej','jedenastej'];
 const m=a.slider('Przesuń wskazówki',0,715,195,5,v=>`${Math.floor(v/60)||12}:${String(v%60).padStart(2,'0')}`);let goal=-1;a.btn('Daj mi zadanie',()=>goal=[0,15,30,45][Math.floor(R01()*4)]+60*Math.floor(R01()*12));
 const words=v=>{const h=Math.floor(v/60)%12,mm=v%60;return mm===0?'równo '+NOM[h]:mm===15?'kwadrans po '+LOC[h]:mm===30?'wpół do '+LOC[(h+1)%12]:mm===45?'za kwadrans '+NOM[(h+1)%12]:mm<30?mm+' minut po '+LOC[h]:'za '+(60-mm)+' minut '+NOM[(h+1)%12]};
 a.canvas(290,(g,W,H)=>{bg(g,W,H,'#fff9db');const nar=W<520,cx=nar?W/2:W*.32,cy=nar?H*.37:H/2,r=nar?Math.min(W*.4,H*.3):Math.min(W*.27,H*.42);C(g,cx,cy,r+8,'#3d3a50');C(g,cx,cy,r,'#fff');
  for(let i=0;i<60;i++){const q=i*TAU/60-PI/2,l=i%5?6:14;Ln(g,[[cx+Math.cos(q)*(r-l),cy+Math.sin(q)*(r-l)],[cx+Math.cos(q)*(r-3),cy+Math.sin(q)*(r-3)]],'#3d3a50',i%5?1.5:3)}
  for(let i=1;i<=12;i++){const q=i*TAU/12-PI/2;T(g,String(i),cx+Math.cos(q)*r*.74,cy+Math.sin(q)*r*.74,{s:r*.16,c:'#3d3a50'})}
  const v=m.v,ha=(v/60)*TAU/12-PI/2,ma=(v%60)/60*TAU-PI/2;Ln(g,[[cx,cy],[cx+Math.cos(ha)*r*.5,cy+Math.sin(ha)*r*.5]],'#3d3a50',8);Ln(g,[[cx,cy],[cx+Math.cos(ma)*r*.8,cy+Math.sin(ma)*r*.8]],'#e8590c',5);C(g,cx,cy,7,'#3d3a50');
  const tx=nar?W/2:W*.66,ty=nar?cy+r+30:cy-40,dy=nar?24:40;T(g,`${Math.floor(v/60)||12}:${String(v%60).padStart(2,'0')}`,tx,ty,{s:nar?26:36,c:'#3d3a50'});T(g,words(v),tx,ty+dy,{s:nar?15:Math.min(17,W/30),c:INK});
  if(goal>=0)T(g,v===goal?'Brawo! Dokładnie tak!':'Ustaw: '+words(goal),tx,ty+dy*2,{s:nar?14:Math.min(16,W/32),c:v===goal?'#2b8a3e':'#e8590c'});
  a.hint('Krótka wskazówka pokazuje godziny, a długa, pomarańczowa, minuty. Naciśnij „Daj mi zadanie” i ustaw podaną godzinę.')})},

kalendarz(a){const M=['styczeń','luty','marzec','kwiecień','maj','czerwiec','lipiec','sierpień','wrzesień','październik','listopad','grudzień'],D=[31,'28 lub 29',31,30,31,30,31,31,30,31,30,31],SL=[0,1,2,3,4,5,6,0,1,2,3,4];
 const m=a.slider('Miesiąc',0,11,0,1,v=>M[v]);let play=false;a.btn('Pokaż po kolei',()=>{play=!play;tt=0});let tt=0;
 a.canvas(270,(g,W,H,s)=>{if(play){tt+=s.dt;if(tt>.9){tt=0;m.set((m.v+1)%12)}}bg(g,W,H,'#fff9db');const fw=Math.min(W*.6,330),x0=W/2-fw/2,top=H*.3,kw=fw/4;
  RR(g,x0,top+kw*.3,fw,H*.5,'#f1c27d',30);for(let i=0;i<4;i++)C(g,x0+kw*i+kw/2,top+kw*.3,kw*.42,'#f1c27d');
  const sl=SL[m.v],kn=sl%2===0,xi=kn?x0+kw*(sl/2)+kw/2:x0+kw*((sl+1)/2),yi=kn?top+kw*.3-kw*.42:top+kw*.3;C(g,xi,yi,12,kn?'#2b8a3e':'#e8590c');
  for(let i=0;i<4;i++)T(g,'31',x0+kw*i+kw/2,top+kw*.3+6,{s:13,c:'#8a5a2b'});
  T(g,`${M[m.v]}: ${D[m.v]} dni`,W/2,28,{s:22,c:kn?'#2b8a3e':'#e8590c'});T(g,kn?'górka kostki = 31 dni':'dołek = 30 dni (luty mniej)',W/2,H-18,{s:15,c:INK});
  a.hint('Zaciśnij pięść. Licz miesiące po kostkach i dołkach między nimi. Po lipcu zacznij od nowa od pierwszej kostki: sierpień też ma 31 dni.')})},

miary:{f(a){const n=a.slider('Długość',1,200,18,1,v=>v+' cm');const O=[[1,'paznokieć'],[5,'gumka'],[18,'ołówek'],[30,'linijka'],[45,'kot'],[75,'krzesło'],[100,'metr'],[135,'ty'],[200,'drzwi']];
 a.canvas(220,(g,W,H)=>{bg(g,W,H,'#fff9db');const v=n.v,u=(W-40)/200,y=H*.45;RR(g,20,y-24,v*u,24,'#f08c00',4);for(let i=0;i<=200;i+=5){Ln(g,[[20+i*u,y],[20+i*u,y+(i%50?6:i%100?10:14)]],INK,1.2);if(i%50===0)T(g,i+' cm',20+i*u,y+26,{s:12,c:INK})}
  let o=O[0];for(const q of O)if(Math.abs(q[0]-v)<Math.abs(o[0]-v))o=q;T(g,`${v} cm = ${v*10} mm${v>=100?' = '+Math.floor(v/100)+' m '+v%100+' cm':''}`,W/2,26,{s:18,c:INK});T(g,`mniej więcej tyle co: ${o[1]} (ok. ${o[0]} cm)`,W/2,H-18,{s:15,c:'#8a5a00'});
  a.hint('1 metr to 100 centymetrów, a 1 centymetr to 10 milimetrów. Przesuń suwak i porównaj z przedmiotami.')})}}.f,

waga(a){const I={'jabłko 200 g':200,'mleko 1 kg':1000,'książka 500 g':500},Wt={'100 g':100,'200 g':200,'500 g':500,'1 kg':1000};let L1=[],R1=[],ang=0;
 Object.entries(I).forEach(([k,v])=>a.btn('+ '+k,()=>L1.push([k.split(' ')[0],v])));Object.entries(Wt).forEach(([k,v])=>a.btn('+ odważnik '+k,()=>R1.push([k,v])));a.btn('Wyczyść',()=>{L1=[];R1=[]});L1=[['jabłko',200],['jabłko',200]];
 a.canvas(270,(g,W,H,s)=>{const sl=L1.reduce((t,x)=>t+x[1],0),sr=R1.reduce((t,x)=>t+x[1],0),tg=cl((sr-sl)/1500,-1,1)*.3;ang+=(tg-ang)*Math.min(1,s.dt*3);bg(g,W,H,'#fff9db');
  const cx=W/2,py=H*.3,bl=Math.min(W*.36,220);RR(g,cx-8,py,16,H*.55,'#868e96',4);RR(g,cx-60,H*.85,120,12,'#495057',6);g.save();g.translate(cx,py);g.rotate(ang);RR(g,-bl,-5,bl*2,10,'#495057',5);g.restore();
  const pan=(side,items,sum)=>{const ex=cx+side*bl*Math.cos(ang),ey=py+side*bl*Math.sin(ang)+60;Ln(g,[[ex,ey-60],[ex-40,ey],[ex+40,ey],[ex,ey-60]],'#adb5bd',1.5);RR(g,ex-48,ey,96,8,'#495057',4);
   items.forEach((it,i)=>{const x=ex-36+(i%4)*24,y=ey-12-Math.floor(i/4)*20;if(side<0)C(g,x,y,10,it[0]==='mleko'?'#fff':it[0]==='książka'?'#1c5fb8':'#e03131');else RR(g,x-9,y-9,18,18,'#868e96',3)});T(g,sum+' g',ex,ey+26,{s:15,c:INK})};
  pan(-1,L1,sl);pan(1,R1,sr);T(g,sl===sr&&sl?'Równowaga! Obie strony ważą tyle samo':sl>sr?'Lewa strona jest cięższa':'Prawa strona jest cięższa',W/2,22,{s:16,c:sl===sr&&sl?'#2b8a3e':INK});
  a.hint('Połóż rzeczy na lewej szalce, a odważniki na prawej. Spróbuj tak dobrać odważniki, żeby waga stanęła równo. 1 kg to 1000 g.')})},

sklep(a){const PR=[['lizak',150],['bułka',90],['zeszyt',380],['sok',420],['kredki',730],['jabłko',120],['gumka',250]];let it,paid=0;const nw=()=>{it=PR[Math.floor(R01()*PR.length)];paid=0};nw();const CO=[10,20,50,100,200,500];
 a.btn('Nowy produkt',nw);a.btn('Oddaj monety',()=>paid=0);const zl=g0=>`${Math.floor(g0/100)} zł ${String(g0%100).padStart(2,'0')} gr`;
 a.canvas(290,(g,W,H)=>{bg(g,W,H,'#fff9db');RR(g,W/2-110,14,220,70,'#fff',12);T(g,it[0],W/2,36,{s:20,c:INK});T(g,'cena: '+zl(it[1]),W/2,64,{s:18,c:'#d9480f'});
  const cw=Math.min(70,(W-20)/6);CO.forEach((v,i)=>{const x=W/2+(i-2.5)*cw,y=H*.52,r=cw*.36+(v>=100?2:0);C(g,x,y,r,v>=100?(v===200?'#ced4da':'#e9ecef'):'#ffd8a8');g.lineWidth=3;g.strokeStyle=v>=100?'#868e96':'#d9a066';g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();T(g,v>=100?v/100+' zł':v+' gr',x,y,{s:cw*.2,c:INK})});
  T(g,'zapłacono: '+zl(paid),W/2,H*.75,{s:17,c:INK});T(g,paid>=it[1]?`Kupione! Reszta: ${zl(paid-it[1])}`:`brakuje: ${zl(it[1]-paid)}`,W/2,H*.75+28,{s:17,c:paid>=it[1]?'#2b8a3e':'#868e96'});a.geo={cw,H,W};
  a.hint('Klikaj monety, żeby zapłacić. Gdy zapłacisz za dużo, sklep wyda ci resztę. 1 zł to 100 groszy.')});
 tap(a,(x,y)=>{const{cw,H,W}=a.geo;CO.forEach((v,i)=>{const cx=W/2+(i-2.5)*cw;if(Math.hypot(x-cx,y-H*.52)<cw*.45&&paid<it[1])paid+=v})})},

cien(a){const el=a.slider('Wysokość Słońca',15,75,30,1,v=>v+'°');
 a.canvas(270,(g,W,H)=>{const gy=H*.8,e=el.v*PI/180,u=Math.min((gy-30)/9,W/36);sky(g,W,H,'#69b8ff','#e0f4ff',gy);g.fillStyle='#8ce99a';g.fillRect(0,gy,W,H-gy);
  const sx=W-30-Math.cos(e)*0,sy=gy-Math.tan(e)*(W*.4);C(g,W-34,Math.max(20,gy-Math.sin(e)*(gy-20)),16,'#ffd84a');
  const px=W*.55,ph=1.4,tx=W*.15,th=8,ls=h=>h/Math.tan(e);
  g.fillStyle='rgba(0,0,0,.28)';g.fillRect(px-ls(ph)*u,gy,ls(ph)*u,6);g.fillRect(tx-ls(th)*u,gy,ls(th)*u,8);
  RR(g,tx-6,gy-th*u,12,th*u,'#8a5a2b',3);C(g,tx,gy-th*u,u*1.8,'#2b8a3e');C(g,px,gy-ph*u+4,u*.22+3,'#f1c27d');RR(g,px-4,gy-ph*u*.8,8,ph*u*.8,'#1c5fb8',3);
  T(g,`ty: 1,4 m, cień ${pl((ls(ph)).toFixed(1))} m`,px,gy+22,{s:13,c:INK});T(g,`drzewo: 8 m, cień ${pl((ls(th)).toFixed(1))} m`,Math.max(80,tx),gy+40,{s:13,c:INK});
  T(g,Math.abs(el.v-45)<1?'Teraz cień jest tak długi jak to, co go rzuca!':'Ustaw Słońce na 45°',W/2,22,{s:16,c:Math.abs(el.v-45)<1?'#2b8a3e':INK});
  a.hint('Gdy Słońce stoi na 45°, każdy cień jest tak długi jak przedmiot. Wtedy wystarczy zmierzyć cień drzewa.')})},

sekunda(a){let st=0,res=null;const b=a.btn('Start',bt=>{if(!st){st=performance.now();res=null;bt.textContent='Stop! (po 10 sekundach)'}else{res=(performance.now()-st)/1000;st=0;bt.textContent='Spróbuj jeszcze raz'}});
 a.canvas(220,(g,W,H,s)=>{bg(g,W,H,'#13306a');if(st){T(g,'Liczę… Naciśnij Stop, gdy minie 10 sekund',W/2,H*.35,{s:16});C(g,W/2,H*.62,22+Math.sin(s.t*6)*4,'#ffd84a')}
  else if(res!==null){const d=res-10;T(g,`Minęło ${pl(res.toFixed(2))} s`,W/2,H*.35,{s:30,c:'#ffd84a'});T(g,Math.abs(d)<.5?'Niesamowite! Prawie idealnie!':Math.abs(d)<1.5?'Bardzo blisko!':d<0?'Za wcześnie, sekundy biegną wolniej':'Za późno, sekundy biegną szybciej',W/2,H*.6,{s:17})}
  else T(g,'Naciśnij Start i licz w głowie do 10',W/2,H/2,{s:17});
  a.hint('Mów w myślach „sto dwadzieścia jeden, sto dwadzieścia dwa…”: każde takie słowo trwa mniej więcej sekundę.')})},

dzbanek(a){const n=a.slider('Szklanki',0,8,3,1,v=>v);let lv=0;
 a.canvas(280,(g,W,H,s)=>{const ml=n.v*250;lv+=(ml-lv)*Math.min(1,s.dt*3);bg(g,W,H,'#e7f5ff');const jx=W*.55,jw=Math.min(130,W*.26),jt=24,jb=H-30,jh=jb-jt;
  RR(g,jx-jw/2,jt+jh*(1-lv/2000),jw,jh*lv/2000,'#4dabf7',6);g.strokeStyle='#495057';g.lineWidth=4;g.strokeRect(jx-jw/2,jt,jw,jh);
  for(let v=250;v<=2000;v+=250){const y=jb-jh*v/2000;Ln(g,[[jx+jw/2-14,y],[jx+jw/2,y]],'#495057',2);if(v%500===0)T(g,v>=1000?pl(v/1000)+' l':v+' ml',jx+jw/2+8,y,{a:'left',s:12,c:INK})}
  for(let i=0;i<8;i++){const x=W*.08+(i%4)*30,y=H*.3+Math.floor(i/4)*60,f=i<n.v;RR(g,x,y,22,40,'#fff',3);g.strokeStyle='#adb5bd';g.lineWidth=2;g.strokeRect(x,y,22,40);if(!f)RR(g,x+2,y+8,18,30,'#a5d8ff',2)}
  T(g,`${n.v} · 250 ml = ${ml} ml = ${pl(ml/1000)} l`,W/2,H-10,{s:15,c:INK});
  a.hint('Wlewaj szklanki do dzbanka. Cztery szklanki to litr, czyli 1000 mililitrów.')})},

/* ---------- ZAGADKI ---------- */
fibonacci(a){const n=a.slider('Ile kwadratów',1,10,7,1,v=>v);
 a.canvas(300,(g,W,H)=>{bg(g,W,H,'#e3fafc');const F=[1,1];for(let i=2;i<n.v;i++)F.push(F[i-1]+F[i-2]);let bb={x0:0,x1:1,y0:0,y1:1};const S=[{x:0,y:0,s:1,d:3}];
  for(let i=1;i<n.v;i++){const s=F[i],d=(i-1)%4;let sq;if(d===0)sq={x:bb.x1,y:bb.y0,s};else if(d===1)sq={x:bb.x0,y:bb.y1,s};else if(d===2)sq={x:bb.x0-s,y:bb.y0,s};else sq={x:bb.x0,y:bb.y0-s,s};sq.d=d;S.push(sq);
   bb={x0:Math.min(bb.x0,sq.x),x1:Math.max(bb.x1,sq.x+s),y0:Math.min(bb.y0,sq.y),y1:Math.max(bb.y1,sq.y+s)}}
  const u=Math.min((W-30)/(bb.x1-bb.x0),(H-50)/(bb.y1-bb.y0)),ox=(W-u*(bb.x1-bb.x0))/2-bb.x0*u,oy=10+u*bb.y1,X=x=>ox+x*u,Y=y=>oy-y*u,cols=['#99e9f2','#ffd8a8','#d3f9d8','#ffd6e8'];
  S.forEach((q,i)=>{RR(g,X(q.x)+1,Y(q.y+q.s)+1,q.s*u-2,q.s*u-2,cols[i%4],3);if(q.s*u>16)T(g,String(q.s),X(q.x+q.s/2),Y(q.y+q.s/2),{s:Math.min(24,q.s*u*.3),c:'#0b7285'})});
  S.forEach(q=>{const c=[[q.x,q.y+q.s,-PI/2,0],[q.x,q.y,0,PI/2],[q.x+q.s,q.y,PI/2,PI],[q.x+q.s,q.y+q.s,PI,PI*1.5]][q.d];g.beginPath();g.arc(X(c[0]),Y(c[1]),q.s*u,-c[3],-c[2]);g.strokeStyle='#e8590c';g.lineWidth=3;g.stroke()});
  T(g,F.join(', '),W/2,H-14,{s:15,c:INK});a.hint('Każdy nowy kwadrat ma bok równy sumie dwóch poprzednich. Pomarańczowa spirala jest jak muszla ślimaka.')})},

kostka(a){const cnt=[0,0,0,0,0,0];let last=1,roll=0;const r1=()=>{const v=1+Math.floor(R01()*6);cnt[v-1]++;last=v};
 a.btn('Rzuć raz',()=>{roll=.6});a.btn('Rzuć 60 razy',()=>{for(let i=0;i<60;i++)r1()});a.btn('Wyczyść',()=>cnt.fill(0));
 const PP={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
 a.canvas(280,(g,W,H,s)=>{if(roll>0){roll-=s.dt;last=1+Math.floor(R01()*6);if(roll<=0)r1()}bg(g,W,H,'#e3fafc');const dx=W*.17,dy=H*.42,ds=Math.min(70,W*.16);RR(g,dx-ds/2,dy-ds/2,ds,ds,'#fff',12);g.strokeStyle='#0c8599';g.lineWidth=3;g.strokeRect(dx-ds/2,dy-ds/2,ds,ds);
  PP[last].forEach(([x,y])=>C(g,dx+x*ds*.28,dy+y*ds*.28,ds*.08,INK));const tot=cnt.reduce((x,y)=>x+y,0),mx=Math.max(5,...cnt),x0=W*.36,bw=(W-x0-14)/6,bh=H-80;
  for(let i=0;i<6;i++){const h=cnt[i]/mx*bh;RR(g,x0+i*bw+4,H-40-h,bw-8,h,'#0c8599',4);T(g,String(i+1),x0+i*bw+bw/2,H-26,{s:15,c:INK});if(cnt[i])T(g,String(cnt[i]),x0+i*bw+bw/2,H-48-h,{s:13,c:INK})}
  T(g,'Rzutów: '+tot,dx,H-26,{s:14,c:INK});a.hint('Każda ściana ma tę samą szansę: 1 na 6. Przy kilku rzutach słupki są bardzo różne, a przy setkach rzutów robią się coraz bardziej równe.')})},

szyfr(a){const inp=document.createElement('input');inp.type='text';inp.value='KOT';inp.maxLength=20;inp.className='vin';inp.setAttribute('aria-label','Tekst do zaszyfrowania');a.box.querySelector('.ctl').appendChild(inp);
 const k=a.slider('Przesunięcie',0,25,1,1,v=>v),AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ',PLM={'Ą':'A','Ć':'C','Ę':'E','Ł':'L','Ń':'N','Ó':'O','Ś':'S','Ź':'Z','Ż':'Z'};let rot=0;
 a.canvas(300,(g,W,H,s)=>{const sh=k.v;rot+=((sh*TAU/26)-rot)*Math.min(1,s.dt*4);bg(g,W,H,'#e3fafc');const cx=W*.3,cy=H/2,r=Math.min(W*.27,H*.44);C(g,cx,cy,r,'#0c8599');C(g,cx,cy,r*.72,'#fff');C(g,cx,cy,r*.44,'#e3fafc');
  for(let i=0;i<26;i++){const q=i*TAU/26-PI/2;T(g,AB[i],cx+Math.cos(q)*r*.86,cy+Math.sin(q)*r*.86,{s:r*.11});const q2=q-rot;T(g,AB[i],cx+Math.cos(q2)*r*.58,cy+Math.sin(q2)*r*.58,{s:r*.1,c:'#0c8599'})}
  const src=inp.value.toUpperCase().split('').map(c=>PLM[c]||c).join(''),out=src.split('').map(c=>{const i=AB.indexOf(c);return i<0?c:AB[(i+sh)%26]}).join('');
  T(g,'Tekst:',W*.62,cy-50,{a:'left',s:14,c:'#5a5e72'});T(g,src||'…',W*.62,cy-24,{a:'left',s:Math.min(28,W*.5/Math.max(4,src.length)),c:INK});T(g,'Szyfr:',W*.62,cy+20,{a:'left',s:14,c:'#5a5e72'});T(g,out||'…',W*.62,cy+46,{a:'left',s:Math.min(28,W*.5/Math.max(4,out.length)),c:'#0c8599'});
  a.hint('Wpisz słowo i wybierz przesunięcie. Zewnętrzny pierścień to zwykłe litery, a wewnętrzny pokazuje, na co każda się zamienia. Polskie litery zamieniamy na zwykłe, np. Ł na L.')})},

ubrania(a){const ko=a.slider('Koszulki',1,4,3,1,v=>v),sp=a.slider('Spodnie',1,4,2,1,v=>v),KC=['#e03131','#1c5fb8','#2b8a3e','#f08c00'],SC=['#343a40','#5c7cfa','#a9845a','#868e96'];
 a.canvas(300,(g,W,H)=>{bg(g,W,H,'#e3fafc');const cw=(W-20)/sp.v,rh=(H-40)/ko.v,fs=Math.min(cw,rh)*.45;
  for(let i=0;i<ko.v;i++)for(let j=0;j<sp.v;j++){const x=10+j*cw+cw/2,y=8+i*rh+rh/2;C(g,x,y-fs*.75,fs*.22,'#f1c27d');RR(g,x-fs*.35,y-fs*.5,fs*.7,fs*.55,KC[i],5);RR(g,x-fs*.3,y+fs*.05,fs*.26,fs*.6,SC[j],3);RR(g,x+fs*.04,y+fs*.05,fs*.26,fs*.6,SC[j],3)}
  T(g,`koszulki: ${ko.v}, spodnie: ${sp.v}  →  ${ko.v} · ${sp.v} = ${ko.v*sp.v} zestawów`,W/2,H-14,{s:16,c:INK});
  a.hint('Każdy wiersz to inna koszulka, każda kolumna to inne spodnie. Wszystkich zestawów jest tyle, ile wynosi iloczyn.')})},

wykres(a){const F=[['jabłka','#e03131',12],['banany','#f59f00',8],['gruszki','#82c91e',5],['śliwki','#7048e8',7]];F.forEach(f=>a.btn('+1 '+f[0],()=>f[2]++));a.btn('Wyczyść',()=>F.forEach(f=>f[2]=0));
 a.canvas(270,(g,W,H)=>{bg(g,W,H);const mx=Math.max(10,...F.map(f=>f[2])),bw=(W-60)/4,bh=H-80;for(let v=0;v<=mx;v+=Math.ceil(mx/5)){const y=H-40-v/mx*bh;Ln(g,[[40,y],[W-10,y]],'#e9ecef',1);T(g,String(v),32,y,{a:'right',s:12,c:'#868e96'})}
  F.forEach(([n,c,v],i)=>{const h=v/mx*bh,x=44+i*bw;RR(g,x+8,H-40-h,bw-16,h,c,6);T(g,String(v),x+bw/2,H-52-h,{s:15,c:INK});T(g,n,x+bw/2,H-22,{s:14,c:INK})});
  const best=F.reduce((p,q)=>q[2]>p[2]?q:p);T(g,`Najwięcej głosów: ${best[0]}`,W/2,18,{s:16,c:INK});a.hint('Zrób ankietę w rodzinie: kto lubi jakie owoce? Każdy głos podnosi słupek. Od razu widać, co wygrywa.')})},

przeprawa(a){const N=['rolnik','wilk','koza','kapusta'];let S,boat,msg,trips;const reset=()=>{S=[0,0,0,0];boat=-1;msg='Kliknij zwierzę albo kapustę, żeby wsadzić do łódki, potem „Płyń”.';trips=0};reset();
 a.btn('Płyń!',()=>{if(msg.startsWith('Ups')||msg.startsWith('Brawo'))return;const side=S[0];S[0]=1-side;if(boat>0)S[boat]=1-side;boat=-1;trips++;const f=S[0];
  if(S[1]===S[2]&&S[1]!==f)msg='Ups! Wilk zjadł kozę. Spróbuj od nowa.';else if(S[2]===S[3]&&S[2]!==f)msg='Ups! Koza zjadła kapustę. Spróbuj od nowa.';else if(S.every(v=>v===1))msg=`Brawo! Wszyscy bezpieczni po ${trips} kursach!`;else msg='Bezpiecznie. Co dalej?'});
 a.btn('Od nowa',reset);
 const c=a.canvas(290,(g,W,H)=>{bg(g,W,H,'#d3f9d8');const rw=W*.36,rx=W/2-rw/2;g.fillStyle='#4dabf7';g.fillRect(rx,0,rw,H-40);const pos=(i)=>{const side=S[i],inBoat=boat===i||i===0;const bx=side?rx+rw-60:rx+60;
   if(inBoat&&(i===0||boat===i))return[bx+(i===0?-14:16),H*.45];if(W<520)return[side?(rx+rw+W)/2:rx/2,H*.17+(i-1)*H*.24];return[side?rx+rw+30+(i-1)*((W-rx-rw-40)/3):20+(i-1)*((rx-40)/3)+12,H*.45]};
  const bx=S[0]?rx+rw-60:rx+60;g.beginPath();g.moveTo(bx-46,H*.45+14);g.lineTo(bx+46,H*.45+14);g.lineTo(bx+34,H*.45+34);g.lineTo(bx-34,H*.45+34);g.fillStyle='#8a5a2b';g.fill();
  const draw=(i,x,y)=>{if(i===0){C(g,x,y-24,9,'#f1c27d');RR(g,x-8,y-15,16,26,'#e8590c',5);RR(g,x-12,y-34,24,5,'#c9a400',2)}else if(i===1){C(g,x,y,14,'#868e96');g.beginPath();g.moveTo(x-12,y-8);g.lineTo(x-8,y-22);g.lineTo(x-2,y-10);g.moveTo(x+12,y-8);g.lineTo(x+8,y-22);g.lineTo(x+2,y-10);g.fillStyle='#868e96';g.fill();C(g,x-5,y-3,2,'#ffd43b');C(g,x+5,y-3,2,'#ffd43b')}
   else if(i===2){C(g,x,y,14,'#fff');g.strokeStyle='#adb5bd';g.lineWidth=2;g.beginPath();g.arc(x,y,14,0,TAU);g.stroke();Ln(g,[[x-6,y-12],[x-10,y-22]],'#8a5a2b',3);Ln(g,[[x+6,y-12],[x+10,y-22]],'#8a5a2b',3);C(g,x-4,y-2,2,INK);C(g,x+4,y-2,2,INK)}
   else{C(g,x,y,14,'#69db7c');C(g,x,y,9,'#b2f2bb');C(g,x,y,4,'#69db7c')}T(g,N[i],x,y+26,{s:12,c:INK})};
  a.hit=[];for(let i=0;i<4;i++){const[x,y]=pos(i);draw(i,x,y);a.hit.push([i,x,y])}
  T(g,msg,W/2,H-20,{s:Math.min(15,W/40),c:msg.startsWith('Ups')?'#c92a2a':msg.startsWith('Brawo')?'#2b8a3e':INK});T(g,'kursy: '+trips,W-10,14,{a:'right',s:12,c:INK});
  a.hint('Łódka mieści rolnika i jedną rzecz. Wilk zje kozę, a koza zje kapustę, jeśli zostaną bez rolnika. Wskazówka: kozę można przewieźć z powrotem!')});
 tap(a,(x,y)=>{if(!a.hit)return;for(const[i,hx,hy]of a.hit){if(i>0&&Math.hypot(x-hx,y-hy)<22){if(boat===i)boat=-1;else if(S[i]===S[0])boat=i}}})},

hanoi(a){const n=a.slider('Krążki',3,5,3,1,v=>v);let P,sel=-1,mv=0,msg='',last=0;const reset=()=>{P=[[...Array(n.v)].map((_,i)=>n.v-i),[],[]];sel=-1;mv=0;msg=''};reset();a.btn('Od nowa',reset);
 const CO=['#e03131','#f08c00','#fab005','#2b8a3e','#1c5fb8'];
 a.canvas(280,(g,W,H)=>{if(n.v!==last){last=n.v;reset()}bg(g,W,H,'#e3fafc');const gy=H-50,pw=W/3,dh=Math.min(26,(H-110)/6);RR(g,10,gy,W-20,12,'#8a5a2b',6);
  for(let p=0;p<3;p++){const x=pw*p+pw/2;RR(g,x-5,gy-dh*6.4,10,dh*6.4,sel===p?'#0c8599':'#a9845a',4);P[p].forEach((d,i)=>{const w=pw*.25+d*pw*.13,lift=sel===p&&i===P[p].length-1?24:0;RR(g,x-w/2,gy-(i+1)*dh-lift,w,dh-3,CO[d-1],8)})}
  const best=2**n.v-1,win=P[2].length===n.v;T(g,win?`Brawo! ${mv} ruchów${mv===best?' (najlepiej jak się da!)':', da się w '+best}`:msg||`Ruchy: ${mv}   (najmniej: ${best})`,W/2,H-18,{s:15,c:win?'#2b8a3e':msg?'#c92a2a':INK});a.geo={pw};
  a.hint('Kliknij pręt, żeby podnieść górny krążek, potem kliknij inny pręt, żeby go tam położyć. Przenieś całą wieżę na prawy pręt. Większy krążek nie może leżeć na mniejszym.')});
 tap(a,x=>{const p=Math.floor(x/a.geo.pw);if(p<0||p>2)return;msg='';if(sel<0){if(P[p].length)sel=p}else{if(p!==sel){const d=P[sel][P[sel].length-1],top=P[p][P[p].length-1];if(top&&top<d){msg='Nie wolno kłaść większego na mniejszy!'}else{P[p].push(P[sel].pop());mv++}}sel=-1}})},

struna(a){let ac=null,len=1,vib=0;const play=f=>{len=f;vib=1;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),gn=ac.createGain();o.type='triangle';o.frequency.value=196/f;gn.gain.setValueAtTime(.3,ac.currentTime);gn.gain.exponentialRampToValueAtTime(.001,ac.currentTime+1.4);o.connect(gn).connect(ac.destination);o.start();o.stop(ac.currentTime+1.5)}catch(e){}};
 [['Cała struna',1],['3/4 struny',.75],['2/3 struny',2/3],['1/2 struny (oktawa)',.5]].forEach(([l,f])=>a.btn(l,()=>play(f)));
 a.canvas(220,(g,W,H,s)=>{vib=Math.max(0,vib-s.dt*.7);bg(g,W,H,'#fff9db');const x0=30,x1=W-30,y=H*.45,xe=x0+(x1-x0)*len;RR(g,x0-10,y+14,x1-x0+20,30,'#a9845a',8);
  g.beginPath();for(let x=x0;x<=xe;x+=3){const u=(x-x0)/(xe-x0);g.lineTo(x,y+Math.sin(u*PI)*Math.sin(s.t*60/len)*10*vib)}g.strokeStyle='#495057';g.lineWidth=3;g.stroke();if(xe<x1)Ln(g,[[xe,y],[x1,y]],'#ced4da',3);
  g.beginPath();g.moveTo(xe,y);g.lineTo(xe-10,y+16);g.lineTo(xe+10,y+16);g.fillStyle='#e8590c';g.fill();T(g,`długość struny: ${len===1?'cała':len===.5?'1/2':len===.75?'3/4':'2/3'}`,W/2,H-24,{s:16,c:INK});
  a.hint('Kliknij przycisk, żeby usłyszeć dźwięk (włącz głośnik). Struna o połowę krótsza brzmi dokładnie o oktawę wyżej.')})},

palindrom(a){const st=a.slider('Liczba startowa',10,99,57,1,v=>v);let ch=[],last=-1;const pal=b=>{const s=b.toString();return s===s.split('').reverse().join('')};
 a.btn('Krok: dodaj liczbę od tyłu',()=>{const c=ch[ch.length-1];if(pal(c)&&ch.length>1)return;if(ch.length>30)return;ch.push(c+BigInt(c.toString().split('').reverse().join('')))});
 a.canvas(290,(g,W,H)=>{if(st.v!==last){last=st.v;ch=[BigInt(st.v)]}bg(g,W,H,'#e3fafc');const rows=Math.min(ch.length,8),start=ch.length-rows;
  for(let i=0;i<rows;i++){const c=ch[start+i],r=c.toString().split('').reverse().join(''),y=24+i*30,last1=start+i===ch.length-1,done=last1&&pal(c)&&ch.length>1;
   T(g,last1?fmt(c.toString())+(done?'  Palindrom!':''):`${fmt(c.toString())} + ${fmt(r)} =`,W/2,y,{s:Math.min(18,W/30),c:done?'#2b8a3e':INK})}
  T(g,`kroków: ${ch.length-1}`,W/2,H-14,{s:14,c:'#5a5e72'});a.hint('Dodawaj liczbę i jej odwrotność, aż dostaniesz palindrom. Większość liczb potrzebuje kilku kroków, ale spróbuj 89: trzeba aż 24!')})},

binarny(a){const B=[16,8,4,2,1],on=[0,0,1,0,1];let goal=0;a.btn('Daj mi zadanie',()=>goal=1+Math.floor(R01()*31));a.btn('Zgaś wszystko',()=>on.fill(0));
 a.canvas(250,(g,W,H)=>{bg(g,W,H,'#13306a');const lw=Math.min(80,(W-40)/5),x0=W/2-lw*2.5,val=B.reduce((t,b,i)=>t+(on[i]?b:0),0);
  B.forEach((b,i)=>{const x=x0+i*lw+lw/2,y=H*.36;if(on[i])C(g,x,y,lw*.42,'rgba(255,216,74,.3)');C(g,x,y,lw*.32,on[i]?'#ffd84a':'#3b4a7a');T(g,on[i]?'1':'0',x,y,{s:lw*.3,c:on[i]?INK:'#a5b4d8'});T(g,String(b),x,y+lw*.55,{s:15,c:'#a5d8ff'})});
  T(g,`${on.join('')} w systemie dwójkowym = ${val}`,W/2,H*.75,{s:18,c:'#fff'});if(goal)T(g,val===goal?'Brawo! Udało się!':'Zapal lampki tak, żeby wyszło '+goal,W/2,H-16,{s:16,c:val===goal?'#8ce99a':'#ffd84a'});a.geo={lw,x0,H};
  a.hint('Kliknij lampkę, żeby ją zapalić albo zgasić. Każda zapalona lampka dodaje swoją wartość. Komputer liczy dokładnie tak, tylko ma miliardy takich lampek.')});
 tap(a,(x,y)=>{const{lw,x0}=a.geo;const i=Math.floor((x-x0)/lw);if(i>=0&&i<5)on[i]^=1})}
};
const MAP={2:'bloki',4:'rzymskie',5:'pary',6:'zera',8:'sito',9:'krokodyl',10:'os',12:'ramka',14:'gauss',15:'roznica',16:'termometr',17:'liczydlo',19:'magiczny',21:'tablica',22:'tabliczka',23:'palce9',25:'cukierki',27:'pizza',28:'cechy',29:'szachownica',31:'prostokat',32:'mrowka',33:'kratki',34:'parkietaz',35:'lustro',36:'kolo',37:'katy',38:'szescian',39:'mocny',40:'tangram',41:'zegar',42:'kalendarz',43:'miary',44:'waga',45:'sklep',46:'cien',48:'sekunda',49:'dzbanek',50:'termometr',51:'fibonacci',52:'kostka',53:'szyfr',54:'ubrania',55:'wykres',56:'przeprawa',57:'hanoi',58:'struna',59:'palindrom',60:'binarny'};
return{MAP,mount(box,id){try{V[id](api(box))}catch(e){console.error(e);box.textContent='Nie udało się uruchomić animacji.'}}};
})();
