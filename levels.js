function drawCurtains(){
 const closed=room.classList.toggle('drawn')
 const el=$('[data-do=curtains]')
 el.setAttribute('aria-label',closed?'Open curtains':'Close curtains')
 el.setAttribute('aria-expanded',String(!closed))
 tip.textContent=''
 weatherList.hidden=true
}
const zoomRange=$('#zoomTools input')
function resetDeskZoom(){
 room.classList.remove('inspected')
 zoomRange.value=100;zoomRange.setAttribute('aria-valuetext','100 percent')
 $('#zoomReset').textContent='1×'
}
function inspectDesk(n){
 if(view!=='room')camera('room')
 const max=Math.min(3.3,innerWidth/stage.offsetWidth*2.42,room.clientHeight/stage.offsetWidth*4)
 zoomRange.max=Math.max(120,Math.floor(max*100))
 zoomRange.value=Math.round(n)
 const z=Number(zoomRange.value)/100
 stage.style.removeProperty('--pan')
 stage.style.setProperty('--magnify',z)
 room.classList.toggle('inspected',z>1)
 $('#zoomReset').textContent=Number(z.toFixed(2))+'×'
 zoomRange.setAttribute('aria-valuetext',Math.round(z*100)+' percent')
}
zoomRange.oninput=()=>inspectDesk(+zoomRange.value)
$('#zoomIn').onclick=()=>inspectDesk(+zoomRange.value+20)
$('#zoomOut').onclick=()=>inspectDesk(+zoomRange.value-20)
$('#zoomReset').onclick=()=>inspectDesk(100)
window.addEventListener('resize',()=>inspectDeskIfActive())
function inspectDeskIfActive(){
 if(view==='room')inspectDesk(zoomRange.value)
}
inspectDeskIfActive()
let pinchStart=0,pinchValue
const spread=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)
room.addEventListener('touchstart',e=>{
 if(e.touches.length===2){pinchStart=spread(e.touches);pinchValue=+zoomRange.value;pan=null}
},{passive:true})
room.addEventListener('touchmove',e=>{
 if(e.touches.length!==2||!pinchStart)return
 e.preventDefault()
 inspectDesk(pinchValue*spread(e.touches)/pinchStart)
},{passive:false})
room.addEventListener('touchend',()=>pinchStart=0)
room.addEventListener('wheel',e=>{
 if(!(e.ctrlKey||e.altKey)||view!=='room')return
 e.preventDefault()
 inspectDesk(+zoomRange.value-e.deltaY*.5)
},{passive:false})

// Side view through the stairwell. The same scroll position controls construction,
// the walk cycle and the vertical travel of the camera in both directions.
;(()=>{
 const section=$('#stairs'),canvas=section.querySelector('canvas'),c=canvas.getContext('2d')
 const clamp=n=>Math.max(0,Math.min(1,n))
 const smooth=n=>{n=clamp(n);return n*n*(3-2*n)}
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 const bark='#542f29',grain='#945335',oak='#c2804e',edge='#f7c284',gold='#efb051'
 function sparkle(x,y,color){rect(x-2,y,5,1,color);rect(x,y-2,1,5,color)}
 function plank(x,y,w,h){
  rect(x-1,y,w+2,h,bark);rect(x,y+1,w,h-3,grain)
  rect(x,y+2,w,3,oak);rect(x,y+1,w,1,edge)
  rect(x+1,y+5,w-2,1,bark);rect(x+3,y+7,Math.floor(w*.54),1,'#ba7450')
  for(let a=9;a<w-4;a+=15)rect(x+a,y+3,5,1,'#ad6241')
 }
 function pot(x,y){
  rect(x-7,y-13,14,13,'#7d433d');rect(x-6,y-11,10,10,'#d78765')
  rect(x-9,y-15,18,5,bark);rect(x-8,y-14,16,3,'#ffb77e')
  for(let i=-2;i<=2;i++){
   for(let j=0;j<6;j++){
    const xx=x+i*j*1.5,yy=y-16-j*(5-Math.abs(i)*1.4)
    rect(xx-2,yy,5,6,'#365842');rect(xx-2,yy,3,3,'#80a46a')
   }
  }
 }
 function vine(x,y,n){
  for(let j=0;j<n;j++){
   const b=x+Math.sin(j*.7)*3
   rect(b,y+j*4,2,6,'#4b5c37')
   if(j%2===0){const l=j%4?b-5:b+1;rect(l,y+j*4,6,4,'#456342');rect(l+1,y+j*4+3,4,3,'#618556');rect(l,y+j*4,5,1,'#a0bc72')}
   if(j%9===7)sparkle(b,y+j*4,'#fff4ac')
  }
 }
 function arch(x,y,night){
  const sky=c.createLinearGradient(0,y-105,0,y)
  sky.addColorStop(0,night?'#1b3044':'#efa5a1');sky.addColorStop(1,night?'#815553':'#ffedbd')
  for(let k=0;k<105;k+=2){
   const w=k<32?Math.round(Math.sqrt(1024-(32-k)**2)):32
   rect(x-w-6,y-105+k,w*2+12,2,bark);rect(x-w-4,y-105+k,w*2+8,2,oak)
   rect(x-w,y-105+k,w*2,2,sky)
  }
  for(let k=-9;k<=9;k++)rect(x+13-Math.sqrt(81-k*k),y-71+k,2*Math.sqrt(81-k*k),1,'#fffbd6')
  for(let k=0;k<13;k++)sparkle(x+((k*17)%51)-25,y-81+((k*31)%54),'#fffadf')
  for(let j=0;j<16;j++){
   const h=13+Math.round(10*Math.cos(1.28*j))+j%4
   rect(x-32+j*4,y-h,4,h,night?'#323039':'#b87979')
   rect(x-32+j*4,y-h+6,1,3,'#fff1ac')
  }
  rect(x-2,y-103,4,103,grain);rect(x-32,y-60,64,4,grain);rect(x-32,y-30,64,4,grain)
  plank(x-44,y,88,11);vine(x+29,y+3,10);pot(x-27,y)
 }
 function light(x,y){
  let glow=c.createRadialGradient(x,y,2,x,y,56)
  glow.addColorStop(0,'#fff4a8');glow.addColorStop(.32,'#ffbd5666');glow.addColorStop(1,'#ffbd5600')
  rect(x-56,y-56,112,112,glow)
  rect(x-3,y-17,6,33,bark);rect(x-7,y-9,14,19,bark)
  rect(x-5,y-8,10,16,gold);rect(x-3,y-5,6,11,'#fffaca')
  rect(x-9,y-11,18,3,bark);rect(x-8,y+8,16,3,bark)
 }
 function newel(x,y){
  rect(x-4,y-29,8,31,bark);rect(x-2,y-28,4,27,oak)
  rect(x-5,y-27,10,3,bark);rect(x-4,y-26,8,1,edge)
  rect(x-3,y-35,6,6,bark);rect(x-2,y-34,4,4,gold)
 }
 // One screen-space sprite crosses both section boundaries. Its start point
 // is the actual room pose, including a phone's current horizontal pan.
 const walker=document.createElement('canvas')
 walker.id='passageWalker';walker.width=324;walker.height=540
 walker.hidden=true;walker.setAttribute('aria-hidden','true')
 document.body.append(walker)
 const w=walker.getContext('2d')
 w.imageSmoothingEnabled=false
 const mix=(a,b,t)=>a+(b-a)*t
 const tour=document.createElement('div'),phrase='let me give you a tour'
 tour.id='tourLine';tour.hidden=true;tour.innerHTML='<span></span><i></i>'
 tour.setAttribute('aria-label',phrase)
 document.body.append(tour)
 let typed=0,typeTimer=0,spoken=false,lastY=0
 function hideTour(){
  clearInterval(typeTimer);tour.hidden=true
 }
 function showTour(){
  spoken=true;typed=0;tour.hidden=false;tour.firstChild.textContent=''
  typeTimer=setInterval(()=>{
   tour.firstChild.textContent=phrase.slice(0,++typed)
   if(typed>=phrase.length)clearInterval(typeTimer)
  },63)
 }
 function walk(cx,feet,height,phase,left){
  if(!tour.hidden){
   const width=tour.offsetWidth,px=Math.max(12,Math.min(innerWidth-width-12,cx-width/2))
   const top=feet-height-tour.offsetHeight-20
   tour.style.left=px+'px'
   tour.style.top=Math.max(79,top)+'px'
   tour.style.setProperty('--tip',Math.min(width-29,Math.max(4,cx-px-12))+'px')
  }
  walker.hidden=false
  const k=height/490,look=outfitSprite()
  walker.style.transform='translate3d('+(cx-162*k)+'px,'+(feet-500*k)+'px,0) scale('+k+')'
  w.clearRect(0,0,324,540)
  w.fillStyle='#63341836';w.beginPath();w.ellipse(162,501,98,14,0,0,Math.PI*2);w.fill()
  const swing=reduced.matches?0:Math.sin(phase*Math.PI)
  w.save();w.translate(162,500);w.scale(left?-1:1,1)
  w.translate(4*swing,Math.abs(swing)*3)
  w.rotate(.036*swing)
  w.drawImage(look,0,0,286,402,-143,-490,286,402)
  for(let i=0;i<2;i++){
   const stride=swing*(i?1:-1),ankle=i?31:-31
   w.save();w.translate(ankle,-89);w.rotate((stride>0?.41:.22)*stride)
   w.drawImage(look,143*i,401,143,89,143*i-143-ankle,-Math.max(0,stride)*28,143,89)
   w.restore()
  }
  w.restore()
 }
 let eased=0,prevTime=0,reverse=false
 function paint(){
  const bounds=section.getBoundingClientRect()
  const about=$('#about').getBoundingClientRect(),vh=canvas.clientHeight
  const onPath=bounds.height>0&&scrollY>12&&about.top>-330
  const descending=scrollY>lastY
  lastY=scrollY
  if(scrollY<room.offsetHeight*.22)spoken=false
  if(!onPath||scrollY<room.offsetHeight*.29||bounds.bottom<vh*1.46)hideTour()
  else if(!spoken&&descending&&scrollY>room.offsetHeight*.37)showTour()
  room.classList.toggle('leaving',onPath)
  room.classList.toggle('pastControls',onPath&&scrollY>room.offsetHeight*.22)
  if(!onPath){eased=0;prevTime=0;walker.hidden=true;return}
  const goal=clamp((scrollY-12)/Math.max(1,room.offsetHeight-12))
  const now=performance.now(),dt=Math.min(40,now-prevTime||16)
  prevTime=now
  // Follow the scroll with short, time-based strides even on coarse mouse wheels.
  const delta=goal-eased
  if(Math.abs(delta)>.001)reverse=delta<0
  if(reduced.matches||Math.abs(delta)<.0008||bounds.top< -vh*.15)eased=goal
  else{
   eased+=delta*(1-Math.exp(-dt/115))
   schedule()
  }
  const approach=eased
  const depart=clamp((vh-bounds.bottom)/Math.max(1,vh))
  room.style.setProperty('--toolAlpha',1-smooth(approach*4))
  canvas.style.setProperty('--fadeStart',(clamp(bounds.top/vh+1)*22)+'%')
  canvas.style.setProperty('--fadeEnd',(100-30*clamp(depart*3))+'%')
  const progress=clamp(-bounds.top/Math.max(1,bounds.height-canvas.clientHeight))
  const night=document.body.classList.contains('night')
  const ratio=canvas.clientWidth/canvas.clientHeight
  const W=Math.round(Math.max(350,Math.min(700,ratio*330))),H=Math.round(W/ratio)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  c.imageSmoothingEnabled=false
  const x0=Math.round((W-264)/2),x1=x0+264
  const step=progress*28,travel=12*Math.min(step,12)+12*Math.max(step-16,0)
  // Frame the first landing low enough to leave space for the speech bubble.
  const headroom=Math.max(0,78+163*H/vh-(H*.5-Math.min(H*.38,122)*.5))
  const camY=Math.round(H*.5+Math.min(H*.38,122)*(progress-.5)-travel+headroom*(1-smooth(progress*1.8)))
  const tint=c.createLinearGradient(0,0,0,H)
  const colors=night?['#30211d','#4a3027','#30221d']:['#f8d3c0','#ffeadd','#f7cfb6']
  colors.forEach((col,i)=>tint.addColorStop(i*.5,col))
  rect(0,0,W,H,tint)
  c.save();c.translate(0,camY)
  // A single shaft with floor bands, paneled walls and two landings.
  c.globalAlpha=.33
  for(let x=0;x<W;x+=16){
   rect(x,-H,2,2*H+330,night?'#4c3027':'#f9d8c1')
   for(let y=-H;y<H+332;y+=26)rect(x+8,y+((x/16)%2)*13,2,2,night?'#684437':'#f1ceaf')
  }
  c.globalAlpha=1
  const ceiling=c.createLinearGradient(0,-Math.max(100,camY),0,0)
  ceiling.addColorStop(0,night?'#0e0e0d':'#fffbfb')
  ceiling.addColorStop(1,night?'#37241e':'#f5cbb2')
  rect(0,-H,W,H+1,ceiling)
  for(let x=3;x<W;x+=35){
   rect(x,-69,32,62,night?'#654335':'#e7ab83');rect(x+2,-67,28,58,night?'#40291e':'#f2c6a8')
  }
  for(let x=0;x<W;x+=33){
   rect(x,254,32,H,night?'#673729':'#c27f56')
   rect(x+2,260,26,H,night?'#512d24':'#d99868')
  }
  plank(0,249,W,12)
  arch(x1-49,86,night);arch(x0+49,218,night)
  light(x0+100,16);light(x1-99,162)
  for(let k=x0-100;k>0;k-=100){light(k,96);light(W-k,220)}
  plank(0,0,x0+12,16);plank(x1-12,144,W-x1+12,16)
  for(let x=0;x<W;x+=45)plank(x,288,45,19)
  rect(0,306,W,H,night?'#251814':'#a66141')
  for(let y=307;y<H+310;y+=18){
   rect(0,y,W,16,night?'#53352a':'#d7976b')
   rect(0,y,W,2,night?'#724c34':'#efb583')
   for(let x=(y%5)*23;x<W;x+=122)rect(x,y,2,16,night?'#452a22':'#a76647')
  }
  if(x0>62){pot(x0-39,0);pot(x1+41,144);pot(x0-39,288)}
  vine(x0-22,5,13);vine(x1+22,150,16)
  for(let i=0;i<24;i++){
   const second=i>=12,j=i%12,k=second?i+4:i
   const a=smooth((step+5-k-5*(1-approach))/3.5)
   if(a===0)continue
   const x=(second?x1-22*(j+1):x0+j*22),y=(second?144:0)+(j+1)*12
   c.save();c.globalAlpha=a;c.translate(0,Math.round((1-a)*34))
   rect(x,y+5,23,22,bark);rect(x+1,y+6,21,19,'#75432f')
   rect(x+1,y+20,21,2,grain)
   // Rear banister leaves the walking figure unobscured.
   rect(x+9,y-35,4,36,bark);rect(x+10,y-34,1,31,oak)
   for(let q=0;q<11;q++){
    const ry=y-36+(second?5-q:q-5)
    rect(x+q*2,ry,3,5,bark);rect(x+q*2,ry+1,3,2,oak)
   }
   plank(x-2,y,26,14)
   if(j%4===2)rect(x+6,y+8,5,2,edge)
   if(a<.96){sparkle(x+8,y-8,night?gold:'#fff');sparkle(x+23,y+2,gold)}
   c.restore()
  }
  newel(x0-4,0);newel(x1+8,144);newel(x0-7,288)
  // The walker turns on the middle landing, then moves towards the next floor.
  let x=step<=12?x0+step*22:step<16?x1+Math.sin((step-12)*Math.PI/4)*Math.min(40,x0-22):x1-(step-16)*22
  c.restore()
  const r=canvas.getBoundingClientRect(),sx=r.width/W,sy=r.height/H
  const landing=r.top+(camY+travel)*sy,stairSize=78*sy
  if(approach<1){
   const start=actor.getBoundingClientRect(),t=smooth(approach)
   const startX=Math.min(r.width-25,Math.max(25,start.left+start.width/2))
   const startFeet=start.bottom+scrollY-12
   const gate=Math.min(vh*.8,startFeet+vh*.14)
   // Keep each tread stationary relative to the landing as the camera pans.
   const nearX=r.left+x0*sx,dx=(startX-nearX)/sx
   const span=dx*.78/8,rise=Math.min(10,camY/10)
   const remaining=8*clamp((1-approach)/.72)
   const offset=approach<.28?dx*(1-.22*approach/.28):span*remaining
   const height=approach<.28?mix(startFeet,gate,smooth(approach/.28)):gate
   const level=Math.floor(remaining)+smooth(remaining%1)
   const feet=Math.min(height,landing-level*rise*sy)
   c.save()
   for(let j=0;j<=8;j++){
    c.globalAlpha=smooth((remaining+2-j)/2)
    const breadth=Math.abs(span)+15
    plank(x0+j*span-breadth/2,camY-j*rise,breadth,Math.ceil(rise)+5)
   }
   c.restore()
   const stride=approach<.28?approach*4/.28:12-remaining
   walk(nearX+offset*sx,feet,mix(start.height*.91,stairSize,t),stride,(dx>0)!==reverse)
  }else if(depart>0){
   const t=smooth(depart),targetH=Math.min(182,94+r.width*.055)
   const finish=about.top+parseFloat(getComputedStyle($('#about')).paddingTop)-15
   walk(mix(r.left+x0*sx,r.width*.846,t),mix(landing,finish,t),mix(stairSize,targetH,t),depart*12,false)
  }else{
   walk(r.left+x*sx,landing+3.5*Math.sin(Math.PI*(step%1))*sy,stairSize,step,step>=14)
  }
 }
 let queued=false
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;paint()})}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule)
 new ResizeObserver(schedule).observe(section)
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']})
 img.addEventListener('load',schedule)
 schedule()
})()
