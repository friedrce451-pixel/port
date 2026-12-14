const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const room=$('#room')
function pixelShape(rows,palette,unit=4){return rows.map((row,y)=>[...row].map((c,x)=>c==='.'?'':box(x*unit,y*unit,unit+.06,unit+.06,palette[c],0,no)).join('')).join('')}
const lily=['......oo......','.....owwo.....','o....owwo....o','owoo.owwo.oowo','owwwoowwoowwwo','.owwpwwwwpwwo.','..owwpggpwwo..','...opgyygpo...','..owwpyypwwo..','.owwpwwwwpwwo.','owwooowwooowwo','oo...owwo...oo','......oo......']
function bouquet(k){
 const hues=[['#b87984','#fffdf8','#ffcad4'],['#ae6378','#ffd9e5','#ff9eb3'],['#bb845d','#fff3ce','#ffcb97']]
 $('#blooms').innerHTML=path('M0 -12V-88M-3 -18L-26 -60M5 -18L23 -66','none','stroke="#517b50" stroke-width="4"')+
 path('M0 -26H-17V-30H-27V-38H-34V-46H-24V-42H-12ZM2 -23H17V-29H25V-34H33V-45H23V-40H14Z','#79a865','stroke="#497553" stroke-width="2"')+
 [[0,-89],[-24,-60],[22,-62]].map(([x,y],i)=>{const [o,w,p]=hues[(k+(i===1?1:0))%3];return g(x-21,y-21,pixelShape(lily,{o,w,p,g:'#b45f35',y:'#ffc44f'},3))}).join('')
if(k)$('#blooms').animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}],400)
}
bouquet(0)
const weathers=['Sunny','Rain','Snow','Sunset']
room.insertAdjacentHTML('beforeend','<div id="weatherList" hidden>'+weathers.map(w=>'<button>'+w+'</button>').join('')+'</div><div id="chat" hidden><button id="skipTalk" aria-label="Close conversation">×</button><div class="byline">♥ ANVI</div><div id="talkText" aria-live="polite"></div><div class="choices"></div></div>')
const weatherList=$('#weatherList')
function weatherMenu(){
weatherList.hidden=!weatherList.hidden
$('#chat').hidden=true
if(weatherList.hidden)return
let r=$('[data-do=weather]').getBoundingClientRect()
weatherList.style.left=Math.max(6,Math.min(innerWidth-weatherList.offsetWidth-24,r.left+r.width/2-weatherList.offsetWidth/2))+'px'
weatherList.style.top=(r.bottom-room.getBoundingClientRect().top-25)+'px'
}
function setWeather(i){
room.dataset.weather=i
all('#weatherList button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
let scene=''
if(i===1||i===2){
scene=box(116,195,268,215,i===1?'#36486e':'#dadfed',0,no+' opacity=".32"')+many(3,k=>g(110+k*86,246+k%2*17,cloud,1.2,0,'opacity=".84"'))
scene+=many(68,k=>g(122+(k*89)%273,188+(k*43)%226,'<g class="'+(i===1?'rain':'snow')+'" style="animation-delay:-'+(k*.193)+'s">'+(i===1?path('M0 0l-4 13','none','stroke="#e5f6ff" stroke-width="2"'):box(0,0,k%3+3,k%3+3,white,0,no))+'</g>'))
}
if(i===3)scene=box(116,195,268,215,'#e96b73',0,no+' opacity=".2"')+oval(286,311,32,32,'#ffe490',no)+many(7,k=>g(140+k*38,219+k%3*19,shine,.36))
$('#forecast').innerHTML=scene;weatherList.hidden=true
}
all('#weatherList button').forEach((b,i)=>b.onclick=()=>setWeather(i));setWeather(0)
const chat=$('#chat'),talkText=$('#talkText')
let typing
function openTalk(i=0){
if(dlg.open)dlg.close()
if(view!=='room')camera('room')
weatherList.hidden=true
chat.hidden=false
let lines=['Hi! I’m Anvi Rajpoot. I study computer science in India, and I build AI tools and tiny games.','I’m curious about how models make decisions. One of my agents learns when to ask another model for a second opinion.','My favourite kind of side project starts with a “what if?” That’s how I ended up building UNDER, a game about one number.']
let line=lines[i],n=0;clearInterval(typing)
talkText.textContent=reduced.matches?line:''
if(!reduced.matches)typing=setInterval(()=>{talkText.textContent=line.slice(0,++n);if(n>=line.length)clearInterval(typing)},20)
talkText.onclick=()=>{clearInterval(typing);talkText.textContent=line}
$('.choices').innerHTML=(i<2?'<button id="talkNext">Next ▸</button>':'<a href="#contact">Say hi ♥</a>')+'<a href="#work">Projects</a>'
if($('#talkNext'))$('#talkNext').onclick=()=>openTalk(i+1)
}
$('#skipTalk').onclick=()=>chat.hidden=true
document.addEventListener('click',e=>{
if(!e.target.closest('#weatherList,[data-do=weather]'))weatherList.hidden=true
if(!e.target.closest('#chat button,[data-do=me],#talkText')&&!e.target.matches('#talkNext'))chat.hidden=true
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'){weatherList.hidden=chat.hidden=true;if(!musicBox.hidden)hideMusic()}})

// Walk along the floor, then jump onto the bed and the cabinet.
const walking=path('M-29 -16Q-53 -13 -49 -42Q-47 -50 -42 -44Q-45 -24 -26 -25',dark)+oval(-5,-21,32,16,dark)+many(4,i=>box(-30+i*15,-18,8,18,i%2?ink:dark,3,'class="paw paw'+i+'"'))+path('M5 -33L5 -56L18 -47H32L45 -56L45 -31Q43 -18 24 -18Q7 -18 5 -33Z',dark)+oval(15,-34,2,3,white,no)+oval(35,-34,2,3,white,no)+oval(25,-30,2.5,1.5,pink,no)
layer(78,hot('cat','Pet the cat','<g id="kitty"><g id="napCat">'+cat+'</g><g id="walkCat">'+walking+'</g></g>'))
const kitty=$('#kitty')
const route=[[1262,465,3100],[1235,570,780,110],[1110,650,1500],[825,665,3400],[525,656,3600],[302,579,990,110],[174,560,1900],[174,560,4600],[334,574,1800],[466,642,850,100],[770,665,3900],[1010,642,2700],[1254,575,2900],[1262,465,780,105]]
let leg=0,elapsed=0,prevTime=0,freeze=0
function wander(t){
const a=route[leg],b=route[(leg+1)%route.length]
if(t>freeze&&!reduced.matches&&scrollY<innerHeight&&!dlg.open&&view==='room')elapsed+=Math.min(t-prevTime,50)
prevTime=t
let u=Math.min(1,elapsed/b[2]),x=a[0]+(b[0]-a[0])*u,v=a[1]+(b[1]-a[1])*u
let asleep=b[0]===a[0]||reduced.matches
kitty.classList.toggle('rest',asleep)
kitty.setAttribute('transform','translate('+x+' '+(v-(b[3]||0)*4*u*(1-u)-(asleep?0:3*Math.abs(Math.sin(t/115))))+') scale('+(b[0]<a[0]?-1:1)+' 1)')
if(u===1){elapsed=0;leg=(leg+1)%route.length}
requestAnimationFrame(wander)
}
leg=route.length-1;requestAnimationFrame(wander)
function petCat(){freeze=performance.now()+1500;tone(990);say('Prrrr… ♥');kitty.animate([{translate:'0 0'},{translate:'0 -17px'},{translate:'0 0'}],420)}
const story=[
['Applied AI','I use Python to train and evaluate models. For my patent matching agent, I compared two kinds of text encoders and trained a policy to decide when a second opinion was worth the cost.',['..aaaa..','.abbbba.','ababbaba','abbbbbba','.abbbba.','..abba..','..aaaa..','...aa...']],
['Backend','I build APIs with FastAPI and Flask, connect them to interfaces and use SQL to keep data organised. In UNDER, I worked on how to rank tied scores consistently.',['aaaaaaa','abbbbba','abaaaba','aaaaaaa','abbbbba','abaaaba','aaaaaaa']],
['Web & games','I use JavaScript, React and CSS to build interactive interfaces. I like working on the small details, from a pixel avatar to the moment a leaderboard reveals your rank.',['.a...a.','.aaaaa.','abbbbba','abababa','abbbbba','.aaaaa.']],
['Networks','I model how packets move through queues and compare scheduling strategies. My DQN project taught me to check throughput alongside latency, because one number can hide a trade-off.',['aa...aa','aa...aa','.a...a.','.aaaaa.','...a...','..aaa..','..aba..','..aaa..']],
['Research','I turn a question into a test. For my blink authentication idea, that means separating recording sessions and measuring how often the model accepts someone it has never seen before.',['.aaaa...','abbbba..','abbbba..','abbbba..','.aaaaa..','.....aa.','......aa']]
]
$('#steps').innerHTML=story.map(([title,body,pattern],i)=>'<button style="--card:'+['#ffe493','#bcd9ff','#ffc9de','#c4edc4','#d8cbff'][i]+'"><svg aria-hidden="true" viewBox="0 0 90 85">'+g(5,3,pixelShape(pattern,{a:ink,b:white},10))+'</svg>'+title+'</button>').join('')
function pickStep(i){all('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#story').innerHTML=story[i][1]+(i===2?' <a href="https://underr.netlify.app/">Play UNDER</a>':'')}
all('#steps button').forEach((b,i)=>b.onclick=()=>pickStep(i));pickStep(0)
const contactIcons=['✉','⌘','in']
all('.links a').forEach((a,i)=>{a.insertAdjacentHTML('afterbegin','<span aria-hidden="true">'+contactIcons[i]+'</span>');a.onpointermove=e=>{let r=a.getBoundingClientRect();a.style.translate=((e.clientX-r.left)/r.width-.5)*12+'px '+((e.clientY-r.top)/r.height-.5)*9+'px'};a.onpointerleave=()=>a.style.translate=''})
$('.links').insertAdjacentHTML('beforeend','<button id="compose">Write a note</button>')
$('#compose').onclick=()=>{pop('Write me a note','<form><label>Subject<input required maxlength="100" value="Hello Anvi!"></label><label>Message<textarea required rows="5" placeholder="I’d love to chat about…"></textarea></label><button class="pill">Open email draft</button></form>');$('article form').onsubmit=e=>{e.preventDefault();location.href='mailto:anvirajpoot8@gmail.com?subject='+encodeURIComponent($('article input').value)+'&body='+encodeURIComponent($('article textarea').value)}}
