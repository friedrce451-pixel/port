// The room and the game share the original sprite. Each room pose is drawn separately.
const actor=$('.avatar'), pose=document.createElement('canvas')
sprite.hidden=true;pose.width=320;pose.height=540;actor.append(pose)
const pen=pose.getContext('2d')
pen.imageSmoothingEnabled=false
let sleeping=false,seat=false,px=1096,py=613,actorScale=1,journey=null,pauseUntil=performance.now()+12500,headsetAt=0,lastDraw=-1,stop=0
const places=[[1005,625],[1110,611],[1010,656],[565,666],[448,615],[1012,656],[1096,613]]
const lampButton=$('[data-do=lamp]')
lampButton.setAttribute('aria-pressed','true')
function travel(x,y,s,kind){
let duration=Math.max(450,Math.hypot(x-px,y-py)*3.9)
journey={start:performance.now(),x:px,y:py,s:actorScale,endX:x,endY:y,endScale:s,duration:reduced.matches?1:duration,kind}
actor.classList.remove('inBed','seated')
actor.setAttribute('aria-label','Meet Anvi')
room.classList.add('walking');room.classList.remove('seated','inBed')
}
function sitDown(music=false){
if(sleeping)return
if(view!=="room"&&!music)camera('room')
if(seat&&!music){standUp();return}
if(seat)return
chat.hidden=true
travel(656,496,.85,'sit')
pauseUntil=Infinity
}
function standUp(){
seat=false;headsetAt=0
travel(1096,613,1,'stand')
pauseUntil=performance.now()+20000
}
function greetAnvi(){
if(seat||journey||px<960){standUp()}
pauseUntil=performance.now()+22000
openTalk()
}
function lights(on,whole){
if(view!=='room')camera('room')
if(whole)document.body.classList.toggle('night',!on)
room.classList.toggle('lampOn',whole||on);room.classList.toggle('sleep',!on)
lampButton.setAttribute('aria-pressed',String(whole||on))
chat.hidden=true
if(!on){
if(sleeping)return
sleeping=true;seat=false;headsetAt=0
if(innerWidth<=930)stage.style.setProperty('--pan',stage.offsetWidth/2+'px')
travel(160,539,.66,'sleep')
}else{
if(sleeping){stage.style.removeProperty('--pan');sleeping=false;standUp()}
}
}
function finishTravel(kind,time){
if(kind==='sit'){
seat=true;headsetAt=time;actor.classList.add('seated');room.classList.add('seated')
}else if(kind==='sleep'){
actor.classList.add('inBed');room.classList.add('inBed')
actor.setAttribute('aria-label','Wake Anvi up')
}
room.classList.remove('walking')
journey=null
}
function drawPose(time){
const asleep=actor.classList.contains('inBed'),walking=!!journey
pen.clearRect(0,0,320,540)
pen.save()
const tick=time/89
if(asleep){
pen.translate(160,347);pen.rotate(-.21);pen.translate(-143,-133)
pen.drawImage(sprite,0,0,286,251,0,0,286,251)
for(let x of [76,170]){
pen.fillStyle='#fff3f3';pen.fillRect(x,171,40,41)
pen.fillStyle='#3a2833';pen.fillRect(x+2,193,34,6);pen.fillRect(x-1,189,7,6);pen.fillRect(x+32,189,7,6)
}
pen.restore();return
}
pen.translate(17,46)
if(walking){
pen.translate(145,408);pen.rotate(Math.sin(tick)*.037);pen.translate(-145,-408)
}
if(seat){
// Back view facing the screen, with a pixel braid and headphones.
pen.fillStyle=["#8b1934","#18161c","#f4ede1","#fff9e8","#a1d2ee"][outfit.top]||"#302e45";pen.fillRect(72,202,142,195)
const hair=['.....aaaaaaa.....','...aabbbbb bbaa...','..abbbbbbbbb bba..','.abbbbbbbbbbbbba.','.abbbbbbbbbbbbba.','abbbbbbbbbbbbbbba','abbbbbbbbbbbbbbba','abbcbbbbbbbb bcbba','abbcbbbbbbbb bcbba','abbcbbbbbbbb bcbba','abbcbbbbbbbb bcbba','abbbcbbbbbbbcbbba','abbbcbbbbbbbcbbba','abbbcbbbbbbbcbbba','abbcbbbbbbbb bcbba','abbcbbbbbbbb bcbba','abbcbbbbbbbb bcbba','abbcbbbbbbbb bcbba','abbbbbbbbbbbbbbba','.aaabbbbbbbbb aaa.','....aaaaaaaaa....']
hair.forEach((row,i)=>[...row.replaceAll(' ','')].forEach((c,j)=>{if(c!=='.'){pen.fillStyle={a:'#261f25',b:'#493d3d',c:'#5f5353'}[c];pen.fillRect(7+j*16,i*16,16,16)}}))
let slide=reduced.matches?0:1-Math.min(1,(time-headsetAt)/550)
pen.translate(0,-90*slide);pen.globalAlpha=1-slide
pen.lineWidth=24;pen.strokeStyle='#2f2332';pen.beginPath();pen.arc(143,159,134,Math.PI,Math.PI*2);pen.stroke()
pen.lineWidth=12;pen.strokeStyle='#ffc3d3';pen.stroke()
for(let x of [-9,251]){pen.fillStyle='#312432';pen.fillRect(x,132,44,97);pen.fillStyle='#ffadc1';pen.fillRect(x+6,141,32,78);pen.fillStyle='#fff4ef';pen.fillRect(x+12,149,8,42)}
}else{
const look=outfitSprite();pen.drawImage(look,0,0,286,402,0,0,286,402)
for(let i=0;i<2;i++){
pen.save();pen.translate(143*i,401)
if(walking){
const swing=Math.sin(tick)*(i?1:-1)
pen.translate(i?26:117,0);pen.rotate(.27*swing);pen.translate(i?-26:-117,-Math.max(0,swing)*12)
}
pen.drawImage(look,143*i,401,143,89,0,0,143,89);pen.restore()
}
}
pen.restore()
}
function animateAnvi(time){
requestAnimationFrame(animateAnvi)
if(document.hidden||time-lastDraw<32)return
if(room.classList.contains('leaving')){
 if(journey)journey.start+=Math.max(0,time-lastDraw)
 lastDraw=time
 return
}
if(!journey&&(scrollY>innerHeight||dlg.open))return
lastDraw=time
if(!reduced.matches&&!sleeping&&!seat&&!journey&&time>pauseUntil&&view==='room'&&chat.hidden&&innerWidth>680&&!actor.matches(':hover')){
const [x,y]=places[stop++%places.length]
if(stop%9===3){sitDown();pauseUntil=time+8900}
else{travel(x,y,1,'walk');pauseUntil=time+journey.duration+5000}
}
if(seat&&time>pauseUntil&&!sleeping)standUp()
if(journey){
const j=journey,u=bound((time-j.start)/j.duration),k=ease(u)
px=j.x+(j.endX-j.x)*k
py=j.y+(j.endY-j.y)*k+Math.sin(Math.PI*k)*((j.kind==='sleep'||j.kind==='sit')?88:22)-Math.abs(Math.sin(time/89))*6
actorScale=j.s+(j.endScale-j.s)*k
if(u===1){py=j.endY;finishTravel(j.kind,time)}
}
const depth=seat?46:sleeping&&!journey?17:80
actor.style.left=(px/14.4)+'%';actor.style.bottom=((780-py)/7.8)+'%'
actor.style.transform='translate3d(-50%,0,'+depth+'px) scale('+actorScale+')'
room.classList.toggle('atHome',!journey&&!seat&&!sleeping&&px>1010)
if(img.complete)drawPose(time)
}
requestAnimationFrame(animateAnvi)
const chairEl=$('[data-do=sit]')
chairEl.setAttribute('aria-label','Sit down with headphones')
