const game=$('#game'),greet=$('#greet')
game.insertAdjacentHTML('afterbegin','<div id="pin"><canvas id="swarm" aria-hidden="true"></canvas></div>')
const pin=$('#pin'),swarm=$('#swarm'),brush=swarm.getContext('2d')
pin.append(greet,arcade)
greet.innerHTML='<span class="pill">▶ &nbsp; Play a game</span><small>Scroll to play</small>'
arcade.hidden=false
const bound=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x)
let gameVisible=false,progress=0,focusAfter=false,particles=[],pointer=null,pending=0
const miniScene=document.createElement('canvas')
miniScene.width=110;miniScene.height=36
const sample=miniScene.getContext('2d',{willReadFrequently:true})
const words=['Hello.','Namaste.','Hola.','Bonjour.','Ciao.','Olá.']
const mask=document.createElement('canvas')
mask.width=840;mask.height=360
const m=mask.getContext('2d',{willReadFrequently:true})
let pointerAt=0,wordIndex=0,wordTime=0,phase=0,inView=false,previous=0,hover=0,lastPaint=-1,randomHue=0
function wordImage(text){
m.clearRect(0,0,840,360)
m.font='bold 264px Arial, sans-serif';m.textBaseline='alphabetic'
m.letterSpacing='-13px'
const size=Math.min(1,775/m.measureText(text).width)
m.save();m.translate(23,180);m.scale(size,size)
m.fillStyle='#271e27';m.fillText(text,0,92)
m.restore()
const raw=m.getImageData(0,0,840,360).data,coords=[]
for(let y=0;y<360;y+=6)for(let x=0;x<840;x+=6)if(raw[4*((y+3)*840+x+3)+3]>105)coords.push([x,y])
const canvas=document.createElement('canvas');canvas.width=840;canvas.height=360
let cc=canvas.getContext('2d');cc.drawImage(mask,0,0)
let blurred=document.createElement('canvas');blurred.width=420;blurred.height=180
let bc=blurred.getContext('2d');bc.filter='blur(6px)';bc.drawImage(mask,0,0,420,180)
return {canvas,coords,alpha:bc.getImageData(0,0,420,180).data}
}
const forms=words.map(wordImage)
const blend=document.createElement('canvas')
blend.width=420;blend.height=180
const liquid=blend.getContext('2d'),field=liquid.createImageData(420,180)
function renderWord(night){
if(!phase){
if(!night){brush.drawImage(forms[wordIndex].canvas,0,0);return}
brush.drawImage(forms[wordIndex].canvas,0,0)
brush.globalCompositeOperation='source-in';brush.fillStyle='#fff3f7';brush.fillRect(0,0,840,360);brush.globalCompositeOperation='source-over';return
}
const a=forms[wordIndex].alpha,b=forms[(wordIndex+1)%forms.length].alpha
const t=ease(phase),flow=Math.sin(t*Math.PI),d=field.data
for(let x=0;x<420;x++){
const u=bound(t+flow*(.24-x/870)),v=Math.sin(Math.PI*u)
let shift=Math.round(v*(11*Math.sin(x/38-t*5.8)+5*Math.sin(x/13+t*4)))
for(let y=0;y<180;y++){
const k=(y*420+x)*4
let offset=Math.round(8*v*Math.sin(y/17+t*8)),s=((y+shift)*420+x+offset)*4+3,h=((y-shift)*420+x-offset)*4+3
const density=(a[s]||0)*(1-u)+(b[h]||0)*u
d[k]=night?255:39;d[k+1]=night?243:30;d[k+2]=night?247:39
d[k+3]=(density-107+v*40)*8
}}
liquid.putImageData(field,0,0)
brush.drawImage(blend,0,0,840,360)
}
function updateOrigins(){
const coords=forms[wordIndex].coords
particles.forEach((p,i)=>{[p.x,p.y]=coords[i%coords.length];p.base=i<coords.length})
greet.setAttribute('aria-label',words[wordIndex]+' Scroll or click to play Petal Dash')
}
function greetingLoop(now){
if(!inView){previous=0;return}
requestAnimationFrame(greetingLoop)
const dt=previous?Math.min(190,now-previous):0;previous=now
if(gameVisible||reduced.matches)return
if(progress>0){
 if(progress<.99&&now-lastPaint>30){lastPaint=now;repaint()}
 return
}
if(now-pointerAt>1150)pointer=null;let was=hover
hover=bound(hover+(pointer?1:-1)*dt/180)
if(!pointer&&hover===0)wordTime+=dt
if(wordTime>=3780){wordTime=0;wordIndex=(wordIndex+1)%words.length;updateOrigins();repaint()}
phase=bound((wordTime-2780)/1000)
if(phase||hover!==was)repaint()
}
new IntersectionObserver(([entry])=>{
if(entry.isIntersecting&&!inView){inView=true;requestAnimationFrame(greetingLoop)}
else if(!entry.isIntersecting)inView=false
}).observe(pin)

function buildParticles(){
if(mode==='ready'){restart();draw()}
sample.drawImage(run,0,0,110,36)
let data=sample.getImageData(0,0,110,36).data
// A padded stage keeps the greeting and game aligned while allowing full arcs.
swarm.width=1760;swarm.height=1440;brush.translate(330,540);particles=[]
const coords=forms[wordIndex].coords
let seed=4591
const random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<3960;i++){
let [x,y]=coords[i%coords.length],n=i*4
const angle=random()*Math.PI*2,radius=Math.sqrt(-2*Math.log(.01+.99*random()))
particles.push({x,y,tx:(i%110)*10,ty:Math.floor(i/110)*10,
 dx:Math.cos(angle)*radius*213,dy:Math.sin(angle)*radius*154,
 angle,speed:.55+random()*.85,delay:random(),size:3+random()*5,
 shade:'rgb('+data[n]+','+data[n+1]+','+data[n+2]+')',base:i<coords.length})
}
}
function paint(){
pending=0
if(gameVisible)return
brush.clearRect(-330,-540,1760,1440)
const night=document.body.classList.contains('night'),c=night?'#fff1f8':'#2c222c'
const mix=reduced.matches?1:Math.max(hover,bound(progress*11))
if(mix<1){brush.globalAlpha=1-mix;renderWord(night);brush.globalAlpha=1}
if(!mix)return
const clock=performance.now()/1000,wind=clock*.74
const small=innerWidth<=680
for(let p of particles){
 const release=ease(bound((progress-p.delay*.115)/.36))
 if(!release&&!p.base)continue
 // Disperse from the letters, drift on independent currents, then land in waves.
 const gather=ease(bound((progress-.56-p.delay*.23)/.21))
 const float=release*(1-gather)
 const a=p.angle+wind*p.speed+progress*5
 const u=p.x*.009+p.angle*.45+wind
 const driftX=small?416:526
 let x=p.x*(1-release)+p.tx*gather+float*(driftX+p.dx*(small?.77:1)+83*Math.cos(a)+86*Math.sin(u))
 let y=p.y*(1-release)+p.ty*gather+float*(178+p.dy+74*Math.sin(a)+92*Math.cos(u)+48*Math.sin(p.dx*.016+wind))
 if(pointer&&progress<.32){
  let dx=x-pointer.x,dy=y-pointer.y,r=Math.hypot(dx,dy),k=bound(1-r/144)*hover
  x+=(dx*2.25+Math.cos(a)*47)*k;y+=(dy*2.25+Math.sin(a)*59)*k
 }
 const edge=bound(Math.min((x+330)/110,(1420-x)/110,(y+540)/145,(900-y)/145))
 brush.fillStyle=progress>.14+p.delay*.29?p.shade:c
 brush.globalAlpha=mix*(p.base?1:release)*edge*(1-float*(.1+p.delay*.39))
 const size=5.35*(1-release)+p.size*float+10.5*gather
 brush.fillRect(x,y,size,size)
}
brush.globalAlpha=1
}
function repaint(){if(!pending)pending=requestAnimationFrame(paint)}
let targetFrame=0,moving=0,lastTick=0
function track(){
const rect=game.getBoundingClientRect(),end=game.offsetHeight-pin.offsetHeight,top=pin.getBoundingClientRect().top
let raw=bound((parseFloat(getComputedStyle(pin).top)-rect.top)/Math.max(1,end))
targetFrame=reduced.matches?(raw>.65?1:0):ease(bound(raw*1.13))
if(!moving){lastTick=performance.now();moving=requestAnimationFrame(animateScroll)}
if(mode==='playing'&&(top+pin.offsetHeight<0||top>innerHeight))gameAction('start')
}
function animateScroll(now){
let maxChange=reduced.matches?1:Math.min(.09,Math.max(1,now-lastTick)/950)
lastTick=now
let next=progress+Math.max(-maxChange,Math.min(maxChange,targetFrame-progress))
if(Math.abs(next-targetFrame)<.001)next=targetFrame
moving=next===targetFrame?0:requestAnimationFrame(animateScroll)
if(progress!==next||!game.dataset.init){
game.dataset.init='yes';progress=next
if(next>=.999&&!gameVisible){
gameVisible=true;arcade.inert=false;greet.inert=true
if(focusAfter){run.focus({preventScroll:true});focusAfter=false}
}else if(next<.999&&gameVisible){
if(mode==='playing')gameAction('start')
gameVisible=false;arcade.inert=true;greet.inert=false
}
pin.style.setProperty('--gameOpacity',ease(bound((progress-.915)/.085)))
pin.style.setProperty('--helloOpacity',bound(1-progress*5))
pin.classList.toggle('ready',gameVisible)
repaint()
}

}
function jumpToGame(end){
const target=scrollY+game.getBoundingClientRect().top-parseFloat(getComputedStyle(pin).top)+(end?game.offsetHeight-pin.offsetHeight+3:-10)
window.scrollTo({top:target,behavior:reduced.matches?'instant':'smooth'})
}
function openPetals(){
if(dlg.open)dlg.close()
if(gameVisible){run.focus();return}
focusAfter=true;jumpToGame(true)
}
function exitPetals(){
if(!gameVisible)return
cancelAnimationFrame(frame);mode='ready';startBtn.textContent='Start';restart();draw();focusAfter=false;jumpToGame(false)
}
greet.onpointermove=e=>{if(reduced.matches)return;let r=swarm.getBoundingClientRect();pointerAt=performance.now();pointer={x:(e.clientX-r.left)*1760/r.width-330,y:(e.clientY-r.top)*1440/r.height-540};repaint()}
greet.onpointerdown=greet.onpointermove
greet.onpointercancel=()=>{pointer=null;repaint()}
greet.onpointerleave=()=>{pointer=null;repaint()}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track)
new ResizeObserver(track).observe(document.body)
new MutationObserver(repaint).observe(document.body,{attributes:true,attributeFilter:['class']})
arcade.inert=true;buildParticles();updateOrigins();track()
