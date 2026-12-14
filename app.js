const projects=[
['CrossRepoMind','Concept · RAG & service graphs','A payment succeeds. The order still says pending. Which repository should you open first? My idea is to compare the failing request with healthy traces, retrieve the code and contracts at the first mismatch, then replay the failure in a sandbox. I’d test it by introducing known faults and measuring how often the right change appears in the top three suspects.'],
['UNDER','Daily number game · Web','A daily number game with pixel avatars and a shared leaderboard. I wanted a quick game where a single choice could make you curious enough to come back tomorrow.','https://underr.netlify.app/','Play UNDER'],
['Patent Claim Similarity','NLP · Reinforcement learning','I used a bi-encoder to quickly compare claims, then trained an agent to decide when to ask a more expensive cross-encoder for a second opinion. On my small evaluation set, accuracy went from 92.41% to 94.94%. I’d next test whether the same policy works on unseen patents.'],
['Packet Scheduler','Deep Q-learning · Networks','I built a network simulation to compare a learned scheduling policy with first-in-first-out, round robin and strict priority queues. I tracked both throughput and latency to see when choosing a different packet first could reduce waiting time.']]
const art=i=>{
const page=box(-65,-84,130,168,white,8)+box(-48,-61,56,12,rose)+many(4,j=>box(-48,-29+j*12,91-j*4,4,ink,1,no))+box(-48,30,51,32,pink)+path('M14 62V46H25V52H39V29H50V62Z',green)
const logo=txt(300,183,'UNDER',104,'#ebf560','font-family="monospace" font-weight="900" letter-spacing="-6"')+many(4,j=>g(211+j*59,249,box(-19,-19,38,38,['#efa9ec','#82b6ff','#fb886c','#67d0b6'][j],4)+box(-10,-7,6,10,ink)+box(4,-7,6,10,ink)+line(-3,9,3,9),1,j%2?8:-8))
const nodes=many(3,k=>many(4,j=>g(130+k*170,70+j*68,box(-30,-15,60,30,[pink,'#edee8c',white][(k+j)%3],8)+g(0,0,heart,.7))))
const repo=(x,y,name,c)=>g(x,y,box(-63,-31,126,62,c,9)+txt(0,6,name,17,ink,'font-weight="bold" font-family="monospace"'))
const graph=path('M128 171H215V85H352V256H475V171H340','none','stroke-dasharray="7 6" stroke-width="4"')+repo(118,171,'orders',white)+repo(300,85,'payments','#fcdf83')+repo(301,256,'queue',white)+repo(479,171,'webhook','#bce5d8')+oval(352,172,27,27,ink)+txt(352,182,'!',31,white,'font-weight="bold"')
const arts=[graph,logo,g(194,173,page,1.25,-9)+g(405,173,page,1.25,9)+oval(300,169,53,53,ink)+txt(300,177,'≈',52,white),many(2,k=>many(4,j=>many(4,m=>line(130+k*170,70+j*68,300+k*170,70+m*68))))+nodes]
return '<div class="art" style="background:'+['#f9b5cd','#342640','#c1c1fb','#a9ded3'][i]+'"><svg viewBox="0 0 600 343" stroke="'+ink+'" stroke-width="2.5" fill="none" aria-hidden="true">'+arts[i]+'</svg></div>'}
$('#cards').innerHTML=projects.map(([t,sub],i)=>'<button class="card" data-do="p'+i+'">'+art(i)+'<b>'+t+'</b><small>'+sub+'</small></button>').join('')
const dlg=$('dialog'),article=$('article'),btn=(action,label)=>'<button data-do="'+action+'">'+label+'</button>',link=(id,label)=>'<a href="#'+id+'">'+label+'</a>'
let sound=false,audio,bubbleTimer,view='room',delay,water=0
function tone(hz=540){if(!sound||!window.AudioContext)return;audio??=new AudioContext();let a=audio.createOscillator(),v=audio.createGain();a.frequency.value=hz;v.gain.value=.05;v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.16);a.connect(v).connect(audio.destination);a.start();a.stop(audio.currentTime+.17)}
function pop(title,html,style=''){dlg.className=style;article.innerHTML='<h3>'+title+'</h3>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#tip').textContent=''}
function say(s){clearTimeout(bubbleTimer);$('#bubble').textContent=s;bubbleTimer=setTimeout(()=>$('#bubble').textContent='',3200)}
const india=()=>new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
function tick(){let [h,m]=india().split(':').map(Number);$('#hourHand').setAttribute('transform','rotate('+(30*h+m/2)+' 0 -3)');$('#minuteHand').setAttribute('transform','rotate('+6*m+' 0 -3)');$('#smallTime').textContent=india()}
tick();setInterval(tick,15000)
function camera(v){
clearTimeout(delay);view=v;resetDeskZoom();let scale={room:1,desk:innerWidth<681?1.46:2,laptop:3.5,phone:4.4}[v]
cam.style.setProperty('--scale',scale);cam.style.setProperty('--dx',v==='phone'?'-14%':'0%');cam.style.setProperty('--dy',v==='laptop'?'5%':v==='desk'?'3%':'0%')
$('#room').classList.toggle('zoom',v!=='room');all('#views button').forEach(b=>b.classList.toggle('on',b.dataset.do===v))
if(v==='laptop')delay=setTimeout(openDesktop,600)
if(v==='phone')delay=setTimeout(openPhone,480)
if(v==='desk')delay=setTimeout(()=>deskClose(),450)
}
function menu(){pop('Quick menu','<input type="search" aria-label="Find a destination" placeholder="Where to?"><div class="commands">'+['Room','About','Work','Skills','Notes','Contact'].map(s=>link(s==='Skills'?'process':s.toLowerCase(),s)).join('')+btn('music','Glue Song')+btn('play','Play Petal Dash')+btn('night','Switch lighting')+'</div>');let field=$('article input');field.focus();field.oninput=()=>all('.commands>*').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(field.value.toLowerCase()));field.onkeydown=e=>{if(e.key==='Enter')$('.commands>*:not([hidden])')?.click()}}
function action(d,b){
clearTimeout(delay);tone()
if(d.startsWith('pull'))return slideDrawer(+d.slice(-1))
if(d.startsWith('drawer'))return deskClose(+d.slice(-1))
if(d==='curtains')return drawCurtains()
if(d==='closet')return closetView()
if(d.startsWith('wick'))return toggleWick(d)
if(dlg.open&&['music','lamp','coffee'].includes(d))dlg.close()
if(d==='laptop'&&sleeping)lights(true,false)
if(['room','desk','phone','laptop'].includes(d))return camera(d)
if(/^p\d$/.test(d)){let i=+d[1],p=projects[i];return pop(p[0],art(i)+'<div class="eyebrow">'+p[1]+'</div><p>'+p[2]+'</p>'+(p[3]?'<a class="pill" href="'+p[3]+'">'+p[4]+'</a> ':'')+'<button class="pill pale" data-do="p'+((i+1)%4)+'">Next project</button>')}
switch(d){
case 'menu':menu();break
case 'tips':pop('Look around','<p>Move your cursor or tap objects to explore. Open the desk drawers, light the candles, or tap the speaker for Glue Song. Tap a curtain to open or close both sides. Pinch or use the zoom slider to move closer to the desk. Tap the window for weather or my character for a chat. Click my chair to see me put on headphones. Turn off the light to tuck me into bed.</p><p>Press Ctrl / ⌘ K for shortcuts. Esc brings you back. There’s a game at the bottom, too.</p><button class="pill" data-do="play">Play Petal Dash</button>');break
case 'night':lights(document.body.classList.contains('night'),true);if(dlg.open)dlg.close();break
case 'sound':sound=!sound;b.setAttribute('aria-label',sound?'Turn sound off':'Turn sound on');b.querySelector('path').setAttribute('d','M3 9h4l5-5v16l-5-5H3z'+(sound?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 10l5 5m-5 0 5-5'));tone(820);break
case 'me':if(sleeping){lights(true,true)}else{greetAnvi()};break
case 'music':if(!sleeping)sitDown(true);playMusic();break
case 'lamp':lights(!room.classList.contains('lampOn'),false);break
case 'sit':sitDown();break
case 'weather':weatherMenu();break
case 'notes':pop('My diary',$('#notes').innerHTML.split('</h2>')[1].replaceAll('waiting',''));break
case 'about':location.hash='about';break
case 'cat':petCat();break
case 'grow':bouquet(++water);break
case 'time':say('It’s '+india()+' in India.');break
case 'coffee':say('Coffee acquired! +5 focus');tone(1000);break
case 'nap':lights(sleeping,true);break
case 'copy':navigator.clipboard.writeText('anvirajpoot8@gmail.com').then(()=>{b.textContent='Copied!';setTimeout(()=>b.textContent='Copy',2000)}).catch(()=>{let r=document.createRange();r.selectNodeContents($('.links a').lastChild);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected'});break
default:gameAction(d)
}}
dlg.onclose=()=>{article.innerHTML='';if(view!=='room')camera('room')}
document.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.x'))return dlg.close();let a=e.target.closest('a');if(a){if(dlg.open)dlg.close();if(a.hash==='#room'){stage.style.removeProperty('--pan');camera('room')};return}let b=e.target.closest('[data-do]');if(b)action(b.dataset.do,b)})
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)){e.preventDefault();dlg.open?dlg.close():menu()}else if(e.key==='Escape'&&!dlg.open){camera('room');gameAction('exit')}else if(e.target.matches('.hot')&&['Enter',' '].includes(e.key)){e.preventDefault();action(e.target.dataset.do,e.target)}})
const tip=$('#tip')
$('#room').onpointermove=e=>{if(e.pointerType==='touch')return;let t=e.target.closest('.hot,.avatar');tip.textContent=t?.getAttribute('aria-label')||'';tip.style.left=Math.min(innerWidth-tip.offsetWidth-10,e.clientX+16)+'px';tip.style.top=e.clientY-45+'px'
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
cam.style.setProperty('--ry',(e.clientX/innerWidth-.5)*5+'deg');cam.style.setProperty('--rx',(.5-e.clientY/innerHeight)*4+'deg')}
$('#room').onpointerleave=()=>tip.textContent=''
all('.sticker').forEach(b=>b.onpointerdown=e=>{let x=e.clientX-b.offsetLeft,y=e.clientY-b.offsetTop;b.setPointerCapture(e.pointerId);b.onpointermove=ev=>{b.style.right='auto';b.style.left=Math.max(0,Math.min(innerWidth-b.offsetWidth,ev.clientX-x))+'px';b.style.top=Math.max(0,Math.min(b.parentElement.offsetHeight-b.offsetHeight,ev.clientY-y))+'px'};b.onlostpointercapture=()=>b.onpointermove=null})
function scrollUpdate(){let active=all('main>section').filter(s=>s.getBoundingClientRect().top<innerHeight*.45).pop();all('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+active?.id));$('header').classList.toggle('away',scrollY>100);tip.textContent=''}
addEventListener('scroll',scrollUpdate);scrollUpdate()
const stage=$('#stage')
let pan=null
$('#room').addEventListener('pointerdown',e=>{if(room.classList.contains('inspected')||e.target.closest('.controls,#chat,#weatherList,#zoomTools')||innerWidth>930||view!=='room')return;pan={x:e.clientX,l:stage.offsetLeft}})
$('#room').addEventListener('pointermove',e=>{if(!pan||Math.abs(e.clientX-pan.x)<7)return;$('#room').setPointerCapture(e.pointerId);let range=Math.max(0,(stage.offsetWidth-innerWidth)/2);stage.style.setProperty('--pan',innerWidth/2+Math.max(-range,Math.min(range,pan.l+e.clientX-pan.x-innerWidth/2))+'px')})
for(let k of ['pointerup','pointercancel'])window.addEventListener(k,()=>pan=null)
addEventListener('resize',()=>stage.style.removeProperty('--pan'))
let skills='<div>'+['Python','FastAPI','PyTorch','C++','SQL','Flask','React','OCR','Embeddings'].map(t=>'<span>'+t+'</span>').join('')+'</div>'
$('#about').insertAdjacentHTML('beforeend','<div class="stack">'+skills+skills+'</div>')
$('nav a[href="#notes"]').insertAdjacentHTML('beforebegin',link('process','Skills'))
const appear=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');appear.unobserve(e.target)}}))
all('.page h2,.page .card,main details').forEach(el=>{el.classList.add('waiting');appear.observe(el)})
