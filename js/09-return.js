function drawChapter(t){
 if(t<0){treeTitle(launchClock+Math.max(0,t+lead),Math.max(0,t+lead));return}
 t=clamp(t,0,D);C.globalAlpha=1;C.globalCompositeOperation='source-over';
 const frame=Math.floor((t-.931)/P*2),d=t-(.931+frame*P*.5),peak=Math.exp(-d*13);
 const [l,r]=hits[clamp(frame+3,0,hits.length-1)],kick=peak*l*.01,shine=peak*r*.01;
 if(useAlbum){sceneSet.play(t,kick,shine);return}
 if(t<10.15){
   albumShot.frame(t);
   if(t>9.94){
    const end=smooth(9.94,10.154,t);
    glow(C,haze,w*.5,h*.43,h*.83,end*.38);
    glow(C,gold,w*.5,h*.455,h*.78,end*.47,.055);
    veil(.54*end);
   }
   words(t);
   
   return;
 }
 C.drawImage(sky,0,0,w,h);
 if(t<27.72){fall(t,false);film(t,kick,shine);fall(t,true,2.8*inBand(26.64,29.9,30.12,30.67,t))}
 else if(t<30.27)snowCascade(t);
 else ending(t);
 words(t);
 ;
}
const returnLength=2.16;let totalDuration=D+lead+returnLength;

function beginReturn(frozen=null){
 if(goingHome||!started||exporting)return;
 if(repeat){start(loops[loopId][0]);return}
 const fromVideo=preview.visible;
 if(fromVideo)preview.hold();else preview.stop();
 clearTimeout(cinematicTap.timer);clearTimeout(hideID);
 if(!frozen&&(extended||flowPreview)){
  drawSong(D);
  frozen=document.createElement('canvas');frozen.width=screenCanvas.width;frozen.height=screenCanvas.height;
  frozen.getContext('2d').drawImage(screenCanvas,0,0)
 }
 goingHome={stamp:performance.now(),title:false,frozen,fromVideo};mixBus.returning();
 document.body.classList.add('returning');document.body.classList.remove('clean','entering');
 $('adjust').hidden=true;updateButtons();ui(D)
}
function homeTitle(){
 document.body.classList.remove('viewing','clean','entering');
 $('cover').classList.remove('gone');$('cover').inert=false;
 document.body.classList.add('landing');
}
function finishReturn(ms){
 goingHome=null;started=false;song.pause();song.currentTime=0;deck.reset();lastUi=-5;rendered=-1;treeClock=ms*.001;
 document.body.classList.remove('returning','landing','clean');
 treeTitle(treeClock,0);ui(0);updateButtons();lastImage=null
}
function glide(u,now){
 const c=C,unit=Math.min(w,h),time=D+u*returnLength;
 if(u>=.9999){treeTitle(now,0);return}
 const ramp=(a,b)=>{let x=clamp((u-a)/(b-a));return x*x*x*(10+x*(6*x-15))};
 const pull=ramp(0,.793),pan=ramp(.124,.957),arrival=ramp(.56,.943);
 const turn=smooth(.364,.74,u),flip=cos(pi*turn);
 const treeX=phone?w*.5:w*.687,top=phone?Math.max(h*.336,h<=610?171:h<=780?209:252):topY,H=Math.min(base-top,w*1.04);
 const {x:pinX,y:pinY}=typeof treePin==="function"?treePin(treeX,base-H,H,now):{x:treeX,y:base-H*.461};
 const pre=1.46*(1-ramp(.016,.961)),camZ=1+pre;
 const aimX=mix(w*.5,pinX,pan),aimY=mix(h*.489,pinY,pan);
 const bw=img(0),aspect=bw.width/bw.height,targetW=H*.163*Math.min(1,aspect);
 const roll=mix(.154*sin(pi*pull),-.112+.028*sin(now*.87),pan);
 const x=aimX-unit*.184*sin(pi*pan),y=mix(h*.5,pinY,pan)-unit*.148*sin(pi*pan);
 if(flip>.001){
  if(goingHome?.frozen)c.drawImage(goingHome.frozen,0,0,w,h);else {extraFlakes=u*returnLength;drawSong(D-.0003);extraFlakes=0}
  if(!lastImage||lastImage.width!==screenCanvas.width||lastImage.height!==screenCanvas.height){
   lastImage=document.createElement('canvas');lastImage.width=screenCanvas.width;lastImage.height=screenCanvas.height
  }
  lastImage.getContext('2d').drawImage(screenCanvas,0,0)
 }
 c.drawImage(sky,0,0,w,h);c.save();
 c.translate(aimX,aimY);c.rotate(.098*sin(pi*pan));c.scale(camZ,camZ);c.translate(-pinX,-pinY);
 titlePine(c,treeX,base-H,H,now);fall(now,false);c.restore();
 const arc=sin(pi*pan);
 glow(c,haze,x,y,unit*(.46+.52*(1-pan)),arc*.51);
 if(flip>0){
  const crop=ramp(.015,.528),cw=mix(w,Math.min(w,h*1.175),crop),ch=mix(h,Math.min(h,w*1.105),crop);
  const z=Math.exp(Math.log(Math.max(.072,H*.258/unit))*pull);
  const rim=.043*unit*crop;
  c.save();c.translate(x,y);c.rotate(roll);c.transform(flip*z,.081*z*sin(turn*pi),0,z,0,0);
  c.shadowColor='#070b14d1';c.shadowOffsetY=9;c.shadowBlur=offline&&!fastExport?32:0;c.fillStyle='#fff1d8';
  c.fillRect(-cw/2-rim,-ch/2-rim,cw+rim*2,ch+rim*2.54);c.shadowColor='transparent';
  const width=cw*screenCanvas.width/w,height=ch*screenCanvas.height/h;
  c.drawImage(lastImage,(screenCanvas.width-width)*.5,(screenCanvas.height-height)*.5,width,height,-cw/2,-ch/2,cw,ch);
  c.restore()
 }else{
  const width=mix(unit*.349*Math.min(1.093,aspect*1.022),targetW,arrival);
  paper(bw,x,y,width,roll,1,true,Math.max(.002,-flip))
 }
 const hit=bell(u,.55,.064);
 if(hit>.001){
  glow(c,haze,x,y,unit*.556,hit*.98);glow(c,gold,x,y,unit*.711,hit,.032);
  star(c,x,y,unit*(.103+.051*hit),now,hit)
 }
 for(let i=0;i<78;i++){
  const [a,b,s,r]=sparkles[i],p=clamp(pan-a*.374),q=sin(p*pi);
  const xx=mix(w*.5,pinX,p)-unit*.184*q+unit*(s-.5)*(.034+.183*q);
  const yy=mix(h*.5,pinY,p)-unit*.148*q+unit*(r-.5)*(.067+.211*q);
  const alpha=(.46+.38*sin(19*u+a*13))*arc;
  if(i%14===0)star(c,xx,yy,unit*(.009+s*.017),now,alpha);
  else glow(c,gold,xx,yy,unit*(.005+b*.028),alpha)
 }
 star(c,x+targetW*.463,y-targetW*.42/aspect,H*.02,now,.8*arrival);
 fall(now,true);
}
function drawAt(t){
 if(extended&&t>=D){drawSong(t);return}
 if(t>=D){glide(clamp((t-D)/returnLength),launchClock+lead+t);return}
 drawSong(t)
}
function run(ms){
 requestAnimationFrame(run);
 if(exporting||document.hidden)return;
 // Limit drawing on high-refresh displays. Do not paint under an opaque editor.
 if(!goingHome&&($('settings').open||$('movieBox').open))return;
 playbackBudget.tick(ms);
 if(ms-msPrev<12.7&&!goingHome)return;
 if(goingHome){
  const elapsed=(ms-goingHome.stamp)/1000;
  if(goingHome.fromVideo)preview.fadeOut(elapsed);
  if(elapsed>=returnLength*.718&&!goingHome.title){goingHome.title=true;homeTitle()}
  if(elapsed>=returnLength){finishReturn(ms);return}
  if(!document.hidden)glide(clamp(elapsed/returnLength),ms*.001);
  return
 }
 if(finder.open){if(ms-msPrev>=13){explore.draw(ms*.001);msPrev=ms}return}
 let t=song.currentTime-lead;
 if(loopId&&!song.paused&&t>=loops[loopId][1]-.003){t=loops[loopId][0];song.currentTime=t+lead;lastUi=-4}
 if(!document.hidden&&((!started||song.ended)?ms-msPrev>=(explore.active?13:playbackBudget.interval):rendered!==t||lastUi<0||!song.paused)){
  document.body.classList.toggle('entering',started&&t<-.085&&!song.paused);
  if(started){if(t>=0)treeTitle.match=null;if(!preview.frame(t)){drawSong(t<0?t:clamp(t-offset,0,D-.0003));explore.bridge(t)}}
  else explore.home(ms)
  if(lastUi<0||started&&!document.body.classList.contains('clean'))ui(clamp(t,0,D));
  msPrev=ms;rendered=t
 }
}

// The original canvas stays immutable. Only the parameters and an output canvas leave this dialog.
