const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
function expand(on){
  menu.setAttribute('aria-expanded',String(on));
  nav.classList.toggle('open',on);
}
menu.onclick=()=>expand(!nav.classList.contains('open'));
nav.onclick=()=>expand(false);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){expand(false);menu.focus()}
});
const scene=document.querySelector('.stack canvas');
if(scene){
  landscape(scene,0);
  landscape(document.querySelector('.wallpaper canvas'),2);
  function tick(){
    const now=new Date();
    document.querySelector('time').textContent=now.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
    document.querySelector('#date').textContent=now.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
  }
  tick();
  setInterval(tick,15000);
}
