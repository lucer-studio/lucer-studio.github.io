const $=s=>document.querySelector(s);
const menu=$('#menu'), nav=$('#nav');
function expand(on){
  menu.setAttribute('aria-expanded',String(on));
  nav.classList.toggle('open',on);
}
menu.onclick=()=>expand(!nav.classList.contains('open'));
nav.onclick=()=>expand(false);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){expand(false);menu.focus()}
});

const clock=$('.clock'), toggle=$('#toggle');
function tick(){
  const now=new Date();
  $('time').textContent=now.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
  $('#date').textContent=now.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
  $('#year').textContent=now.getFullYear();
}
tick();
setInterval(tick,15000);
toggle.onclick=()=>{
  clock.hidden=!clock.hidden;
  toggle.setAttribute('aria-pressed',String(!clock.hidden));
};
const sky=$('#sky'),choices=document.querySelectorAll('.choices button');
let active=0, timer;
function render(){
  const scale=Math.min(1.6,window.devicePixelRatio||1,2200/sky.clientWidth);
  sky.width=Math.round(sky.clientWidth*scale);
  sky.height=Math.round(sky.clientHeight*scale);
  landscape(sky,active);
}
choices.forEach((button,index)=>{
  landscape(button.querySelector('canvas'),index);
  button.onclick=()=>{
    active=index;
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    $('#scene').textContent=button.getAttribute('aria-label');
    render();
  };
});
render();
window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(render,150)});
document.querySelectorAll('.art canvas').forEach((el,i)=>landscape(el,[0,1,2,2][i]));

// Il link permanente funziona anche se GitHub limita le richieste API.
fetch('https://api.github.com/repos/lucer-studio/lucer-studio.github.io/releases/latest')
  .then(res=>res.ok?res.json():null)
  .then(data=>{
    const file=data?.assets?.find(a=>a.name==='LucerWallpaper-Setup.exe');
    if(file) $('#build').textContent=data.tag_name+' · '+Math.round(file.size/1048576)+' MB · mpv incluso';
  }).catch(()=>{});