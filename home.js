const greeting='welcome to my room'
let introLetters=0
function enterRoom(){
 $('#welcome').textContent=greeting.slice(0,reduced.matches?greeting.length:++introLetters)
 if(!reduced.matches&&introLetters<greeting.length)setTimeout(enterRoom,92)
}
document.fonts.load('40px Petal').then(enterRoom,enterRoom)
const chatter=['Did I save that file?','My cat just committed to main.','One more bug, then tea.','I think better when it rains.','Psst… try the drawers!','Is it too late for coffee?','I made a game downstairs!','New plan. Pet the cat.']
room.insertAdjacentHTML('beforeend','<div id="asideLine" hidden></div>')
const quip=$('#asideLine')
let lastQuip=-1
function whisper(){
 setTimeout(whisper,13000+Math.random()*9000)
 if(room.classList.contains("leaving")||sleeping||journey||dlg.open||!chat.hidden||scrollY>innerHeight*.35||document.hidden||view!=='room'||reduced.matches)return
 let r=actor.getBoundingClientRect()
 if(r.right<20||r.left>innerWidth-20)return
 lastQuip=(lastQuip+1+Math.floor(Math.random()*(chatter.length-1)))%chatter.length
 quip.textContent=chatter[lastQuip];quip.hidden=false
 quip.style.left=Math.min(innerWidth-quip.offsetWidth-10,Math.max(8,r.left+r.width/2-quip.offsetWidth/2))+'px'
 quip.style.top=(r.top-room.getBoundingClientRect().top-quip.offsetHeight-9)+'px'
 pauseUntil=Math.max(performance.now()+3500,pauseUntil)
 setTimeout(()=>quip.hidden=true,3300)
}
setTimeout(whisper,8500)
document.addEventListener('pointerdown',()=>quip.hidden=true)
document.body.insertAdjacentHTML('beforeend','<aside id="player" aria-label="Music player" hidden><div class="bar"><strong>♫ Glue Song</strong><button id="minSong" aria-label="Minimize player">−</button><button id="stopSong" aria-label="Close and stop music">×</button></div><span class="artist">beabadoobee</span><div id="track"><audio controls loop preload="none" src="glue-song.mp3" aria-label="Glue Song by beabadoobee"></audio></div></aside><button id="mini" aria-label="Play Glue Song" hidden>♫</button>')
const musicBox=$('#player'),mini=$('#mini'),song=$('#track audio')
song.volume=.6
function hideMusic(){
 if(!musicBox.hidden)musicBox.classList.add('compact')
}
function stopMusic(){
 song.pause()
 song.currentTime=0
 musicBox.hidden=true
 mini.hidden=false
}
function playMusic(){
 musicBox.classList.remove('compact')
 musicBox.hidden=false
 mini.hidden=true
 if(song.paused)song.play().catch(()=>say('Press play to start Glue Song'))
}
song.onplay=()=>document.body.classList.add('playing')
song.onpause=()=>document.body.classList.remove('playing')
$('#minSong').onclick=()=>musicBox.classList.toggle('compact')
$('#stopSong').onclick=stopMusic
new MutationObserver(()=>{
 const small=musicBox.classList.contains('compact')
 $('#minSong').textContent=small?'+':'−'
 $('#minSong').setAttribute('aria-label',small?'Expand player':'Minimize player')
}).observe(musicBox,{attributes:true,attributeFilter:['class']})
mini.onclick=playMusic
function modalArt(style,content){
 dlg.className=style;article.innerHTML=content;tip.textContent=''
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function drawing(w,h,art){
 return '<svg viewBox="0 0 '+w+' '+h+'" stroke="'+ink+'" stroke-linejoin="round" fill="none" stroke-width="3">'+art+'</svg>'
}
function openPhone(){
 const today=new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',weekday:'long',day:'numeric',month:'long'})
 modalArt('handset','<div class="glass">'+berryScreen+'<div class="status"><time></time><i></i><span>▴ ▮▮ ▰</span></div><button id="lock"><small>'+today+'</small><time></time><span>Swipe up or tap to unlock</span></button><div id="mobileApps" hidden></div><button id="homebar" aria-label="Home"></button></div>')
 const update=()=>all('.glass time').forEach(t=>t.textContent=india())
 update();let timer=setInterval(update,10000);dlg.addEventListener('close',()=>clearInterval(timer),{once:true})
 const apps=$('#mobileApps'),lock=$('#lock')
 function unlock(){
  lock.hidden=true;apps.hidden=false
  apps.innerHTML='<div class="mobileGrid">'+['Projects','Notes','Profile'].map(appButton).join('')+'</div><div class="tray">'+['Mail','Music','Arcade'].map(appButton).join('')+'</div>'
 }
 function appButton(n){return '<button aria-label="'+n+'" data-icon="'+n+'">'+iconFor(n)+'<span>'+n+'</span></button>'}
 lock.onclick=unlock
 let from
 lock.ontouchstart=e=>from=e.touches[0].clientY
 lock.ontouchend=e=>{if(from-e.changedTouches[0].clientY>24)unlock()}
 $('#homebar').onclick=()=>{if(!lock.hidden||!$('.mobileGrid'))unlock();else{lock.hidden=false;apps.hidden=true}}
 apps.onclick=e=>{
  const n=e.target.closest('[data-icon]')?.dataset.icon
  if(!n)return
  if(n==='Music'){dlg.close();playMusic();return}
  if(n==='Arcade')return openPetals()
  const body={Projects:projects.map((p,i)=>btn('p'+i,p[0])).join(''),Notes:$('#notes').innerHTML.split('</h2>')[1].replaceAll('waiting',''),Profile:$('.intro').outerHTML,Mail:'<p>To Anvi Rajpoot</p><a href="mailto:anvirajpoot8@gmail.com">anvirajpoot8@gmail.com</a>'}
  apps.innerHTML='<section><button id="backMobile">‹ Home</button><h3>'+n+'</h3>'+body[n]+'</section>'
  $('#backMobile').onclick=unlock
 }
}
function toggleWick(d){
 const lit=room.classList.toggle(d)
 all('[data-do="'+d+'"]').forEach(el=>el.setAttribute('aria-label',(lit?'Blow out':'Light')+' swan candle '+(+d.slice(-1)+1)))
 dlg.classList.toggle(d,lit)
}
function slideDrawer(i){
 let opened
 all('.slide').forEach((el,j)=>{const show=i===j&&!el.classList.contains('pulled');el.classList.toggle('pulled',show);if(show)opened=i})
 $('#drawerName').textContent=['Lip glosses','Wired earphones','Key charms'][opened]||'Pull a drawer'

}
// Project all three pools of light in the same coordinate system as the furniture.
stage.insertAdjacentHTML('beforeend','<div id="shade"></div>')
function tinyFace(){
 return oval(-7,0,1.8,2.7,ink,no)+oval(7,0,1.8,2.7,ink,no)+oval(-11,4,3,2,'#f88e9d',no)+oval(11,4,3,2,'#f88e9d',no)+path('M-3 3Q0 7 3 3','none',thin)
}
function drawerThings(i){
 if(i===0)return many(3,j=>g(45+j*79,86,
 box(-22,-22,44,83,['#ff809f','#e85373','#f5a198'][j],13)+box(-17,-16,6,63,'#fff6ed',3,no)+box(-21,-52,42,36,['#ffe0e4','#fff1cf','#efc5e7'][j],7)+box(-22,-28,44,9,'#efb85f')+
 g(0,-52,[silkBow(),g(0,-5,heart,1.4),flower][j],1.22)+oval(0,15,17,18,'#fff1dd',thin)+g(0,14,tinyFace())+g(10,43,shine,.45)+g(-2,51,heart,.41),.96,[8,-5,7][j]))
 if(i===1){
 const cord='M60 47C25 175 199 156 188 83S34 60 82 121S223 101 162 68S24 128 48 145H210M160 42Q174 64 145 82'
 return path(cord,'none','stroke-width="8"')+path(cord,'none','stroke="white" stroke-width="5"')+many(2,k=>g(k?160:60,42,box(-6,-13,12,34,white,4)+oval(-5,-12,15,12,white)+oval(-14,-11,4,7,ink,thin),1,k?150:-30))+box(182,139,31,12,white)+box(213,142,15,6,'#ffd58c')
 }
 const charms=[oval(-11,-20,8,20,white)+oval(11,-20,8,20,white)+oval(0,0,26,23,white)+g(0,0,tinyFace(),1.27)+g(-17,-20,silkBow(),.69),path('M0 -28L9 -10L30 -7L15 7L19 28L0 17L-19 28L-15 7L-30 -7L-9 -10Z','#ffdc77')+tinyFace(),path('M-25 -6Q-22 -23 0 -22Q24 -22 24 -6Q17 27 0 29Q-17 24 -25 -6Z','#ff7992')+path('M0 -19Q-30 -13 -17 -25L-6 -24Q0 -38 6 -24Q32 -29 12 -16Z','#86bf83',thin)+tinyFace()+many(3,k=>oval(10*k-10,11,2,3,'#fff3cb',no))]
 return many(3,k=>g(46+79*k,31,oval(0,0,19,19,'none','stroke="#875035" stroke-width="8"')+oval(0,0,19,19,'none','stroke="#ffda87" stroke-width="5"')+many(4,j=>oval(0,22+j*11,6,7,[white,pink,'#f5c548','#ccaaf7'][j],thin))+g(18,28,heart,.75)+g(0,88,charms[k]),1,k*7-7))
}
function deskClose(which){
 const screenArt=sleeping?path('M601 423H839V443H601Z','#ecc2cd')+g(720,432,heart,.6):laptop.replaceAll('id="lid"','').split('<g id="lidBack">')[0]
 const tabletop=box(2,2,896,290,'#fff3ec',13)+
 g(70,34,shine)+g(87,22,shine,.46)+g(777,64,shine)+g(796,83,shine,.6)+
 path('M37 202H863L896 278H4Z','#f9e4d0')+box(4,278,892,24,'#d2a174')+
 g(0,0,oval(149,146,192,176,'url(#halo)',no),1,0,'class="nearGlow"')+
 hot('lamp','Toggle lamp',g(-621,-401,flowerLamp().replace('id="bulb"',''),1.5))+
 hot('laptop','Open laptop',g(-646,-412,screenArt,1.52))+
 many(2,i=>hot('wick'+i,'Toggle swan candle '+(i+1),g(50+67*i,272,swan(i),i?1.28:1.62)))+
 hot('music','Glue Song',g(694,244,speaker,2.05))+
 hot('phone','Open phone',g(783,139,phone.replace('id="smallTime"','').replace('12:00',india()),2.09))+
 hot('coffee','Coffee break',g(227,264,cup,1.65))
 const drawers=many(3,i=>g(10+i*295,301,'<g class="slide">'+box(0,-174,287,183,'#b07a57')+box(8,-167,271,171,'#ffe3d5')+g(18,-170,drawerThings(i))+hot('pull'+i,['Lip glosses','Wired earphones','Key charms'][i],box(0,0,287,68,'#cf8f68')+box(10,8,267,51,'#f6cc9e')+box(109,25,69,15,'#ba8054',6)+g(143,32,heart,.64))+'</g>'))
 modalArt('nearDesk '+['wick0','wick1','lampOn'].filter(c=>room.classList.contains(c)).join(' '),drawing(900,560,box(20,300,43,255,'#dfa979')+box(838,300,43,255,'#dfa979')+drawers+tabletop)+'<div id="drawerName">Pull a drawer</div>')
 if(which!=null){const label=$('#drawerName');setTimeout(()=>{if(label===$('#drawerName'))slideDrawer(which)},300)}
}
