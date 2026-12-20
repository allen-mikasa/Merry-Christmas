function film(t,kick,glint){
 const c=C,j=idx(arrivals,t),q=times[j],e=times[j+1]??29.975,age=t-q,dt=e-q,p=clamp(age/dt);
 const v=Math.min(w,h),slim=w/h<1.07,unit=Math.min(h,w*1.17),L=Math.min(h*.737,w*.776),cx=w*.5,cy=h*(phone?.465:.454);
 const amp=slim?.52:1,opening=1-smooth(4.86,5.1,t);
 const spin=.18*t+smooth(2.23,2.59,t)*.73+smooth(7.4,7.75,t)*1.4+smooth(15.09,15.5,t)*.63+smooth(20.11,20.46,t)*1.26+smooth(25.3,30.24,t)*3.1;
 const reveal=smooth(29.73,30.27,t),rush=smooth(25.18,27.73,t);
 const zoom=inBand(4.91,5.15,9.97,10.31,t)+inBand(14.94,15.33,19.97,20.55,t);
 const ax=w*(.5+(slim?0:.207*opening+.235*sin(t*.88)*zoom)),th=unit*(.705+zoom*.49+(.27+1.6*rush)*(1-opening));
 const ay=cy-th*.5;
 drawTree(ax,ay,th,t,spin,(.93-.47*(1-opening)-.27*rush)*(1-reveal),kick*.52,.12+glint,rush*.045+reveal*.61);
 veil(.04+.18*(1-opening));
 glow(c,haze,cx,cy,L,.13+.07*glint);
 const speed=.027*kick;
 const pair=slim?.42:.51;
 const sweep=(ix,lead)=>1-ease((t-times[ix]+lead)/lead);
 const fadeAt=(time,span=.16)=>1-smooth(time-span,time,t);
 if(t<5.05){
  // The frame keeps moving along one path across cuts. The photo changes on the voice.
  const a=smooth(0,1.08,t),b=smooth(1.08,2.52,t),run=smooth(2.52,3.80,t);
  const X=cx-w*(slim?.006:.163)+L*(.028*sin(1.25*t)-.026*run);
  const scale=.86+.038*a+.039*b+.071*run-.091*smooth(3.80,4.99,t)+.011*kick;
  const rot=-.07+.074*smooth(.25,2.56,t)+.053*run-.07*smooth(3.85,5.05,t);
  sheet(j,X,cy+.012*L*cos(1.41*t),L*scale,rot,1,.021+.018*p);
  if(j===0||j===1||j===6)streak(t,X+L*.025,cy+L*.358,L,age/.82,rot)
 }else if(t<7.62){
  const second=t>=6.35;
  const expand=smooth(6.19,6.58,t),tx=L*(slim?.33:.50),ty=L*(slim?.22:.044);
  const xl=cx-tx*(.39+.61*expand),yl=cy-ty*(.45+.55*expand);
  sheet(7,xl,yl,L*(.85+.02*sin(t*2.2)-.11*expand+.012*kick),-.074,1,.04+.015*smooth(5.05,7.3,t));
  if(second)sheet(8,cx+tx*(.825+.18*(1-expand)),cy+ty,L*(.80+.061*p+.011*kick),.078,1,.028+.017*p);
  streak(t,cx,cy+L*.25,Math.min(w,L*1.8),age/.57,-.1)
 }else if(t<10.15){
  const flight=smooth(7.62,9.20,t),stay=smooth(9.20,10.15,t);
  const X=cx+L*.104*(1-2*flight)*amp+L*.065*stay;
  const side=1-2*flight;
  const scale=.841+.125*flight-.067*stay+.008*kick;
  sheet(j,X,cy+L*.018*cos(2.6*t),L*scale,.065*side+.035*stay,1,.02+.02*stay);
  if(j===14)streak(t,X,cy+L*.315,L,age/.60,-.08)
 
}else if(t<15.29){
  const left=j%2===1?1:-1;
  const fx=cx+left*amp*L*.22,old=cx-left*amp*L*.48;
  const travel=1-ease((age+.05)/.25);
  if(t<12.9)rainbow(t,cx,cy+unit*.15,Math.min(w*.462,unit*.55),fadeAt(12.75,.46));
  if(t>=11.37)dial(t,cx+L*.314,cy-L*.04,L*.49,inBand(11.37,11.78,12.58,12.99,t));
  if(j>=16)sheet(j-1,old+left*travel*L*.3,cy+L*.082,L*(.64-.10*p),-left*.22,.74-.16*p,.01,.93);
  sheet(j,fx+left*travel*L*.38,cy-L*.02,L*(.82+.065*p+speed),left*(.05+travel*.13-.025*p),1,.018+p*.048);
  streak(t,fx,cy-L*.336,L,age/.59,.037,ice)
 }else if(t<20.23){
  const sign=j%2===0?-1:1;
  const rotation=smooth(15.29,16.49,t)-smooth(16.51,17.73,t);
  const b=1-ease(age/.21);
  for(let z=-3;z<=3;z++){
   if(!z)continue;
   let xx=cx+z*L*(.69-.064*Math.abs(z))+(sin(t*1.1)*.09+rotation*.045)*L,yy=cy+L*(.137*(Math.abs(z)-1)+.06*sin(t+z*2));
   sheet(j-Math.abs(z)*2+(z<0?1:0),xx,yy,L*(.63-.084*Math.abs(z)),.098*z+.06*cos(t),.81-.135*Math.abs(z),.04,.72)
  }
  const push=j===19?1-smooth(15.99,16.41,t):1;
  sheet(j,cx+L*sign*b*.2,cy,L*(.89+.086*p*push+speed),.051*sign*(1-p)+.145*sign*b,1,.035+.048*p);
  streak(t,cx,cy+L*.285,L*1.2,age/.55,.17*sign)
 }else if(t<25.36){
  const step=clamp(j-24,0,2),sign=step===0?-1:step===1?1:0;
  const motion=1-ease((age+(j<=26?.14:.025))/(j<=26?.14:.15));
  const targetX=cx+sign*L*(slim?.12:.312),targetY=cy+(slim?sign*.16:0)*L;
  const moving=step<2?1:0;
  if(step===1)sheet(24,cx-L*(slim?.24:.52),cy-L*.075,L*.77,-.133,.92,.035);
  if(step===2){
   for(let d of [-1,1])sheet(d===1?25:24,cx+d*L*(slim?.38:.675),cy+L*.045,L*.66,d*.157,.87,.036,.92)
  }
  sheet(j,targetX+sign*L*motion*.6,targetY-L*.53*(1-moving)*motion,L*(.856+.09*p+speed+.044*bell(age,0,.08)),sign*(.064+.12*motion)+sin(t*1.42)*.02,1,.02+.035*p);
  streak(t,targetX,targetY+L*.333,L*1.22,age/.42,sign*.17)
 }else if(t<29.97){
  const fast=t>=27.74,fringe=smooth(27.7,29.8,t);
  const flip=j%2?1:-1;
  const ry=fast?0:flip*.07;
  const jump=fast?0:1-ease(age/.15),z=fast?.975+.203*p:.9+.085*p;
  const wide=Math.min(L*(.98+fringe*.24),w*.86);
  for(let i=4;i>0;i--){
   for(let s of [-1,1]){
    const r=(i+p)/5.2,xx=cx+s*(wide*(.445+r*.54)),yy=cy+wide*(-.095+sin(t*.7+i*1.4+s)*.137)*(1-r*.25);
    sheet(j-2*i+(s>0?1:0),xx,yy,wide*(.38+r*.5),s*(r*.24+.043),(1-r*.35)*.75,.045,.69+r*.25)
   }
  }
  const rx=cx+flip*wide*(.12*jump),y=cy+ry*wide*.32,rotation=flip*(fast?.024:.06)*(1-p);
  const breadth=Math.min(wide*(z+speed),h*.983);
  if(fast)for(let i=3;i>=1;i--)sheet(j,rx,y,breadth*(1+i*.033),rotation,.066,.02,.99);
  sheet(j,rx,y,breadth,rotation,1,.019+.08*p+fringe*.047);
  if(fast){glow(c,gold,cx-wide*.5*flip,cy,wide*.385,(1-p)*.32,.04)}
 }else{
  const u=smooth(29.962,30.247,t);
  for(let i=0;i<6;i++){
   const d=i%2===0?-1:1;
   const x=cx+d*w*((5-i)*.093+u*(.73+.12*i));
   sheet(36+i,x,cy+sin(i*2.4)*L*u,L*(.47+i*.102+u*.32),d*(.06+u*.58),1-u,.1);
  }
  glow(c,haze,cx,cy,unit*(.3+u*.66),u*.84);glow(c,gold,cx,cy,unit,u,.07)
 }
}
function inBand(a,b,c,d,t){return smooth(a,b,t)*(1-smooth(c,d,t))}
let savedHero=null,edged=null;
function portraitImage(){
 if(hero===savedHero&&edged)return edged;
 savedHero=hero;
 const m=edged=document.createElement('canvas');m.width=hero.width;m.height=hero.height;
 const c=m.getContext('2d');c.drawImage(hero,0,0);c.globalCompositeOperation='destination-in';
 const g=c.createLinearGradient(0,m.height*(hero===cameo?.734:.888),0,m.height);
 g.addColorStop(0,'#000');g.addColorStop(.46,'#000b');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,m.width,m.height);
 return m;
}


// The effect is a pure function of song time, including in a seek or an offline export.
