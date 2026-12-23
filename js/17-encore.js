// In each set the camera follows fixed, physical mounts. A lyric cue is an
// arrival, not a trigger. Drum accents drive light and lens only.
// Keep the original art direction for the bundled film. User prints use their
// entire edited canvas, including very narrow portraits and wide panoramas.
function mountedPrint(c,p,x,y,a,b,mat=null,zoom=1){
 if(album!==examples)return drawPrintFit(c,p,x,y,a,b,mat);
 const scale=Math.max(a/p.width,b/p.height)*zoom,sw=a/scale,sh=b/scale;
 c.drawImage(p,(p.width-sw)*.5,(p.height-sh)*.5,sw,sh,x,y,a,b)
}
function printSize(pic,a,b){
 const box=printFit(pic,a,b);
 return [box.w,box.h]
}
const campusRide=(()=>{
 const {min,max,abs,exp}=Math;
 const cuts=[55.269,56.47,57.972,59.13,59.495,59.789,61.137,62.334,63.58,64.57,64.817,66.394,67.328,68.644,68.906,69.252,69.629,71.538,72.166,72.813,73.262,73.876,75.782,76.109,76.428,77.021];
 const starts=[0,6,11,17,22,26];
 const names=['candy','bike','desk','path','rain'];
 // [x, y, image width, image height, angle, mount, support height]
 const mounts=[
  [280,234,201,150,-.025,'brass',93],[702,247,241,179,.019,'brass',98],[1058,312,194,130,-.017,'brass',95],
  [790,475,63,48,.013,'jar',429],[703,466,62,47,-.023,'jar',426],[613,461,70,52,.023,'jar',412],
  [145,307,178,139,.047,'pole'],[410,322,201,167,-.139,'basket'],[675,236,207,147,.055,'line',107],
  [895,279,133,106,-.07,'pole'],[1083,323,144,111,.055,'line',208],
  [439,221,243,177,-.092,'tape'],[816,209,244,177,.076,'tape'],
  [918,411,121,110,-.089,'tape'],[744,431,136,112,.047,'tape'],[527,410,129,98,.09,'tape'],[353,425,139,111,-.091,'tape'],
  [229,395,171,117,-.105,'bench'],[344,208,141,112,.046,'sign'],[556,304,171,129,-.067,'sign'],
  [827,228,202,153,.024,'line',103],[1065,323,162,129,-.045,'sign'],
  [98,254,114,90,-.081,'sign'],[255,217,124,88,.048,'class',92],[463,259,166,125,-.028,'class',51],
  [768,260,252,181,.056,'line',92]
 ];
 const {sin,cos,PI}=Math;
 const frac=x=>x-Math.floor(x),rand=i=>frac(sin(i*45.117+91.73)*10243.293);
 const step=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*x*(10+x*(6*x-15))};
 const W=1254,H=622;
 const basket=new Path2D('M373 393 L458 398 L467 384 L489 386 L495 379 L539 389 L546 407 L480 410 L477 422 L397 457 L380 439 Z');
 function paint(c,k,x,y,a,b){c.fillStyle=k;c.fillRect(x,y,a,b)}
 function line(c,k,z,x,y,u,v){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=k;c.lineWidth=z;c.stroke()
 }
 function grad(c,x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v);
  colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
 }
const art={};
 function surface(a,b){
  const ca=document.createElement('canvas');ca.width=a;ca.height=b;return ca
 }
 function prep(){
  if(art.leaf)return;
  art.leaf=surface(100,98);
  const c=art.leaf.getContext('2d');
  c.translate(50,60);c.fillStyle=grad(c,-35,-30,33,-4,'#8a4120','#ffbd54','#d97812','#ffe889');
  c.beginPath();c.moveTo(0,0);
  for(let i=-48;i<=48;i++){
   const a=i*.028,L=45+sin(i*1.6)+2*sin(i*.26)-12*exp(-abs(i*.4))-19*(i/48)**8;
   c.lineTo(sin(a)*L,-cos(a)*L)
  }
  c.fill();
  for(let i=-10;i<=10;i++)line(c,i%2?'#8f510c55':'#fff5a550',.93,0,0,sin(i*.106)*39,-cos(i*.106)*38);
  c.strokeStyle='#a26017';c.lineWidth=1.5;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(0,21,12,34);c.stroke();
 }
 function glint(c,x,y,a,t,i){
  glow(c,haze,x,y,a*1.66,.13+.046*sin(t*3+i));
  glow(c,gold,x,y,a,.57+.27*cos(t*3+i))
 }
 function clip(c,x,y,angle){
  c.save();c.translate(x,y);c.rotate(angle);
  paint(c,'#19141158',-4,-4,13,23);
  paint(c,'#764124',-5,-8,10,23);
  paint(c,'#f7cd85',-4,-7,7,21);
  paint(c,'#bd7833',-3,-6,4,20);
  paint(c,'#715c37',-5,2,10,2);c.restore()
 }
 function rain(c,t,x0,x1){
  c.lineWidth=1.15;c.strokeStyle='#fdecc951';c.beginPath();
  for(let i=0;i<83;i++){
   const x=mix(x0,x1,rand(46+i)),y=H*frac(rand(12+i)+t*(.82+rand(8+i)*.44));
   c.moveTo(x,y);c.lineTo(x-1,y+6+7*rand(i+16))
  }
  c.stroke();
  c.strokeStyle='#ffeac360';c.lineWidth=.91;
  for(let i=0;i<17;i++){
   const x=mix(x0,x1,rand(124+i)),y=400+194*rand(73+i),u=frac(t*1.54+rand(i*4));
   c.globalAlpha=1-u;c.beginPath();c.ellipse(x,y,18*u,3*u,0,0,TAU);c.stroke()
  }
  c.globalAlpha=1
 }
 function leaves(c,t,heavy=false){
  for(let j=0;j<(heavy?24:9);j++){
   const g=rand(j+16),s=(heavy?64:23)*(.3+.84*g*g);
   const u=frac(t*(.095+.134*g)+rand(j*7)),x=rand(j+52)*1280-u*73+sin(t*2.9+7*j)*(12+g*29),y=H*(1.2*u-.09);
   c.save();c.translate(x,y);c.rotate(cos(t*3+j)*.92+u*5);c.scale(.14+.86*abs(sin(j+.8*t+9*u)),1);
   c.globalAlpha=heavy?.54+.44*rand(j+19):.73;
   c.drawImage(art.leaf,-s*.5,-s*.5,s,s);c.restore()
  }
 }
 // Keep the geometry of the windows and tree trunks rigid. Only the upper
 // crowns receive a light breeze. Each horizontal band meets its neighbour.
 function grove(c,img,t,wind){
  const top=wind===2?184:123;
  const edge=y=>1.7*(1-y/top)*sin(2.6*t+y*.012);
  let y=0;
  for(let i=1;i<=6;i++){
   const b=top*i/6,dx=edge(y),sx=edge(b);
   c.save();c.transform(1,0,(sx-dx)/(b-y),1,dx,y);
   c.drawImage(img,0,y,W,b-y+.6,0,0,W,b-y+.6);c.restore();y=b
  }
  c.drawImage(img,0,top,W,H-top,0,top,W,H-top)
 }

 function angle(j,t){
  const p=mounts[j];
  return p[4]+(p[5]==='line'?.029*sin(2.46*t+j):p[5]==='class'?.009*sin(2.17*t+j):0)
 }
 function mountScale(j){
  return (j===0||j===6||j===17)?mix(.683,1,smooth(.55,1.003,w/h)):1
 }
 function dimensions(j,p){
  const m=mounts[j],fixed=m[5]==='jar'||m[5]==='brass'||m[5]==='class'||m[5]==='sign';
  const s=mountScale(j),a=m[2]*s,b=m[3]*s;
  // The bicycle basket sits in front of the photograph, below y=379.
  const height=album!==examples&&m[5]==='basket'?min(104,b):b;
  return fixed&&album===examples?[a,b]:printSize(p,a,height)
 }
 // The same transform applies to the whole plate and all six mounts.
 const drums=[55.693,57.292,58.25,59.848,60.156,60.666,60.99,61.305,62.40,63.352,64.948,65.906,67.504,68.46,70.055,71.008,72.607,73.565,75.164,76.124,77.718];
 function strike(t){
  const d=t-drums[idx(drums,t+.041)];return d<0?smooth(-.041,0,d):exp(-d*16)
 }
 // Show the shop, canopy or avenue first. Each push starts at the
 // widest safe field of view and travels to its physical attachment.
 function entry(j,t){
  if(j===0)return smooth(55.155,55.976,t);
  if(j===6)return smooth(61.057,61.873,t);
  if(j===17)return smooth(71.399,71.853,t);
  return 1
 }
 function aim(j,t){
  const [x,y,A,B,r,kind]=mounts[j],tall=w/h<.88;
  const macro=kind==='jar',desk=kind==='tape';
  const dh=t-cuts[j],sway=.015*cos(2.2*t+j);
  const widen=j===16?step(69.89,71.101,t):0;
  const near=1+.047*smooth(.02,1.59,dh)+sway+.019*strike(t);
  const z=min(w*(tall?.761:macro?.383:desk?.521:.430)/A,h*(macro?.521:desk?.617:.57)/B);
  const u=entry(j,t);
  const targetX=x+(.012*sin(t*3.17+j)+(tall?0:j<11||j>=22?-.104:.104))*A+widen*mix(36,147,smooth(.68,1.39,w/h));
  const targetY=y+B*(.051+.016*cos(t*2.5+j))-widen*68;
  const roll=(-.18*r+.006*sin(2*t-j*.41)-widen*.022)*u;
  const wide=max(w/(W-9),h/(H-9));
  // On a tall screen the opening print has a smaller physical mount.
  const maxZ=z*near*(1-widen*.48)/mountScale(j);
  const origin=clamp(x+(tall?19:128),w/(2*wide)+3,W-w/(2*wide)-3);
  return [mix(origin,targetX,u),mix(H*.5,targetY,u),wide*(maxZ/wide)**u,roll]
 }
 function view(t){
  const i=idx(cuts,t),k=idx(starts,i),next=cuts[i+1]??80;
  const crossing=starts[k+1]===i+1&&i<25;
  const span=crossing?.403:i===17?.204:i===0||i===6?.339:min(.423,.55*(next-cuts[i]));
  const q=i===25?0:step(next-span,next,t);
  const a=aim(i,t),b=crossing?a:aim(min(i+1,25),t);
  const swing=sin(PI*q),d=a.map((v,n)=>mix(v,b[n],q));
  d[2]*=1-(crossing?.105:.112)*swing;
  return {i,k,q,crossing,d}
 }
 function lens(d){
  const [x,y,z,r]=d,ca=abs(cos(r)),sa=abs(sin(r));
  const scale=max(z,(ca*w+sa*h)/(W-8),(ca*h+sa*w)/(H-8));
  const dx=(ca*w+sa*h)*.5/scale+3,dy=(ca*h+sa*w)*.5/scale+3;
  const u=clamp(x,dx,W-dx),v=clamp(y,dy,H-dy);
  return {u,v,r,z:scale,dx,dy}
 }
 function lastPose(t,first){
  const {u,v,r,z}=lens(aim(25,t)),[x,y]=mounts[25],[a,b]=dimensions(25,img(first+25));
  return {x:w*.5+z*((x-u)*cos(r)-(y-v)*sin(r)),y:h*.5+z*((x-u)*sin(r)+(y-v)*cos(r)),a:a*z,b:b*z,angle:r+angle(25,t),rim:min(a,b)*.043*z}
 }

 function stud(c,x,y,r){
  c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle='#593817';c.fill();
  c.beginPath();c.arc(x-r*.13,y-r*.29,r*.68,0,PI*2);c.fillStyle='#f5d69a';c.fill()
 }
 function physical(c,j,p,t){
  const [x,y,A,B,_,type,top]=mounts[j],rot=angle(j,t);
  const [a,b]=dimensions(j,p),unit=min(a,b),r=.043*unit;
  const x0=-a/2-r,y0=-b/2-r,dw=a+2*r,dh=b+2.55*r;
  const glass=type==='brass'||type==='jar',plaque=type==='class'||type==='sign';
  if(top){
   if(type==='line'){
    line(c,'#493223',2.52,x,top,x-sin(rot)*y0,y+cos(rot)*y0+1);
    line(c,'#edd78a',1.1,x+1,top,x-sin(rot)*y0+1,y+cos(rot)*y0+1)
   }else for(const z of [-1,1]){
    const u=z*a*.343;
    line(c,'#2c170b',r*.421,x+u,top,x+cos(rot)*u-sin(rot)*y0,y+sin(rot)*u+cos(rot)*y0+1);
    line(c,type==='jar'?'#b12828':'#e3b760',r*.23,x+u+.3,top,x+cos(rot)*u-sin(rot)*y0+.3,y+sin(rot)*u+cos(rot)*y0+1)
   }
  }
  c.save();c.translate(x,y);c.rotate(rot);
  paint(c,'#1d0a0656',x0+r*.67,y0+r*.96,dw+r*.08,dh);
  paint(c,'#170d0a50',x0+r*.13,y0+r*.33,dw,dh+r*.06);
  if(type==='jar'){
   // Narrow labels follow the glass jars. A pair of paper bands crosses
   // each curved shoulder, with the hanging tab coming down from the lid.
   const strap=A*mountScale(j);
   paint(c,'#741b1d',-strap*.60,-b*.386,strap*1.2,b*.805);
   for(let s of [-1,1])line(c,'#ecd08a',.62,-strap*.60,s*b*.32,strap*.60,s*b*.32);
   paint(c,'#fae6bf',x0-r*.55,y0-r*.43,dw+r*1.1,dh+r)
  }
  if(glass||plaque){
   const metal=grad(c,x0,y0,-x0,-y0,'#5c3316','#f6d487','#b37f48','#ffdc9b','#765124');
   const pad=plaque?r:0;
   paint(c,metal,x0-pad,y0-pad,dw+2*pad,dh+2*pad);
   const inset=r*.24-pad;
   paint(c,plaque?type==='class'?'#144141':'#66412b':type==='jar'?'#902322':'#391611',x0+inset,y0+inset,dw-2*inset,dh-2*inset);
   if(type==='class'||type==='sign'){
    const cy=-y0+r*1.85,label=type==='class'?(j===23?'二 年 三 班':'音 乐 室'):['秋 日','林 荫 道','校 园'][j%3];
    paint(c,metal,x0-r,cy-r*1.34,dw+2*r,3.48*r);
    paint(c,type==='class'?'#154446':'#62412a',x0-r*.81,cy-r*1.37,dw+1.62*r,3.28*r);
    c.font='bold '+(2.07*r)+'px KaiTi,"Songti SC",serif';c.fillStyle='#ffdd92';c.textBaseline='middle';c.textAlign='center';
    c.fillText(label,0,cy+r*.175);
    for(const z of [-1,1]){stud(c,z*(a*.5+r*.85),y0+r*.24,r*.376);stud(c,z*(a*.5+r*.85),cy,r*.376)}
   }
   paint(c,'#f7ddb2',x0+r*.64,y0+r*.64,dw-1.28*r,dh-1.28*r)
  }else{
   paint(c,'#fff1d4',x0,y0,dw,dh);
   paint(c,'#fffbea',x0,y0,dw,.17*r)
  }
  // The plaque and its label resize together, while the mounting point
  // stays on the same pole, hook or jar.
  mountedPrint(c,p,-a*.5,-b*.5,a,b);
  paint(c,'#33170b54',-a*.5,-b*.5,a,r*.132);
  if(type==='line')clip(c,0,y0,-.058);
  if(type==='tape'){
   c.save();c.translate((j%2?1:-1)*a*.21,y0+r*.074);c.rotate(.073*sin(j));
   paint(c,'#fff3ccbb',-a*.147,-b*.05,a*.298,b*.096);
   line(c,'#b9864b85',.6,-a*.147,b*.042,a*.151,b*.041);c.restore()
  }
  if(type==='pole'||type==='bench'){
   stud(c,0,y0+r*.524,r*.49)
  }
  if(glass){
   const axis=a*(.5*sin(.82*t+j+1)-.5);
   paint(c,grad(c,axis,-b*.5,axis+a,.11*b,'#fff7ba00','#faf4cc14','#fffdde30','#fdead400','#ffe9c100'),x0,y0,dw,dh);
   if(type==='jar')glow(c,gold,a*.453,y0,r*4,.7+.1*cos(t*7),.31)
  }
  c.restore()
 }
 function desk(c,t){
  c.drawImage(plates.desk,0,0,W,H);
  c.drawImage(plates.desk3,223,8,806,604);
  c.drawImage(plates.desk1,26,82,205,205);
  c.save();c.translate(1095,279);c.rotate(.135);
  c.drawImage(plates.desk2,-47,-164,88,361);c.restore();
  for(let j=0;j<2;j++){
   c.save();c.translate(j?600:986,j?328:344);c.rotate(j?-.81:.32);
   c.drawImage(art.leaf,-45,-45,85,85);c.restore()
  }
  // Pressed flowers and the advancing line of ink stay fixed to the book.
  for(let n=0;n<4;n++){
   const q=step(68.604,69.009,t-.238*n);
   if(!q)continue;
   const X=679+n*69;
   c.strokeStyle='#71553d';c.lineWidth=1.14;c.beginPath();c.moveTo(X,328);
   for(let i=0;i<=18;i++)c.lineTo(X+q*i*3.8,327-2.06*sin(i*.42+3*n)*q);
   c.stroke()
  }
 }
 function set(c,t,k,first,d,skipLast){
  const {u,v,z,r,dx,dy}=lens(d),key=names[k];
  c.save();c.translate(w*.5,h*.5);c.rotate(r);c.scale(z,z);c.translate(-u,-v);
  if(k===2)desk(c,t);
  else if(k===3)grove(c,plates.path,t,2);
  else c.drawImage(plates[key],0,0,W,H);
  if(k===0){
   for(const x of [424,1023])glint(c,x,219,147,t,x);
   for(let i=0;i<12;i++)glow(c,gold,235+82*i,413+16*sin(i*12),12,.55*(1+cos(3*t+2.78*i)),.43)
  }else if(k===1||k===4){
   rain(c,t,k===1?163:530,k===1?891:1132);
   glow(c,haze,k===1?570:780,100,273,.26+.1*sin(3*t));
   if(k===4)glow(c,gold,784,420,148,.4+.14*sin(t*2.5),.31)
  }else if(k===3){
   glint(c,389,124,176,t,.1);leaves(c,t);
   for(let j=0;j<19;j++)glow(c,haze,207+j*47,427+(j*31)%180,28+21*rand(j),.06+.074*sin(2*t+j*5),.22)
  }
  for(let j=starts[k];j<starts[k+1];j++){
   if(j===25&&skipLast)continue;
   const m=mounts[j];
   if(abs(m[0]-u)>dx+m[2]*.82||m[1]<v-dy-m[3])continue;
   physical(c,j,img(first+j),t)
  }
  if(k===0){
   for(const [x,y,width,height] of [[124,114,378,411],[551,116,326,413],[918,114,292,410]]){
    const shift=x+sin(t*1.98)*23;
    const g=grad(c,shift,y,shift+width,y+.24*height,'#ffebae02','#fff6cb0e','#fffceb20','#fff7e603','#fff0bc12','#fff9e201');
    paint(c,g,x,y,width,height)
   }
   glint(c,196,314,32,t,3)
  }else if(k===1){
   c.save();c.clip(basket);c.drawImage(plates.bike,365,371,190,93,365,371,190,93);c.restore();
   glint(c,495,383,29,t,4)
  }else if(k===3)leaves(c,t,true);
  else if(k===2){
   const a=187+131*sin(t*1.635);
   paint(c,grad(c,a,0,a+716,252,'#36100a17','#fff6bd21','#ffe4bb12','#2c07081e','#2c070801'),0,0,W,H)
  }
  c.restore()
 }
 function draw(t,first,skipLast=false){
  prep();
  const c=C,{k,i,q,crossing,d}=view(t);
  c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';
  if(crossing&&q>0){
   // Continue one camera track into the adjoining location. The upright
   // of the awning / doorway passes the lens and hides the hard seam.
   const reverse=k%2===0,dx=reverse?1:-1,span=w*1.28;
   const edge=(reverse?0:w)+dx*(span*q-.14*w);
   const end=aim(i+1,t);
   if(i+1!==6&&i+1!==17)end[2]*=1-.105*sin(PI*q);
   c.save();c.beginPath();c.rect(edge,0,dx*w*1.3,h);c.clip();
   c.translate(dx*span*q,0);set(c,t,k,first,d,skipLast);c.restore();
   c.save();c.beginPath();c.rect(edge,0,-dx*w*1.3,h);c.clip();
   c.translate(-dx*span*(1-q),0);set(c,t,k+1,first,end,skipLast);c.restore();
   const half=min(w*.141,h*.162);
   paint(c,grad(c,edge-half,0,edge+half,0,'#100a0500','#21180fca','#30241aff','#775337ff','#220f05ff','#221814c7','#0a030000'),edge-half,0,2*half,h);
   glow(c,haze,edge+dx*.2*half,h*.34,.83*half,.85,h/half*1.42);
   glow(c,gold,edge-dx*.2*half,h*.39,.035*half,.73,h/half*34)
  }else set(c,t,k,first,d,skipLast);
  c.restore()
 }
 return {draw,cuts,lastPose,warm:prep}
})();


function encore(t){encoreReel.draw(t)}
const encoreReel=(()=>{
 const {min,max,abs,exp}=Math;
 const rand=i=>{const n=sin(i*45.117+91.73)*10243.293;return n-Math.floor(n)};
 const step=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*x*(10+x*(6*x-15))};
 const pulse=(t,m,r)=>exp(-(((t-m)/r)**2));
 const frac=x=>x-Math.floor(x);
 const portrait=()=>w<h*1.07;
 const inkFont='px STXingkai,STKaiti,KaiTi,"Songti SC",serif';
 const W=1254,H=622;
 function paint(c,k,x,y,a,b){c.fillStyle=k;c.fillRect(x,y,a,b)}
 function line(c,k,z,x,y,u,v){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=k;c.lineWidth=z;c.stroke()
 }
 function grad(c,x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v);
  colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
 }
 // The shadow and three translucent edge glints have no blur/filter passes.
 function print(c,p,x,y,a,b,angle=0,shade=1,chrome=false){
  const s=min(a,b),r=s*(chrome?.039:.045);
  c.save();c.translate(x,y);c.rotate(angle);
  const l=-a*.5-r,k=-b*.5-r,A=a+2*r,B=b+2.55*r;
  paint(c,'#14091447',l+r*.28,k+.61*r,A+.2*r,B+.32*r);
  paint(c,'#170a1044',l+r*.28,k+.34*r,A,B);
  paint(c,chrome?'#ac7235':'#fff2d6',l,k,A,B);
  if(chrome){
   paint(c,'#fae7bb',l+r*.25,k+r*.25,A-.5*r,B-.62*r);
   paint(c,'#2b1b10',l+r*.66,k+r*.66,A-1.32*r,B-1.63*r)
  }
  mountedPrint(c,p,-a*.5,-b*.5,a,b);
  paint(c,'#4d1c0d47',-a*.5,-b*.5,a,max(.53,r*.12));
  paint(c,'#fffee6ce',l,k,A,r*.14);
  if(shade<.998)paint(c,'rgba(13,9,12,'+(1-shade)+')',l,k,A,B);
  c.restore()
 }
 // One-time paper texture and brass clips. No large noise layers at runtime.
 const art={};
 function surface(a,b){
  const ca=document.createElement('canvas');ca.width=a;ca.height=b;return ca
 }
 function prep(){
  if(art.shadow)return;
  art.shadow=surface(224,136);
  const q=art.shadow.getContext('2d');
  q.save();q.scale(112,68);
  const g=q.createRadialGradient(1,1,.1,1,1,1);
  g.addColorStop(0,'#050405ad');g.addColorStop(.55,'#05040868');g.addColorStop(1,'#03050c00');
  paint(q,g,0,0,2,2);q.restore();
  campusRide.warm();
 }
 function glint(c,x,y,a,t,i){
  glow(c,haze,x,y,a*1.66,.13+.046*sin(t*3+i));
  glow(c,gold,x,y,a,.57+.27*cos(t*3+i))
 }
 function fountain(c,t){
  c.save();c.strokeStyle='#fff1c27a';c.lineWidth=1;c.beginPath();
  for(let i=0;i<64;i++){
   const hi=i<28,u=frac(rand(847+i)+t*1.31),x=(hi?20:0)+(hi?116:209)*rand(452+i);
   const y=(hi?199:326)+u*u*(hi?69:149);
   c.moveTo(x,y);c.lineTo(x+sin(i*4.87)*.62,y+max(.7,9*u))
  }
  c.stroke();c.restore();
  for(let i=0;i<20;i++)glow(c,gold,10+rand(i+25)*355,477+rand(i+87)*43,5+12*rand(i),.6*(.49+.49*cos(t*9.7+11*i)),.245);
  for(const [i,[x,y]] of [[89,66],[163,111],[230,74],[290,109],[351,138],[407,161],[457,173],[498,182],[548,188],[588,191],[627,190],[656,187],[693,183],[721,178],[744,171],[779,160],[810,151],[834,133],[864,118],[884,111],[914,102],[945,100],[976,108],[1012,118],[1045,130],[1106,131],[1162,125],[1047,265]].entries()){
   if(i%3||i>24)glint(c,x,y,19,t,i);
   else glow(c,gold,x,y,12,.75+.25*sin(t*3+i))
  }
 }
 // Perforated film follows three separate arcs. Each curling tip stays at the
 // leading edge of the print, so its speed and perspective share the same path.
 // The first three words land on different photos. Both syllables of 永远
 // stay on the one print that becomes the camera display.
 const written=[48.23,48.566,48.902,49.224,49.598];
 const mailTimes=[46.697,47.585,...written.slice(0,4)];
 const parkTimes=[50.213,51.098,51.78,52.386,53.05,53.50];
 const filmFirst=8+33+48, mailFirst=filmFirst+15;
 const parkFirst=mailFirst+mailTimes.length-1, campusFirst=parkFirst+parkTimes.length;
 function strip(c,t,j){
  const enter=t-45.4-[.049,.14,0][j],u=step(0,.719+.06*j,enter),exit=step(46.091+.062*j,46.708+.043*j,t);
  if(u<.001||exit>=1)return;
  const U=min(w,h),s=min(w*.848,h*.433),a=s*.92;
  const sign=j===1?-1:1;
  const y=[.175,.78,.479][j]*h,angle=[-.331,.248,-.129][j];
  const D=(w+1.24*s)*1.19;
  const head=D*(u-.5),tail=D*(exit-.5);
  const phi=enter*4.58+j*4.1;
  c.save();c.translate(w*.5,y);c.rotate(angle);c.scale(sign,1);
  const amp=s*(.094+.062*sin(enter*7+j));
  const base=x=>amp*sin(x/s*1.81+phi)+.21*U*(1-u)*cos(x/D*3+j);
  const frame=(x,index)=>{
   const yy=base(x),slope=(base(x+.5)-base(x-.5));
   c.save();c.translate(x,yy);c.rotate(Math.atan(slope));
   const L=-a*.5,R=a*.5,b=s*.367;
   const tone=grad(c,L,-b,R,b,'#1c110f','#302422','#100f11','#301e15');
   paint(c,'#0c000887',L-s*.029,-b+s*.03,a+s*.058,2*b);
   paint(c,tone,L-s*.027,-b,a+s*.054,2*b);
   c.save();c.scale(sign,1);
   mountedPrint(c,img(filmFirst+(index+j*5+5)%15),-a*.473,-b*.754,a*.946,b*1.508,'#42302a');
   c.restore();
   for(let r of [-1,1])for(let q=0;q<11;q++){
    const x=L+(q+.5)*a/11;
    paint(c,'#edd0a9',x-s*.017,r*b*.88-s*.023,s*.034,s*.046)
   }
   const gleam=grad(c,L,0,R,0,'#ffbc5e02','#ffd99e17','#ffc58701');
   paint(c,gleam,L,-b,a,b*2);c.restore()
  };
  c.save();c.beginPath();c.rect(tail,-h*2,head-tail,4*h);c.clip();
  const slide=s*enter*(j===2?1.43:.96);
  for(let i=Math.floor((tail-slide)/a);i<=Math.ceil((head-slide)/a);i++)frame((i+.5)*a+slide,i+10);
  c.restore();
  c.translate(head,base(head));c.rotate(.141*sin(enter*6));
  const r=.068*s;
  paint(c,grad(c,-r,0,r,0,'#1c0f0d','#9d6441','#f8d4a5','#5c3629','#1d1614'),-r,-s*.382,r*2,s*.764);
  c.fillStyle='#170e0c';c.beginPath();c.ellipse(0,-s*.382,r,r*.35,0,0,TAU);c.fill();
  c.strokeStyle='#956342';c.lineWidth=s*.006;c.stroke();
  glow(c,gold,r*.58,-s*.321,.138*s,.94);c.restore()
 }
 // One row on the table. Angles belong to the physical paper, not the lens.
 const notes=[[329,285,322,215,-.062],[844,305,379,253,.045],[1310,304,356,240,-.026],
              [1746,304,354,237,.025],[2183,304,353,241,-.029],[2648,304,406,277,0]];
 function postcard(c,k,t){
  const [x,y,A,B,tilt]=notes[k],pic=img(mailFirst+k);
  const [a,b]=album===examples?[A,B]:printSize(pic,A,B);
  const accent=album===examples?1:min(1,a/242,b/162);
  c.save();c.translate(x,y);c.rotate(tilt);
  if(k===0){
   c.drawImage(plates.desk0,-276,-157,552,406);
   c.translate(0,-.5);
  }
  const rx=album===examples?a*.05:min(a,b)*.07,ry=album===examples?b*.07:rx;
  paint(c,'#16070555',-a*.5-rx+4,-b*.5-ry+9,a+rx*2,b+ry*3);
  paint(c,grad(c,-a*.5,0,a*.48,b,'#fff2d7','#fff8e8','#f0dbb5'),-a*.5-rx,-b*.5-ry,a+rx*2,b+ry*3);
  // Ease the mat into the LCD backing before the camera takes over.
  if(album!==examples&&k===notes.length-1&&t>49.76){
   const lcd=printFit(pic,510,348),unit=a/lcd.w;
   c.save();c.globalAlpha=step(49.76,50.038,t);
   paint(c,'#212329',-255*unit,-174*unit,510*unit,348*unit);c.restore()
  }
  mountedPrint(c,pic,-a*.5,-b*.5,a,b,null,1.007);
  c.strokeStyle='#80543366';c.lineWidth=.8;c.strokeRect(-a*.5,-b*.5,a,b);
  if(k===1||k===4){
   for(const d of [-1,1]){
    c.save();c.translate(a*.48*d,-b*.486);c.rotate(d*.68);c.scale(accent,accent);paint(c,'#dbb27acb',-52,-12,104,24);c.restore()
   }
  }else{
   c.save();if(k===notes.length-1)c.globalAlpha=1-step(49.711,49.958,t);c.translate(a*.4,b*.364);c.rotate(-.31);c.scale(accent,accent);
   c.strokeStyle='#863220ac';c.lineWidth=1.69;
   for(const r of [27,30]){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}
   c.font='italic 14px Georgia';c.fillStyle='#893323ce';c.textAlign='center';c.fillText('14 · II',0,4);
   for(let j=0;j<3;j++){
    c.beginPath();c.moveTo(25,-9+7*j);c.bezierCurveTo(47,-13+7*j,55,7*j,75,-9+7*j);c.stroke()
   }
   c.restore()
  }
  c.restore()
 }
 function letter(c,t){
  const last=notes.length-1,i=idx(mailTimes,t),j=min(i+1,last);
  const next=mailTimes[j],span=min(.375,(next-mailTimes[i])*.601);
  const u=i===last?0:step(next-span,next,t),a=notes[i],b=notes[j];
  // Short settles interleaved with a straight travelling shot. The whole 
  // table moves in one camera, and the last mount is square to the finder.
  const fly=step(49.668,50.038,t);
  const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u);
  const travel=sin(pi*u),first=step(46.18,46.884,t);
  const distance=mix(a[2],b[2],u);
  const steady=min(w*.748,h*.833)/distance*(.9+.1*first)*(1-.079*travel);
  const z0=max(steady,w/1370,h/1460)*(1+.062*smooth(written[3],written[4]+.115,t));
  // Match the final card to the exact image area inside the LCD, not its frame.
  const endPic=img(parkFirst);
  const match=max(w/508,h/346)*1.045*(album===examples?
   510/notes[last][2]*(1.013+.014*sin(50.038*4.9))/1.007:
   printFit(endPic,510,348).w/printFit(endPic,notes[last][2],notes[last][3]).w);
  const z=z0*(match/z0)**fly;
  const cx=w*.5,cy=h*(.471+.029*fly);
  c.save();c.translate(cx,cy);c.scale(z,z);c.translate(-x,-y);
  c.drawImage(plates.desk,-469,-641,3896,1942);
  // A continuous red cord threaded through the stationery gives the eye
  // a fixed reference between successive beats.
  c.save();c.beginPath();c.moveTo(-84,188);
  c.bezierCurveTo(431,-51,592,190,945,126);
  c.bezierCurveTo(1440,19,1696,223,2186,107);
  c.bezierCurveTo(2671,-11,2766,293,3241,67);
  c.strokeStyle='#240e0966';c.lineWidth=8;c.stroke();
  c.strokeStyle='#8b1622';c.lineWidth=5;c.stroke();c.strokeStyle='#e18c67';c.lineWidth=1.15;c.stroke();c.restore();
  c.drawImage(plates.trim0,14,-93,303,303);
  c.drawImage(plates.trim1,109,16,157,157);
  c.drawImage(plates.desk1,900,454,343,343);
  c.save();c.translate(643,566);c.rotate(.52);c.drawImage(plates.desk2,-49,-171,98,382);c.restore();
  c.drawImage(plates.trim3,1008,-9,158,158);
  c.drawImage(plates.trim4,1462,412,129,129);
  c.drawImage(plates.trim0,1792,-129,293,293);
  c.drawImage(plates.trim1,1867,-31,166,166);
  c.drawImage(plates.trim3,2319,425,145,145);
  c.drawImage(plates.trim4,2789,30,154,154);
  c.save();c.translate(2918,334);c.rotate(.26);c.drawImage(plates.desk2,-45,-182,93,370);c.restore();
  for(let k=0;k<notes.length;k++){
   if(abs(notes[k][0]-x)<w*.5/z+316)postcard(c,k,t)
  }
  c.restore();
  if(fly<.99){
   glow(c,haze,w*(.119+.64*first),.03*h,h*.88,.20*(1-fly));
   glow(c,gold,w*.735,h*.087,h*.396,.23*travel);
  }
 }
 function reels(c,t,U){
  if(t<46.158)window.paintHold(t);
  else letter(c,t);
  for(const j of [0,1,2])strip(c,t,j);
  const turn=pulse(t,46.158,.088);
  if(turn>.002){
   c.globalAlpha=turn*.57;paint(c,'#ffddb6',0,0,w,h);c.globalAlpha=1;
   glow(c,haze,w*.55,h*.55,U*.87,turn)
  }
 }
 // All dimensions of the camera, LCD and print slot are expressed in camera pixels.
 function viewfinder(c,t,frame){
  const x=477,y=178,a=510,b=348,at=parkTimes[frame],dt=max(0,t-at);
  const hit=exp(-dt*21);
  c.save();c.beginPath();c.roundRect(x,y,a,b,9);c.clip();
  const pic=img(parkFirst+frame);
  mountedPrint(c,pic,x,y,a,b,'#212329',1.013+.048*hit+.014*sin(t*4.9)+.004*smooth(50.04,50.9,t));
  const show=step(50.215,50.545,t)*(1-step(53.91,54.22,t));
  c.globalAlpha=show;
  // Focusing brackets breathe when the shutter resets.
  c.save();c.translate(x+a*.5,y+b*.5);
  const rx=93+hit*42,ry=66+hit*35;
  for(let i of [-1,1])for(let j of [-1,1]){
   c.strokeStyle=dt<.113?'#93f4b9ed':'#ffffffe0';c.lineWidth=2.5;c.beginPath();
   c.moveTo(i*rx,j*(ry-22));c.lineTo(i*rx,j*ry);c.lineTo(i*(rx-25),j*ry);c.stroke()
  }
  c.restore();
  c.textAlign='right';c.font='500 15px Consolas,monospace';c.fillStyle='#fff8de';c.fillText('0'+(frame+1)+' / 06',x+a-16,y+28);
  paint(c,grad(c,x+24,y,x+a*.53,y+b,'#ffeab124','#dbf2ff09','#abc4d100'),x,y,a,b);
  c.restore()
 }
 function printout(c,t,s){
  if(t<53.785||t>=55.336)return;
  const advance=step(53.785,54.591,t),flight=step(54.56,55.338,t),arc=sin(pi*flight);
  const a=337,b=339;
  const lift=step(54.56,54.839,t);
  c.save();
  if(flight<.0005){
   c.beginPath();c.rect(512,-490,411,571);c.clip()
  }
  c.translate(727+(flight**4*1.10*w/s)*1.46-86*arc,80-b*.5+b*(1-advance)-lift*.141*h/s-arc*.17*h/s-flight*.26*h/s);
  c.rotate(-.013*advance-.33*arc+.978*flight);
  const peak=sin(pi*step(54.621,55.326,t));
  const z=1+(max(w/(a*s),h/(b*s))*1.68-1)*peak**3;
  c.transform(z*(1-.137*sin(pi*flight)),.093*z*arc,-.072*z*arc,z,0,0);
  paint(c,'#1a070832',-a*.49,-b*.49,a*1.01,b*1.023);
  paint(c,grad(c,-a/2,0,a*.45,b*.5,'#e2dac5','#fffdf7','#faf1e1'),-a*.5,-b*.5,a,b);
  mountedPrint(c,img(parkFirst+5),-a*.452,-b*.45,a*.904,b*.737);
  const develop=step(53.93,54.54,t);
  if(develop<1){c.globalAlpha=.84*(1-develop);paint(c,'#817560',-a*.452,-b*.45,a*.904,b*.737);c.globalAlpha=1}
  c.font='italic 25px Georgia,serif';c.textAlign='center';c.fillStyle='#634d38';c.fillText('December',0,b*.423);
  c.restore()
 }
 function instant(c,t,U){
  const j=idx(parkTimes,t),dt=t-parkTimes[j],pop=j===0?0:exp(-max(0,dt)*13);
  const rise=step(50.038,50.685,t),printer=step(53.816,54.62,t),leave=step(54.69,55.18,t);
  const pan=step(50.03,54.68,t),yaw=-.042+.079*pan+.023*sin(2.7*t);
  const scale=max((w+abs(yaw)*h)/1248,(h+abs(yaw)*w)/616)*(1.106+.116*pan);
  const X=627+(626-(w+abs(yaw)*h)/scale*.5)*(-.714+1.496*pan),Y=311+7*cos(t*2.6);
  if(t<55.01){
   c.save();c.translate(w*.5,h*.5);c.rotate(yaw);c.scale(scale,scale);c.translate(-X,-Y);
   c.drawImage(plates.park,0,0,1254,622);fountain(c,t);
   c.restore()
  }else campusRide.draw(t,campusFirst);
  const sx=w*.5+U*rise*(.024*sin(t*3.63)-.034+.038*cos(j*5.2)*pop);
  const sy=h*(.5+rise*(.004+.017*sin(3.124*t)-.025*pop)+.279*printer+leave*.532);
  const steady=min(h*.001204,w*.001055)*(1+.026*sin(2.04*t)-.042*pop-.149*printer);
  const fill=max(w/508,h/346)*1.045;
  const s=fill*(steady/fill)**rise;
  const angle=rise*(.032*sin(2.4*t)+.024*sin(t*5.8)+.03*pop*sin(t*33)-.016)-.112*leave;
  c.save();c.translate(sx,sy);c.rotate(angle);c.scale(s,s);c.translate(-732,-352);
  if(t<55.01){
   // Keep the cuffs continuous at the edges of portrait video.
   if(sy+s*633<h) c.drawImage(plates.camera,0,925,1536,99,0,923,1536,(h-sy)/s-450);
   c.drawImage(plates.camera,0,0,1536,1024);
   viewfinder(c,t,j);
  }
  printout(c,t,s);
  c.restore();
  const flash=pop*.275+.44*pulse(t,53.86,.047)+pulse(t,55.003,.058)*.882;
  if(flash>.003){
   c.globalAlpha=flash;paint(c,'#fff9df',0,0,w,h);c.globalAlpha=1;
   glow(c,gold,sx,sy-U*.24,U*.89,flash*.86,.17)
  }
 }

 // The book lies on a real 1672 × 941 table. Every page is mounted on the same
 // brass binding, and the turning leaves are projected in strips along its hinge.
 const leavesCache=new Map();
 let pagePlan,bookAlbum;
 function panel(page){
  if(bookAlbum!==album||pagePlan!==plan){leavesCache.clear();bookAlbum=album;pagePlan=plan}
  if(leavesCache.has(page))return leavesCache.get(page);
  const leaf=surface(618,738),c=leaf.getContext('2d');
  const right=page%2,src=right?840:216;
  c.drawImage(plates.folio,src,77,618,738,0,0,618,738);
  const x=309,y=369;
  if(page===0){
   c.save();c.translate(x,y-12);c.rotate(-.05);
   c.textBaseline='middle';c.textAlign='center';
   c.fillStyle='#ffdf9d';c.font='italic 33px Georgia,serif';c.fillText('Merry Christmas',0,-104);
   c.fillStyle='#fff5d7';c.font='71px STXingkai,STKaiti,KaiTi,serif';c.fillText('手写的从前',0,-26,433);
   c.strokeStyle='#daba75';c.lineWidth=2;
   c.beginPath();c.moveTo(-166,39);c.quadraticCurveTo(15,16,174,34);c.stroke();
   c.rotate(.05);star(c,0,-190,27,0,.97);
   c.translate(0,131);c.lineJoin='round';c.lineWidth=2.5;
   c.beginPath();c.moveTo(0,36);c.bezierCurveTo(-90,-18,-20,-60,0,-18);c.bezierCurveTo(27,-65,79,-17,0,36);c.stroke();c.restore()
  }else if(page===1){
   const p=img(0),[a,b]=printSize(p,479,516);
   print(c,p,x,y-16,a,b,-.048);
   c.fillStyle='#edce90';c.textAlign='center';c.font='italic 24px Georgia,serif';c.fillText('December   ·   01',x,y+max(222,b*.55+36))
  }else for(let n=0;n<4;n++){
   const i=1+((page-2)*4+n)%max(album.length-1,1),p=img(i),[a,b]=printSize(p,228,259);
   print(c,p,x+(n%2?133:-133),y+(n<2?-152:152),a,b,.06*sin(n*3.4+page))
  }
  leavesCache.set(page,leaf);return leaf
 }
 function turnLeaf(c,front,back,f){
  const d=f*pi,flip=f>.5,sn=sin(d),cs=-cos(d),im=panel(flip?back:front);
  const n=offline&&!fastExport?30:18;
  for(let i=0;i<n;i++){
   const u=i/n,v=(i+1)/n;
   const arc=k=>sin(pi*k)*sn,depth=k=>1+.146*k*sn+.064*arc(k);
   const project=k=>618*k*cs*(1+.096*sn)+87*arc(k)*sin(d+.34);
   const x=project(u),xx=project(v),k=depth(u),K=depth(v);
   if(abs(xx-x)<.02)continue;
   const source=flip?618*u:618*(1-v),dx=abs(xx-x)+.88;
   const lo=min(x,xx),yy=-369*(k+K)*.5;
   c.drawImage(im,source,0,618/n,738,lo,yy,dx,369*(k+K));
   paint(c,'rgba(7,5,0,'+(.23*sn*(1-u)+.052*arc(u))+')',lo,yy,dx,369*(k+K))
  }
 }
 function spread(c,t){
  const times=[80.149,80.497,80.779],phase=idx(times,t),p=step(times[phase],times[phase]+[.337,.28,.498][phase],t);
  c.save();c.translate(836,446);
  const L=6-2*phase;
  c.drawImage(panel(L-2),-620,-369);c.drawImage(panel(L+1),3,-369);
  if(p<=0)c.drawImage(panel(L),-620,-369);
  else if(p>=1)c.drawImage(panel(L-1),3,-369);
  else{
   const f=sin(pi*p);
   c.save();c.scale(p<.5?-1:1,1);
   paint(c,grad(c,0,0,556,0,'#040a0594','#0204064c','#0000'),0,-368,541*f,736);c.restore();
   turnLeaf(c,L,L-1,p)
  }
  c.drawImage(plates.folio,788,110,96,678,-48,-336,96,678);
  c.restore()
 }
 function layout(t){
  const land=w/h>=1.18,v=step(79.66,81.514,t),pull=step(78.263,79.84,t);
  const z0=min(w/1465,h/880),z1=land?max(min(h/712,w/1310),z0):min(w/698,h/749);
  const z=mix(z0,z1,v)*(1+.45*(1-pull)+.008*sin(3*t));
  const roll=mix(-.137,.013,pull)+.02*v-.014*step(81.5,82.55,t);
  const x=836+(land?77:309)*v;
  return {z,roll,x,y:445+12*sin(1.14*t)+11*v}
 }
 function bookSet(c,t,L){
  const {z,x,y,roll}=L;
  c.save();c.translate(w*.5,h*.49);c.rotate(roll);c.scale(z,z);c.translate(-x,-y);
  c.drawImage(plates.desk,-1010,-1706,3534,4380);
  paint(c,'#14070971',-1020,-1716,3554,4420);
  c.drawImage(plates.folio,0,0,1672,941);
  // Feather the table at the edge on tall phones.
  paint(c,grad(c,0,-36,0,49,'#20090200','#1a0606b8','#1a060600'),-26,-36,1724,90);
  paint(c,grad(c,0,888,0,993,'#1e090600','#210c05b9','#1e090600'),-26,888,1724,106);
  if(t>78.63)spread(c,t);
  for(let i=0;i<16;i++){
   const x=i<8?30+54*rand(i):1555+103*rand(i),y=rand(723+i)*925,amp=.5+.5*sin(5*i+t*2.62);
   glow(c,haze,x,y,134,.23*amp);glow(c,gold,x,y,37,.39+amp*.59);
   if(i%4===0)star(c,x,y,7+amp*8,t,amp)
  }
  if(t>81.17){
   const f=step(81.17,81.65,t);
   star(c,1378,254,14+6*sin(4*t),t,f*.92);star(c,931,597,12+3*cos(6*t),t,.76*f)
  }
  c.restore()
 }
 function finale(c,t,U){
  const L=layout(t),reveal=step(78.519,78.971,t),arrive=step(78.263,79.662,t);
  if(t<78.775)campusRide.draw(t,campusFirst,true);else bookSet(c,t,L);
  const jet=pulse(t,78.775,.103);
  if(jet>.002){
   c.globalAlpha=.88*jet;paint(c,'#ffeec6',0,0,w,h);c.globalAlpha=1;
   glow(c,haze,w*(1-reveal),h*.52,U*.9,jet)
  }
  const dock=(k)=>{
   const tx=(k%2?1148:525)+(k%4<2?-132:132)-L.x,ty=446+(k%8<4?-152:152)-L.y;
   return [w*.5+L.z*(tx*cos(L.roll)-ty*sin(L.roll)),h*.49+L.z*(tx*sin(L.roll)+ty*cos(L.roll))]
  };
  // All selected images fly past the viewer, then descend into the album.
  // Use a sliding time window so a large selection does not require an unbounded
  // number of full-size draws in a frame.
  if(t<80.348){
   const count=album.length,total=max(count-1,24),flight=min(.85,49/total),spreadTime=1.952-flight;
   const first=max(0,Math.floor((t-78.388-flight)/spreadTime*(total-1))),last=min(total-1,Math.ceil((t-78.388)/spreadTime*(total-1)));
   for(let k=first;k<=last;k++){
    const q=clamp((t-78.388-spreadTime*k/(total-1))/flight);
    if(!q||q>=1)continue;
    const p=img(((campusFirst+26+k)%count)),[xx,yy]=dock(k);
    const a=TAU*(k*.381966+rand(k+68)*.054);
    const arc=1-step(.04,1,q),R=max(w,h)*(.63+.13*rand(k+4))*arc;
    const turn=a+q*.98;
    const x=xx+R*cos(turn),y=yy+R*sin(turn);
    const size=mix(197*L.z,U*(.54+.94*rand(k+38)),(1-q)**3.15);
    if(x<-size||x>w+size||y<-size||y>h+size)continue;
    const [A,B]=printSize(p,size,.80*size),r=L.roll+arc*(rand(k+19)-.5)*1.91;
    c.save();c.globalAlpha=1-smooth(.902,1,q);
    print(c,p,x,y,A,B,r);c.restore()
   }
  }
  if(t<79.66){
   const pose=campusRide.lastPose(78.263,campusFirst);
   const [xx,yy]=dock(5),v=sin(pi*arrive),s=step(78.73,79.66,t);
   const z=1+.74*v-.56*s,art=img(campusFirst+25);
   c.save();c.globalAlpha=1-step(79.39,79.66,t);
   print(c,art,mix(pose.x,xx,arrive)+U*.24*v,mix(pose.y,yy,arrive)-U*.26*v,pose.a*z,pose.b*z,pose.angle+.48*v);c.restore()
  }
  for(let k=0;k<39;k++){
   const [x,y,r,s]=sparkles[k],u=frac(y+t*(.039+r*.063));
   glow(c,gold,w*x+U*.034*sin(k+t*2),u*h,3+U*.017*s*s,.33+.24*sin(t*3+k))
  }
 }
 const lines=[
  ['情人节卡片',[46.047,46.36,46.697,47.025,47.585],48.158,-1],
  ['手写的永远',written,50.169,-1],
  ['还记得广场公园',[50.213,50.51,50.81,51.098,51.78,52.386,53.05],53.488,1],
  ['一起表演',[53.5,53.793,54.079,54.398],55.153,1],
  ['校园旁糖果店',[55.269,55.561,55.909,56.47,56.91,57.247],57.874,1],
  ['记忆里在微甜',[57.972,58.265,58.611,59.13,59.495,59.789],60.79,-1],
  ['我看着你的脸',[61.137,61.4,61.745,62.012,62.334,62.88],63.477,1],
  ['轻刷着和弦',[63.58,63.871,64.224,64.57,64.817],65.982,-1],
  ['初恋是整遍',[66.394,66.692,67.012,67.328,67.945],68.559,1],
  ['手写的从前',[68.644,68.906,69.252,69.629,69.918],70.558,1],
  ['还记得那年秋天',[70.605,70.91,71.2,71.538,72.166,72.813,73.262],73.828,1],
  ['说了再见',[73.876,74.137,74.445,74.764],75.642,1],
  ['当恋情已走远',[75.782,76.109,76.428,77.021,77.301,77.638],78.231,-1],
  ['我将你深埋在',[78.263,78.562,78.878,79.503,79.847,80.138],80.429,-1],
  ['心里面',[80.477,80.779,81.121],82.328,0]
 ];
 function ink(c,t,U){
  if(!lyricsOn||lyricStyle===2)return;
  const full=lyricStyle===1,wide=w/h>1.38&&!full;
  for(const [text,cues,end,side] of lines){
   if(t<cues[0]-.022||t>=end)continue;
   const n=text.length,split=n>6?3:n===4?2:n>3?3:n;
   const apart=wide&&side!==0,rows=apart?2:1;
   const size=min(U*(full?.052:portrait()?.083:.068),w/(n+2.13),apart?.217*w/max(n-split,split):999);
   const x=apart?w*(side>0?.847:.149)+U*.012*sin(t*2):w*.5;
   const upper=portrait()&&!full&&t>60.7&&t<66.1;
   const y=apart?h*.552:portrait()&&!full&&t>50.2&&t<55.17?h*.143:upper?h*.228:portrait()&&!full?h*.744:side===0?h*.897:h*.85;
   const opacity=1-smooth(end-.138,end,t);
   const rx=size*((apart?max(n-split,split):n)*.95+1.04),ry=size*(rows+1.42);
   c.save();c.translate(x,y);
   if(!full)c.rotate((apart?-.084:-.04)+.018*sin(t*2));
   c.globalAlpha=(.75-.64*pulse(t,55.003,.087))*opacity*smooth(cues[0]-.022,cues[0]+.098,t);
   c.drawImage(art.shadow,-rx,-ry,2*rx,2*ry);
   c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
   for(let k=0;k<n;k++){
    const q=t-cues[k],a=smooth(-.023,.073,q),hit=pulse(q,.068,.12);
    if(a<=0&&!full)continue;
    const low=apart&&k>=split,count=apart?low?n-split:split:n;
    const dx=(k-(low?split:0)-(count-1)/2)*size*(low?1.119:1.051)+(low?.166*size:0);
    const dy=size*((apart?low?.511:-.701:0)+(1-a)*.172);
    c.font=Math.round(size*(low?1.101:1)*(1+.078*hit))+inkFont;
    c.globalAlpha=opacity*(full?.36+.64*a:a);
    c.fillStyle='#180d09dd';c.fillText(text[k],dx+size*.028,dy+size*.041);
    c.fillStyle=k>=split||hit>.67?'#ffda89':'#fff1cc';c.fillText(text[k],dx,dy);
    if(!full&&hit>.018)star(c,dx+.418*size,dy-size*.389,.134*size,t,hit*.79*opacity)
   }
   if(!full&&t>cues[n-1]){
    const q=smooth(cues[n-1],min(cues[n-1]+.286,end-.058),t);
    const x0=apart?.18*size:0,half=(apart?n-split:n)*.592*size,Y=size*(apart?1.235:.662);
    c.globalAlpha=.824*opacity;c.lineWidth=size*.029;c.strokeStyle='#ffcf7d';
    c.beginPath();c.moveTo(x0-half,Y);c.quadraticCurveTo(x0-half+q*half,Y-.09*size,x0-half+2*q*half,Y);c.stroke();
    star(c,x0-half+2*q*half,Y,.137*size,t,opacity)
   }
   c.restore()
  }
 }

 // Each cue marks the target frame, including the brief hold after the last turn.
 const beats=[45.45,45.69,46.158,...mailTimes,...parkTimes,...campusRide.cuts,78.263,80.15,80.497,80.779,81.28];
 function draw(t){
  prep();const c=C,U=min(w,h);
  c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';
  if(t<50.038)reels(c,t,U);
  else if(t<55.336)instant(c,t,U);
  else if(t<78.263)campusRide.draw(t,campusFirst);
  else finale(c,t,U);
  ink(c,t,U);c.restore()
 }
 return {draw,warm:prep,beats,panel,forget(){leavesCache.clear();bookAlbum=pagePlan=null}}
})();
encore.cuts=encoreReel.beats;
window.drawAt=drawAt;
let rendered=-1,msPrev=0;
// A silent sibling file can carry the built-in arrangement. Only the music
// element owns time. A changed print, lyric, message or edit always draws live.
const preview=(()=>{
 const video=$('motion'),button=$('quality'),failed=new Set();
 let source='',visible=false,pending=false;
 const key=()=>(extended?'ext':'short')+(phone?'-port':'-land');
 // Hold just the last encoder result, never a history of personal photos.
 const ids=new WeakMap();let serial=0,latest=null;
 function id(object){if(!ids.has(object))ids.set(object,++serial);return ids.get(object)}
 function signature(){
  return JSON.stringify([treePaint.key,extended,useAlbum,id(album),id(hero),id(plan),lyricStyle,offset,$('recipient').value,$('greeting').value])
 }
 function remember(blob,shape,settings){
  const url=URL.createObjectURL(blob);
  if(latest){
   if(source===latest.url){stop();source='';video.removeAttribute('src');video.load()}
   failed.delete(latest.url);URL.revokeObjectURL(latest.url)
  }
  latest={url,shape,settings,blob,signature:signature()}
 }
 function reuse(settings){
  return latest&&latest.signature===signature()&&settings===latest.settings?latest.blob:null
 }
 function cached(){
  return latest&&latest.shape===(phone?'port':'land')&&!failed.has(latest.url)&&latest.signature===signature()
 }
 function eligible(){
  if(flowPreview&&!offline&&!exporting&&cached())return true;
  return flowPreview&&!offline&&!exporting&&useAlbum&&album===examples&&hero===cameo&&lyricStyle===0&&
   !offset&&$('order').value==='seq'&&!$('recipient').value&&!$('greeting').value&&!failed.has(key())
 }
 function show(on,alpha=on?1:0){
  if(visible===on&&video.style.opacity===String(alpha))return;
  visible=on;video.style.opacity=String(alpha)
 }
 function stop(){
  show(false);if(!video.paused)video.pause()
 }
 function fallback(){
  if(!source)return;
  failed.add(source);stop();lastUi=-4;rendered=-1;
  if(started)scheduleWarmup()
 }
 function prepare(){
  if(!eligible())return false;
  const id=cached()?latest.url:key();if(id===source)return true;
  stop();source=id;pending=false;
  video.muted=true;video.src=id===latest?.url?id:'./media/'+id+'.mp4';video.load();return true
 }
 function frame(t){
  if(!prepare()){stop();if(!filmReady)scheduleWarmup();return false}
  const target=Math.max(0,t+lead);
  if(!video.readyState){show(false);return false}
  const drift=target-video.currentTime;
  if(!video.seeking&&(Math.abs(drift)>(song.paused?.023:.094)||song.seeking&&Math.abs(drift)>.04)){
   video.currentTime=target;
  }
  const rate=song.playbackRate*(Math.abs(drift)<.019||Math.abs(drift)>.094?1:1+drift*.88);
  if(Math.abs(video.playbackRate-rate)>.008)video.playbackRate=rate;
  if(song.paused){if(!video.paused)video.pause()}
  else if(video.paused&&!pending){
   const id=source;
   pending=true;
   video.play().catch(e=>{if(id===source&&e.name!=='AbortError')fallback()})
    .finally(()=>{if(id===source)pending=false})
  }
  const synced=t>=-.22&&video.readyState>=2&&Math.abs(drift)<.10&&!video.seeking;
  show(synced,synced?smooth(-.22,0,t):0);return synced&&t>=0
 }
 video.addEventListener('error',fallback);
 video.addEventListener('seeked',()=>{if(song.paused&&started)rendered=-1});
 song.addEventListener('pause',()=>{if(!video.paused)video.pause()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else rendered=-1});
 button.onclick=()=>{
  flowPreview=!flowPreview;button.setAttribute('aria-pressed',flowPreview);
  $('qualityText').textContent=flowPreview?'流畅优先':'精细预览';
  button.title=flowPreview?'切换到精细实时绘制':'切换到低负载预览';
  playbackBudget.reset();resize();scheduleWarmup();
  notify(flowPreview?'流畅优先 · 使用示例时优先播放预渲染视频，编辑后自动实时绘制':'精细预览 · 使用更高的实时绘制分辨率')
 };
 return {prepare,eligible,frame,stop,remember,reuse,
  hold(){video.pause()},
  fadeOut(dt){if(visible)show(dt<.26,1-smooth(0,.26,dt))},
  get visible(){return visible}}
})();

let warmID=0;
function prepareTake(){
 // The short introduction uses the album immediately. The extended edition
 // has the creek sequence first, so it has time to prepare everything off cue.
 preview.prepare();
 if(!extended)primeAlbum();
 scheduleWarmup()
}
function scheduleWarmup(){
 const id=++warmID,sharedOffset=extended?8:0;
 if(preview.eligible())return;
 const jobs=[primeAlbum,sceneSet.warm,...[0,1,2,3,4].map(i=>()=>sceneSet.avenue.warm(i)),
             ()=>valleyArt.spruce,()=>frostLight.trace(hero),()=>ivoryCutout(hero)];
 const common=jobs.length;
 if(extended)jobs.push(encoreReel.warm,...[6,7,4,5,2,3,0,1].map(i=>()=>encoreReel.panel(i)));
 let pos=0;
 function next(){
  if(id!==warmID||offline||exporting||pos>=jobs.length)return;
  if($('settings').open||$('movieBox').open||finder.open||goingHome){setTimeout(wait,380);return}
  const old=photoOffset;
  photoOffset=pos<common?sharedOffset:0;
  try{jobs[pos++]()}finally{photoOffset=old}
  if(pos<jobs.length)setTimeout(wait,started?272:149)
 }
 function wait(){
  if(id===warmID)window.requestIdleCallback?requestIdleCallback(next,{timeout:290}):next()
 }
 preparePrints().then(()=>setTimeout(wait,started?140:400))
}
if(!offline){
 mixBus.home();scheduleWarmup();requestAnimationFrame(run);
 requestAnimationFrame(()=>{$('boot').classList.add('ready');setTimeout(()=>$('boot')?.remove(),440)})
}else{$('boot').remove();drawAt(-lead)}
