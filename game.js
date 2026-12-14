const letters={H:'10001 10001 10001 11111 10001 10001 10001',E:'11111 10000 10000 11110 10000 10000 11111',L:'10000 10000 10000 10000 10000 10000 11111',O:'01110 10001 10001 10001 10001 10001 01110',A:'01110 10001 10001 11111 10001 10001 10001',I:'11111 00100 00100 00100 00100 00100 11111',N:'10001 11001 11001 10101 10011 10011 10001',M:'10001 11011 10101 10101 10001 10001 10001',S:'01111 10000 10000 01110 00001 00001 11110',T:'11111 00100 00100 00100 00100 00100 00100'}
const run=$('#run'),ctx=run.getContext('2d'),arcade=$('#arcade'),startBtn=$('[data-do=start]'),W=1100,F=297
let mode='ready',dist=0,y=F,vy=0,jumps=0,bonus=0,hp=3,inv=0,things=[],next=620,last=0,frame,high=[]
try{high=JSON.parse(localStorage.getItem('petals-v1')||'[]')}catch{}
const points=()=>Math.floor(dist/10)+bonus
function spawn(){
while(next<dist+1250){
let n=Math.floor(next/125),h=n%3===0?107:85
things.push({type:'thorn',x:next,y:F-37,w:44})
if(n%2===0)things.push({type:'block',x:next-54,y:F-h,w:158})
for(let j=-1;j<=1;j++)things.push({type:j===0&&n%7===0?'heart':'gem',x:next+10+j*46,y:F-h-47+12*j*j,w:22})
next+=390+Math.random()*210}}
function restart(){dist=bonus=vy=jumps=inv=0;next=620;hp=3;y=F;things=[];spawn();last=performance.now()}
function gameAction(d){
if(d==="play"){openPetals();return}
if(d==="exit"){exitPetals();return}
if(d==='start'){if(mode==='playing'){mode='paused';cancelAnimationFrame(frame);startBtn.textContent='Resume';draw();return}
if(mode!=='paused')restart();mode='playing';startBtn.textContent='Pause';last=performance.now();run.focus({preventScroll:true});frame=requestAnimationFrame(loop)}
if(d==='scores'){if(mode==='playing')gameAction('start');pop('High scores','<div class="eyebrow">On this device</div>'+(high.length?high.map((s,i)=>'<p>'+(i+1)+'. &nbsp; '+s+' points</p>').join(''):'<p>Finish your first run to set a score.</p>'))}}
function jump(){if(mode!=='playing'){gameAction('start');return}if(jumps<2){vy=-735;jumps++;tone(480+jumps*160)}}
run.onpointerdown=e=>{e.preventDefault();jump()}
addEventListener('keydown',e=>{if(!gameVisible||dlg.open||e.code!=='Space'||e.target.matches('button,input')||run.getBoundingClientRect().top>innerHeight||run.getBoundingClientRect().bottom<0)return;e.preventDefault();if(!e.repeat)jump()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='playing')gameAction('start')})
function loop(t){
let dt=Math.min(.034,(t-last)/1000);last=t
dist+=dt*Math.min(540,300+dist/110);inv-=dt;spawn()
let prev=y;vy+=2050*dt;y+=vy*dt
let ground=F
for(let o of things){let x=o.x-dist;if(x>183||x+o.w<146||o.hit)continue
if(o.type==='block'&&prev<=o.y+1&&vy>=0)ground=Math.min(ground,o.y)
if(o.type==='thorn'&&y>o.y+8&&inv<=0){hp--;inv=1.45;tone(140)}
if((o.type==='gem'||o.type==='heart')&&y>o.y&&y-64<o.y+24){o.hit=true;bonus+=25;tone(1050);if(o.type==='heart')hp=Math.min(5,hp+1)}
}
if(y>=ground){y=ground;vy=0;jumps=0}
things=things.filter(o=>o.x-dist>-180)
if(hp<=0){mode='over';startBtn.textContent='Try again';high.push(points());high.sort((a,b)=>b-a);high=high.slice(0,5);try{localStorage.setItem('petals-v1',JSON.stringify(high))}catch{}}
draw();if(mode==='playing')frame=requestAnimationFrame(loop)}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function draw(){
ctx.imageSmoothingEnabled=false;let sky=ctx.createLinearGradient(0,0,0,300);sky.addColorStop(0,'#a6d8ff');sky.addColorStop(1,'#ffe4ee');rect(0,0,W,360,sky)
for(let i=-12;i<=12;i++){let a=Math.floor(Math.sqrt(144-i*i));rect(840-4*a,82+i*4,8*a,4,'#fff5b0')}
for(let i=0;i<6;i++){let x=(i*250-dist*.12%250)-90,h=45+(i%3)*28;rect(x,h,112,12,white);rect(x+16,h-11,75,12,white);rect(x+32,h-22,35,13,white)}
for(let k=0;k<2;k++)for(let i=0;i<1100;i+=8)rect(i,228+k*45+Math.round(Math.sin((i+dist*(.15+.25*k))/94+k*3)*4)*8,8,150,k?'#82c29f':'#b2dab4')
for(let i=0;i<8;i++){let x=i*191-dist*.55%191;rect(x,228,14,72,'#99576c');rect(x-39,198,93,44,'#ed83af');rect(x-24,176,63,59,'#ffb4cc');rect(x-33,205,83,20,'#ffb4cc');rect(x-22,190,17,9,white);rect(x+24,212,10,9,white)}
rect(0,F,W,64,'#bb6687');for(let i=0;i<30;i++){let x=i*40-dist%40;rect(x,F+14,37,45,'#ffb2c6');rect(x,F,40,13,'#fff1d6');rect(x+9,F+30,10,10,'#e88eae')}
for(let o of things){if(o.hit)continue;let x=o.x-dist,h=o.y
if(o.type==='block'){rect(x,h,o.w,23,ink);for(let a=0;a<4;a++){rect(x+a*39+3,h+3,35,17,'#f894bb');rect(x+a*39+3,h+3,35,5,white)}}
else if(o.type==='thorn'){rect(x,h+12,44,25,ink);rect(x+5,h+6,34,7,ink);rect(x+6,h,6,10,ink);rect(x+32,h,6,10,ink);rect(x+11,h+17,6,8,white);rect(x+27,h+17,6,8,white)}
else if(o.type==='heart'){ctx.fillStyle='#f3256c';ctx.font='bold 32px Arial';ctx.fillText('♥',x,h+20)}
else{rect(x,h+4,22,17,'#ac5e35');rect(x+4,h,14,25,'#ac5e35');rect(x+3,h+5,16,15,'#ffcc42');rect(x+7,h+3,8,19,'#ffe35c');rect(x+6,h+6,4,8,white)}}
if(inv<=0||Math.floor(inv*10)%2===0){let bob=vy===0?Math.sin(dist/13)*3:0;ctx.drawImage(outfitSprite(),141,y-74+bob,44,75-bob)}
$('#score').textContent='♥'.repeat(hp)+'   '+points()+' pts'
if(mode!=='playing'){ctx.textAlign='center';ctx.font='bold 54px monospace';let msg=mode==='ready'?'Petal Dash':mode==='over'?'Score '+points():'Paused';ctx.fillStyle=white;ctx.fillText(msg,552,132);ctx.fillStyle=ink;ctx.fillText(msg,550,128);ctx.font='bold 20px monospace';ctx.fillText('Tap to '+(mode==='ready'?'start':mode==='over'?'try again':'resume'),550,162);ctx.textAlign='left'}
}
