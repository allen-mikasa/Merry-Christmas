function prologue(t){prologue.render(t)}
(()=>{
 const end=10.408276644;
 // Syllable attacks in the recording, grouped by breath. The cut lands on each first attack.
 const cues=[
  ['微风需要竹林',4,[0,.158,.384,.554,.778,1.081]],
  ['溪流需要蜻蜓',4,[1.371,1.538,1.691,1.864,2.02,2.289]],
  ['乡愁般的离开',4,[2.636,2.797,2.987,3.167,3.351,3.605]],
  ['需要片片浮萍',2,[3.931,4.119,4.274,4.439,4.626,4.905]],
  ['记得那年的雨季',5,[5.217,5.424,5.58,5.744,5.9,6.199,6.484]],
  ['回忆里特安静',4,[6.665,6.836,6.994,7.163,7.392,7.635]],
  ['哭过后的决定',4,[7.904,8.128,8.279,8.428,8.61,8.942]],
  ['是否还能进行',4,[9.167,9.374,9.558,9.703,9.934,10.16]]
 ];
 const cuts=cues.map(c=>c[2][0]);
 // Each print has a fixed attachment in the same coordinates as the creek, bikes or school.
 const pivots=[[446,151,-.093,232],[822,174,.068,213],[373,213,-.097,215],[874,150,.074,231],
               [364,133,-.063,193],[761,291,.049,194],[517,312,-.068,182],[965,107,.082,194]];
 const angles=[-.083,-.14,-.058,-.16,-.1,-.052,-.139,-.08];
 const rail=[.0,.341,.243,.362,.278,.338,.302,.37];
 // The bicycle rack also appears in the opening verse. Begin with its roof
 // and bikes in view, then move to the first peg without a roll.
 const bikePaper=()=>mix(.682,1,smooth(.55,1.047,w/h));
 // Size each print about its actual peg, with room for the tilt and the paper lip.
 function pegPrint(i,k,base){
  const size=pivots[i][3]*Math.min(1,w*.70/(226*base))*(k===1?bikePaper():1);
  const pic=img(i);
  const box=printFit(pic,size,album===examples?size*1.09:Math.min(size*1.09,Math.max(30,.77*h/base-25)));
  return {...box,size}
 }
 function position(t){
  const i=idx(cuts,t),j=Math.min(i+1,7),k=i<2?0:i<4?1:2;
  const holdEnd=i===7?end:cuts[j];
  const v=clamp(1+(t-holdEnd)/(i===7?.43:rail[j]));
  const u=v*v*v*(10+v*(6*v-15)),run=sin(pi*u);
  const f=smooth(cuts[i],holdEnd-rail[j],t);
  const a=pivots[i],b=(i===1||i===3||i===7)?a:pivots[j];
  const wide=w/h>1.2,side=wide?((i&1)?-1:1):0;
  const fx=mix(a[0],b[0],u);
  const beat=bell(t,cues[i][2][cues[i][1]],.083);
  const cutExit=b===a?u:0;
  const pivot=side*(b===a?1:1-2*u);
  const W=Math.min(h*(k===2?.756:.61),w*.70);
  const scale0=Math.max(w/1184,h/595,W/222);
  const center=(card,index)=>album===examples?card[3]*.423:pegPrint(index,k,scale0).h*.5+12;
  const fy=mix(a[1]+center(a,i),b[1]+center(b,b===a?i:j),u);
  const z=scale0*(1.08+(i%2?1:-1)*.058*(f-.5)*(1-u)+.043*beat-.135*run+.388*cutExit+.47*(1-smooth(0,.734,t)));
  const arrive=i===2?smooth(2.702,3.482,t):1;
  const angle=k===1?.003*sin(2.5*t)*arrive:-mix(a[2],b[2],u)*.55+.019*sin(2.91*t)+.039*run*(i%2?1:-1)-.071*cutExit;
  const minZ=Math.max((w+h*Math.abs(angle))/1248,(h+w*Math.abs(angle))/616);
  const close=k===1?z*.94/bikePaper():z;
  const Z=Math.max(minZ,minZ*(close/minZ)**arrive);
  const hw=(w+h*Math.abs(angle))/(2*Z)+2,hh=(h+w*Math.abs(angle))/(2*Z)+2;
  const x=clamp(mix(410,fx-pivot*.111*w/Z+9*sin(t*2.14)+29*cutExit,arrive),hw,1254-hw);
  const y=clamp(mix(311,fy+.048*h/Z+5*cos(t*2.31)-26*run+15*cutExit,arrive),hh,622-hh);
  return {i,k,x,y,z:Z,a:angle,run,base:scale0}
 }
 function tie(c,x,y,wet){
  c.save();c.translate(x,y);c.rotate(.085);
  c.fillStyle='#100d0a80';c.fillRect(-4,-10,12,34);
  const wood=c.createLinearGradient(-5,0,6,0);
  [wet?'#663321':'#875634','#f6d7a0','#c79860','#926138'].forEach((s,j)=>wood.addColorStop(j/3,s));
  c.fillStyle=wood;c.fillRect(-5,-13,10,32);
  c.fillStyle='#574a3e';c.fillRect(-6,0,12,3);c.fillStyle='#d4cbbc';c.fillRect(-6,1,12,1);
  c.restore()
 }
 function hanging(t,k,p){
  const [x,y,angle]=pivots[k],art=img(k),c=C;
  const {w:ww,h:hh,size}=pegPrint(k,p.k,p.base);
  const left=-ww*.5-7,bottom=hh+25;
  const breeze=(.019*sin(3.87*t+9*k)+.011*sin(7.8*t+k*3))*(p.k===2?.58:1);
  const sign=(k&1)?-1:1;
  const q=bell(t,cues[k][2][cues[k][1]],.164);
  c.save();c.translate(x,y);c.rotate(angle+breeze+sign*q*.022);
  c.transform(1,.009*sin(t*4),.028*sin(3*t+k),.982+.017*cos(t*5),0,0);
  c.fillStyle='#25100240';c.fillRect(left+4,9,ww+15,bottom+2);
  c.fillStyle='#28180969';c.fillRect(left+2,5,ww+15,bottom);
  const paper=c.createLinearGradient(left,0,-left,bottom);
  paper.addColorStop(0,'#fffcee');paper.addColorStop(.56,'#fff6dd');paper.addColorStop(1,'#e6cda8');
  c.fillStyle=paper;c.fillRect(left,2,ww+14,bottom);
  c.drawImage(art,-ww*.5,9,ww,hh);
  c.fillStyle='#210c0214';c.fillRect(-ww*.5,9,ww,hh*.034);
  if(p.k===2){
   const focus=inBand(cuts[k]-.253,cuts[k],(cuts[k+1]||end)-.253,cuts[k+1]||end,t);
   c.fillStyle='rgba(6,19,25,'+(.48*(1-focus))+')';c.fillRect(left,2,ww+14,bottom)
  }
  c.fillStyle='#bd7341';c.fillRect(-8,hh+18,16,.9);
  if(k===1)perch(c,t,ww,size);
  c.restore();
  tie(c,x,y,p.k===2);
  if(q>.03)star(c,x+ww*.49,y+hh*.074,5+7*q,t,q);
 }
 function rig(t,p){
  const c=C;
  c.lineCap='round';
  // Cords are drawn through the pegs so that a wind-blown print pivots at the peg.
  const rows=p.k===0?[[0,1]]:p.k===1?[[2,3]]:[[4,7],[6,5]];
  for(const [l,r] of rows){
   const [x,y]=pivots[l],[X,Y]=pivots[r],rise=(Y-y)/(X-x);
   for(let i=0;i<2;i++){
    c.beginPath();c.moveTo(-7,y-rise*x-72+i);c.quadraticCurveTo(x*.6,y-rise*x*.4,x,y+i);
    c.quadraticCurveTo((x+X)/2,(y+Y)/2+12+2*sin(t*3+l),X,Y+i);c.quadraticCurveTo(X+90,Y+rise*90,1264,Y+rise*(1264-X)-42+i);
    c.lineWidth=i?.93:2.8;c.strokeStyle=i?'#eacc94':'#35231ddd';c.stroke()
   }
  }
  for(const [l,r] of rows){hanging(t,l,p);hanging(t,r,p)}
 }
 function rain(t,p,H){
  const c=C;c.save();c.strokeStyle='#e1f6fc83';c.lineWidth=Math.max(.75,H*.00142);c.beginPath();
  for(let j=0;j<101;j++){
   const [u,v,s,r]=sparkles[j],x=((u*w-p.x*.12+t*9)%w+w)%w,y=(v+t*(.82+s*.6))%1*h;
   c.moveTo(x,y);c.lineTo(x-H*.0025*r,y+H*(.009+.034*r))
  }
  c.stroke();
  for(let i=0;i<11;i++){
   const [x,y,r]=sparkles[i+26],f=(t*(1+r)+i*.27)%1;
   c.globalAlpha=.68*(1-f);c.beginPath();c.ellipse(w*x,h*(.724+.27*y),H*.069*f,H*.009*f,0,0,TAU);c.stroke()
  }
  c.restore()
 }
 function wash(t,on,color){
  if(Math.abs(t-on)>.21)return;
  const f=bell(t,on,.084),c=C;
  c.save();c.globalAlpha=f;c.fillStyle=color;c.fillRect(0,0,w,h);
  c.globalCompositeOperation='lighter';glow(c,ice,w*(.5+(t-on)*4),h*.48,Math.max(w,h)*.78,f,.64);
  c.restore()
 }

 function pool(t,p,H){
  const c=C,wet=inBand(1.084,1.536,2.179,2.985,t)+.85*inBand(3.591,4.15,4.894,5.837,t);
  if(wet<.001)return;
  c.save();c.globalCompositeOperation='screen';
  glow(c,mist,w*(t<3?.39:.772),h*.634,H*.78,.594*wet);
  const x=w*(t<3?.169:.693),y=h*.707;
  for(let j=0;j<90;j++){
   const [a,b,s,r]=sparkles[j];
   const dx=(a-.5)*H*1.286+.032*H*cos(t*2.2+18*b);
   const dy=(b-.5)*H*.336+.022*H*sin(t*2.53+7*s);
   const shine=bell(dx,0,H*.227)*(.5+.5*sin(6*t+32*r))**2;
   glow(c,j%4?ice:gold,x+dx,y+dy+.085*dx,H*(.023+.042*s),wet*shine,.161)
  }
  for(let j=0;j<3;j++){
   const u=(t-(t<3?1.403:3.934)-.176*j)/1.088;
   if(u<=0||u>=1)continue;
   const r=H*(.056+.427*(1-(1-u)**2));
   c.save();c.translate(x,y);c.rotate(.08);c.scale(1,.305);
   const g=c.createLinearGradient(-r,0,r,0);
   ['#d0feff00','#d0f4ffda','#dfffff29','#fff9caed','#fff9d442','#d0fcff00'].forEach((v,i)=>g.addColorStop(i/5,v));
   c.globalAlpha=wet*.834*(1-u);c.lineWidth=H*.0041;c.strokeStyle=g;
   c.beginPath();c.ellipse(0,0,r,r,0,0,TAU);c.stroke();c.restore()
  }
  c.restore()
 }
 // Cut the four translucent wings from the original side view just once.
 // Root points, body and feet all use the source's 1536 × 1024 coordinates.
 let dragon;
 function prepareDragon(){
  function piece(x,y,w,h,outline){
   const sheet=document.createElement('canvas');
   sheet.width=Math.ceil(w*.36);sheet.height=Math.ceil(h*.36);
   const g=sheet.getContext('2d');
   g.scale(sheet.width/w,sheet.height/h);g.translate(-x,-y);
   g.clip(new Path2D(outline));
   g.drawImage(plates.dragon,0,0,1536,1024);
   return c=>c.drawImage(sheet,x,y,w,h)
  }
  return {
   body:piece(223,175,1308,727,'M221 568 L293 543 Q303 489 354 471 Q417 449 433 502 L453 516 Q489 460 554 422 L607 404 L634 380 L687 381 L731 407 L1518 125 V481 L868 469 L761 476 L688 482 L650 485 L680 576 L660 612 L691 639 L718 698 L741 752 L799 784 L799 908 H221 Z'),
   farFront:piece(0,284,581,283,'M0 271 L144 266 Q335 336 392 375 L546 416 L569 422 L501 469 L455 518 L431 504 Q416 452 355 471 Q301 489 294 548 L0 560 Z'),
   farBack:piece(14,7,626,423,'M0 0 H636 L629 403 L553 422 L385 376 Q277 331 127 271 L12 198 Z'),
   nearFront:piece(635,462,606,562,'M645 484 L679 486 L779 534 L850 582 L875 605 L922 636 L1098 766 L1240 857 V1024 H952 L669 593 Z'),
   nearBack:piece(647,460,812,314,'M663 485 L846 476 L926 466 L1459 513 V785 L1077 731 L961 657 L894 609 L854 581 L783 534 L663 492 Z')
  }
 }
 // Integral of a smooth frequency change. Flight slows as the feet land,
 // with no phase reset or frame-rate dependence when seeking or exporting.
 function glideBeat(t,start,end){
  const u=clamp((t-start)/(end-start));
  return (end-start)*u*u*u*(1-.5*u)+Math.max(0,t-end)
 }
 function flutter(c,t){
  const art=dragon??(dragon=prepareDragon());
  const flight=1-smooth(1.621,2.028,t)+smooth(2.312,2.548,t);
  const phase=TAU*(8.8*(t-1.33)-6.28*glideBeat(t,1.621,2.028)+6.9*glideBeat(t,2.312,2.548));
  const stroke=.232+.413*flight+.103*bell(t,2.054,.097);
  function wing(draw,x,y,side,hind){
   const a=.04+stroke*sin(phase-.79*hind+.056*side);
   // Project the dihedral angle about the thoracic axis. Both sides lift
   // at the same instant, with a short phase delay on the hind pair.
   const rise=side*sin(a),fold=cos(a)-1;
   const dx=.777*fold+.089*rise,dy=.629*fold-.85*rise;
   c.save();c.translate(x,y);
   c.transform(1+.392*dx,.392*dy,1.103*dx,1+1.103*dy,0,0);
   c.translate(-x,-y);
   c.globalAlpha*=.916+.084*cos(2*a);
   draw(c);
   if(side<0&&hind)glow(c,ice,353,232,141,bell(t,2.045,.132)*.69);
   c.restore()
  }
  c.save();c.translate(-441,-871);
  wing(art.farBack,603,409,-1,1);
  wing(art.farFront,550,424,-1,0);
  art.body(c);
  wing(art.nearBack,689,481,1,1);
  wing(art.nearFront,650,489,1,0);
  c.restore()
 }
 // The feet follow the moving paper edge, not the viewport.
 function perch(c,t,ww,unit){
  if(t<1.166||t>2.628)return;
  const air=1-smooth(1.212,1.958,t),leap=smooth(2.436,2.653,t);
  const len=unit*(.333+.084*air+.086*leap),xx=ww*.227+unit*(air*.962-leap*.89),yy=3-unit*(air*.502+.257*leap+.094*sin(pi*air));
  c.save();c.translate(xx,yy);c.rotate(-.056-.174*air+.215*leap);
  const press=(1-air)*(1-leap);
  c.fillStyle='rgba(52,25,16,'+press*.26+')';c.beginPath();c.ellipse(len*.041,1,len*.149,len*.021,0,0,TAU);c.fill();
  
  const scale=len/1536;
  c.scale(scale,scale);
  c.globalAlpha=smooth(1.17,1.458,t)*(1-smooth(2.54,2.635,t));
  // A slight settling of the thorax, with the feet remaining on the rim.
  c.rotate(.014*sin((t-1.958)*22)*bell(t,1.958,.114));
  flutter(c,t);
  c.restore()
 }
 function breeze(c,plate,t){
  // Displace only the crown of the bamboo grove, keep the creek and rig rigid.
  if(t>=2.636){c.drawImage(plate,0,0,1254,622);return}
  const dy=16;
  for(let y=0;y<176;y+=dy){
   const x=(1-y/176)**2*(2.7*sin(2.812*t+y*.008)+1.2*cos(4.1*t));
   c.drawImage(plate,4+x,y,1246,dy+.8,0,y,1254,dy+.8)
  }
  c.drawImage(plate,4,176,1246,446,0,176,1254,446)
 }
 function type(t,p){
  if(!lyricsOn||lyricStyle===2)return;
  const c=C,i=p.i,[txt,n,syll]=cues[i],size=Math.min(h,w),next=cuts[i+1]??end;
  const split=w/h<1.2,side=i%2?1:-1;
  if(lyricStyle!==0||!useAlbum){
   const fs=Math.max(14,Math.min(.053*h,w/(txt.length*1.3+2.4)));
   const y=offline?h*.853:Math.min(h*(phone?.765:.853),h-$('dock').offsetHeight-fs*.64);
   matteShade(t,.585);
   c.save();c.font=fs+'px STXingkai,STKaiti,KaiTi,"Songti SC",serif';c.textAlign='center';c.textBaseline='middle';
   c.shadowColor='#000c';c.shadowBlur=fs*.14;
   for(let j=0;j<txt.length;j++){
    const x=w*.5+fs*1.143*(j-(txt.length-1)/2),dt=t-syll[j],u=smooth(-.023,.102,dt);
    c.globalAlpha=(.37+.63*u)*(1-smooth(next-.056,next,t));c.fillStyle=dt>=0&&dt<.186?'#ffdc87':'#fff4db';
    c.fillText(txt[j],x,y+fs*.124*(1-u))
   }
   for(let s of [-1,1])star(c,w*.5+s*fs*(.5715*txt.length+.517),y,fs*.135,t,.853);
   c.restore();return
  }
  const S=Math.min(w,h),em=split?Math.min(w*.098,h*.066):Math.min(S*.077,w*.045);
  const bottom=offline?h*.836:Math.min(h*.827,h-$('dock').offsetHeight-em*.813);
  const xx=split?w*.5:w*(.5+side*.31);
  const yy=split?bottom-.581*em:h*[.579,.366,.404,.538,.376,.428,.497,.379][i];
  const Y=yy+.197*em*sin(t*2.69);
  const x=xx+.227*em*cos(t*2.007)-S*.027*p.run;
  const left=txt.slice(0,n),right=txt.slice(n);
  const lag=syll.slice(n).map(s=>s-syll[n]);
  const width=split?1:n>=5?.739:.851;
  const shift=split?Math.min(em*.97,.055*w):em*.39;
  sceneSet.scribe(t,left,syll[0]-.02,next,x-shift,Y-em*.699,em*width*.915,'cream',angles[i],syll.slice(0,n).map(s=>s-syll[0]),false,.034);
  sceneSet.scribe(t,right,syll[n]-.025,next+(i===7?.127:0),x+shift,Y+em*.654,em*(right.length===2?1.2:.935),'gold',angles[i]-.05,lag,true,.073)
 }
 // Light floods the courtyard before the short version’s first album frame.
 prologue.light=function(dt){
  if(dt<-.224||dt>.256)return;
  const f=inBand(-.224,-.004,.005,.256,dt),c=C;
  const width=Math.hypot(w,h),k=clamp((dt+.249)/.506);
  c.save();c.translate(w*.5,h*.5);c.rotate(-.251);
  const x=width*(.5-k)*1.54;
  const g=c.createLinearGradient(x-.57*width,0,x+.57*width,0);
  ['#fda84000','#ffbe6352','#ffd59ecb','#fff6dfee','#ffe3aec2','#ffa53157','#dc460000'].forEach((v,i)=>g.addColorStop(i/6,v));
  c.globalCompositeOperation='screen';c.globalAlpha=f;c.fillStyle=g;c.fillRect(-width,-width,2*width,2*width);
  glow(c,haze,x,-h*.115,width*.61,f*.902);
  c.globalCompositeOperation='source-over';c.globalAlpha=f**3.24;c.fillStyle='#fff5db';c.fillRect(-width,-width,2*width,2*width);c.restore()
 };

 prologue.render=function(t){
  const c=C,p=position(t),H=Math.min(w*1.085,h);
  c.save();c.globalCompositeOperation='source-over';c.globalAlpha=1;
  c.translate(w*.5,h*.5);c.rotate(p.a);c.scale(p.z,p.z);c.translate(-p.x,-p.y);
  const plate=[plates.creek,plates.bike,plates.rain][p.k];
  breeze(c,plate,t);
  // A narrow glint travels across the wet parts, in scene coordinates.
  for(let j=0;j<43;j++){
   const [u,v,r]=sparkles[j];
   const x=175+u*890,y=406+192*v;
   const power=(.5+.5*cos(j+6*t+r*10))**5;
   if(power>.14)glow(c,p.k===2?ice:gold,x+3*sin(j+t*3),y,8+17*r,power*.7,.187)
  }
  rig(t,p);
  c.restore();
  if(p.k===0){pool(t,p,H)}
  if(p.k===2)rain(t,p,H);
  else{
   const x=p.k===0?.687:.397;
   glow(c,haze,x*w,.068*h,H*.628,.22+.11*sin(3*t));
   for(let i=0;i<35;i++){
    const [a,b,d,r]=sparkles[i];glow(c,r>.5?ice:gold,(w*a+t*27+r*28)%w,(h*b+t*9+d*19)%h,2+d*5,.34+.26*sin(i+t*5))
   }
  }

  if(w/h<1.2&&lyricsOn&&lyricStyle===0)matteShade(t,.72);
  type(t,p);
  wash(t,2.636,'#fff3da');wash(t,5.217,'#ecf7ff');
  prologue.light(t-end)
 };
})();
