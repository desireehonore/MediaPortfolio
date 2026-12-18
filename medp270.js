const S=__IMGS__;
const T=["From above","The gallery, far off","Through the rock","Closer","At the threshold","The water bearer","Among the statues"];
const layers=[...document.querySelectorAll('.layer')],stage=document.getElementById('stage'),root=document.documentElement;
const dark=document.getElementById('dark'),lan=document.getElementById('lan'),play=document.getElementById('play');
let i=-1,top=0,timer=null,px=0,py=0,tx=0,ty=0;
const thumbs=S.map((src,n)=>{const b=document.createElement('button'),im=new Image();
  im.src=src;im.alt='';b.className='th';b.type='button';b.setAttribute('aria-label',T[n]);b.appendChild(im);
  b.onclick=()=>{stop();go(n)};document.getElementById('thumbs').appendChild(b);return b});
function go(n){
  n=(n+S.length)%S.length;if(n===i)return;
  const nl=layers[top^1],ol=layers[top];
  nl.src=S[n];nl.alt=T[n];nl.classList.remove('on');void nl.offsetWidth;nl.classList.add('on');ol.classList.remove('on');
  top^=1;i=n;
  document.getElementById('num').textContent=(n+1)+' of '+S.length;
  document.getElementById('ttl').textContent=T[n];
  thumbs.forEach((b,k)=>b.setAttribute('aria-current',k===n));
}
function stop(){clearInterval(timer);timer=null;play.setAttribute('aria-pressed','false');play.textContent='Descend'}
function start(){play.setAttribute('aria-pressed','true');play.textContent='Pause';timer=setInterval(()=>{if(i===S.length-1){stop();return}go(i+1)},4800)}
play.onclick=()=>{if(timer)stop();else{if(i===S.length-1)go(0);start()}};
function setLan(on){dark.classList.toggle('off',!on);lan.setAttribute('aria-pressed',on)}
lan.onclick=()=>setLan(lan.getAttribute('aria-pressed')!=='true');
document.getElementById('prev').onclick=()=>{stop();go(i-1)};
document.getElementById('next').onclick=()=>{stop();go(i+1)};
addEventListener('keydown',e=>{const k=e.key;
  if(k==='ArrowRight'){stop();go(i+1)}else if(k==='ArrowLeft'){stop();go(i-1)}
  else if(k==='Home'){stop();go(0)}else if(k==='End'){stop();go(S.length-1)}
  else if(k.toLowerCase()==='l')lan.click();
  else if(k===' '&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();play.click()}
  else if(/^[1-7]$/.test(k)){stop();go(+k-1)}});
let sx=null;
stage.addEventListener('pointerdown',e=>{sx=e.clientX});
stage.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50){stop();go(i+(e.clientX<sx?1:-1))}sx=null});
stage.addEventListener('pointermove',e=>{
  root.style.setProperty('--x',e.clientX+'px');root.style.setProperty('--y',e.clientY+'px');
  tx=(e.clientX/innerWidth-.5)*-26;ty=(e.clientY/innerHeight-.5)*-16});
(function loop(){px+=(tx-px)*.06;py+=(ty-py)*.06;
  document.getElementById('par').style.transform=`translate(${px}px,${py}px)`;requestAnimationFrame(loop)})();
go(0);
