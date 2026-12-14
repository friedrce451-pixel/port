function wardrobe(){
 const walnut='#94553e',oak='#c5895e',gold='#ffcf77'
 return box(-95,25,190,325,walnut,1)+box(-100,278,200,16,oak)+box(-88,349,24,35,walnut)+box(64,349,24,35,walnut)+
 path('M-104 30V16H-70V10H-45V5H-31V-2H-23V-9H23V-2H31V5H45V10H70V16H104V30Z',oak)+box(-108,26,216,9,walnut)+g(0,8,heart,.85)+
 many(2,i=>g(i*90-90,40,box(0,0,89,235,oak)+box(8,9,73,213,walnut)+path('M14 216V33H19V24H28V18H61V24H70V33H75V216Z','#dca277')+path('M19 209V39H24V29H32V24H57','none','stroke="#f7c492"')+many(3,k=>g(44,55+66*k,path('M0 -17L8 0L0 17L-8 0Z',oak,thin)+oval(0,0,3,3,gold,thin)))+oval(i?11:78,126,6,9,gold)+many(2,j=>box(i?86:-3,34+j*146,6,19,gold,1,thin))))+
 box(-88,299,176,42,oak)+oval(-44,320,6,5,gold)+oval(44,320,6,5,gold)
}
function flowerLamp(){
 return oval(515,432,32,7,'#874532')+oval(515,428,26,6,'#cb8852')+path('M501 426Q519 414 506 401L511 393V358H519V393L524 401Q511 414 529 426Z','#9d5738')+many(3,i=>box(505,380+i*16,20,5,'#efbd63',2,thin))+path('M545 350V390')+oval(545,391,3,5,'#efbd63',thin)+oval(515,356,14,14,'#ffe082','id="bulb"')+oval(515,317,5,7,'#d49845')+
 '<g class="petals">'+path('M515 318Q483 313 479 340L467 354Q481 368 494 353H535Q549 368 563 354L551 340Q547 313 515 318Z','#ef9b82')+path('M515 318Q490 319 489 349L484 361Q500 371 515 353Q530 371 546 361L541 349Q540 319 515 318Z','#ffcca1')+path('M515 318Q499 335 501 360Q515 375 529 360Q531 335 515 318Z','#fff1b2')+'</g>'+box(505,315,20,5,'#d18949')
}
function frontDrawers(){
 return many(3,i=>hot('drawer'+i,'Open drawer '+(i+1),box(811,464+i*33,109,32,white)+box(852,476+i*33,27,6,'#e7bb8d')))
}
function swan(i){
 return '<g stroke-width="1.8">'+oval(0,-30,63,65,'url(#halo)',no+' class="aura" pointer-events="none"')+
 box(-19,-44,38,44,'transparent',0,no)+path('M0 -19V-25')+
 path('M0 -43Q-12 -26 0 -25Q10 -25 0 -43Z','#fff6af','class="flame" stroke="#fc8b35"')+
 path('M-16 -26Q-17 -37 -8 -36Q4 -35 -6 -23Q-11 -15 -5 -14Q1 -22 9 -16L19 -22Q21 -2 6 -1H-9Q-22 -4 -13 -21Q-8 -30 -16 -26Z',i?'#ffe1e5':'#fffdf4')+
 path('M-17 -31L-23 -26L-15 -27Z','#ffad58',thin)+oval(-12,-32,1.25,1.25,ink,no)+
 path('M-6 -10Q0 -18 6 -13L15 -16Q5 1 -6 -10Z',i?'#ffb8ca':'#fff2d6','stroke="#c99489" stroke-width="1"')+g(-9,-16,heart,.29)+'</g>'
}
function candlePair(){
 return many(2,i=>hot('wick'+i,'Light swan candle '+(i+1),g(450+26*i,446, swan(i),i?.56:.71)))
}
function fluffyRug(){
 const wool='#eedec5'
 let edge='',nap='',points=''
 function tuft(x,y,i){
  const l=3+i%5
  return 'M'+x+' '+y+'l-2 -'+l+' 4 3 2 -4 2 5'
 }
 for(let i=0;i<570;i++){
  const a=i*2*Math.PI/570,r=1+.009*Math.sin(18*i)+.007*Math.cos(45*i)
  const x=Math.round(720+330*r*Math.cos(a)),y=Math.round(617+(82*r+2*Math.sin(i*3.3))*Math.sin(a))
  points+=(i?'L':'M')+x+' '+y
  edge+='M'+x+' '+y+'l'+Math.round(7*Math.cos(a)+3*Math.sin(i*3))+' '+Math.round(6*Math.sin(a)+2*Math.sin(i))
 }
 for(let i=0;i<1150;i++){
  const r=Math.sqrt((i+.5)/1150)
  nap+=tuft(Math.round(716+325*r*Math.cos(i*2.4)),Math.round(619+79*r*Math.sin(i*2.4)),i)
 }
 return oval(720,624,335,83,'#a28260','opacity=".21" stroke="none"')+path(points+'Z',wool,no)+path(edge,'none','stroke="'+wool+'" stroke-width="3"')+path(nap,'none','stroke="#ac8859" stroke-opacity=".21" stroke-width="1"')+g(0,-2,path(nap,'none','stroke="white" stroke-opacity=".39" stroke-width="1"'))
}
function slidingCurtains(){
 const cloth=path('M0 0Q11 -9 23 0Q34 -9 45 0Q60 -10 76 0V253Q67 260 52 254Q39 261 24 254Q12 259 0 253Z','#efe0ca')+
 many(3,i=>g(25*i,0,path('M6 3Q11 116 6 253H13L13 3Z','#dec5a6',no)+path('M20 4V251','none','stroke="#fff8ed" stroke-width="3"')))+
 path('M0 241H76','none','stroke="#bb956e" stroke-width="2" stroke-dasharray="3 3"')
 return hot('curtains','Close curtains',many(2,i=>'<g transform="translate('+(i?418:82)+' 167) scale('+(i?-1:1)+' 1)"><g class="drape">'+cloth+'</g></g>'))
}
function canopy(){
 const brown='#79442f',caramel='#bf8054',rim='stroke="#ac928b" stroke-width="1.6"'
 const post=(x,y,h)=>g(x,y,box(-7,0,14,h,brown)+box(-5,2,5,h-5,caramel,0,no)+oval(0,-10,8,11,caramel)+box(-10,-3,20,9,'#dea667')+box(-9,h-25,18,9,caramel))
 const panel=path('M-7 3H150C138 76 74 128 20 157Q17 199 55 311L37 316L19 312L1 318L-16 314Q1 214 -6 156Z','#fffefa',rim)+
 path('M10 9H36Q32 86 7 148Q16 72 10 9M66 8H90Q78 85 13 151Q59 83 66 8M134 7H150Q137 79 19 158Q109 68 134 7M9 164Q2 233 5 315L18 311ZM16 161Q18 247 37 316L49 312Z','#e6dcd9',no)+
 path('M111 8Q96 83 15 152M1 170L-8 306','none',rim)+box(-10,151,35,11,'#d6a066',3,thin)+g(9,156,silkBow(),.84)
 return '<g class="canopy">'+post(399,286,287)+path('M365 308L393 281H410L379 316Z',caramel)+
 box(26,574,345,64,brown)+box(37,584,323,43,caramel)+box(27,570,345,11,'#da9968')+
 path('M76 606H147L159 597L170 606H191M214 606H235L246 597L258 606H324','none','stroke="#f4c890"')+g(202,605,flower,1.34)+
 post(26,307,345)+post(374,307,345)+box(12,303,375,11,brown)+box(15,304,369,4,caramel,1,no)+
 g(22,312,panel)+'<g transform="translate(378 312) scale(-1 1)">'+panel+'</g>'+
 many(16,i=>box(26+i*22,299,8,24,'#fffaf6',2,rim))+
 path('M18 313H381V345Q290 352 200 331Q99 352 18 345Z','#fffefa',rim)+
 many(16,i=>box(29+i*22,316,6,13,'#e9dedb',1,no))+'</g>'
}
function fern(){
 const leaf=path('M-3 0V-24H-10V-42H-15V-63H-10V-75H-4V-85H3V-77H9V-68H15V-50H11V-36H5V-24H2V0Z','#558360','stroke="#38503d" stroke-width="2"')+path('M-3 -31V-48H-9V-64H-5V-73H0V-31Z','#9bbc72',no)
 return g(991,579,oval(0,0,47,8,'#80544744',no)+[-56,46,-18,16,68,-75,3].map((r,i)=>g(0,-49,leaf,[.78,.84,1.09,.96,.65,.53,.68][i],r)).join('')+
 path('M-32 -48H32L25 -7L19 0H-19L-25 -7Z','#925036')+path('M-24 -43H14L10 -6H-17Z','#bd7849',no)+box(-35,-56,70,14,'#a96442',2)+box(-30,-54,44,4,'#e3a778',0,no)+box(-19,-37,5,20,'#e9ad78',1,no))
}
function silkBow(){
 return path('M-3 1L-10 15L-4 13L0 6L6 15L11 14L4 0Z','#f484a3',thin)+path('M0 0Q-20 -18 -15 4Q-14 11 0 2Q16 13 16 -1Q17 -14 0 0Z','#ffadca',thin)+oval(0,0,4,4,'#fff2cc',thin)
}
// Both room screens use the same landscape as their full-size views.
function horizon(mobile,x,y,width,height){
 const W=mobile?84:240,id='garden'+x
 const px=(x,y,w,h,c)=>box(x,y,w,h,c,0,no)
 const art=(x,y,rows,palette,s=1)=>g(x,y,rows.map((row,j)=>row.replace(/\./g,' ').split('').map((c,i)=>c===' '?'':px(i,j,1,1,palette[c])).join('')).join(''),s)
 const star=(x,y,s)=>g(x,y,px(-2,0,5,1,'#fffdf5')+px(0,-2,1,5,'#fffdf5'),s)
 const svg='<svg class="wallpaper" aria-hidden="true" x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" viewBox="0 0 '+W+' 140" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" stroke="none">'
 if(mobile){
  const rabbit=art(15,48,[
   '......ddd.........ddd......',
   '.....dwwwd.......dwwwd.....',
   '....dwwpwwd.....dwwpwwd....',
   '....dwpppwd.....dwpppwd....',
   '....dwpppwd.....dwpppwd....',
   '....dwpppwd.....dwpppwd....',
   '....dwpppwdddddddwwppwd....',
   '....dwpwwwwwwwwwwwwwwwd....',
   '...ddwwwwwwwwwwwwwwwwwwd...',
   '..dwwwwwwwwwwwwwwwwwwwwwd..',
   '.dwwwwwwwwwwwwwwwwwwwwwwwd.',
   '.dwwwwwddwwwwwwwwwddwwwwwd.',
   'dwwwwwwddwwwwwwwwwddwwwwwwd',
   'dwwppwwwwwwwpppwwwwwwwppwwd',
   'dwwpppwwwwwwwdwwwwwwwpppwwd',
   '.dswwwwwwwwddwddwwwwwwwwsd.',
   '..dsswwwwwwwwwwwwwwwwwssd..',
   '...ddsssswwwwwwwwwssssdd...',
   '.....ddddsssssssssdddd.....',
   '........drrrrrrrrrd........',
   '.......drppprrrppprd.......',
   '.......drrrddwddrrrd.......',
   '........ddd.....ddd........'
  ],{d:'#633643',p:'#ffadc0',w:'#fffbef',s:'#f3d9cf',r:'#bf355b'},2)
  const berry=art(0,0,['..g.g..','.ggggg.','.rrgrr.','rwrwrrr','rrrrrwr','.rwrwr.','..rrr..','...r...'],{g:'#698550',w:'#ffdd8b',r:'#d54a67'})
  return svg+'<defs><pattern id="'+id+'" width="12" height="12" patternUnits="userSpaceOnUse">'+px(0,0,12,12,'#ffd4de')+px(0,0,6,12,'#f7afc0')+px(0,0,12,6,'#f7afc0')+px(0,0,6,6,'#eb91a9')+'</pattern><linearGradient id="'+id+'t" x2="0" y2="1"><stop stop-color="#71314f" stop-opacity=".77"/><stop offset=".44" stop-color="#bc5f78" stop-opacity="0"/></linearGradient></defs>'+px(0,0,W,140,'url(#'+id+')')+px(0,0,W,140,'url(#'+id+'t)')+rabbit+g(13,57,berry,1.4,-24)+g(64,47,berry,1.55,17)+g(59,97,berry,1.35,21)+g(13,94,berry,1.2,-20)+star(41,52,1.6)+star(12,75,1)+star(71,84,1.2)+star(35,108,1)+'</svg>'
 }
 const cloud=(x,y,s)=>g(x,y,path('M0 0V-3H6V-7H11V-12H16V-15H25V-12H29V-8H37V-5H43V-2H49V0Z','#fffdf2',no)+px(-4,2,25,1,'#fffdf2'),s)
 const cottage=art(128,51,[
 '.........................bbb......',
 '.........................bcb......',
 '............bbbbbbbbbbbbbbcb......',
 '...........brrrrrrrrrrrrrrrrb.....',
 '..........brprrrrrrrprrrrrrrrb....',
 '.........brrrrrprrrrrrrrrprrrrb...',
 '........brrrprrrrrrprrrrrrrrrrrb..',
 '.......brrrrrrrprrrrrrprrrprrrrrb.',
 '......bbbbbbbbbbbbbbbbbbbbbbbbbbbb',
 '.....brprrrrbwwwwwwwwwwwwwwwwwwb..',
 '....brprrrprrbwwbbbbbwwwbbbbbwwb..',
 '...brrrrprrrrrbwbybybwwwbybybwwb..',
 '..bbbbbbbbbbbbbbwwwwwwwwwwwwwwwb..',
 '...bwwwbbbwwwbwwbbbbbwwwbbbbbwwb..',
 '...bwwbcccbwwbwwwwwwwwwwwwwwwwwb..',
 '...bwwbcccbwwbwwwwwwwwwwwwwwwwwb..',
 '...bwwbcycbwwbwwwwwwwwwwwwwwwwwb..',
 '...bwwbcccbwwbbbbbbbbbbbbbbbbbbb..',
 '...bbbbbbbbbbb....................'
 ],{w:'#fff0d1',b:'#754450',c:'#ab6856',p:'#ffa59a',r:'#d96365',y:'#ffd67f'},2)
 const hills=(y,a,c)=>many(120,i=>px(2*i,Math.round(y+Math.sin(i/17+a)*8),2,82,c))
 const tree=(x,y,s)=>g(x,y,px(-2,-19,4,20,'#785244')+many(14,j=>px(Math.round(Math.sin(j*8)*8)-7,-12-j*2,14,10,j<6?'#446b53':j%3?'#669759':'#90ac5a')),s)
 const flowers=many(195,i=>{
  let X=(i*79+Math.round(9*Math.cos(i*1.4))+241)%241,Y=94+((i*43+Math.round(7*Math.sin(i*2.1))+49)%49),size=Y>121?1.15:.65
  if(Math.abs(X-(145-(Y-94)*.86))<(Y-90)*.44)return ''
  return g(X,Y,px(0,0,1,5,'#568147')+px(-1,-1,3,3,['#ff90ad','#fff7ef','#ffe573','#fffbe4'][i%4])+px(0,0,1,1,'#f98a55'),size)
 })
 return svg+'<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="#78bce1"/><stop offset=".62" stop-color="#fff3da"/></linearGradient></defs>'+
 px(0,0,240,140,'url(#'+id+')')+cloud(12,39,1)+cloud(58,26,.64)+cloud(180,41,1.4)+cloud(119,46,.58)+
 hills(71,0,'#89b5a0')+hills(79,3,'#568c76')+tree(195,90,1.2)+tree(123,88,.78)+tree(214,94,1.48)+hills(89,4,'#a5c868')+
 cottage+hills(105,2,'#82b557')+hills(122,0,'#699948')+
 many(27,i=>px(Math.round(140-i*1.7+4*Math.sin(i/4)),88+i*2,8+i*.85,2,'#ffdfad'))+flowers+
 tree(5,109,2.4)+tree(237,112,2.2)+star(94,35,.75)+star(103,29,.45)+'</svg>'
}
