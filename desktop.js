const deskIcons={
Projects:'<path d="M4 13h21l7 7h28v30a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" fill="#428ddd"/><rect x="9" y="22" width="46" height="21" fill="#fff"/><path d="M3 29Q3 25 7 25H57Q61 25 61 29L58 52Q57 56 53 56H11Q7 56 6 52Z" fill="#8ad4ff"/>',
Notes:'<rect x="7" y="6" width="50" height="52" rx="10" fill="#fff"/><path d="M7 21v-5q0-10 10-10h30q10 0 10 10v5Z" fill="#ffca49"/><path d="M15 29h34M15 38h34M15 47h26" stroke="#d6cabc" stroke-width="2"/>',
Mail:'<rect x="5" y="5" width="54" height="54" rx="13" fill="#579afa"/><rect x="11" y="17" width="42" height="30" rx="5" fill="white"/><path d="M11 18l21 18 21-18" stroke="#579afa" stroke-width="3" fill="none"/>',
Music:'<rect x="5" y="5" width="54" height="54" rx="13" fill="#fa5275"/><path d="M25 20l23-5v27h-4V24l-15 4v18h-4Z" fill="white"/><g fill="white"><ellipse cx="22" cy="46" rx="7" ry="5"/><ellipse cx="41" cy="42" rx="7" ry="5"/></g>',
Arcade:'<rect x="5" y="5" width="54" height="54" rx="13" fill="#302941"/><path d="M13 25h5v-5h10v5h8v-5h10v5h5v12h-5v5h-5v5h-6v5h-6v-5h-6v-5h-5v-5h-5Z" fill="#ff9ebc"/><path d="M19 26h6v5h-6Z" fill="#fff"/>',
Profile:'<circle cx="32" cy="32" r="28" fill="#efb0ca"/><circle cx="32" cy="25" r="11" fill="#fff"/><path d="M13 50q17-26 38 0q-18 17-38 0" fill="#fff"/>'
}
const iconFor=n=>'<svg aria-hidden="true" viewBox="0 0 64 64">'+deskIcons[n]+'</svg>'
const desktopApps=Object.keys(deskIcons)
const scenery=horizon(false,0,0,'100%','100%'),berryScreen=horizon(true,1,0,'100%','100%')
let desktopTimer,level=10
function openDesktop(){
dlg.className='computer'
article.innerHTML='<div id="screen">'+scenery+'<div id="systemBar"><span id="currentApp">Desktop</span><span class="systemRight">◉ &nbsp; ▰ &nbsp; <time></time></span></div><div id="shortcuts">'+['Projects','Notes','Profile'].map(n=>'<button data-app="'+n+'">'+iconFor(n)+'<span>'+n+'</span></button>').join('')+'</div><div id="dock">'+desktopApps.map(n=>'<button data-app="'+n+'" aria-label="'+n+'" title="'+n+'">'+iconFor(n)+'</button>').join('')+'</div></div>'
if(!dlg.open)dlg.showModal()
const update=()=>{if(!$('#screen'))return;$('#systemBar time').textContent=india()}
update();desktopTimer=setInterval(update,10000)
$('#screen').onclick=e=>{let app=e.target.closest('[data-app]');if(app)launch(app.dataset.app)}
}
dlg.addEventListener('close',()=>clearInterval(desktopTimer))
function bring(win){
win.style.zIndex=++level
$('#currentApp').textContent=win.dataset.name
}
function launch(name){
if(name==='Music'){dlg.close();playMusic();return}
if(name==='Arcade'){openPetals();return}
let win=$('.deskWindow[data-name="'+name+'"]')
if(win){win.hidden=false;bring(win);return}
win=document.createElement('section');win.className='deskWindow';win.dataset.name=name
win.innerHTML='<div class="titlebar"><button aria-label="Close '+name+'">×</button><button aria-label="Minimize '+name+'">−</button><button aria-label="Maximize '+name+'">+</button><strong>'+name+'</strong></div><div class="inside"></div>'
$('#screen').append(win);bring(win)
const bar=win.firstElementChild,inside=win.lastElementChild,active=$('#dock [data-app="'+name+'"]')
active.classList.add('launched')
function topApp(){const top=all('.deskWindow:not([hidden])').sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];$('#currentApp').textContent=top?.dataset.name||'Desktop'}
bar.children[0].onclick=()=>{win.remove();active.classList.remove('launched');topApp()}
bar.children[1].onclick=()=>{win.hidden=true;topApp()}
bar.children[2].onclick=()=>win.classList.toggle('maxed')
bar.ondblclick=e=>{if(!e.target.closest('button'))bar.children[2].click()}
win.onpointerdown=()=>bring(win)
bar.onpointerdown=e=>{
if(e.target.closest('button')||win.classList.contains('maxed'))return
bar.setPointerCapture(e.pointerId)
let x=e.clientX-win.offsetLeft,y=e.clientY-win.offsetTop
bar.onpointermove=m=>{win.style.left=Math.max(0,Math.min(m.clientX-x,$('#screen').clientWidth-win.offsetWidth))+'px';win.style.top=Math.max(32,Math.min(m.clientY-y,$('#screen').clientHeight-win.offsetHeight-6))+'px'}
bar.onlostpointercapture=()=>bar.onpointermove=null
}
if(name==='Projects'){
function list(){
inside.innerHTML='<div class="files">'+projects.map((p,i)=>'<button>'+art(i)+'<strong>'+p[0]+'</strong></button>').join('')+'</div>'
inside.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{let [name,sub,desc,url,label]=projects[i];inside.innerHTML='<button class="backFiles">All projects</button><h3>'+name+'</h3><strong>'+sub+'</strong><p>'+desc+'</p>'+(url?'<a class="pill" href="'+url+'" target="_blank" rel="noopener">'+label+'</a>':'');inside.scrollTop=0;inside.firstElementChild.onclick=list})}
list()
}else if(name==='Notes'){inside.innerHTML=all('#notes details').map(d=>d.outerHTML.replaceAll('waiting','')).join('')}
else if(name==='Mail'){inside.innerHTML='<form><div>To &nbsp; anvirajpoot8@gmail.com</div><input aria-label="Subject" required value="Hello Anvi!"><textarea aria-label="Message" placeholder="Your message" required rows="5"></textarea><button class="pill">Open email draft</button></form>';inside.firstElementChild.onsubmit=e=>{e.preventDefault();location.href='mailto:anvirajpoot8@gmail.com?subject='+encodeURIComponent(inside.querySelector('input').value)+'&body='+encodeURIComponent(inside.querySelector('textarea').value)}}
else{inside.innerHTML='<h3>Hi, I’m Anvi.</h3><p>'+$('.intro').textContent+'</p><p>'+story.map(s=>s[0]).join(' · ')+'</p><a class="pill" href="https://github.com/anvi1111" target="_blank" rel="noopener">GitHub</a>'}
}
