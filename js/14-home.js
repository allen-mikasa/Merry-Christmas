const deck=(()=>{
 let theta=-.09,previous=0,playing=true,visible=[];
 const button=$('turn'),label=$('turnText');
 function play(){
  playing=!playing;label.textContent=playing?'暂停旋转':'继续旋转';
  button.setAttribute('aria-pressed',String(!playing));
  $('turnIcon').innerHTML=playing?'<path d="M8 5v14M16 5v14" stroke-width="2.6"/>':'<path d="M6 4 20 12 6 20Z" fill="currentColor"/>';
 }
 button.onclick=play;
 function tick(ms){
  if(previous&&playing&&!$('settings').open&&!$('movieBox').open)theta+=clamp((ms-previous)*.001,0,.08)*.154;
  previous=ms
 }
 function hit(e){
  if(started||goingHome||finder.open)return;
  let candidate,min=Infinity;
  for(const p of visible){
   const dx=e.clientX-p.x,dy=e.clientY-p.y,xx=dx*cos(p.rot)+dy*sin(p.rot),yy=dy*cos(p.rot)-dx*sin(p.rot);
   const dist=(xx/Math.max(19,p.b*.56))**2+(yy/Math.max(19,p.h*.56))**2;
   if(Math.abs(xx)<=Math.max(19,p.b*.55)&&Math.abs(yy)<Math.max(19,p.h*.55)&&dist<min){candidate=p;min=dist}
  }
  return candidate
 }
 return {tick,play,reset(){previous=0},hit,rotate(a){theta=a;previous=0},register(list){visible=list},pin(item){visible.unshift(item)},get yaw(){return theta}, get playing(){return playing},get spots(){return visible}}
})();

// Music stays local. Autoplay can be denied even for local files.
const mixBus=(()=>{
 const bg=$('ambient'),btn=$('musicBtn'),fx=$('sfx'),main=song.src;
 const ramps=new Map();
 let allowed=false,muted=false;
 const title=()=>{
  const active=!muted&&!bg.paused;
  btn.classList.toggle('audible',active);
  const txt=active?'音乐已开':muted?'音乐已关':'开启音乐';
  $('musicLabel').textContent=txt;
  btn.title=active?'关闭音乐':'开启音乐';btn.setAttribute('aria-pressed',active);
  btn.setAttribute('aria-label',btn.title)
 };
 function fade(el,end,seconds,pause=false){
  cancelAnimationFrame(ramps.get(el));
  const a=el.volume,stamp=performance.now();
  function update(t){
   const u=clamp((t-stamp)/1000/seconds);
   el.volume=clamp(mix(a,end,.5-.5*cos(pi*u)));
   if(u<1){ramps.set(el,requestAnimationFrame(update));return}
   ramps.delete(el);if(pause&&end===0)el.pause();title()
  }
  update(stamp)
 }
 function home(seconds=1.52){
  if(offline||muted||started&&!goingHome)return;
  if(bg.paused)bg.volume=0;
  bg.play().then(()=>{allowed=true;title()}).catch(()=>title());
  fade(bg,.43,seconds)
 }
 function movie(){
  fade(bg,0,.94,true);
  cancelAnimationFrame(ramps.get(song));
  song.volume=.8;song.muted=muted
 }
 function returning(){
  if(!song.paused)fade(song,0,.74,true);
  home(1.95)
 }
 function mute(){
  muted=!muted;song.muted=muted;
  if(muted)fade(bg,0,.38,true);else home(.71);
  updateButtons();title()
 }
 btn.onclick=()=>{if(!muted&&bg.paused)home(.78);else mute()};
 $('sound').onclick=mute;
 bg.onplay=bg.onpause=title;
 function source(){
  const t=song.currentTime,rate=song.playbackRate;
  const next=extended?$(fx.checked&&useAlbum?'longTrack':'longDry').src:fx.checked&&useAlbum?main:$('dry').src;
  if(song.src===next)return;
  song.src=next;song.playbackRate=rate;
  song.currentTime=t
 }
 fx.onchange=source;
 function unlock(e){
  if(!allowed&&!muted&&bg.paused&&!started&&!goingHome&&!e.target.closest('#musicBtn,#go,#movie,#toMovie,#backHome')&&!offline)home(.84)
 }
 document.addEventListener('click',unlock,true);
 title();
 return {movie,returning,home,source,get muted(){return muted}}
})();
$('backHome').onclick=()=>{
 if(goingHome||!started||exporting)return;
 setLoop('');
 if(preview.visible){drawSong(clamp(song.currentTime-lead-offset,0,D))}
 const copy=document.createElement('canvas');copy.width=screenCanvas.width;copy.height=screenCanvas.height;
 copy.getContext('2d').drawImage(screenCanvas,0,0);
 beginReturn(copy)
};

