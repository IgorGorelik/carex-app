{
const $=i=>document.getElementById(i)
// устройство посетителя: Apple — App Store, Android — файл, остальным обе кнопки
const forWhom=w=>document.querySelectorAll('[data-for]').forEach(x=>x.hidden=!!w&&x.dataset.for!==w)
const ua=navigator.userAgent
forWhom(/Android/i.test(ua)?'android':/iPhone|iPad|iPod|Macintosh/.test(ua)?'apple':'')

if($('tubes')){const R=[['סגול','#8e5bd0','EDTA','ספירת דם, NAT, WNV'],['ורוד','#e8749f','EDTA','כמו סגול, אך ספציפי לסוג הדם'],['אדום','#d9453c','Clot activator','ביוכימיה'],['תכלת','#5bb6e0','Sodium Citrate','בדיקות קרישה'],['צהוב','#e5b93c','GEL','ביוכימיה, אנדוקרינולוגיה, אימונולוגיה']]
const t=$('tubes');t.innerHTML=R.map(r=>`<button type="button" aria-pressed="false" style="--k:${r[1]}"><i></i>${r[0]}</button>`).join('')
;[...t.children].forEach((b,i)=>b.addEventListener('click',()=>{for(const x of t.children)x.setAttribute('aria-pressed',x===b)
$('tubeT').innerHTML=`<b>פקק ${R[i][0]} · <bdi dir="ltr">${R[i][2]}</bdi></b>${R[i][3]}`}))}
// макет: посмотреть глазами другого устройства
for(const b of document.querySelectorAll('.asif button'))b.addEventListener('click',()=>{forWhom(b.dataset.as);for(const x of document.querySelectorAll('.asif button'))x.setAttribute('aria-pressed',x===b);try{sessionStorage.as=b.dataset.as}catch{}})
if(document.querySelector('.asif')){let s;try{s=sessionStorage.as}catch{}document.querySelector(`.asif [data-as="${s??''}"]`).click()}

const T=[
['vitals','מדדים','#0b77a3','דופק, נשימות ולחץ דם לכל גיל, מפג ועד מבוגר.','<path d="M4 26h9l5-15 8 28 6-19 3 6h9"/>'],
['shock','הלם','#c4430f','סוגי ההלם זה לצד זה, והסימנים שמבדילים ביניהם.','<path d="M24 5c8 11 13 17 13 24a13 13 0 0 1-26 0c0-7 5-13 13-24z" fill="currentColor"/>'],
['cpr','החייאה','#cc1f30','מבוגר וילד, יילוד או טביעה, ומטרונום בהקשה אחת.','<path d="M24 42S5 30 5 17a10 10 0 0 1 19-5 10 10 0 0 1 19 5c0 13-19 25-19 25z"/><path d="M26 15l-7 10h9l-5 9"/>'],
['abc','מצבים','#2b5bd0','21 מצבים, מסודרים לפי ABCD: נתיב אוויר, נשימה, מחזור דם והכרה, ובסוף מצבים מיוחדים.','<path d="M24 6v36M8 15l32 18M40 15L8 33" stroke-width="8"/>'],
['filter','תסמין','#5f49bd','25 תסמינים. בוחרים את מה שרואים, או את מה שהמטופל מספר.','<circle cx="20" cy="16" r="8"/><path d="M5 42c0-9 6-14 15-14s15 5 15 14M36 6c6-2 9 5 3 8v3M39 23v.1"/>'],
['ambcheck','בדיקה','#17794a','בדיקת האמבולנס בתחילת המשמרת, סעיף אחר סעיף.','<path d="M6 13l4 4 7-8M6 33l4 4 7-8M24 13h18M24 34h18"/>'],
['anamnesis','אנמנזה','#8a5f00','מבנה קבוע לתיעוד, כדי ששום פרט לא יישכח בדרך.','<path d="M10 10h28v32H10zM18 6h12v8H18zM17 23h14M17 31h14"/>'],
['meds','תרופות','#a51350','השם המסחרי, השם הגנרי, ולמה התרופה משמשת.','<path d="M9 25L25 9a9 9 0 0 1 13 13L22 38A9 9 0 0 1 9 25zM17 17l13 13"/>'],
['hosp','בתי חולים','#0f7268','מה מתאים לכל מטופל, וניווט בהקשה.','<path d="M8 42V8h20v34M28 20h12v22M4 42h40M15 17h6M18 14v6M15 29h6"/>'],
['psych','פסיכיאטריה','#7b3fa0','מיון פסיכיאטרי: לאן נוסעים, ומה יש בכל מקום.','<path d="M16 42v-8h-6v-8l-4-2 5-8C12 9 19 5 26 5c10 0 16 7 16 16 0 7-4 10-6 13v8M20 18a5 5 0 1 1 7 5l-2 3"/>']]
if($('tiles')){
const box=$('tiles')
box.innerHTML=T.map((t,i)=>`<button type="button" id="t-${t[0]}" style="--t:${t[2]}" aria-pressed="${!i}"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t[4]}</svg>${t[1]}</button>`).join('')
const show=t=>{for(const b of box.children)b.setAttribute('aria-pressed',b.id==='t-'+t[0]);for(const[k,m]of[['pl','light'],['pd','dark']]){$(k).src=`img/${t[0]}-${m}.jpg`;$(k).alt='מסך '+t[1]}
$('say').innerHTML=`<b>${t[1]}</b>${t[3]}`}
T.forEach(t=>$('t-'+t[0]).addEventListener('click',()=>show(t)));show(T[0])

let ctx,timer,next=0
const beat=$('beat'),stop=()=>{clearInterval(timer);timer=0;beat.setAttribute('aria-pressed','false');$('beatT').textContent='הקישו להפעלה'}
beat.addEventListener('click',()=>{if(timer)return stop()
try{ctx=ctx||new(window.AudioContext||webkitAudioContext)();ctx.resume()}catch{ctx=null}
beat.setAttribute('aria-pressed','true');$('beatT').textContent='הקישו לעצירה'
const now=()=>ctx&&ctx.state==='running'?ctx.currentTime:performance.now()/1000
let clock=now,base=now()+.08,n=0
timer=setInterval(()=>{if(clock()+5<base+n*60/110){base=now();n=0}
if(clock()<base+n*60/110)return
n++;beat.classList.remove('hit');void beat.offsetWidth;beat.classList.add('hit')
if(ctx&&ctx.state==='running'){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=880;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.08)}},8)})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stop()})

}
const secs=[...document.querySelectorAll('main>section')]
const at=()=>{let s=secs[0];for(const x of secs)if(x.getBoundingClientRect().top<innerHeight*.45)s=x
s.dataset.c?document.body.dataset.at=s.dataset.c:delete document.body.dataset.at
for(const a of document.querySelectorAll('nav a'))a.hash==='#'+s.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}
addEventListener('scroll',at,{passive:true});at()
}

/* руководство: одна глава за раз, поиск по всем */
const gd=document.querySelector('.guide');
if(gd){
const arts=[...gd.querySelectorAll('article')],cov=[...gd.querySelectorAll('.covers a')],turn=gd.querySelector('#turn'),q=gd.querySelector('#q'),qn=gd.querySelector('#qn');
const norm=t=>t.replace(/["'״׳„”“]/g,'').replace(/־/g,' ').toLowerCase();
const link=(a,t)=>{const l=document.createElement('a');l.href='#'+a.id;l.textContent=t+a.querySelector('h2').textContent;return l};
const show=id=>{const n=arts.findIndex(a=>a.id===id);arts.forEach((a,i)=>i===n?a.removeAttribute('hidden'):a.setAttribute('hidden','until-found'));cov.forEach((c,i)=>i===n?c.setAttribute('aria-current','true'):c.removeAttribute('aria-current'));
turn.replaceChildren();turn.hidden=n<0;if(n>0)turn.append(link(arts[n-1],'הקודם: '));if(n>=0&&n<arts.length-1)turn.append(link(arts[n+1],'הבא: '))};
const go=()=>{const id=location.hash.slice(1);show(id);const a=arts.find(x=>x.id===id);if(a)a.scrollIntoView()};
arts.forEach(a=>a.addEventListener('beforematch',()=>show(a.id)));
addEventListener('hashchange',go);go();
q.addEventListener('input',()=>{const w=norm(q.value).trim().split(/\s+/).filter(Boolean);let c=0;arts.forEach((a,i)=>{const t=norm(a.textContent),ok=w.every(x=>t.includes(x));cov[i].hidden=!ok;c+=ok});qn.textContent=!w.length?'':c===0?'לא נמצא פרק. נסו מילה אחרת.':c===1?'נמצא בפרק אחד':`נמצא ב־${c} פרקים`})}

/* отчёт об ошибке: ничего не уходит, пока человек не отправит сам на GitHub */
const rep=document.querySelector('#rep');
if(rep){
const v=i=>document.querySelector(i).value.trim(),text=()=>`מכשיר: ${v('#r-dev')||'לא צוין'}\nגרסת CARE-X: ${v('#r-ver')||'לא צוינה'}\n\n${v('#r-what')}`,say=document.querySelector('#r-say'),cp=document.querySelector('#r-copy');
const need=()=>{if(v('#r-what'))return true;say.textContent='כתבו קודם מה קרה.';document.querySelector('#r-what').focus();return false};
rep.addEventListener('submit',e=>{e.preventDefault();if(!need())return;let t=text(),u;do{u=`${rep.dataset.to}?labels=problem&title=${encodeURIComponent('שגיאה ב־CARE-X')}&body=${encodeURIComponent(t)}`;if(u.length<5800)break;t=t.slice(0,-20)}while(t);open(u,'_blank','noopener')});
cp.addEventListener('click',async()=>{if(!need())return;try{await navigator.clipboard.writeText(text());say.textContent='הדיווח הועתק.'}catch{say.textContent='ההעתקה לא הצליחה. סמנו את הטקסט והעתיקו ידנית.'}})}

/* меню закрывается выбором пункта, нажатием мимо и Esc */
const menu=document.querySelector('.menu');
document.addEventListener('click',e=>{if(menu.open&&(!menu.contains(e.target)||e.target.closest('a')))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});

/* бирка качнётся, и перо выведет имена; движение пера общее с приложением (HelloPen.swift) */
const sig=document.querySelector('#sig');
if(sig&&'IntersectionObserver'in window){
const calm=!document.documentElement.classList.contains('move'),hang=sig.closest('.hang');
const write=async()=>{const d=await(await fetch('img/us-names.json')).json(),shape=new Path2D(d.outline),ALL=d.strokes.flatMap(o=>o.slice(1).map((b,i)=>[o[i],b])),END=ALL.at(-1)[1][3],DRY=900,B=[35,80,107],WET=B.map(v=>v*.27),SLOW=B.map(v=>v*.7),FAST=B.map(v=>v*1.18);
const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)),ease=k=>1-(1-Math.min(1,k))**3,c=document.createElement('canvas'),g=c.getContext('2d'),q=Math.max(2,devicePixelRatio||1);
c.setAttribute('aria-hidden','true');c.width=Math.round(sig.clientWidth*q);c.height=Math.round(c.width*d.height/d.width);sig.append(c);sig.classList.add('pen');
const z=c.width/d.width,dry=document.createElement('canvas');dry.width=c.width;dry.height=c.height;const o=dry.getContext('2d');g.scale(z,z);o.scale(z,z);let done=0;
const seg=(g,[a,b],t)=>{const age=t-a[3],f=Math.min(1,age/Math.max(1,b[3]-a[3])),x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,R=b[2]*(.8+.3*ease(age/120))+.25,dx=x-a[0],dy=y-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*R,ny=dx/l*R;
g.fillStyle=`rgb(${mix(WET,mix(SLOW,FAST,Math.min(1,b[4]*1.25)),ease(age/DRY))})`;for(const[u,v]of[[a[0],a[1]],[x,y]]){g.beginPath();g.arc(u,v,R,0,7);g.fill()}
g.beginPath();g.moveTo(a[0]+nx,a[1]+ny);g.lineTo(x+nx,y+ny);g.lineTo(x-nx,y-ny);g.lineTo(a[0]-nx,a[1]-ny);g.fill()};
const draw=t=>{g.clearRect(0,0,d.width,d.height);while(done<ALL.length&&t-ALL[done][1][3]>DRY)seg(o,ALL[done++],t);g.save();g.clip(shape);
if(t>END){g.globalAlpha=Math.min(1,(t-END)/400);g.fillStyle=`rgb(${B})`;g.fill(shape);g.globalAlpha=1}
g.drawImage(dry,0,0,d.width,d.height);for(let i=done;i<ALL.length&&ALL[i][0][3]<=t;i++)seg(g,ALL[i],t);g.restore()};
if(calm)return draw(1e6);const t0=performance.now(),go=n=>{const t=Math.max(0,n-t0);draw(t);if(t<END+DRY+500)requestAnimationFrame(go)};requestAnimationFrame(go)};
const see=new IntersectionObserver(e=>{if(!e.some(x=>x.isIntersecting))return;see.disconnect();if(!calm)hang.classList.add('drop');setTimeout(()=>write().catch(()=>{}),calm?0:900)},{threshold:.35});see.observe(sig.closest('.tag'))}

/* праздники языка и страны посетителя: FestiveKit; в обычный день ничего нет. page — что стоит поверх летящего на остальной странице */
const first=document.querySelector('.hero');
if(window.Festive&&first){
const start=()=>Festive.start({language:'he',hero:first,caps:'.cross .orange,.cross .yellow,.cross .red,.pill',words:'h1,.lead,small',page:'main>section:not(.hero)>.in,.ours>*,footer>.in',holiday:new URLSearchParams(location.search).get('holiday')||undefined});
let fest=start();
if(fest.holiday){
document.querySelector('#beat').addEventListener('pointerdown',e=>e.stopPropagation()); /* метроном החייאה — без конфетти */
const all=[document.querySelector('header nav'),menu.querySelector('div')].map(p=>{const b=document.createElement('button');b.type='button';b.className='fest';b.setAttribute('role','switch');b.textContent=fest.label;b.onclick=()=>{fest.toggle();show()};p.append(b);return b});
const show=()=>{document.documentElement.classList.toggle('party',fest.on);all.forEach(b=>b.setAttribute('aria-checked',fest.on))};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{fest.stop();fest=start();show()});
first.classList.add('gar');show()}}
