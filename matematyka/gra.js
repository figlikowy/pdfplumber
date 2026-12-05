/* Wyścig z sową: 60 sekund liczenia na czas. */
{
const LV=[
 ['Dodawanie do 20',()=>{const a=1+r(12),b=1+r(19-a);return[`${a} + ${b}`,a+b]}],
 ['Odejmowanie do 20',()=>{const a=5+r(16),b=1+r(a);return[`${a} − ${b}`,a-b]}],
 ['Do 100',()=>{if(Math.random()<.5){const a=10+r(70),b=2+r(98-a);return[`${a} + ${b}`,a+b]}const a=20+r(80),b=2+r(a-10);return[`${a} − ${b}`,a-b]}],
 ['Tabliczka mnożenia',()=>{const a=2+r(9),b=2+r(9);return[`${a} · ${b}`,a*b]}],
 ['Dzielenie',()=>{const b=2+r(9),c=1+r(10);return[`${b*c} : ${b}`,c]}],
 ['Mieszanka mistrza',()=>LV[r(5)][1]()]
];
function r(n){return Math.floor(Math.random()*n)}
const box=document.getElementById('g-box'),lvEl=document.getElementById('g-lv'),bestEl=document.getElementById('g-best');if(!box)throw 0;
let lv=0,task=null,ans='',score=0,miss=0,t0=0,tm=0,best={};
try{best=JSON.parse(localStorage.getItem('km-race')||'{}')}catch(e){}
const showBest=()=>{bestEl.textContent=best[lv]?`Twój rekord na tym poziomie: ${best[lv]}`:'Jeszcze nie masz rekordu na tym poziomie'};
lvEl.innerHTML=LV.map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===0}">${l[0]}</button>`).join('');
lvEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(tm)return;lv=+b.dataset.i;lvEl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));showBest();idle()}));
const idle=()=>{box.innerHTML=`<div class="g-end" style="grid-column:1/-1">${window.OWL||''}<p style="font-size:18px;margin:10px 0 18px">Poziom: <b>${LV[lv][0]}</b>. Gotowy?</p><button type="button" class="g-start">Start!</button></div>`;box.querySelector('.g-start').addEventListener('click',start)};
const next=()=>{task=LV[lv][1]();ans='';draw()};
const draw=(cls='')=>{box.querySelector('.g-task').textContent=task[0]+' =';const a=box.querySelector('.g-ans');a.textContent=ans||'?';a.className='g-ans '+cls;box.querySelector('.g-sc').textContent=`Dobrze: ${score}`;box.querySelector('.g-ms').textContent=`Pomyłki: ${miss}`};
const start=()=>{score=0;miss=0;t0=performance.now();
 box.innerHTML=`<div><div class="g-task"></div><div class="g-ans" aria-live="polite"></div><div class="g-meta"><span class="g-sc"></span><span class="g-tm"></span><span class="g-ms"></span></div><div class="g-bar"><i style="width:100%"></i></div></div>
 <div class="g-pad">${[7,8,9,4,5,6,1,2,3].map(n=>`<button type="button" data-k="${n}">${n}</button>`).join('')}<button type="button" data-k="del" aria-label="Usuń">⌫</button><button type="button" data-k="0">0</button><button type="button" class="ok" data-k="ok">OK</button></div>`;
 box.querySelectorAll('.g-pad button').forEach(b=>b.addEventListener('click',()=>key(b.dataset.k)));next();tick()};
const key=k=>{if(!tm)return;if(k==='del')ans=ans.slice(0,-1);else if(k==='ok'){if(!ans)return;check();return}else if(ans.length<3)ans+=k;draw();
 if(ans.length>=String(task[1]).length&&+ans===task[1])check()};
const check=()=>{if(+ans===task[1]){score++;const a=box.querySelector('.g-ans');const rc=a.getBoundingClientRect();if(score%5===0&&window.burst)window.burst(rc.left+rc.width/2,rc.top,40);task=LV[lv][1]();ans='';draw('ok')}else{miss++;const good=task[1];ans='';draw('bad');box.querySelector('.g-ans').textContent=`to ${good}`;task=LV[lv][1]();setTimeout(()=>{if(tm)draw()},800)}};
const tick=()=>{const left=Math.max(0,60-(performance.now()-t0)/1000);const e=box.querySelector('.g-tm');if(e){e.textContent=Math.ceil(left)+' s';box.querySelector('.g-bar i').style.width=(left/60*100)+'%'}if(left<=0){tm=0;end();return}tm=requestAnimationFrame(tick)};
const end=()=>{const rec=score>(best[lv]||0);if(rec){best[lv]=score;try{localStorage.setItem('km-race',JSON.stringify(best))}catch(e){}}showBest();
 const msg=score>=25?'Jesteś błyskawicą! Sowa jest pod wrażeniem.':score>=15?'Świetny wynik! Liczysz naprawdę szybko.':score>=8?'Dobra robota! Z każdym razem będzie szybciej.':'Dobry początek! Spróbuj jeszcze raz.';
 box.innerHTML=`<div class="g-end" style="grid-column:1/-1">${(window.OWL||'').replace('class="owl"','class="owl party"')}<p class="g-task" style="font-size:44px;margin:8px 0">${score} dobrze</p><p style="font-size:18px;margin:0 0 6px">${msg}</p><p style="color:#c9cbe0;margin:0 0 18px">Pomyłki: ${miss}${rec&&score?' · Nowy rekord!':''}</p><button type="button" class="g-start">Jeszcze raz!</button></div>`;
 box.querySelector('.g-start').addEventListener('click',start);if(rec&&score&&window.burst){const rc=box.getBoundingClientRect();window.burst(rc.left+rc.width/2,rc.top+80,150)}};
document.addEventListener('keydown',e=>{if(!tm||e.target.matches('input,textarea'))return;if(/^[0-9]$/.test(e.key)){key(e.key);e.preventDefault()}else if(e.key==='Backspace'){key('del');e.preventDefault()}else if(e.key==='Enter'){key('ok');e.preventDefault()}});
showBest();idle();
}
