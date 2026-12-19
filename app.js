const $=id=>document.getElementById(id),stage=$('stage'),foot=$('foot'),menu=$('menu'),note=$('note')
const icon=d=>'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+d+'</svg>',play=icon('<path fill="currentColor" d="M5 3L21 12L5 21Z"/>'),pause=icon('<path stroke-width="5" d="M7 4v16M17 4v16"/>')
const ink='#10100f',colors=['#ff501c','#9862ff','#239bff','#ff65b8','#ffd000']
function star(n,a,b){return Array.from({length:n*2},(_,i)=>{let t=i*Math.PI/n,r=i%2?a:b;return (i?'L':'M')+Math.round(Math.cos(t)*r)+' '+Math.round(Math.sin(t)*r)}).join('')+'Z'}
function face(i,x=0,y=0,r=0,s=1){
let shape=['<path d="'+star(13,111,153)+'"/>',Array.from({length:10},(_,j)=>'<circle transform="rotate('+j*36+')" cy="-92" r="53"/>').join('')+'<circle r="115"/>','<rect x="-124" y="-109" width="248" height="218" rx="62"/><path d="M-80 90L-100 146L-18 100"/>','<path d="M0 137C-242 -21 -97 -181 0 -80C103 -178 233 -20 0 137Z"/>','<circle r="125"/>'][i]
let eye=[-1,1].map(k=>'<g transform="translate('+k*32+' -28)"><ellipse rx="31" ry="47" fill="#fffdf4"/><ellipse cx="'+(i===0?10:-9)+'" cy="6" rx="15" ry="29" fill="'+ink+'" stroke="none"/><circle cx="'+(i===0?15:-4)+'" cy="-7" r="5" fill="white" stroke="none"/></g>').join('')
if(i===2)eye='<path fill="#111" d="M-94 -53H94L87 -15Q83 20 44 16Q13 15 7 -30H-7Q-12 15 -52 16Q-86 16 -90 -18Z"/><path d="M-70 -35l-6 16M-53 -35l-8 22M45 -35l-8 21" stroke="white"/>'
if(i===3)eye='<path d="M-61 -16Q-36 -53 -14 -16M14 -16Q36 -53 61 -16" fill="none" stroke-width="12"/>'
let mouth=['M-54 22Q-4 94 55 22Q-7 120 -54 22Z','M-55 24Q0 44 55 24Q8 117 -55 24Z','M-45 40Q-2 82 56 28','M-42 13Q0 24 42 13Q0 115 -42 13Z','M-74 17Q0 64 74 17Q0 158 -74 17Z'][i]
return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><g class="bob" style="animation-delay:-'+(i*.8)+'s" stroke="'+ink+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="15" fill="'+ink+'" transform="translate(1 7)">'+shape+'</g><g fill="'+colors[i]+'" stroke="none">'+shape+'</g>'+eye+'<path d="'+mouth+'" fill="'+(i===2?'none':i===4?'white':ink)+'"/>'+(i===4?'<path d="M-42 36l11 29M-5 39v39M34 34l-8 35"/>':'')+(i===3?'<path d="M-18 42Q0 22 18 42Q0 64 -18 42" stroke="none" fill="#ff6342"/>':'')+'</g></g>'}
function pile(){return '<svg id="pile" viewBox="0 0 630 570" aria-label="Пять улыбающихся персонажей">'+face(1,217,155,-17,1.03)+face(0,444,181,13,1.1)+face(2,152,365,-12,1.03)+face(3,475,387,15,1.14)+face(4,321,310,8,1.04)+'<g transform="translate(338 488) rotate(-9)"><rect x="-148" y="-52" width="296" height="112" fill="#111" rx="55"/><rect x="-148" y="-61" width="296" height="112" fill="#fffdf4" stroke="#111" stroke-width="7" rx="55"/><text text-anchor="middle" y="30" font-family="Trolleybus" font-size="99" letter-spacing="3" font-weight="400">2026</text></g><path d="M30 76q0 48 41 48q-41 0 -41 48q0 -48 -40 -48q40 0 40 -48M565 4q0 47 39 47q-39 0 -39 47q0 -47 -39 -47q39 0 39 -47M564 475q0 46 45 46q-45 0 -45 46q0 -46 -45 -46q45 0 45 -46"/></svg>'}
let idx=-1,auto=false,timer
function stop(){clearTimeout(timer)}
const vp=$('viewport')
function waiting(){return vp.scrollHeight-vp.clientHeight-vp.scrollTop>4}
function schedule(){
 stop();if(!auto||idx<0||waiting())return
 const s=slides[idx],len=[s.title,s.body,...s.qs.map(q=>q[2])].join(' ').length
 timer=setTimeout(()=>{if(waiting())return;if(idx===slides.length-1){auto=false;controls()}else show(idx+1)},Math.max(8500,2200+len*58+s.rows.length*550+(s.lex?6000:0)))
}
function go(i){menu.close();auto=true;show(i)}
function toggle(){
 if(idx<0)return go(0)
 if(waiting()){vp.scrollTop+=Math.max(90,vp.clientHeight*.78);controls();schedule();return}
 auto=!auto;controls();schedule()
}
function controls(){
 if(idx<0){foot.innerHTML='<span>01.01 — 18.12.2026</span><span>5 участников</span>';return}
 foot.innerHTML='<span>'+(idx+1)+' / '+slides.length+'</span><input class="seek" type="range" min="1" max="'+slides.length+'" value="'+(idx+1)+'" aria-label="Перейти к экрану" oninput="stop();this.previousElementSibling.textContent=this.value+' / '+slides.length" onchange="show(Number(this.value)-1)"><div class="track">'+slides.map((s,i)=>'<button onclick="go('+i+')" class="'+(idx>=i?'done':'')+'" aria-label="'+s.tag+'"></button>').join('')+'</div><div class="row controls"><button aria-label="Назад" onclick="show(idx-1)">'+icon('<path d="M16 5l-8 7 8 7"/>')+'</button><button aria-label="'+(waiting()?'Читать дальше':auto?'Пауза':'Продолжить показ')+'" onclick="toggle()">'+(waiting()?icon('<path d="M5 8l7 8 7-8"/>'):auto?pause:play)+'</button><button aria-label="'+(idx===slides.length-1?'На обложку':'Дальше')+'" onclick="show(idx+1)">'+icon('<path d="M8 5l8 7-8 7"/>')+'</button></div>'}
function show(i){
 idx=i>=slides.length||i<0?-1:i;let s=slides[idx]
 document.body.style.background=idx<0?'#c3ff00':['#ff60b2','#46baff','#ff742e','#ad83ff','#c3ff00','#ffda00'][idx%6]
 if(!s){auto=false;stage.innerHTML='<div class="cover"><div><div class="k">Telegram / Год в переписке</div><h1>СЫНЫ<br>МАМЫ</h1></div><button class="play" onclick="go(0)">'+play+'Начать историю</button><button class="jump" onclick="openGroup(slides.findIndex(s=>s.lex))">Карточки участников</button></div>'+pile()}
 else{
 let r=s.rows,q=s.qs,max=Math.max(...r.map(x=>x[1]))
 let detail=s.lex?'<div class="words">'+s.lex.map((items,j)=>'<div><small>'+(j?'Пары слов':'Слова от 4 букв')+'</small>'+items.map(([word,count])=>'<div class="row"><b>'+word+'</b><span>'+count+'</span></div>').join('')+'</div>').join('')+'</div>':r.map(([n,v])=>'<div class="stat"><div class="row"><span>'+n+'</span>'+v+'</div><div class="bar"><i style="width:'+v/max*100+'%"></i></div></div>').join('')
 stage.innerHTML='<section class="pop"><button class="section" onclick="openGroup(idx)">'+s.group+'</button><div class="k">'+s.tag+'</div><h2>'+s.title+'</h2><p>'+s.body+'</p></section><section id="right" class="pop">'+(q.length<3&&r.length<6&&!s.lex?'<svg class="pic" viewBox="-171 -170 342 340">'+face(s.face,0,0,-8)+'</svg>':'')+detail+q.map(([n,d,t])=>'<div class="quote"><small>'+n+' · '+d+'</small>«'+t+'»</div>').join('')+'</section>'
 }
 if(s?.finale)stage.innerHTML='<section class="pop"><div class="k">'+s.tag+'</div><h2>'+s.title+'</h2><p>'+s.body+'</p><button class="jump" onclick="show(-1)">Вернуться на обложку</button></section>'+pile().replace('>2026<','>2027<')
 if(s){
 const longest=Math.max(...s.title.split(/\s+/).map(w=>w.length))
 stage.style.setProperty('--chars',longest);stage.style.setProperty('--fit',76/longest+'vw')
 stage.style.setProperty('--small',174/longest+'vw')
 }
 vp.scrollTop=0;wasWaiting=waiting();controls();schedule()
}

const groups=[...new Set(slides.map(s=>s.group))]
$('list').innerHTML=groups.map((name,j)=>'<details id="g'+j+'"><summary>'+name+'<small>'+slides.filter(x=>x.group===name).length+'</small></summary>'+slides.map((s,i)=>s.group!==name?'':'<button onclick="go('+i+')">'+(s.lex?s.title+' · '+s.tag:s.tag+' · '+s.title)+'</button>').join('')+'</details>').join('')
function openGroup(i){
 auto=false;stop();controls()
 groups.forEach((name,j)=>$('g'+j).open=slides[i]?.group===name)
 menu.showModal();menu.scrollTop=0
}
document.querySelector('nav button:last-child').onclick=()=>openGroup(-1)
document.onkeydown=e=>{if(menu.open||e.target.type==='range')return;if(e.key==='ArrowRight')idx<0?go(0):show(idx+1);if(e.key==='ArrowLeft')show(idx-1);if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}}
let start
stage.ontouchstart=e=>{
 const t=e.touches[0]
 start=e.touches.length===1&&!e.target.closest('button,input')?[t.clientX,t.clientY]:null
}
stage.ontouchmove=e=>{if(e.touches.length>1)start=null}
stage.ontouchcancel=()=>start=null
stage.ontouchend=e=>{
 if(!start||e.touches.length)return
 const t=e.changedTouches[0],dx=start[0]-t.clientX,dy=start[1]-t.clientY
 start=null
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.65){
 if(idx<0){if(dx>0)go(0)}else show(idx+Math.sign(dx))
 }
}
let wasWaiting=false
function refresh(){
 if(menu.open)return
 wasWaiting=waiting();controls();schedule()
}
vp.onscroll=()=>{if(wasWaiting!==waiting())refresh()}
window.onresize=refresh
if(window.ResizeObserver){const observer=new ResizeObserver(refresh);observer.observe(stage);observer.observe(vp)}
if(document.fonts)document.fonts.ready.then(refresh)
show(-1)

if(stage.innerHTML && typeof menu.showModal==='function')document.documentElement?.classList.add('interactive')
