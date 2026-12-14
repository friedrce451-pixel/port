// Clothing is drawn once at wardrobe size and again on a smaller pixel grid for walking.
const wardrobePieces=['Berry cardigan','Ribbon blouse','Cloud sweater','Tie-front knit','Blue cardigan','Black flares','Pearl trousers','Denim flares']
const outfit={top:-1,bottom:-1}
try{
 const s=JSON.parse(localStorage.getItem('anvi-look'))
 if([-1,0,1,2,3,4].includes(s.top)&&[-1,5,6,7].includes(s.bottom))Object.assign(outfit,s)
}catch{}
function garment(id,scale){
 const sheet=document.createElement('canvas')
 sheet.width=100*scale;sheet.height=(id<5?100:140)*scale
 const c=sheet.getContext('2d')
 c.scale(scale,scale);c.lineJoin='round'
 const line=(d,color,width=2)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d))}
 const piece=(d,color,edge='#382830',width=2.4)=>{c.fillStyle=color;c.fill(new Path2D(d));if(edge)line(d,edge,width)}
 const dot=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 function sides(draw){draw();c.save();c.translate(100,0);c.scale(-1,1);draw();c.restore()}
 const ivory='#fff9e8',shadow='#c8bbaa',inkBrown='#5f4e50'
 if(id===0||id===4){
 const [base,low,light,outline]=id===0?['#8b1934','#510c26','#c13a51','#390c1b']:['#a1d2ee','#668db4','#dfedff','#395073']
 piece('M27 6H73V50H27Z',low,outline)
 dot(47,10,6,3,'#fdcc82')
 sides(()=>{
 piece('M30 2L18 8L12 18L9 48L3 83L5 94H16L23 82L27 51L25 81H51V34L40 19Z',base,outline)
 piece('M18 13L16 62L10 88H16L21 77L25 49L28 60L30 78H42L32 61L24 29Z',low,null)
 line('M16 14L12 46L7 76M29 6L37 23L50 38V79',light,4)
 dot(4,88,13,6,low)
 })
 for(let y=43;y<80;y+=13){dot(47,y,6,6,low);dot(47,y,5,5,'#ffdda0');dot(47,y,3,2,ivory)}
 }else if(id===1){
 piece('M30 5Q50 11 70 5L86 11L98 34L80 42L73 31L69 65L78 92Q50 100 22 92L31 65L27 31L20 42L2 34L14 11Z','#1d1b22','#100e14')
 sides(()=>{
 piece('M17 14L21 33L27 30L31 65L25 60Z','#38343c',null)
 piece('M32 3L20 10L28 26L34 29L35 37H50V23L40 16Z',ivory,'#cdbcae')
 line('M26 10L35 22H45','#f2e1cf',3)
 line('M50 23Q29 19 39 31L50 23L44 50','#131018',4)
 line('M31 76L43 70M25 85L37 81','#322e35',3)
 })
 dot(48,29,4,4,'#110f13')
 }else if(id===2){
 piece('M33 4Q49 20 73 11L85 19L91 45L98 86L95 97H84L76 84L72 58L28 75L24 55L21 86L16 97L4 95L2 83L12 23L22 10Z','#f4ede1',inkBrown)
 piece('M17 19L11 80L18 87L26 44L30 67L67 51L29 60L25 24Z',shadow,null)
 line('M33 7Q54 24 74 14M29 69L71 53M81 27L88 75L94 86M5 85L19 91M81 88L96 91',shadow,4)
 line('M30 23L38 55M43 27L49 52M58 27L62 46M13 39L7 77',ivory,5)
 }else if(id===3){
 piece('M29 9H71L75 84H25Z','#a6cde7','#445566')
 sides(()=>{
 piece('M28 2L17 11L10 56L2 94L20 98L27 40L29 53L44 37L50 20Z',ivory,inkBrown)
 line('M23 15L14 73L10 94M29 9L33 44M37 16L39 36M12 71L6 92',shadow,2)
 line('M50 21Q30 20 39 29L50 21L46 62','#917662',3)
 line('M50 21L46 62',ivory,1.6)
 })
 }else{
 const [base,low,light,edge]=id===5?['#282933','#10121b','#494a55','#0b0a10']:id===6?['#f5f1e9','#c9c3bd','#fffef9','#857976']:['#9ec3de','#648cae','#d2e7f8','#425470']
 const wide=id===6
 sides(()=>{
 piece(wide?'M17 3H51V27L47 134L12 137L7 130L12 68L13 15Z':'M19 3H51V31L44 74L50 129L46 136H3L12 96L20 65L14 23Z',base,edge)
 piece(wide?'M40 16L49 14L44 131L18 129L37 125Z':'M19 12L22 55L27 74L12 118L8 131L41 129L17 125L33 94L41 127L48 131L40 76L45 20L38 28L31 68Z',low,null)
 line(wide?'M19 15L15 122M28 19L26 123':'M19 21L27 62L21 75L31 72L22 86L16 108M15 119L29 114',light,3)
 line('M18 10H50M30 11Q29 22 16 22M11 130L27 127L45 132',edge,1.8)
 line('M22 24L35 20M14 124L26 121L39 124',light,2)
 dot(32,3,4,10,low)
 })
 dot(48,4,4,4,'#c9ae88');line('M50 9V26L46 29',edge,2)
 }
 return sheet
}
const patterns=wardrobePieces.map((_,i)=>garment(i,1))
const wearing=wardrobePieces.map((_,i)=>garment(i,.3))
const dressed=document.createElement('canvas')
dressed.width=286;dressed.height=490
const tailor=dressed.getContext('2d')
tailor.imageSmoothingEnabled=false
function outfitSprite(){
 const {top,bottom}=outfit
 if(top===-1&&bottom===-1)return sprite
 const c=tailor
 c.clearRect(0,0,286,490);c.drawImage(sprite,0,0)
 if(top!==-1){
  c.clearRect(73,236,140,143);c.clearRect(58,311,170,70);c.clearRect(59,377,34,10);c.clearRect(193,377,34,10)
  c.fillStyle='#fff0ed';c.fillRect(115,242,56,57)
  c.fillStyle='#ffedeb'
  for(const x of [65,193]){c.fillStyle='#66494c';c.fillRect(x,top===1?278:354,27,top===1?100:28);c.fillStyle='#fff0ed';c.fillRect(x+5,top===1?278:354,17,top===1?94:22)}
 }
 if(bottom!==-1){
  c.clearRect(74,380,138,52);c.clearRect(126,427,34,21)
  c.drawImage(wearing[bottom],67,337,152,127)
 }
 if(top!==-1){
  c.fillStyle=bottom===-1?'#302c35':['#22242b','#f3ede3','#99bede'][bottom-5]
  c.fillRect(98,298,90,bottom===-1?87:58)
  c.drawImage(wearing[top],53,233,180,top===1?142:147)
  c.drawImage(sprite,82,213,122,25,82,213,122,25)
  c.drawImage(sprite,109,237,68,10,109,237,68,10)
 }else c.drawImage(sprite,59,234,168,145,59,234,168,145)
 return dressed
}
function closetView(){
 const hanger=path('M45 12Q45 0 54 5Q60 10 50 15V20L15 35H85L50 20','none','stroke="#efc17b" stroke-width="3"')
 const item=i=>'<button data-piece="'+i+'" aria-label="'+wardrobePieces[i]+'" title="'+wardrobePieces[i]+'">'+drawing(100,40,hanger)+'<canvas></canvas></button>'
 const row=ids=>'<div class="rail">'+ids.map(item).join('')+'</div>'
 modalArt('fitting','<div class="closet"><div class="rails">'+row([0,1,2,3])+row([4,5,6,7])+'</div><div class="mirror"><canvas width="286" height="490"></canvas><div aria-live="polite"></div><button id="resetFit">Reset</button><button id="wearFit">Done ♥</button></div><div class="panels" aria-hidden="true"><i></i><i></i></div></div><div class="choose">Pick a top and a bottom</div>')
 const panel=$('.closet'),preview=$('.mirror canvas')
 requestAnimationFrame(()=>requestAnimationFrame(()=>panel.classList.add('open')))
 function refresh(){
  all('[data-piece]').forEach(b=>b.setAttribute('aria-pressed',[outfit.top,outfit.bottom].includes(+b.dataset.piece)))
  const ctx=preview.getContext('2d')
  ctx.clearRect(0,0,286,490);ctx.drawImage(outfitSprite(),0,0)
  $('.mirror div').innerHTML=(wardrobePieces[outfit.top]||'Hoodie')+'<br>'+(wardrobePieces[outfit.bottom]||'Black skirt')
  try{localStorage.setItem('anvi-look',JSON.stringify(outfit))}catch{}
  drawPose(performance.now())
 }
 all('[data-piece]').forEach((b,i)=>{
  b.querySelector('canvas').replaceWith(patterns[i])
  b.onclick=()=>{
   const slot=i<5?'top':'bottom'
   outfit[slot]=outfit[slot]===i?-1:i
   refresh();tone(660+i*35)
   if(!reduced.matches)preview.animate([{transform:'translateY(0)'},{transform:'translateY(-5%)'},{transform:'translateY(0)'}],290)
  }
 })
 $('#resetFit').onclick=()=>{outfit.top=outfit.bottom=-1;refresh()}
 $('#wearFit').onclick=()=>dlg.close()
 refresh()
}
