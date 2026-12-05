/* Quizy matematyczne na końcu rozdziałów: sowa Pytalska, konfetti, gwiazdki. */
{
const Q=window.QUIZ;
const PR=['Brawo!','Super!','Świetnie!','Doskonale!','Mistrzowsko!','Matematyczny geniusz!'],OOPS=['Prawie!','Nic nie szkodzi!','Spróbuj zapamiętać!'];
const owl=`<svg class="owl" viewBox="0 0 100 110" aria-hidden="true"><path d="M20 30 14 8 36 22Z M80 30 86 8 64 22Z" fill="#7a4d22"/><ellipse cx="50" cy="62" rx="38" ry="44" fill="#8a5a2b"/><ellipse cx="50" cy="74" rx="24" ry="28" fill="#f3d9b1"/><g class="eyes"><circle cx="35" cy="44" r="14" fill="#fff"/><circle cx="65" cy="44" r="14" fill="#fff"/><circle class="pu" cx="36" cy="46" r="6" fill="#1b1d2a"/><circle class="pu" cx="64" cy="46" r="6" fill="#1b1d2a"/></g><path d="M44 54 50 64 56 54Z" fill="#f0a202"/><path d="M38 104 34 110M46 106 46 110M62 104 66 110M54 106 54 110" stroke="#f0a202" stroke-width="4" stroke-linecap="round"/></svg>`;
let store={};try{store=JSON.parse(localStorage.getItem('km-quiz')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('km-quiz',JSON.stringify(store))}catch(e){}};
const total=()=>{const t=Object.values(store).reduce((a,b)=>a+b,0),el=document.getElementById('stars-total');if(el)el.textContent=`Gwiazdki z quizów: ${t} z 24`};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* konfetti */
const cv=document.createElement('canvas');cv.className='confetti';document.body.appendChild(cv);const cg=cv.getContext('2d');let P=[],run=false;
const loop=()=>{const d=devicePixelRatio||1;if(cv.width!==innerWidth*d){cv.width=innerWidth*d;cv.height=innerHeight*d}cg.setTransform(d,0,0,d,0,0);cg.clearRect(0,0,innerWidth,innerHeight);
 P=P.filter(p=>(p.vy+=600/60,p.x+=p.vx/60,p.y+=p.vy/60,p.r+=p.vr,p.l-=1/60,p.l>0&&p.y<innerHeight+20));
 for(const p of P){cg.save();cg.translate(p.x,p.y);cg.rotate(p.r);cg.fillStyle=p.c;cg.fillRect(-5,-3,10,6);cg.restore()}
 if(P.length)requestAnimationFrame(loop);else run=false};
const burst=(x,y,n=90)=>{if(reduce)return;const cs=['#ffd84a','#e03170','#2b8a3e','#1272c4','#f0a202','#7b5cff'];for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.4,v=300+Math.random()*450;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6,vr:(Math.random()-.5)*.4,l:2.4,c:cs[i%6]})}if(!run){run=true;requestAnimationFrame(loop)}};

document.querySelectorAll('.chapter').forEach(sec=>{const id=sec.id,qs=Q[id];if(!qs)return;const col=sec.dataset.col,ink=sec.dataset.ink;
 const box=document.createElement('div');box.className='quiz';box.style.setProperty('--qc',col);box.style.setProperty('--qi',ink);
 box.innerHTML=`<div class="qz-top">${owl}<div class="qz-say"><h3>Quiz: ${sec.querySelector('h2').textContent}</h3><p class="qz-bubble">Cześć, jestem sowa Pytalska! Sprawdźmy, jak liczysz!</p></div><div class="qz-stars" aria-label="Zdobyte gwiazdki"></div></div>
 <div class="qz-body scr"></div>
 <div class="prt qz-print"><ol>${qs.map(q=>`<li><b>${q[0]}</b><div>${q[1].map((o,i)=>`<span>${'abc'[i]}) ${o}</span>`).join('')}</div></li>`).join('')}</ol><p class="qz-key">Odpowiedzi: ${qs.map((q,i)=>`${i+1}${'abc'[q[2]]}`).join(', ')}</p></div>`;
 sec.querySelector('.wrap').appendChild(box);
 const body=box.querySelector('.qz-body'),bub=box.querySelector('.qz-bubble'),ow=box.querySelector('.owl'),stars=box.querySelector('.qz-stars');
 let i=0,score=0,order=[];
 const setOwl=c=>{ow.classList.remove('happy','sad','party');void ow.offsetWidth;if(c)ow.classList.add(c)};
 const drawStars=()=>{stars.innerHTML=[0,1,2,3].map(k=>`<span class="${k<score?'on':''}">★</span>`).join('')};
 const start=()=>{i=0;score=0;order=shuffle([0,1,2,3]);drawStars();show();bub.textContent='Cześć, jestem sowa Pytalska! Sprawdźmy, jak liczysz!';setOwl()};
 const show=()=>{const q=qs[order[i]],opts=shuffle(q[1].map((o,k)=>[o,k]));
  body.innerHTML=`<p class="qz-n">Pytanie ${i+1} z 4</p><p class="qz-q">${q[0]}</p><div class="qz-opts">${opts.map(([o,k])=>`<button type="button" data-k="${k}">${o}</button>`).join('')}</div><p class="qz-fb" aria-live="polite"></p><button type="button" class="qz-next" hidden>${i<3?'Następne pytanie':'Zobacz wynik'}</button>`;
  body.querySelectorAll('.qz-opts button').forEach(b=>b.addEventListener('click',()=>answer(b,q)));body.querySelector('.qz-next').addEventListener('click',()=>{i++;i<4?show():end()})};
 const answer=(b,q)=>{const ok=+b.dataset.k===q[2],fb=body.querySelector('.qz-fb');body.querySelectorAll('.qz-opts button').forEach(x=>{x.disabled=true;if(+x.dataset.k===q[2])x.classList.add('ok')});
  if(ok){score++;drawStars();setOwl('happy');const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top);const p=PR[Math.floor(Math.random()*PR.length)];bub.textContent=p;fb.innerHTML=`<b>${p}</b> ${q[3]}`;fb.className='qz-fb good'}
  else{b.classList.add('bad');setOwl('sad');const o=OOPS[Math.floor(Math.random()*OOPS.length)];bub.textContent=o+' Popatrz na zieloną odpowiedź.';fb.innerHTML=`<b>${o}</b> Poprawna odpowiedź to: <b>${q[1][q[2]]}</b>. ${q[3]}`;fb.className='qz-fb fix'}
  const nx=body.querySelector('.qz-next');nx.hidden=false;nx.focus({preventScroll:true})};
 const end=()=>{const msg=['Nie poddawaj się! Przeczytaj rozdział jeszcze raz i spróbuj ponownie.','Dobry początek! Spróbuj jeszcze raz.','Nieźle! Połowa za tobą.','Bardzo dobrze! Prawie wszystko.','Wszystko dobrze! Jesteś mistrzem tego rozdziału!'][score];
  store[id]=Math.max(store[id]||0,score);save();total();
  body.innerHTML=`<p class="qz-q">Twój wynik: ${score} z 4</p><div class="qz-big">${[0,1,2,3].map(k=>`<span class="${k<score?'on':''}" style="animation-delay:${k*.18}s">★</span>`).join('')}</div><p class="qz-fb good">${msg}</p><button type="button" class="qz-next">Zagraj jeszcze raz</button>`;
  body.querySelector('.qz-next').addEventListener('click',start);bub.textContent=score===4?'Hura! Komplet gwiazdek!':score>=2?'Dobra robota!':'Następnym razem będzie lepiej!';
  setOwl(score>=2?'party':'sad');if(score>=3){const r=box.getBoundingClientRect();burst(r.left+r.width*.3,r.top+60,140);setTimeout(()=>burst(r.left+r.width*.7,r.top+60,140),350)}};
 start();
});
total();
window.burst=burst;window.OWL=owl;
}
