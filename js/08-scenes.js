// A paper thought cloud and pressed blossoms. Render their pigment only once,
// then move the cut-outs with the page. The three ink dots have separate beats.
const albumMarks=(()=>{
 function cutout(w,h,paint){
  const page=document.createElement('canvas');page.width=w;page.height=h;
  const c=page.getContext('2d');c.translate(w*.5,h*.5);c.lineCap=c.lineJoin='round';paint(c);return page
 }
 function path(c,d,color,width=0){
  const p=new Path2D(d);
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke(p)}
  else{c.fillStyle=color;c.fill(p)}
 }
 const cloud=cutout(528,374,c=>{
  const d='M-181 49 C-244 37 -238 -54 -182 -66 C-180 -118 -122 -144 -68 -117 C-30 -176 68 -153 88 -113 C144 -132 202 -98 192 -44 C250 -21 226 64 175 68 C157 113 102 124 63 106 C46 143 -39 158 -76 111 C-143 139 -184 91 -181 49 Z';
  c.shadowColor='#2711177f';c.shadowBlur=22;c.shadowOffsetY=11;
  path(c,d,'#fff6d9');c.shadowColor='transparent';
  path(c,d,'#fff9e5',18);path(c,d,'#956042',5);
  c.save();c.scale(.956,.938);c.setLineDash([4,11]);path(c,d,'#d4a16b',3.2);c.restore();
  path(c,'M-151 -56 Q-147 -85 -110 -88 M128 66 Q150 62 158 44','#ffd5bd',9)
 });
 // The original eight rounded petals in two shades of pink. Keep the
 // soft shadow in the tile so drawing the page requires no live blurs.
 const flowers=['#ff90b2','#ffc0d6'].map(color=>cutout(152,152,c=>{
  c.shadowColor='#42250b48';c.shadowBlur=5;
  c.fillStyle=color;
  for(let k=0;k<8;k++){
   c.rotate(pi/4);c.beginPath();c.ellipse(0,-30,13.02,31.8,0,0,TAU);c.fill()
  }
  c.shadowColor='transparent';c.fillStyle='#e7a648';
  c.beginPath();c.arc(0,0,15,0,TAU);c.fill()
 }));
 function pop(age){
  return smooth(0,.135,age)*(1+.186*Math.exp(-(((age-.126)/.051)**2))-.034*Math.exp(-(((age-.221)/.047)**2)))
 }
 function think(c,p,t,H){
  if(t<=.08||t>=1.02)return;
  // The camera comes very close on the first frame. Limit the breathing
  // motion here so the cloud stays inside the top right of a tall viewport.
  const tall=w/h<1.32;
  const u=Math.min(H,w),photo=img(0),upright=tall&&photo.width<=1.12*photo.height;
  // Put the cloud above vertical portraits, with a shorter tail on squares.
  const tight=upright?1-smooth(1.24,1.93,h/w):0;
  const x=Math.min(w-u*(.216-.068*tight),w*.5+u*(tall?.281+.077*tight:.574));
  const y=Math.max((upright?.151:.187)*u,h*(phone?.455:.449)-u*(upright?.626:tall?.334:.213));
  const exit=smooth(.838,.985,t);
  c.save();c.translate(x-u*(.3*exit+.008*sin(5*t)),y-u*(.068*exit+.007*cos(6*t)));
  c.rotate(.034-p.a*.81);c.globalAlpha=1-exit;
  if(upright)c.scale(1-.266*tight,1-.266*tight);
  for(let i=0;i<3;i++){
   const age=t-[.089,.201,.305][i],z=pop(age);
   if(z<.002)continue;
   c.save();
   if(i<2){
    const s=(i?.033:.021)*u;
    c.translate(-u*(i?.132:.187)*(upright?.44:tall?.81:1),u*(i?.103:.16)*(tall?1.17:1)+s*(1-z));
    c.scale(z,z);
    c.beginPath();c.ellipse(0,0,s,s*.85,-.29,0,TAU);
    c.fillStyle='#fff5d6';c.fill();c.strokeStyle='#fff6dc';c.lineWidth=u*.008;c.stroke();c.strokeStyle='#8b533d';c.lineWidth=u*.0029;c.stroke()
   }else{
    const b=u*(tall?.342:.39);
    c.translate(-.19*b*(1-z),.14*b*(1-z));c.rotate((1-z)*-.24-.124);
    c.scale(z*b/528,z*b/528);c.drawImage(cloud,-264,-187);
    for(let j=-1;j<=1;j++){
     const hop=t-.451-j*.093;
     const f=pop(hop+.05);
     if(f<.005)continue;
     c.fillStyle='#69372b';c.beginPath();c.arc(83*j,-5-22*Math.exp(-(((hop-.152)/.073)**2)),18*f,0,TAU);c.fill()
    }
    const shine=sin(pi*clamp((age-.05)/.436));
    if(shine>.001){
     for(let j=-1;j<2;j++){
      c.save();c.rotate(.91+j*.399);c.translate(0,-169-28*shine);c.scale(shine,shine);
      path(c,'M0 0 Q6 -26 1 -46','#ffefc4',13);path(c,'M0 0 Q6 -26 1 -46','#ffb24e',6);c.restore()
     }
    }
   }
   c.restore()
  }
  c.restore()
 }
 // Two loose clusters, lower left and upper right, anchored to the album page.
 const blooms=[[1558,846,49],[1509,766,32],[1627,939,28],[2354,283,39],[2254,260,20],[1660,985,18]];
 function spring(c,t,p){
  if(t<=1.12||t>=2.52)return;
  c.save();c.translate(w*.5,h*(phone?.455:.449));c.rotate(p.a);
  c.transform(p.z,0,p.z*.018,p.z*.975,0,0);c.translate(-p.x,-p.y);
  const edge=22*(1-smooth(.62,1.04,w/h));
  const {fw,fh}=albumShot.mount(img(1));
  const insetX=(912-fw)*.5,insetY=(709-fh)*.5;
  for(let i=0;i<blooms.length;i++){
   const [x,y,S]=blooms[i],v=smooth(1.12+i*.096,1.55+i*.095,t);
   if(v<.01)continue;
   const radius=v*S*1.15*76/60;
   c.save();c.translate(x+(x<1800?edge+insetX:-insetX),y+(x<1800?-insetY:insetY));c.rotate(i*7.3+.27*t);
   c.drawImage(flowers[i%2],-radius,-radius,radius*2,radius*2);c.restore()
  }
  c.restore()
 }
 return {think,spring}
})();
function bookAtmosphere(t){
 if(t>=2.52)return;
 const c=C,p=albumShot.pose(t),H=Math.min(h,w*1.109);
 albumMarks.think(c,p,t,H);albumMarks.spring(c,t,p);
 const warm=inBand(1.06,1.51,2.13,2.52,t);
 if(warm>0){c.save();c.globalCompositeOperation='screen';glow(c,haze,w*.86,.12*h,H*.95,.45*warm);glow(c,gold,w*.85,.16*h,H*.6,.72*warm);c.restore()}
}
function matteShade(t,amount=.86,c=C){
 const cy=h*(phone?.766:.853);
 const g=c.createLinearGradient(0,cy-h*.185,0,h);
 g.addColorStop(0,'#02081400');g.addColorStop(.53,'#020915a1');g.addColorStop(1,'#020814f2');
 c.save();c.globalAlpha=amount;c.fillStyle=g;c.fillRect(0,cy-h*.185,w,h);c.restore()
}
function beam(t,at,duration,angle=0,kind='sun'){
 const f=clamp((t-at)/duration+.5);
 if(f<=0||f>=1)return;
 const c=C,H=Math.hypot(w,h);
 c.save();c.translate(w*.5,h*.5);c.rotate(angle);c.globalCompositeOperation='screen';
 const pass=H*(smooth(0,1,f)-.5),q=sin(pi*f)**2;
 c.globalAlpha=q;
 const g=c.createLinearGradient(pass-.65*H,0,pass+.55*H,0);
 const shade=kind==='sun'?'#ffe9bc':'#dff4ff';
 for(const [p,alpha] of [[0,'00'],[.18,'37'],[.445,'ec'],[.51,'ff'],[.557,'ee'],[.77,'43'],[1,'00']])g.addColorStop(p,shade+alpha);
 c.fillStyle=g;c.fillRect(-H,-H,H*2,H*2);
 glow(c,kind==='sun'?haze:mist,pass,-h*.13,H*.86,q);
 glow(c,kind==='sun'?gold:ice,pass,0,H*.88,q,.052);
 c.restore()
}
function makeCloud(){
 const cloud=document.createElement('canvas');cloud.width=1520;cloud.height=820;const c=cloud.getContext('2d');
 let z=877;const rand=()=>((z=z*48271%2147483647)/2147483647);
 for(let i=0;i<205;i++){
  const x=210+rand()*1100,y=410+(rand()-.5)*305*sin((x-140)/1210*pi),r=77+rand()*130;
  const g=c.createRadialGradient(x,y,0,x,y,r);
  const k=y<400?'#fffdf6':'#dce9f1';g.addColorStop(0,k+'e3');g.addColorStop(.41,k+'b7');g.addColorStop(.8,k+'36');g.addColorStop(1,k+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 return cloud
}
function clouds(t,mid,span,snow=false){
 const p=(t-mid)/span+.5;if(p<=0||p>=1)return;
 const c=C,tex=clouds.bitmap??(clouds.bitmap=plates.cloud);
 const f=sin(pi*p),s=Math.max(h*1.98,w*.994),x=w*.5+(p-.5)*s*3.9,y=h*.5+(p-.5)*s*.41;
 c.save();c.globalAlpha=smooth(.02,.29,p)*(1-smooth(.7,.98,p));c.drawImage(tex,x-s*1.45,y-s*.79,s*2.9,s*1.58);
 c.translate(w-x,h-y);c.rotate(-.24);c.drawImage(tex,-s*1.37,-s*.622,s*2.52,s*1.32);
 c.restore();
 c.save();c.globalAlpha=f**9;c.fillStyle='#f7f8f6';c.fillRect(0,0,w,h);c.restore()
}


const sceneSet=(()=>{
 const white= '#fff5dc',art=Array.from({length:4},(_,i)=>plates['desk'+i]),paperArt=plates.paper;
 const trims=Array.from({length:5},(_,i)=>plates['trim'+i]);
 const coast=plates.shore;
 const wood=C.createPattern(plates.desk,'repeat');
 function prop(pic,x,y,b,r=0,shadow=true){
  const c=C,m=b*pic.height/pic.width;
  const T=c.getTransform(),px=T.a*x+T.c*y+T.e,py=T.b*x+T.d*y+T.f;
  const hw=(Math.abs(T.a)*(b+Math.abs(r)*m)+Math.abs(T.c)*(m+Math.abs(r)*b))*.52+18;
  const hh=(Math.abs(T.b)*(b+Math.abs(r)*m)+Math.abs(T.d)*(m+Math.abs(r)*b))*.52+18;
  if(px+hw<0||py+hh<0||px-hw>screenCanvas.width||py-hh>screenCanvas.height)return;
  c.save();c.translate(x,y);c.rotate(r);
  if(shadow&&offline&&!fastExport&&b<1000){c.shadowColor='rgba(31,13,7,.48)';c.shadowBlur=15;c.shadowOffsetX=5;c.shadowOffsetY=11}
  c.drawImage(pic,-b/2,-m/2,b,m);c.restore()
 }
 function pic(i,x,y,b,r=0,hMax=b*.91,alpha=1){
  const z=img(i);paper(z,x,y,Math.min(b,hMax/paperHeight(z.width/z.height)),r,alpha,true)
 }
 const wx=2060,wy=1645,R=865;
 function pt(i){
  const a=(i-9)*pi/6+pi;
  return [wx+R*cos(a),wy+R*sin(a)+51]
 }
 const ease=v=>{const q=clamp(v);return q*q*q*(q*(6*q-15)+10)};
 function step(t,frames){
  let i=0;
  while(i+1<frames.length&&frames[i+1][0]<=t)i++;
  let a=frames[i],b=frames[i+1]||a;
  const f=ease((t-a[0])/(b[0]-a[0]||1));
  return a.slice(1).map((v,k)=>k===2?Math.exp(mix(Math.log(v),Math.log(b[k+1]),f)):mix(v,b[k+1],f))
 }
 const wheelFrames=[];
 for(let i=9;i<=14;i++){
  const [x,y]=pt(i);
  wheelFrames.push([times[i],x,y,490+(i%2)*30,.038*sin(i*4)]);
  if(i<14)wheelFrames.push([times[i+1]-.147,x+3,y,484+(i%2)*30,.038*sin(i*4)])
 }
 function cam(t){
  const a=albumShot.pose(4.36),narrow=w/h<1.07,unit=Math.min(h,w*1.109);
  // Include the rightmost corner of the letter print on narrow screens.
  const letter=img(7),reach=Math.min(760,716/paperHeight(letter.width/letter.height));
  const view=narrow?[1080,-117,1830+.54*reach,.038]:[1085,-106,Math.max(1255,(670+reach*.5)*2.4*unit/w),.067];
  const keys=[
   [4.36,a.x-7264,a.y-1516,unit/a.z,a.a],[5.05,...view],[5.76,view[0]+38,-118,view[2]*.928,.034],[6.04,narrow?1615:mix(1615,1247,smooth(1.12,1.65,w/h)),-98,narrow?1070:1170,.043],
   [6.35,2496,-82,1040,-.069],[6.71,2495,-110,988,-.04],
   [7.226,wx,wy+66,2600,.032],[7.317,wx-14,wy+60,2560,.03],...wheelFrames,
   [9.405,...pt(14),483,.02],[9.832,wx,wy+80,3270,-.083],[10.81,wx,wy+80,4100,-.14],
   [11.46,wx+55,wy+11,1980,.06],[12.24,wx+17,wy,1760,.102],
   [12.737,...pt(17),604,-.095],[13.55,...pt(17),579,-.051],
   [14.01,...pt(18),534,.044],[14.69,...pt(18),505,.026],
   [15.31,...pt(18),205,-.018]
  ];
  let [x,y,span,r]=step(t,keys);
  if(t>=7.62&&t<9.405){
   const ring=Math.atan2(y-wy-51,x-wx);
   x=wx+R*cos(ring);y=wy+51+R*sin(ring)
  }
  return [x,y,unit/span,r]
 }
 function wordsOnLetter(t){
  const c=C,name=$('recipient').value.trim()||'亲爱的你',phrase=$('greeting').value.trim()||'我喜欢你';
  c.save();c.translate(753,-109);c.rotate(-.093);c.scale(.88,.88);
  c.textBaseline='middle';c.fillStyle='#653d34';
  c.font='italic 59px Georgia,STKaiti,KaiTi,serif';c.fillText('To  '+name,-430,-283,805);
  const g=smooth(4.84,5.65,t);
  c.beginPath();c.rect(-488,-199,1010*g,290);c.clip();
  c.font='104px STXingkai,STKaiti,KaiTi,serif';c.fillStyle='#922e35';c.textAlign='center';c.fillText(phrase,0,-75,890);
  c.restore()
 }
 function woodBase(){
  C.save();C.translate(-1200,-1750);C.scale(3.65,3.88);C.fillStyle=wood;C.fillRect(-1800,-1800,6150,4610);C.restore()
 }
 function wheel(t){
  const c=C;if(t<9.573)prop(foldPrint(),wx,wy+80,2800,0,false);
  prop(art[2],wx+1310,wy+135,184,.093);
  prop(trims[4],wx-1154,wy+895,300,-.11);
  prop(trims[0],wx-1322,wy-677,470,-.26);
  prop(trims[1],wx-1404,wy-610,217,-.113);
  if(t>=9.573)return;
  const j=idx(times,t);
  if(j>=9&&j<15){const [x,y]=pt(j);glow(c,haze,x,y,338,bell(t,times[j],.119)*.5)}
 }
 function furniture(t){
  const c=C;
  if(t<7.59||t>9.54&&t<12.79||phone){
   prop(art[0],753,-109,1232,-.093);
   wordsOnLetter(t);
   pic(7,1615,-94,760,.097,716);
   pic(8,2499,-85,801,.048,698);
   prop(trims[4],1219,-430,197,.145);prop(trims[0],427,-597,490,.1);
   prop(trims[1],361,-538,198,-.32);
   prop(art[1],3189,-85,651,0);prop(trims[3],2018,251,157,-.4)
  }
  if(t>4.38)wheel(t)
 }
 function table(t){
  const c=C,[x,y,z,r]=cam(t);
  c.save();c.translate(w*.5,h*(phone?.455:.449));c.rotate(r);c.transform(z,0,z*.018,z*.975,0,0);c.translate(-x,-y);
  woodBase();if(x<z**-1*w*.62+30)albumShot.edge(c);
  furniture(t);c.restore();
  const bright=inBand(5.78,6.33,6.62,7.19,t);
  if(bright){
   c.save();c.globalCompositeOperation='screen';c.translate(.68*w,.38*h);c.rotate(-.51);
   for(let i=-3;i<=2;i++){
    const l=i*w*.27-w*.08+(t-6.32)*w*.19;
    const g=c.createLinearGradient(l,0,l+w*.25,0);g.addColorStop(0,'#ffe0a200');g.addColorStop(.18,'#ffcc7a63');g.addColorStop(.89,'#ffda9278');g.addColorStop(1,'#ffda9200');c.globalAlpha=.74*bright;c.fillStyle=g;c.fillRect(l,-h*1.4,w*.25,h*3);
   }
   c.restore();glow(c,haze,w*.8,h*.165,h*.911,bright*.72)
  }
  previewLight('desk',c=>{
   const shadow=c.createRadialGradient(w*.5,h*.42,0,w*.5,h*.42,Math.hypot(w,h)*.57);
   shadow.addColorStop(.35,'#120e0900');shadow.addColorStop(1,'#170a0891');c.fillStyle=shadow;c.fillRect(0,0,w,h);
   matteShade(t,.866,c);
  });
  beam(t,4.715,.52,.48);
  beam(t,6.98,.49,-.47);
  
 }


// A sunlit valley and two independent transparent cloud layers.
function makeFlightSky(k){
 const W=k?1300:2400,H=k?600:1400,el=document.createElement('canvas');
 el.width=W;el.height=H;
 const c=el.getContext('2d'),{sin,cos,PI,sqrt,max,min,floor,abs}=Math;
 const lerp=(a,b,t)=>a+(b-a)*t,sat=u=>max(0,min(1,u));
 let seed=238901+537*k;
 const rnd=(z=1)=>((seed=seed*48271%2147483647)/2147483647)*z;
 const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=col;c.fill()};
 const shape=(col,...p)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fill()};
 const line=(col,w,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let j=0;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.stroke()};
 const rect=(col,...args)=>{c.fillStyle=col;c.fillRect(...args)};
 const grad=(y,Y,...cols)=>{const g=c.createLinearGradient(0,y,0,Y);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g};
 const halo=(x,y,r,...cols)=>{let g=c.createRadialGradient(x,y,0,x,y,r);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));dot(x,y,r,g)};
 if(k){
  // Build overlapping, irregular billows in relief before painting the light and shade.
  const z=new Float32Array(W*H),noiseData=new Float32Array(16384);
  for(let i=0;i<noiseData.length;i++)noiseData[i]=rnd(2)-1;
  const noise=(x,y)=>{
   const ix=floor(x),iy=floor(y),a=x-ix,b=y-iy,X=ix&127,Y=(iy&127)*128,u=(X+1)&127,v=(Y+128)&16383;
   return lerp(lerp(noiseData[X+Y],noiseData[u+Y],a),lerp(noiseData[X+v],noiseData[u+v],a),b)
  };
  function puff(x,y,w,h,off,depth){
   const X=min(W,Math.ceil(x+w)),Y=min(H,Math.ceil(y+h));
   for(let j=max(0,floor(y-h));j<Y;j++){
    const y2=1-((j-y)/h)**2;if(y2<=0)continue;
    for(let i=max(0,floor(x-w)),p=j*W+i;i<X;i++,p++){
     const q=y2-((i-x)/w)**2;
     if(q<=0)continue;
     const r=off+depth*sqrt(q),cur=z[p],d=max(0,13-abs(cur-r));
     z[p]=max(cur,r)+d*d/52
    }
   }
  }
  const groups=k===1?[
    [627,423,476,83,24],[236,418,106,62,16],[1042,421,138,43,18],
    [838,376,180,107,43],[911,348,83,87,18],[730,288,141,133,19],
    [602,230,142,123,8],[509,229,117,145,15],[414,271,91,85,61],
    [349,350,110,102,58],[530,340,145,156,86],[637,331,137,133,62],
    [353,427,166,84,71],[581,438,151,86,124],[747,404,130,108,99],[887,427,119,54,98],
    [264,447,102,53,69],[146,453,78,22,11],[1072,451,125,17,20]
  ]:[
    [637,430,464,74,23],[207,424,108,47,27],[322,411,143,77,41],
    [387,342,95,86,12],[474,356,119,111,48],[619,268,116,94,9],
    [703,291,118,138,48],[842,224,156,137,11],[947,277,126,93,21],
    [892,344,143,119,60],[799,313,119,101,99],[1015,391,114,90,56],
    [1070,437,112,43,44],[786,417,167,106,126],[600,374,152,133,93],
    [404,422,138,88,113],[207,467,114,20,16],[1021,478,188,17,34]
  ];
  for(const [x,y,w,h,d] of groups){
   const radius=min(w,h),dep=radius*1.13;
   puff(x,y,w,h,d,dep);
   for(let i=0;i<19;i++){
    const a=rnd(6.283),ss=sin(a),cs=cos(a),f=.61+rnd(.35),r=(.099+rnd(.29))*radius*(ss>.48?.55:1);
    const X=x+w*f*cs,Y=y+h*f*ss*(ss>.48?.9:1),top=d+dep*sqrt(1-f*f)-r*.82;
    const b=max(0,top+rnd(r*.3));
    puff(X,Y,r*(1.04+rnd(.4)),r*(ss>.3?.64:.92),b,r);
    for(let j=0;j<6;j++){
     const a=rnd(6.283),sz=r*(.09+rnd(.35));
     puff(X+cos(a)*r*.93,Y+sin(a)*r*.81,sz*1.27,sz*.96,b+r*.29,sz)
    }
   }
  }
  const pixels=c.createImageData(W,H),D=pixels.data;
  const palette=[[139,162,205],[161,180,218],[187,196,227],[207,207,230],[234,222,228],[255,237,218],[255,249,225],[255,254,238],[255,255,250]];
  for(let y=20;y<H-20;y++)for(let x=20;x<W-20;x++){
   const p=y*W+x;
   const u=noise(x*.008,y*.011),v=noise(x*.018+1.3,y*.027),f=noise(x*.042,y*.063+2.7),g=noise(x*.13,y*.16);
   const sx=floor(x+u*21+v*10+f*6.5+g*2.8),sy=floor(y+noise(x*.013,y*.014)*13+noise(x*.027,y*.035)*9+noise(x*.073,y*.081)*5+g*1.8);
   const q=sy*W+sx,h=z[q];
   if(!h)continue;
   const a=(z[q+9]-z[q-9])/18,b=(z[q+W*10]-z[q-W*10])/20;
   const lambert=(.53*a+.81*b+.54)/sqrt(1+a*a+b*b);
   const d0=(z[q-25*W-14]||0)-h,d1=(z[q-56*W-33]||0)-h,d2=(z[q-106*W-61]||0)-h;
   const shade=.34*sat((d0+8)/31)+.33*sat((d1+21)/57)+.33*sat((d2+14)/68);
   const rim=sat(1-z[q-W*10-5]/68);
   let t=.632+lambert*.209-.33*shade+.211*(.59-y/H)+.055*u+.044*v+.031*f+.024*g;
   t+=.11*rim+.04*sat((d0+12)/32);
   t=sat(t)*7.998;
   const j=floor(t),p0=palette[j],p1=palette[j+1];
   const grain=(rnd(1)+rnd(1)-1)*8;
   const m=sat((t-j-.29)*2.5);
   const alpha=sat((h+g*9-3)/38)*sat((565-y)/45)*sat((y-27)/23)*sat((x-26)/45)*sat((1270-x)/41);
   for(let i=0;i<3;i++)D[p*4+i]=lerp(p0[i],p1[i],m)+grain;
   D[p*4+3]=alpha*255
  }
  c.putImageData(pixels,0,0);
  return el
 }


 // Diffused sunlight and bands of high, windblown cloud.
 rect(grad(0,1170,'#1f5d99','#468cc0','#70b1d6','#a5d1e4','#ffe0b7','#ffb987'),0,0,W,H);
 const sx=430,sy=420;
 halo(sx,sy,1260,'#ffe1af50','#ffddb21a','#ffe7ae00');
 for(let i=0;i<50;i++){
  const a=rnd(6.283),b=a+.01+rnd(.14);
  shape('#fff4d006',sx,sy,sx+1330*cos(a),sy+1330*sin(a),sx+1330*cos(b),sy+1330*sin(b))
 }
 for(let i=0;i<197;i++){
  let x=rnd(W),y=rnd(920),r=rnd(1.7);
  dot(x,y,r,i%7?'#fffbe87a':'#fffced');
  if(i%13===1){line('#fff7e2aa',1,x-r*4,y,x+r*4,y);line('#fff7e2aa',1,x,y-r*6,x,y+r*6)}
 }
 for(let n=0;n<23;n++){
  const x=rnd(2400),y=170+rnd(740),s=92+rnd(560);
  c.save();c.translate(x,y);c.rotate(-.04-(1-y/1080)*.124);
  for(let j=0;j<13;j++){
   const X=rnd(s*.87)-s*.43,Y=rnd(19),L=(.12+rnd(.85))*s;
   shape(y>700?'#fff3db17':'#fff1d811',X-L,Y+7,X-L*.44,Y+2,X-L*.15,Y-1,X,Y-5,X+L*.58,Y-3,X+L,Y+4,X+L*.3,Y+1);
  }
  c.restore()
 }
 halo(sx,sy,490,'#fff3cddb','#ffe8bb78','#fff0b12e','#ffe9bd00');
 halo(sx,sy,207,'#fffef5','#fff5d3cb','#ffe1a700');
 dot(sx,sy,80,'#fffff3');
 line('#fff8da9e',2,144,sy,675,sy);
 // Small, distant swifts.
 for(let i=0;i<7;i++){
  const x=1847+i*48,y=611-26*i+34*sin(i*2.6),size=9+rnd(14);
  c.save();c.translate(x,y);c.rotate(.52*sin(i));
  shape('#446991c9',-size,-size*.36,-size*.22,-size*.23,0,0,size*.31,-size*.27,size,-size*.38,size*.37,-size*.12,0,size*.18,-size*.32,-size*.1);c.restore()
 }
 function mountain(X,Y,l,r,lit,shaded,snow,ice){
  const y=1195,h=y-Y;
  const left=[],right=[];
  for(let j=0;j<=20;j++){
   const t=j/20,d=j===0?0:rnd(14)-8;
   left.push(X-t*l+d,Y+t*h+abs(d)*.95);
   right.unshift(X+t*r-d,Y+t*h-abs(d)*.5)
  }
  const neck=X-r*.035,spine=X+r*.23;
  shape(lit,...left,X+r,y);shape(shaded,...right,X,Y,spine,Y+h*.66,neck,y);
  // Shadow faces break up the facets.
  shape(shaded,X-.26*l,Y+.26*h,X-.15*l,Y+.34*h,X-.27*l,Y+.55*h,X-.19*l,Y+.49*h,X-.38*l,Y+.79*h,X-.32*l,Y+.46*h);
  shape(lit,X+.37*r,Y+.4*h,X+.32*r,Y+.32*h,X+.48*r,Y+.49*h,X+.53*r,Y+.73*h);
  const cut=.33+rnd(.12);
  const peak=[X,Y,X-l*.061,Y+.052*h,X-l*.101,Y+.13*h,X-l*.132,Y+.104*h,X-l*cut-8,Y+cut*h,X-l*.266,Y+h*.309,X-l*.27,Y+h*.4,X-l*.129,Y+h*.212,X-l*.081,Y+h*.237,X-l*.22,Y+h*.614,X-l*.044,Y+h*.32,X-l*.051,Y+h*.362,X+l*.032,Y+h*.26,X+l*.092,Y+h*.36,X+l*.06,Y+h*.199];
  shape(snow,...peak);
  shape(ice,X,Y,X+r*.139,Y+h*.112,X+r*.21,Y+h*.218,X+r*.308,Y+h*.266,X+r*.37,Y+h*.41,X+r*.162,Y+h*.262,X+r*.206,Y+h*.38,X+r*.126,Y+h*.328,X+r*.135,Y+h*.449,X+r*.066,Y+h*.269)
 }
 for(let i=-1;i<18;i++){
  const x=i*144+rnd(125),y=1019+60*sin(x*.0015)-rnd(88);
  mountain(x,y,246,241,'#bda8ad','#9c9ab2','#ffe9c5','#e9e0d1')
 }
 for(const [x,y,l,r] of [[-18,929,220,428],[544,973,330,399],[812,1046,320,231],[1829,939,331,372],[1584,1015,441,260],[2269,869,431,394],[2097,884,403,451],[185,816,336,496],[44,957,345,275],[368,931,310,396]]){
   mountain(x,y,l,r,'#91a4b9','#6282a1','#fff3d6','#c2d7df')
 }
 rect(grad(913,1176,'#ffe6bc00','#ffe4c03d','#ffcf9980'),0,913,W,282);
 function pine(x,y,h,a,d,snow){
  const w=h*.202;
  rect(a,x-w*.07,y-h*.56,w*.16,h*.56);
  for(let i=0;i<6;i++){
   const u=.24+i*.152,v=w*u,t=y-h+h*i*.123,b=t+h*.268;
   shape(a,x,t,x-v*.57,t+h*.149,x-v*.37,t+h*.147,x-v,b-6*u,x-v*.66,b-5*u,x-v*.76,b,x,b-h*.024,x+v*.29,b-2*u,x+v*.66,b-6*u,x+v,b-2*u,x+v*.43,b-h*.135,x+.62*v,b-h*.112);
   if(d)shape(d,x,t,x-v,b-5*u,x-v*.61,b-7*u,x,b-h*.147);
   if(snow)shape(snow,x,t,x-v*.58,b-h*.107,x-v*.36,b-h*.099,x-v*.92,b-h*.026,x-.29*v,b-.076*h,x+.07*v,b-.165*h,x+v*.43,b-.115*h)
  }
 }
 function ridge(base,extent,col,trees,boost){
  let p=[-20,H];for(let x=-20;x<=W+20;x+=5){
   const y=base-extent*abs(x-1250)/1250+sin(x*.009+base)*8+cos(x*.018+base*.3)*3;
   p.push(x,y);if(trees){
    const m=rnd(trees)+4+boost*abs(x-1210)/1200;
    shape(col,x-m*.23,y+3,x,y-m,x+m*.23,y+3)
   }
  }
  shape(col,...p,W+20,H)
 }
 ridge(1149,124,'#547b95',18,14);
 ridge(1155,64,'#3f6c86',22,19);
 ridge(1171,42,'#335976',23,12);
 rect(grad(1140,1390,'#ffe4b9','#edcac1','#8ebacc','#6fa1b9'),0,1142,W,260);
 for(let j=0;j<190;j++){
  const x=rnd(W);rect(j%4?'#52779155':'#867f8933',x,1142+rnd(9),rnd(37)+2,rnd(2.5)+1)
 }
 for(let i=0;i<470;i++)rect(i%5?'#fffbdf6e':'#6798b87d',rnd(W),1140+rnd(200),3+rnd(96),.45+rnd(2));
 halo(797,1035,781,'#ffdaa54c','#ffd8aa22','#ffdfb400');
 for(let i=0;i<3;i++){
  let p=[-10,H];for(let x=-10;x<=W+10;x+=6){
   const y=1288+44*i-(159+i*5)*abs(x-1130)/1200+sin(x*.006+i*.42)*24;
   p.push(x,y);
   const f=sat((abs(x-1175)-124-i*91+rnd(60))/221);
   if(f)pine(x+rnd(7)-3,y+2,(12+rnd(38)+15*i)*f,i===0?'#547c91':i===1?'#376881':'#2f536c')
  }
  shape(['#c2d9da','#a1bfce','#87a6c0'][i],...p,W+10,H)
 }
 function chalet(x,y,s,col,shade,roof,spire=false){
  c.save();c.translate(x,y);c.scale(s,s);
  shape('#42638171',-40,-2,72,-2,163,10,19,11);
  rect(shade,-40,-55,82,56);rect(col,-39,-54,77,54);
  rect(shade,38,-54,64,54);
  shape(col,-40,-54,0,-91,40,-54);
  if(spire){
   rect('#d09166',-17,-113,34,52);rect(shade,11,-113,11,52);
   shape('#284f65',-23,-110,1,-183,27,-110);shape('#ffe8cd',-23,-110,-17,-110,1,-183);
   line('#324d59',2,1,-188,1,-168);dot(1,-187,2.8,'#fff9d9');
   rect(shade,-7,-105,11,27);rect('#ffd187',-5,-102,7,19)
  }else{
   rect(shade,56,-101,12,31);rect('#fff4d6',54,-104,16,6);
   c.save();c.translate(62,-108);c.rotate(.224);
   for(let j=0;j<13;j++)dot(5*sin(j*.5),-j*6,6+j*.9,'#fff5de22');c.restore();
  }
  shape(roof,-4,-93,66,-93,114,-52,42,-52);
  shape('#355772',-48,-53,0,-98,48,-53,112,-53,112,-48,40,-48,0,-88,-44,-48);
  line('#fff0cf',6,-48,-55,0,-98,66,-98,112,-56);
  line('#fcf5e6',5,0,-98,46,-55,113,-55);
  rect(shade,-9,-30,17,30);rect('#824539',-6,-26,12,26);
  dot(2,-13,1.5,'#ffd376');
  for(let X of [-31,16,47,67,86]){
   rect('#395968',X-2,-35,15,20);rect('#ffc976',X,-33,11,17);
   halo(X+5,-26,24,'#ffd78599','#ffce5400');
   line('#744630',1.5,X+5.5,-34,X+5.5,-16);
   line('#744630',1.5,X,-26,X+11,-26);rect('#ffe3be',X-2,-16,15,2)
  }
  dot(0,-62,7,shade);dot(0,-62,5,'#ffcf77');
  for(let i=0;i<17;i++)dot(-43+i*5.3,-53-abs(8-abs(i-8))*4.5,1.4,i%2?'#ffd477':'#fff9d8');
  c.restore()
 }
 const homes=[ [192,1187,.72],[566,1211,.82],[711,1246,.59],[1522,1264,.62],[2027,1202,.92],[2256,1187,.86],[1851,1253,.98],[394,1244,1.14],[164,1285,.93],[596,1290,.68],[2084,1328,1.32],[1686,1302,.8] ];
 for(let i=0;i<homes.length;i++)chalet(...homes[i],['#b8563c','#d47848','#dfb077'][i%3],['#693e46','#744249','#8e4e3e'][i%3],'#a4baca',i===6);
 for(let i=0;i<2;i++){
  c.save();if(i){c.translate(W,0);c.scale(-1,1)}
  shape('#e9eef0',0,1284,244,1269,506,1308,922,1374,1170,1390,1404,1400,0,1400);
  shape('#ffefd4',0,1255,119,1260,350,1277,468,1300,351,1294,244,1281,197,1292,0,1298);
  shape('#bbd4df',0,1293,302,1363,684,1368,1102,1400,0,1400);
  shape('#fff4dc',0,1366,389,1377,507,1400,0,1400);
  for(let j=0;j<23;j++){
   const x=rnd(881),y=1275+x*.14+rnd(39),b=(.5+rnd(1.4))*(1-x*.0008)*122;
   if(x>396&&x<514||x>235&&x<365)continue;
   pine(x,y,b,'#214762','#38657c','#c9dfe1')
  }
  for(const [x,h] of [[34,339],[146,212],[91,263],[319,113],[254,159],[497,84],[610,91]]){
   pine(x,1384+30*sin(x),h*(.85+rnd(.39)),'#14354b','#295268','#d8e6e6')
  }
  c.restore()
 }
 const tex=document.createElement('canvas');tex.width=521;tex.height=331;
 const ctx=tex.getContext('2d'),pix=ctx.createImageData(521,331),d=pix.data;
 for(let j=0;j<d.length;j+=4){
  const a=(rnd()+rnd()-1)*127+128;
  d[j]=d[j+1]=d[j+2]=a;d[j+3]=255
 }
 ctx.putImageData(pix,0,0);
 c.save();c.globalAlpha=.115;c.globalCompositeOperation='overlay';
 rect(c.createPattern(tex,'repeat'),0,0,W,H);c.restore();
 return el
}

// The print on the sheet shares the same physical hinges as its blank side.
 const flightArt=[],spectrum=['#f55755','#ff9543','#ffdb42','#78d992','#48cde1','#5e8af6','#ad7fe4'];
 function airArt(i){return plates['air'+i]}
 let oldAlbum,oldPlan,print;
 function foldPrint(){
  const nextPlan=plan.slice(photoOffset+9,photoOffset+21).join('-');
  if(oldAlbum===album&&oldPlan===nextPlan&&print.width===(offline?2240:1660))return print;
  oldAlbum=album;oldPlan=nextPlan;
  const page=print??document.createElement('canvas');
  page.width=offline?2240:1660;page.height=page.width*.85;
  const c=page.getContext('2d');c.scale(page.width/2800,page.width/2800);c.drawImage(paperArt,0,0);
  for(let i=9;i<21;i++){
   const [x,y]=pt(i),z=img(i);
   c.save();c.translate(x-wx+1400,y-wy+1110);c.strokeStyle='#463e38';c.lineWidth=4;
   const ratio=z.width/z.height,fhScale=paperHeight(ratio);
   const fw=Math.min(337,284/fhScale),pad=fw*paperBorder(ratio),iw=fw-2*pad,ih=iw/ratio,fh=fw*fhScale;
   // The wires end just inside the tilted paper, including on panoramas.
   const a=sin(i*29)*.057+.011*sin(19.12+i),wireX=fw*.355,wireY=-fh*.425;
   c.lineWidth=Math.min(4,fw*.045);
   c.beginPath();c.moveTo(-wireX*cos(a)-wireY*sin(a),wireY*cos(a)-wireX*sin(a));
   c.lineTo(0,-175);c.lineTo(wireX*cos(a)-wireY*sin(a),wireY*cos(a)+wireX*sin(a));c.stroke();
   c.save();c.rotate(a);
   c.fillStyle='#fff1d5';c.shadowColor='#01091092';c.shadowBlur=18;c.shadowOffsetY=9;c.fillRect(-fw*.5,-fh*.5,fw,fh);c.shadowColor='transparent';
   c.drawImage(z,-iw*.5,-fh*.5+pad,iw,ih);c.restore();
   c.fillStyle='#992722';c.beginPath();c.arc(0,-155,10,0,TAU);c.fill();
   c.fillStyle='#ffdc83';c.beginPath();c.arc(-2,-158,4,0,TAU);c.fill();c.restore()
  }
  return print=page
 }
 const half=.425,spine=.125,dihedral=pi/8,foldAngles=[0,spine,dihedral,Math.atan(half),pi/4-spine,pi/4,pi/4+spine,pi*.375,pi/2-spine,pi/2];
 function rimAt(a){const u=Math.min(1,half/Math.max(.00001,Math.tan(a)));return [u,Math.min(half,Math.tan(a))]}
 // Rotate the point about a crease passing through the nose, in local coordinates.
 function hinge([x,y,z],axis,angle){
  const a=cos(axis),b=sin(axis),m=x*a+y*b,n=y*a-x*b,v=n*cos(angle)-z*sin(angle);
  return [m*a-v*b,m*b+v*a,n*sin(angle)+z*cos(angle)]
 }
 function traceTri(c,a,b,d,inset=0){
  const x=(a[0]+b[0]+d[0])/3,y=(a[1]+b[1]+d[1])/3;
  c.beginPath();for(const p of [a,b,d]){
   const dx=p[0]-x,dy=p[1]-y,q=inset/(Math.hypot(dx,dy)||1);
   c.lineTo(p[0]+dx*q,p[1]+dy*q)
  }c.closePath()
 }
 function facet(c,face,t,finish){
  const {A,B,D,U,V,wing,flip,order,side}=face;
  const det=U[0]*V[1]-U[1]*V[0],area=(B[0]-A[0])*(D[1]-A[1])-(D[0]-A[0])*(B[1]-A[1]);
  if(Math.abs(area)<.02||det<.00005)return;
  const back=area*side>0;
  c.save();traceTri(c,A,B,D,.73);c.clip();
  if(!back&&finish<.997){
   const mx=((B[0]-A[0])*V[1]-(D[0]-A[0])*U[1])/det;
   const my=((B[1]-A[1])*V[1]-(D[1]-A[1])*U[1])/det;
   const lx=(U[0]*(D[0]-A[0])-V[0]*(B[0]-A[0]))/det*side;
   const ly=(U[0]*(D[1]-A[1])-V[0]*(B[1]-A[1]))/det*side;
   c.save();c.transform(mx,my,lx,ly,A[0],A[1]);c.scale(-1,1);c.drawImage(foldPrint(),-1,-half,1,half*2);c.restore();
   if(finish>0){c.globalAlpha=finish;c.fillStyle=wing?'#fff6da':'#eee0cc';c.fillRect(-w*2,-h*2,w*4,h*4);c.globalAlpha=1}
  }else{
   const g=c.createLinearGradient(A[0],A[1],B[0],B[1]);
   g.addColorStop(0,'#fffdf3');g.addColorStop(1,wing?(side===1?'#fff3d6':'#e3edf2'):'#97aec0');
   c.fillStyle=g;c.fillRect(-w*2,-h*2,w*4,h*4)
  }
  c.restore();
  if(flip>0){
   c.save();c.globalAlpha=.33*flip;traceTri(c,A,B,D,.55);c.fillStyle=back?'#f5c999':'#413b37';c.fill();
   c.lineWidth=Math.max(.65,h*.0011);c.strokeStyle='#665347';c.stroke();c.restore()
  }
 }
 function section(u,v,side,mid,f){
  let p=[u,v,0];
  let angle=mid,order=0,flip=0;
  if(angle>pi/4){p=hinge(p,pi/4,f[0]*pi);angle=pi/2-angle;order=1;flip=sin(f[0]*pi)}
  if(angle>dihedral){p=hinge(p,dihedral,f[1]*pi);angle=2*dihedral-angle;order=3-order;flip+=sin(f[1]*pi)}
  const wing=angle>spine;
  if(wing)p=hinge(p,spine,-f[2]*1.102);
  p=hinge(p,0,f[2]*1.31);
  return {p:[p[0],side*p[1],p[2]],wing,order,flip}
 }
 function foldSheet(t,take,cx,cy,L,angle,bank,shadow){
  const c=C;
  const f=[smooth(9.696,9.962,t),smooth(9.952,10.176,t),smooth(10.075,10.335,t)];
  const finish=smooth(10.053,10.24,t);
  const project=([u,v,z])=>{
   const depth=v*sin(bank)+z*cos(bank);
   const py=v*cos(bank)-z*sin(bank);
   return [L*(.5-u+.19*depth*take),L*py,L*depth]
  };
  c.save();c.translate(cx,cy);c.rotate(angle);c.transform(1,0,.018*(1-take),1-.025*(1-take),0,0);
  const n=project([0,0,0]),faces=[];
  for(let side of [-1,1]){
   for(let i=0;i<foldAngles.length-1;i++){
    const a=foldAngles[i],b=foldAngles[i+1],m=(a+b)/2;
    const U=rimAt(a),V=rimAt(b);
    const {p,wing,flip,order}=section(...U,side,m,f),q=section(...V,side,m,f).p;
    const B=project(p),D=project(q);
    faces.push({A:n,B,D,U,V,wing,flip,order,side,depth:(B[2]+D[2])*.3333+order*L*.0003})
   }
  }
  faces.sort((a,b)=>a.depth-b.depth);
  if(shadow>0){
   c.save();c.translate(10+take*L*.07,10+take*L*.22);
   c.globalAlpha=shadow*.62;c.fillStyle='#23170ea9';c.shadowColor='#140500cc';c.shadowBlur=18+take*48;
   c.beginPath();
   for(const {A,B,D} of faces){
    c.moveTo(...A.slice(0,2));const cross=(B[0]-A[0])*D[1]-(D[0]-A[0])*B[1];
    for(const p of cross>0?[B,D]:[D,B])c.lineTo(p[0],p[1]);c.closePath()
   }c.fill();c.restore()
  }
  if(t<9.696){c.drawImage(foldPrint(),-.5*L,-half*L,L,.85*L)}
  else if(finish<1)for(const face of faces)facet(c,face,t,finish);
  if(t>=9.67&&t<=10.175){
   for(const [a,pt] of [[pi/4,9.70],[dihedral,9.93],[spine,10.08]]){
    const fade=bell(t,pt,.048);if(fade<.03)continue;
    c.save();c.strokeStyle='#d39237';c.lineWidth=L*.002;c.setLineDash([.013*L,.009*L]);c.globalAlpha=fade;
    const [u,v]=rimAt(a);
    for(const side of [-1,1]){c.beginPath();c.moveTo(L*.5,0);c.lineTo(L*(.5-u),L*v*side);c.stroke()}
    c.restore()
   }
  }
  if(finish>0){
   // The final four broad planes are unbroken faces. Keep the two inner folds darker.
   const tail=(side,outer)=>project(section(1,outer?Math.tan(dihedral):Math.tan(spine),side,outer?.25:.092,f).p);
   const mid=project([1,0,0]);
   const facets=[];
   for(let k of [-1,1]){
    const a=tail(k,false),b=tail(k,true);
    for(const [u,v,outer] of [[mid,a,false],[a,b,true]])facets.push({k,u,v,outer,depth:u[2]+v[2]})
   }
   facets.sort((a,b)=>a.depth-b.depth);
   c.save();c.globalAlpha=finish;
   for(const {k,u,v,outer} of facets){
    let g=c.createLinearGradient(n[0],n[1],v[0],v[1]);
    const tones=outer?(k===1?['#fffdf1','#fff4d7','#f6d8ac']:['#fffdfa','#e1ecf7','#aac4dc']):(k===1?['#a4bbd1','#39516e','#293c51']:['#fff4d6','#c2d5e8','#96afc7']);
    g.addColorStop(0,tones[0]);g.addColorStop(.64,tones[1]);g.addColorStop(1,tones[2]);
    traceTri(c,n,u,v,.42);c.fillStyle=g;c.fill();c.strokeStyle=outer?'#fffcf1':'#3f577d';c.lineWidth=Math.max(.7,L*.003);c.stroke();
    if(outer){
     const P=(s,k)=>[mix(n[0],mix(u[0],v[0],k),s),mix(n[1],mix(u[1],v[1],k),s)];
     c.save();c.clip();
     // Airmail pinstripes and a little gold compass printed on the folded wing.
     c.beginPath();for(const [s,r] of [[.11,1],[1,.886],[1,.985]])c.lineTo(...P(s,r));c.closePath();c.fillStyle=k===1?'#ce393b':'#ac4142';c.fill();
     c.beginPath();c.moveTo(...P(.17,.96));c.lineTo(...P(1,.83));c.strokeStyle='#c88e3f';c.lineWidth=L*.005;c.stroke();
     for(let i=0;i<2;i++){
      c.beginPath();c.moveTo(...P(.81+i*.045,.01));c.lineTo(...P(.93+i*.045,.82));c.strokeStyle=i?'#981833':'#d3433e';c.lineWidth=L*(i?.012:.027);c.stroke()
     }
     c.beginPath();c.moveTo(...P(.23,.19));c.lineTo(...P(.75,.19));c.strokeStyle='#8d6a4f88';c.lineWidth=L*.003;c.setLineDash([.012*L,.009*L]);c.stroke();
     c.translate(...P(.709,.52));c.scale(1,.84);c.fillStyle='#d6a351';c.beginPath();
     for(let j=0;j<16;j++){const a=TAU*j/16,b=(j%2?.009:(j%4?.021:.042))*L;c.lineTo(cos(a)*b,sin(a)*b)}c.closePath();c.fill();
     c.restore()
    }
   }
   c.restore()
  }
  c.restore()
 }

 // The plane, its wake, the hands and the photos are drawn in the same rotating space.
 function dialMap(t){
  const U=Math.min(h,w*1.14),follow=1-smooth(10.54,11.659,t);
  const v=t-10.174,a=pi+.598+v*1.367+.168*v*v+1.359*Math.max(0,t-11.464)**2;
  const sw=1-.43*follow;
  const k=smooth(12.197,12.762,t),l=smooth(13.525,14.02,t),push=smooth(14.62,15.395,t);
  const skySpace=smooth(10.78,11.73,t)*(1-k);
  const r=U*(.357-.038*skySpace)*(1+(w/h<1.16?.514:1.21)*follow)*(1+k*1.49+push*1.85+.046*sin(2.4*t)*k)*(1-(w/h<1.16?.217:0)*bell(t,11.003,.401));
  const rot=k*.129-l*.292+push*.13;
  const x1=w*.5+mix((w/h<1.16?-.108:-.22),.042,clamp(v*.92))*w;
  const y1=h*(.633-.195*clamp(v/.905));
  const side=l*2-1;
  let cx=mix(w*.5,x1-r*cos(a),follow),cy=mix(h*.475+(w/h<1.16?0:.071*U)*skySpace,y1-r*sw*sin(a),follow);
  cy+=U*(w/h<1.16?.047:.078)*bell(t,11.084,.398);
  cx+=U*(w/h<1.16?.083:.051)*bell(t,10.848,.252);
  cx+=(-.502*side*cos(rot)+.065*sin(rot))*r*k+(phone?0:side*U*.15*k);
  cy+=(-.502*side*sin(rot)-.065*cos(rot))*r*k-h*.035*k;
  return {a,r,cx,cy,sw,rot,k,l,follow,push};

 }
 function wisp(c,k,x,y,width,a){
  if(a<.002)return;
  const z=airArt(k);c.save();c.globalAlpha=clamp(a);c.drawImage(z,x-width*.5,y-width*.231,width,width*.462);c.restore()
 }
 function skyPath(t){
  const c=C,U=Math.min(w*1.14,h),v=clamp((t-9.92)/5.45);
  const bg=airArt(0);
  const s=Math.max(w/bg.width,h/bg.height)*(1.36-.328*smooth(10.51,11.87,t));
  const W=bg.width*s,H=bg.height*s;
  c.drawImage(bg,(w-W)*(.29+.31*v),(h-H)*(.89-.818*smooth(10.063,11.71,t)),W,H);
  wisp(c,1,.105*w-U*v*.64,h*(.485+.108*cos(v*4)),U*1.22,.98);
  wisp(c,2,w*1.29-U*v*.51,h*(.165+.284*v),U*1.35,.96);
  wisp(c,2,w*.242-U*v*.48,h*.87,U*1.24,.97);
  wisp(c,1,w*.936-U*v*.289,h*.942,U*1.22,.92);
  const x=.144*w-v*U*.23,y=h*(.187+.096*v);
  c.save();c.globalCompositeOperation='screen';glow(c,haze,x,y,U*.694,.625);glow(c,gold,x,y,U*.61,.48,.039);
  for(let i=0;i<7;i++){
   let r=i===1?.054:.026+.019*cos(i*4),a=.11+.04*sin(i*4.1+v*15);
   const px=x+U*(.27+.204*i),py=y+U*(.083+.086*i);
   c.fillStyle=i%2?'#ffe0bc':'#b4ebff';c.globalAlpha=a;c.beginPath();c.arc(px,py,r*U,0,TAU);c.fill()
  }
  c.restore()
 }
 function pencilClock(c,t,S){
  const {cx,cy,r,rot,sw}=S;
  const f=smooth(11.144,11.913,t),mask=smooth(11.07,11.613,t);
  if(mask<=0)return;
  c.save();c.translate(cx,cy);c.rotate(rot);c.scale(r,r*sw);
  const arc=(rr,col,width,start=0,end=TAU)=>{
   c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.arc(0,0,rr,start,end);c.stroke()
  }
  const base='#294b62',deep='#1e4055',brass='#b38543',red='#b13434';
  c.globalAlpha=mask;
  c.shadowColor=offline&&!fastExport?'#37687575':'transparent';c.shadowBlur=offline&&!fastExport?32:0;c.shadowOffsetY=8;
  const g=c.createRadialGradient(-.16,-.26,.01,0,0,.937);
  g.addColorStop(0,'#fffef3');g.addColorStop(.68,'#fff6dce8');g.addColorStop(.97,'#ffedcbe6');g.addColorStop(1,'#e2b56fbf');
  c.beginPath();c.arc(0,0,.911,0,TAU);c.fillStyle=g;c.fill();
  c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;
  for(const [a,b,k] of [[.926,'#fff9da',.006],[.911,base,.01],[.895,brass,.005],[.864,'#a27745',.0025],[.747,'#bc955e',.0026],[.574,'#c09666',.0021],[.524,base,.0035]]){
   arc(a,b,k,-pi*.5,-pi*.5+f*TAU)
  }
  c.save();c.setLineDash([.0045,.018]);arc(.855,base,.009,-pi*.5,-pi*.5+TAU*f);arc(.552,base,.004,-pi*.5,-pi*.5+f*TAU);arc(.402,brass,.006,-pi*.5,-pi*.5+f*TAU);c.restore();
  const roman=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  c.textAlign='center';c.textBaseline='middle';
  for(let i=0;i<60;i++){
   const z=clamp((f*1.12-i/60)*9);
   if(z<.01)continue;
   c.save();c.rotate(i*TAU/60);c.globalAlpha=mask*z;
   c.fillStyle=i%5?base:red;
   const b=i%5?.006:.014;c.fillRect(-b*.5,-.838,b,i%5?.044:.077);
   if(i%5===0){
    c.translate(0,-.655);c.scale(.001,.001);c.font=(i%15?'94':'bold 110')+'px Georgia,serif';
    c.fillStyle=deep;c.fillText(roman[i/5],0,0);
   }
   c.restore()
  }
  c.globalAlpha=mask;
  for(let i=0;i<12;i++){
   const a=i*TAU/12;
   c.save();c.rotate(a);
   c.beginPath();c.moveTo(0,-.474);c.lineTo(.033,-.287);c.lineTo(0,0);c.lineTo(-.033,-.287);c.closePath();
   c.fillStyle=i%3?'#c1985324':'#96733532';c.fill();
   c.rotate(.267);c.fillStyle=brass;c.beginPath();c.arc(0,-.655,.007,0,TAU);c.fill();
   c.restore()
  }
  c.save();c.scale(.001,.001);c.font='italic 57px Georgia,serif';c.fillStyle='#9a7141';c.fillText('December',0,-249);
  c.font='bold 61px Georgia,serif';c.fillStyle=deep;c.fillText('25',0,268);c.restore();
  const hand=(a,l,b,color)=>{
   c.save();c.rotate(a);c.scale(1,smooth(11.32,11.796,t));c.fillStyle=color;
   c.beginPath();c.moveTo(0,-l);c.lineTo(b*1.28,-l*.71);c.lineTo(.66*b,-.08);c.lineTo(b*1.1,.06);
   c.lineTo(0,.17);c.lineTo(-b*1.1,.06);c.lineTo(-.66*b,-.08);c.lineTo(-b*1.28,-l*.71);c.closePath();c.fill();
   c.fillStyle='#ffe2a5';c.fillRect(-.003,-l*.756,.006,l*.65);c.restore()
  };
  hand(-2.43+1.59*smooth(11.303,11.914,t)+.079*(t-11.74),.452,.032,deep);
  hand(-1.65+2.655*smooth(11.393,12.014,t)+.381*(t-12.074),.718,.021,base);
  let ticks=0,signal=0;
  for(const strike of [11.460,11.717,11.961,12.210,12.460,12.710,12.962,13.209,13.460,13.710]){
   const d=t-strike;
   ticks+=smooth(-.034,.018,d)+.068*bell(d,.027,.021);signal+=bell(d,.008,.039)
  }
  const second=2.9+TAU/20*ticks;
  hand(second,.787,.0075,red);
  c.save();c.rotate(second);c.globalAlpha=signal*.65;c.fillStyle='#fea553';c.beginPath();c.arc(0,-.81,.033,0,TAU);c.fill();c.restore();
  for(const [size,col] of [[.067,deep],[.049,'#efcb83'],[.031,red],[.015,'#ffe8a7']]){
   c.fillStyle=col;c.beginPath();c.arc(0,0,size,0,TAU);c.fill()
  }
  c.restore()
 }
 function rainbow(t,S){
  const {a,cx,cy,r,sw}=S,c=C,begin=pi+.54;
  const life=inBand(10.101,10.277,12.521,13.08,t);if(!life)return;
  const v0=Math.max(begin,a-TAU);
  const band=.023-.007*smooth(10.815,11.739,t);
  c.save();c.translate(cx,cy);c.scale(r,r*sw);c.lineCap='round';
  c.globalAlpha=life*.58;c.strokeStyle='#fffad8';c.lineWidth=band*8.45;c.beginPath();c.arc(0,0,1,v0,a);c.stroke();
  for(let j=0;j<7;j++){
   c.globalAlpha=life*(.92+.08*sin(t*12));c.strokeStyle=spectrum[j];c.lineWidth=band*1.07;
   c.beginPath();c.arc(0,0,1+(3-j)*band,v0,a);c.stroke()
  }
  c.restore();
  for(let i=0;i<142;i++){
   const [u,p,s,b]=sparkles[i],q=(u+t*.097)%1,at=a-q*3.79;
   if(at<v0)continue;
   const rad=r*(1+(p-.5)*(.179+.32*q));
   const x=cx+cos(at)*rad,y=cy+sin(at)*rad*sw;
   const amp=life*(1-q)*(.6+.38*sin(t*12+218*b));
   if(i%7===1)star(c,x,y,r*(.015+.034*s),t,amp);
   else glow(c,(i%3)?gold:ice,x,y,r*(.015+.046*s),amp)
  }
 }
 function rainbowPrints(t,S){
  if(t<10.213||t>15.232)return;
  const c=C,{cx,cy,r,sw,k,l,rot}=S;
  const U=Math.min(w*1.14,h),slim=w/h<1.16;
  for(let j=0;j<4;j++){
   const theta=[3.813,4.35,4.928,5.481][j],id=15+j;
   
   const q=smooth(theta+.022,theta+.27,S.a);
   if(q<.0008)continue;
   const into=smooth(12.06+j*.026,12.639+.033*(j-2),t);
   const fade=j<2?1-smooth(12.157+.137*j,12.531+.154*j,t):1;
   if(fade<.002)continue;
   const swing=j<2?-into*(1.35-.343*j):0;
   const a=theta+swing;
   const tackX=cx+r*cos(a),tackY=cy+r*sw*sin(a);
   const p=img(id),ratio=p.width/p.height;
   const v=smooth(10.41,11.834,t);
   const roll=Math.atan2(sw*cos(a),-sin(a))*.375+.041*sin(t*5.4+j*19);
   const w1=r*(slim?.396:.434)*(.79+.217*q+.152*bell(S.a-theta,.271,.164))*(j<2?1-.347*into:1);
   const height=paperHeight(ratio),openW=Math.min(w1,.98*w1/height);
   const hang=openW*height*.537;
   const x=tackX+sin(roll)*hang+.057*r*cos(a);
   const y=tackY-cos(roll)*hang-r*(.021+.032*sin(pi*q));
   const s=j===2?-1:1;
   const b=j<2?0:into;
   const destX=cx+r*(s*.502*cos(rot)-.065*sin(rot)),destY=cy+r*(s*.502*sin(rot)+.065*cos(rot));
   const xx=mix(x,destX,b)-r*.235*sin(pi*b),yy=mix(y,destY,b)+sin(pi*b)*r*(j===2?.24:-.155);
   const finalW=Math.min(r*(.668+.091*k),.69*r/height);
   const z=mix(openW,finalW,b)*(.13+.87*q),angle=mix(roll,rot-s*.087+.017*sin(t*3+s),b)+(1-q)*(j%2?.413:-.382);
   const ht=z*height,opacity=q*fade;
   c.save();c.translate(xx,yy);c.rotate(angle);
   paper(p,0,0,z,0,opacity,true);
   if(b<1){
    c.save();c.globalAlpha=(1-b)*opacity;c.fillStyle='#af302a';c.beginPath();
    c.arc(0,ht*.5-z*paperBorder(ratio)*1.22,z*paperBorder(ratio)*.72,0,TAU);c.fill();
    c.beginPath();c.arc(-.006*z,ht*.5-z*paperBorder(ratio)*1.36,z*paperBorder(ratio)*.33,0,TAU);c.fillStyle='#ffdf9e';c.fill();
    c.restore()
   }
   if(b>0){
    c.save();c.translate(z*s*.29,-ht*.5);c.rotate(s*.109);
    c.scale(1,Math.min(1,height*2.3));
    c.globalAlpha=b;c.fillStyle='#9b2d2bde';c.fillRect(-z*.123,-z*.027,z*.246,z*.056);
    for(let i=-3;i<=3;i++){c.strokeStyle='#fae5b7';c.lineWidth=.006*z;c.beginPath();c.moveTo(z*(.03*i-.018),.026*z);c.lineTo(.03*i*z,-.027*z);c.stroke()}
    c.restore()
   }
   if(q>.141&&b<.95)star(c,-.425*z,-.426*ht,.111*z,t,fade*(1-b)*(.146+.854*bell(S.a-theta,.271,.212)));
   c.restore()
  }
 }


 function flight(t){
  const c=C,U=Math.min(h,w*1.14);
  const lift=smooth(9.762,10.279,t),open=smooth(9.877,10.335,t);
  const S=dialMap(t);
  if(t<10.335)table(Math.min(t,10.148));
  if(t>9.877){
   c.save();c.beginPath();const edge=(h+U*.32)*open-U*.14;
   c.moveTo(0,-2);c.lineTo(w,-2);c.lineTo(w,edge-U*.079);
   c.quadraticCurveTo(w*.33,edge+U*.156,0,edge-U*.03);c.closePath();c.clip();skyPath(t);c.restore();
   if(open<1){
    for(let i=-1;i<4;i++)wisp(c,(i+4)%2+1,w*(i*.32+.12)-U*open*.1,edge-U*.01*cos(11*i),Math.max(w*.7,U*1.18),sin(pi*open)**.33);
    glow(c,haze,w*.42,edge,U*1.6,.92*sin(pi*open),.27)
   }
  }
  if(t>10.095){
   pencilClock(c,t,S);
   rainbow(t,S);
   rainbowPrints(t,S)
  }
  if(t<12.784){
   const {a,r,sw,cx,cy,follow}=S;
   const x=cx+cos(a)*r,y=cy+sin(a)*r*sw;
   const [ax,ay,z,rot]=cam(Math.min(t,9.92)),m=(wx-ax)+.018*(wy+80-ay),n=.975*(wy+80-ay);
   const ox=w*.5+z*(m*cos(rot)-n*sin(rot)),oy=h*(phone?.455:.449)+z*(m*sin(rot)+n*cos(rot));
   const lean=smooth(9.918,10.264,t);
   const l=r*(.505+(w/h<1.14?.231:.286)*follow)*(1-smooth(12.266,12.764,t));
   const scale=mix(2800*z,l,lean);
   const bearing=a+pi*.5-TAU+follow*.42-.039;
   const dir=mix(rot,bearing,lean)-.089*sin(lean*pi);
   const bank=(-.647+.142*sin(t*6.4)+.152*sin(t*3.32))*lift;
   const px=mix(ox,x+l*.438*cos(bearing),lean),py=mix(oy,y+l*.438*sin(bearing),lean);
   if(t>10.106){
    const pulse=inBand(10.105,10.43,12.319,12.673,t);
    glow(c,haze,x,y,U*.433,pulse*.665);star(c,x,y,U*.04,t,pulse)
   }
   foldSheet(t,lift,px,py,scale,dir,bank,1-lift);
   const flash=bell(t,9.945,.048)+bell(t,10.176,.088);
   if(flash>.005)glow(c,haze,px,py,U*.666,.638*flash,.189)
  }
  const drift=(t-10.064);
  wisp(c,2,w*1.53-U*drift*1.079,h*.994,U*1.395,inBand(10.165,10.574,12.639,13.244,t));
  wisp(c,1,-U*.14+U*.063*drift,-h*.025,U*.655,inBand(11.294,11.884,12.56,13.193,t)*.91);
  wisp(c,2,w*.8+U*.44*(14.656-t),h*.841,U*1.34,smooth(14.259,15.13,t));
  if(t>=12.66)streak(t,w*.28,h*.266,U*.795,(t-12.668)/.614,-.333);
  if(t>=13.92)streak(t,w*.63,h*.337,U*.839,(t-13.965)/.845,-.316);
  const burst=bell(t,11.974,.244);if(burst>.01){
   for(let i=0;i<24;i++){
    const v=i*pi/12,r=S.r*(.942+smooth(11.645,12.386,t)*.43);
    star(c,S.cx+cos(v)*r,S.cy+sin(v)*r,U*.019*(1+.57*cos(21*i)),t,burst)
   }
  }
 }


 function background(source,t,zoom=1){
  const sc=zoom*Math.max(w/source.width,h/source.height),dx=w-source.width*sc,dy=h-source.height*sc;
  C.drawImage(source,dx*(.5+.41*sin(t*.44)),dy*(.5+.18*cos(t*.652)),source.width*sc,source.height*sc)
 }

// Five practical signs photographed or printed at their natural aspect ratio.
// Texture coordinates are in the original 1774 x 887 art atlas.
const avenue=(()=>{
 const cases=[[44,496,90,101,357,253],[513,1298,662,240,451,249],[1301,1742,1377,187,288,469]];
 const prints=new Map(),fixtures=plates.fixtures;
 function board(i,image){
  const cached=prints.get(i);if(cached?.image===image)return cached;
  const free=i===0||i===2,box=document.createElement('canvas');
  const ar=image.width/image.height;
  let x,y,W,H;
  const g=box.getContext('2d');
  const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  function metal(x,y,w,h,colors){
   const m=g.createLinearGradient(x,y,x+w,y+h);
   colors.forEach((a,j)=>m.addColorStop(j/(colors.length-1),a));rect(x,y,w,h,m)
  }
  function type(s,x,y,font,color,space=0){
   g.save();g.font=font;g.textAlign='center';g.textBaseline='middle';
   g.letterSpacing=space+'px';g.fillStyle=color;g.fillText(s,x,y);g.restore()
  }
  if(free){
   const teal=i===2;
   box.width=880;box.height=902;
   metal(8,0,864,899,['#03090b','#6d6155','#120f12','#291a16','#111114']);
   metal(10,3,858,890,['#a08560','#412e1c','#ebc798','#52412c','#b36541']);
   metal(15,9,848,878,teal?['#182728','#0d2628','#051518']:['#280f14','#491e20','#1e0b0e']);
   const c=teal?'#b3f6e7':'#ffd098',hue=teal?'#26bea5':'#ed5c27';
   g.strokeStyle='#ccb48684';g.lineWidth=1.9;g.strokeRect(30,23,820,850);
   g.shadowColor=hue;g.shadowBlur=9;
   type(teal?'月光书店':'拾光咖啡',440,98,'64px SimSun,"Songti SC",serif',c,18);
   g.shadowBlur=0;rect(74,98,92,1,c);rect(714,98,92,1,c);
   metal(44,166,792,622,['#604a30','#bfac87','#4c2f1a','#f6deb1']);x=50;y=172;W=780;H=610;
   type(teal?'M O O N R I S E    /    B O O K S':'L A T E    N I G H T    C A F É',440,829,'23px Georgia,serif','#ebd2ac',2);
   g.globalAlpha=.235;g.drawImage(plates.desk,19,10,836,149);g.globalAlpha=1;
   g.drawImage(fixtures,44,6,452,91,-4,-3,888,62);
   for(let u of [45,835])for(let v of [40,858]){
    g.beginPath();g.arc(u,v,5,0,TAU);g.fillStyle='#ccaf80';g.fill();rect(u-4,v-1,8,2,'#42332b')
   }
  }else{
   let l,r;
   [l,r,x,y,W,H]=cases[i===1?0:i===3?1:2];
   box.width=r-l;box.height=887;
   g.drawImage(fixtures,l,0,r-l,887,0,0,r-l,887);x-=l;
   if(i===4&&ar>.84){
    metal(x,y,W,H,['#0e1d27','#1f2b2a','#131b22']);
    type('冬日照相馆',x+W*.5,y+58,'30px SimSun,serif','#ffdfaa',6);
    type('D E C E M B E R',x+W*.5,y+97,'13px Georgia,serif','#d0b790',1);
    type('✦',x+W*.5,y+392,'26px Georgia,serif','#efc888');
    type('W I N T E R   ·   2 5',x+W*.5,y+427,'13px Georgia,serif','#f1dec2');
    y+=126;x+=10;W-=20;H=223
   }
  }
  g.save();g.beginPath();g.rect(x,y,W,H);g.clip();
  // Fixtures stay fixed in the street. Inset a fitted brass carrier and keep
  // every edge of the print inside its opening, even for nearly matching ratios.
  const lip=Math.min(W,H)*.017;
  const fit=printFit(image,W-lip*2,H-lip*2);
  const px=x+(W-fit.w)*.5,py=y+(H-fit.h)*.5;
  const tone=i%2===0&&i>0?['#0b181e','#19383a','#0c1721']:['#170f10','#402723','#1e1515'];
  metal(x,y,W,H,tone);
  const line=Math.min(W,H)*.004;
  g.strokeStyle='#e0b77960';g.lineWidth=line;
  g.strokeRect(x+lip*.6,y+lip*.6,W-lip*1.2,H-lip*1.2);
  const rim=Math.min(lip*.79,fit.w*.14,fit.h*.14);
  metal(px-rim,py-rim,fit.w+2*rim,fit.h+2*rim,['#bd9c70','#795738','#e9cb8b','#825e36']);
  g.drawImage(image,px,py,fit.w,fit.h);
  // Attach lighting and focus accents to the actual photo, not the sign.
  x=px;y=py;W=fit.w;H=fit.h;
  const shine=g.createLinearGradient(x,y,x+.7*W,y+H);
  shine.addColorStop(0,'#ffdaa525');shine.addColorStop(.37,'#e6d1a610');shine.addColorStop(.38,'#fafafa01');shine.addColorStop(1,'#34577720');
  rect(x,y,W,H,shine);
  g.restore();
  // Preserve the exact silhouette for the shadow, including the wheels.
  const mask=document.createElement('canvas');mask.width=Math.round(36*box.width/box.height);mask.height=36;
  const m=mask.getContext('2d');m.drawImage(box,0,0,mask.width,mask.height);
  m.globalCompositeOperation='source-in';m.fillStyle='#04060e';m.fillRect(0,0,mask.width,mask.height);
  const shade=document.createElement('canvas');shade.width=mask.width+6;shade.height=mask.height+6;
  const paint=shade.getContext('2d');paint.filter='blur(1.42px)';paint.drawImage(mask,3,3);
  const item={box,image,free,x,y,W,H,mask,shade};prints.set(i,item);return item
 }
 // A single tracking camera for the complete street. All measurements below
 // are in the same 1440 by 810 view of the lane, including signs and shadows.
 const places=[
  // Horizontal centre, sill/ground, billboard height, frame height and shear.
  [206,487,299,450,.034], [1160,640,507,419,-.023],
  [465,435,170,249,.047], [910,522,229,190,-.031], [646,463,212,143,.024]
 ];
 const cues=[...times.slice(19,24),20.30];
 function camera(t){
  let i=0;while(i<4&&t>=cues[i+1])i++;
  const aspect=w/h,portrait=aspect<1.09;
  function lock(k){
   const [x,b,size,framing]=places[k],dir=k%2?1:-1;
   const u=clamp((t-cues[k])/(cues[k+1]-cues[k]));
   const breadth=[.973,.510,.974,.885,.496][k]*size;
   const print=prints.get(k);
   const span=Math.max(framing,breadth/(aspect*(k===1||k===4?.63:.76)),size*print.H/print.box.height/.645)*(1.076-.172*u);
   const screenX=dir*(portrait?.035:.175)+dir*(.5-u)*.059;
   const screenY=[.433,.385,.437,.397,.411][k]-(portrait?.029:0);
   const centre=b-size*[.478,.744,.478,.589,.527][k];
   return [x-span*aspect*screenX,centre+span*(.5-screenY),span]
  }
  const a=lock(i),b=lock(Math.min(i+1,4));
  const duration=[.396,.368,.327,.213,0][i]*(portrait?1.097:1);
  const f=i===4?0:clamp(1-(cues[i+1]-t)/duration);
  const p=ease(f),swing=sin(pi*f)**2;
  const bank=(i%2?1:-1)*.049*swing+.008*sin(4.1*t);
  const rb=Math.abs(sin(bank)),ra=cos(bank);
  // Widen the field of view during each pan, then brake on the sung syllable.
  const frame=mix(a[2],b[2],p)*(1+(portrait?.421:.142)*swing);
  const z=Math.max(h/frame,(w*ra+h*rb+3)/1440,(h*ra+w*rb+3)/810);
  const rx=(w*ra+h*rb+2)*.5/z,ry=(h*ra+w*rb+2)*.5/z;
  const x=clamp(mix(a[0],b[0],p),rx,1440-rx);
  const y=clamp(mix(a[1],b[1],p)+(.012*sin(8*t)-.052*swing)*frame,ry,810-ry);
  return {x,y,z,rx,ry,bank,swing,index:i+(p>.5?1:0)}
 }
 // Keep stationary shop fronts on a single backing surface. The focused
 // photograph is always drawn again from its full-resolution print.
 const lane=document.createElement('canvas');
 lane.width=1920;lane.height=1080;
 const wall=lane.getContext('2d',{alpha:false}),ready=new Set();
 let pictures=[];
 function prepare(){
  if(pictures.length&&pictures.every((pic,i)=>pic===img(19+i)))return;
  pictures=places.map((_,i)=>img(19+i));ready.clear();
  wall.setTransform(lane.width/1440,0,0,lane.height/810,0,0);
  wall.drawImage(plates.streetPhoto,0,0,1440,810)
 }
 function mount(i){
  if(ready.has(i))return;
  const c=wall,[X,B,S,,lean]=places[i];
  const {box,free,x,y,W,H,mask,shade}=board(i,pictures[i]);
  const width=S*box.width/box.height;
  c.save();c.translate(X,B-S);c.transform(1,lean,0,1,0,0);
   c.globalAlpha=free?.48:.23;
   c.drawImage(shade,-width*.535-S*.083,-S*.044,width+S*.166,S*1.166);c.globalAlpha=1;
   if(free){
    // Physical ironwork bolted into the adjoining facade above the print.
    const bar=-S*.26;
    c.lineCap='round';c.lineWidth=S*.024;c.strokeStyle='#150f0e';
    c.beginPath();c.moveTo(-width*.767,bar);c.lineTo(width*.462,bar);c.stroke();
    c.beginPath();c.moveTo(-width*.71,bar+S*.188);c.lineTo(-width*.244,bar);c.stroke();
    c.lineWidth=S*.004;c.strokeStyle='#ad8452';
    c.beginPath();c.moveTo(-width*.764,bar-S*.008);c.lineTo(width*.462,bar-S*.008);c.stroke();
    for(const k of [-1,1]){
     const a=k*width*.327;
     c.beginPath();c.moveTo(a,bar);c.lineTo(a,S*.049);
     c.strokeStyle='#0c0a09';c.lineWidth=width*.014;c.stroke();
     c.strokeStyle='#a38a63';c.lineWidth=width*.003;c.stroke()
    }
   }else{
    // A compressed reflection on the wet stones underneath each fixture.
    const foot=S*.971;
     // Wet stone breaks up a mirrored image into ripples.
     for(let j=0;j<12;j++){
      const q=j/12,warp=sin(j*3.42)*.017;
      c.globalAlpha=.29*(1-q);
      c.drawImage(box,0,box.height*(.938-q*.782),box.width,box.height*.064,
       width*(-.5+warp),foot+S*.39*q,width,S*.033)
     }
     c.globalAlpha=1;
     for(const k of i===1?[0]:[-1,1]){
      const g=c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'#010106ef');g.addColorStop(.49,'#0101068c');g.addColorStop(1,'#04060b00');
      c.save();c.translate(k*width*.298,foot);c.scale(width*(k===0?.758:.461),S*.068);
      c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
     }
     glow(c,haze,0,S*1.148,width*.611,.196,.095);
   }
   c.drawImage(box,-width*.5,0,width,S);
   c.globalAlpha=.293;c.drawImage(mask,-width*.5,0,width,S);
   c.globalAlpha=.514;c.fillStyle='#090f16';
   c.fillRect(width*(x/box.width-.5),y*S/box.height,W*width/box.width,H*S/box.height);
   c.restore();ready.add(i)
 }
 function warm(i){prepare();mount(i)}
 function render(t){
  prepare();
  if(ready.size<5)for(let i=0;i<5;i++)mount(i);
  const c=C,cam=camera(t),u=Math.min(h,w*1.24);
  // No billboard has a time-dependent position or scale. Even the contact
  // reflections and snow on the awnings inherit this one world transform.
  c.save();c.translate(w*.5,h*.5);c.rotate(cam.bank);c.scale(cam.z,cam.z);c.translate(-cam.x,-cam.y);
  c.drawImage(lane,0,0,1440,810);
  for(const [x,y,r] of [[389,234,101],[1398,246,161],[563,348,78],[982,335,75],[912,371,68],[682,378,23]]){
   if(Math.abs(x-cam.x)>cam.rx+r)continue;
   glow(c,x===563||x===912?red:gold,x,y,r,.33+.09*sin(x+4.9*t));
   glow(c,gold,x,y,r*1.13,cam.swing*.172,.032)
  }
  cityRide.focus=null;
  for(let i=4;i>=0;i--){
   const [X,B,S,,lean]=places[i],s=i%2?1:-1;
   if(Math.abs(X-cam.x)>cam.rx+S*.642)continue;
   const {box,free,x,y,W,H}=prints.get(i);
   const width=S*box.width/box.height,top=B-S;
   c.save();c.translate(X,top);c.transform(1,lean,0,1,0,0);
   const on=smooth(cues[i]-.222,cues[i]-.003,t);
   const power=on*(1-(i<4?smooth(cues[i+1]-.395,cues[i+1]-.052,t):0));
   if(power>0){
    c.globalAlpha=power;c.drawImage(box,-width*.5,0,width,S);c.globalAlpha=1
   }
   if(!free&&B<cam.y+cam.ry+7){
    for(let j=0;j<6;j++){
     const a=.087*sin(7*t+4*j);
     glow(c,gold,width*(a+.061*cos(j)),S*(1.016+.043*j),width*.385,.19+.094*cos(t*6+j),.043)
    }
   }
   const front=(y+H*.5)*S/box.height;
   glow(c,i===2?mist:haze,0,front,.566*width,power*(.098+.067*cos(t*3.3+i)),.724);
   if(free){
    // Low winter sunlight picks out the top and left side of the brass.
    glow(c,i===2?ice:gold,-width*.329,S*.045,.291*width,.43*power,.067)
   }
   if(i===3&&power>0){
    for(let j=0;j<8;j++){
     const q=(t*.846+j*.153)%1;
     glow(c,ice,width*(.146*sin(j*7.82)+.033*sin(q*5+j)),S*(.553-.19*q),S*(.041+.12*q),.075*sin(pi*q)*power,1.46)
    }
   }
   if(i===3||i===4){
    for(const k of [-1,1])glow(c,gold,k*width*(i===3?.405:.357),S*(i===3?.39:.197),S*.154,.262+.095*sin(t*4.4))
   }
   c.restore();
   if(cam.index===i){
    const cx=width*((x+W*.5)/box.width-.5);
    const dx=X-cam.x+cx,dy=top+S*(y+H*.5)/box.height+cx*lean-cam.y;
    cityRide.focus={id:i+19,x:w*.5+cam.z*(dx*cos(cam.bank)-dy*sin(cam.bank)),
     y:h*.5+cam.z*(dx*sin(cam.bank)+dy*cos(cam.bank)),w:width*W*cam.z/box.width,h:S*H*cam.z/box.height,side:s}
   }
  }
  c.restore();
  // Foreground snow travels across the lens as the camera sweeps.
  c.save();c.fillStyle='#e0f0ff';
  for(let j=0;j<92;j++){
   const [a,b,r,p]=sparkles[j];
   const X=w*((a+4-cam.x*(.0004+.0019*r)+.035*sin(t*2+j))%1);
   const Y=h*((b+t*(.138+.143*p)-cam.y*.00028)%1);
   if(j%7===0)glow(c,ice,X,Y,u*(.009+.018*r),.215);
   else {c.globalAlpha=.21+.49*p;c.beginPath();c.arc(X,Y,Math.max(.5,u*(.0009+.0019*r)),0,TAU);c.fill()}
  }
  c.globalAlpha=1;
  const shade=c.createLinearGradient(0,h*.489,0,h);
  shade.addColorStop(0,'#020d1800');shade.addColorStop(.6,'#0107116b');shade.addColorStop(1,'#010711ba');
  c.fillStyle=shade;c.fillRect(0,h*.489,w,h*.511);c.restore()
 }
 return {render,board,warm}
})();
function cityRide(t){avenue.render(t)}


 function beach(t){
  const c=C,unit=Math.min(h,w*1.085);
  const p=smooth(20.31,25.36,t);
  const L=coast.naturalWidth,B=coast.naturalHeight,scale=Math.max(w/L,h/B)*(1.14-.106*p);
  const x0=(w-L*scale)*(.31+.125*p),y0=(h-B*scale)*.5;
  c.drawImage(coast,x0,y0,L*scale,B*scale);
  c.save();c.globalCompositeOperation='screen';
  for(let j=0;j<89;j++){
   const [a,b,q,r]=sparkles[j];
   const X=x0+L*scale*(.211+(a-.5)*(.165+b*.21)),Y=y0+B*scale*(.511+.397*b)+unit*.024*sin(q*6.29+t*1.31);
   glow(c,gold,X,Y,unit*(.013+.044*q),Math.max(0,sin(t*3.4+b*41))*.43,.113)
  }
  c.restore();
  glow(c,haze,w*(.69+.13*p),h*.31,h*.887,.28);
  const j=idx(times,t);
  const len=times[j+1]-times[j],f=clamp((t-times[j])/len);
  const target=Math.min(j,28);
  for(let k=Math.max(24,target-2);k<=Math.min(28,target+1);k++){
   const left=k%2===0?-1:1;
   const move=ease((t-times[k]+.19)/.19);
   if(move===0)continue;
   const back=smooth(times[k+1]-.19,times[k+1]+.165,t);
   const back2=smooth(times[k+2]-.16,times[k+2]+.085,t);
   const sign=k===26?0:left*mix(.35,1,smooth(1.04,1.36,w/h));
   const x=w*.5+unit*(sign*(.164+1.29*(1-move))+left*back*.377);
   const y=h*.436+unit*((k===26?-1.1:0)*(1-move)+back*.071+.019*sin(t*1.3+k));
   const angle=sign*.068+left*(.24*(1-move)+back*.177)+.023*cos(t*1.7);
   const W=unit*(.717+.066*smooth(times[k],times[k+1],t)-.205*back);
   pic(k,x,y,W,angle,.646*unit,(1-.216*back)*(1-back2))
  }
  for(let i=0;i<90;i++){
   const [a,b,d,r]=sparkles[i],px=w*((a+.046*t*d)%1),py=h*(.57+.4*b);
   glow(c,gold,px,py,unit*(.002+r*.027),.43+.38*cos(t*3+41*d),.5)
  }
  matteShade(t,.93)
 }
 function coffee(t){
  const c=C,unit=Math.min(h,w*1.07);
  const [x,y,span,r]=step(t,[[25.36,w/h<1.32?561:338,0,1220,.049],[25.85,w/h<1.32?580:396,-25,1130,.036],[26.14,1212,99,903,-.098],[26.395,1212,89,913,-.076],[26.65,2128,56,998,.062],[26.92,2128,57,888,.023],[27.18,2448,802,808,-.022],[27.46,2450,806,833,-.061],[27.74,2500,806,361,-.044]]);
  const z=unit/span;
  c.save();c.translate(w*.5,h*.449);c.rotate(r);c.scale(z,z);c.translate(-x,-y);
  woodBase();prop(art[1],-152,-46,691,.15);pic(29,586,-84,862,-.111,735);
  prop(art[3],1797,32,1527,-.024);
  pic(30,1247,102,638,.128,652);pic(31,2141,45,565,.032,709);
  prop(art[2],2689,-28,146,.211);pic(32,2445,792,706,.078,620);
  prop(trims[0],308,304,361,-.186);prop(trims[1],382,286,132,.15);
  prop(trims[4],1497,-246,179,.325);
  prop(trims[3],1905,493,182,.38);
  for(let i=0;i<4;i++){
   c.beginPath();c.lineWidth=6;c.strokeStyle='#fffcf660';
   for(let k=0;k<=46;k++){const n=k/46;c.lineTo(-146+cos(9*n+t*3+i)*31+35*(i-1.5),-150-287*n)}
   c.stroke()
  }
  c.restore();matteShade(t,.93);
 }
 function flurryTransition(t){
  const f=smooth(29.38,30.16,t)*(1-smooth(30.16,30.69,t));
  if(!f)return;
  const c=C;c.save();
  for(let i=0;i<dust.length;i++){
   const [a,b,s,r]=dust[i],q=t-29.33;
   const xx=((a+q*(.53+s*.74))%1)*w,yy=h*((b+.51*q*r)%1);
   const size=(.002+.025*s**4)*Math.min(h,w*1.32)*(.6+f*.42);
   c.globalAlpha=clamp(f*(.34+.64*r))*(1-.76*smooth(30.043,30.306,t)*bell(xx,.54*w,.181*w)*bell(yy,.395*h,.205*h));c.translate(xx,yy);c.rotate(-.47+r*.88);
   if(i%8===0){
    c.lineWidth=Math.max(.9,size*.091);c.strokeStyle='#f2f8ff';c.beginPath();
    for(let k=0;k<6;k++){
     c.rotate(pi/3);c.moveTo(0,0);c.lineTo(size,0);
     for(let u of [-1,1]){c.moveTo(size*.5,0);c.lineTo(size*.75,u*size*.23)}
    }c.stroke()
   }else{c.fillStyle='#edf7ff';c.beginPath();c.ellipse(0,0,size,size*.65,0,0,TAU);c.fill()}
   c.setTransform(dpr,0,0,dpr,0,0)
  }
  c.restore();glow(c,ice,w*.47,h*.41,h*1.36,.41*f)
 }
// Pen strokes grow one at a time. Only the most recent word gets a live highlight.
 function scribe(t,line,start,end,x,y,em,theme='cream',slant=-.08,delay=.062,under=false,curve=0){
  if(t<start-.023||t>=end||em<2)return;
  const c=C,chars=[...line],len=chars.length;
  const at=i=>start+(typeof delay==='number'?i*delay:delay[i]||0);
  const dark=['ink','red','rain'].includes(theme),neon=['cyan','rose'].includes(theme);
  const hue={ink:'#183753',red:'#ae332c',rain:'#1b6388',cyan:'#affbff',rose:'#ffd8e6',cream:'#fff7dc',gold:'#ffe194'}[theme];
  const accent={ink:'#fff8d5',red:'#ffebad',rain:'#f8f5cf',cyan:'#20c8f7',rose:'#ff2971',cream:'#ffcb78',gold:'#ff9a38'}[theme];
  const space=em*1.024,span=space*len,fade=1-smooth(end-Math.min((end-start)*.215,.149),end,t);
  const u=smooth(start,start+.214,t);
  c.save();c.translate(x,y+(1-u)*em*.21-em*.066*(t-start));c.rotate(slant+.045*(1-u));
  c.textBaseline='middle';c.textAlign='center';c.lineJoin='round';c.font=em+'px STXingkai,STKaiti,KaiTi,"Songti SC",serif';
  const bg=c.createRadialGradient(0,0,0,0,0,1);
  bg.addColorStop(0,dark?'#fff7debd':'#011226cb');bg.addColorStop(.55,dark?'#fff4d775':'#02122588');bg.addColorStop(1,dark?'#ffefd900':'#01081200');
  c.save();c.globalAlpha=(dark?.7:.55)*fade*u;c.scale(span*.77+em*.52,em*1.25);c.fillStyle=bg;c.fillRect(-1,-1,2,2);c.restore();
  for(let i=0;i<len;i++){
   const m=at(i),dt=t-m,p=smooth(-.026,.109,dt);if(p<.001)continue;
   const amp=1+.125*bell(dt,.105,.059),dy=(i-(len-1)*.5)/Math.max(.5,(len-1)*.5);
   const tX=(i-(len-1)*.5)*space;
   c.save();c.translate(tX,em*((1-p)*.273+curve*dy*dy));c.rotate(.146*(1-p)+curve*dy*.5+.023*sin(i*18.5));c.scale(amp,amp);
   c.globalAlpha=fade*p;c.shadowBlur=em*.18;c.shadowColor=dark?'#fff9ee':'#010718';c.lineWidth=em*(neon?.036:.027);
   c.strokeStyle=dark?'#fff7deba':'#160e2059';c.strokeText(chars[i],0,0);
   c.fillStyle=theme==='rain'?['#d04639','#1674a2','#518e5f'][i%3]:hue;
   c.shadowBlur=em*(neon?.31:.125);c.shadowColor=accent;
   c.fillText(chars[i],0,0);
   c.shadowColor='transparent';c.fillText(chars[i],0,0);
   c.restore();
   if(dt<.262)star(c,tX+em*(.22+dt*.8),-em*(.24+dt*.66),em*.146,t,fade*p*(1-smooth(.073,.257,dt)));
  }
  if(under){
   const a=clamp((t-at(len-1)+.037)/Math.min(.313,(end-start)*.36));
   if(a>0){
    c.save();c.globalAlpha=fade*.934;c.lineCap='round';c.lineWidth=em*.032;c.strokeStyle=theme==='ink'||theme==='red'?'#b86e2a':accent;
    const pt=p=>[(p-.484)*span*1.09,em*(.65-.081*sin(3.8*p)+.066*cos(2.5*p))];
    c.beginPath();for(let j=0;j<=35;j++)c.lineTo(...pt(j/35*a));c.stroke();
    c.globalAlpha=.69*fade;c.beginPath();c.moveTo(-span*.315,.71*em);c.quadraticCurveTo(span*.061,.51*em,span*.324*a,.69*em);c.stroke();c.restore();
    const [sx,sy]=pt(a);star(c,sx,sy,.183*em,t,fade)
   }
  }
  c.restore()
 }
 function kinetic(t){
  const S=Math.min(h,w*1.085),c=C,sm=w/h<1.13,unit=Math.min(w,h);
  const sx=s=>w*(.5+s*.313),fy=sm?.728:.475;
  const f=Math.min(S*.072,w*.091);
  const safeBottom=offline?h*.832:Math.min(h*.824,h-$('dock').offsetHeight-f*.79);
  const lower=sm?Math.min(safeBottom,h*.714):safeBottom;
  const base=sm?unit*.099:S*.075;
  const write=(q,a,b,x,y,scale=1,theme='cream',tilt=-.09,d=.058,under=false,curve=0)=>scribe(t,q,a,b,x,y,scale*base,theme,tilt,d,under,curve);
  if(t<4.88){
   const p=albumShot.pose(t),j=idx(times,t),r=p.a;
   const dx=cos(t*3)*.017*w;
   if(t<1.08){
    const x=sm?w*.43:w*.151-.017*w*smooth(.104,.788,t);
    write('我傻傻',.108,1.039,x,sm?lower-.107*unit:h*.436,.822,'cream',-.116,[0,.116,.235]);
    write('等待',.588,1.049,x+.046*w,sm?lower:h*.535,1.15,'gold',-.088,.158,true)
   }else if(t<2.52){
    const x=sm?w*.508:w*.837+dx;
    write('傻傻等',1.08,2.389,x-.037*w,sm?lower-.104*unit:h*.436,.736,'cream',-.084,.149);
    write('春暖花开',1.59,2.413,x,sm?lower+.015*unit:h*.534,sm?1.06:.926,'gold',-.146,.155,true,.083)
   }else if(t<3.8){
    for(let i=2;i<=5;i++){
     const q=times[i],v=times[i+1],z=ease((t-q+.073)/.083)-1+ease((t-v+.108)/.13);
     write(['等终','等于','等明','等白'][i-2],q-.035,v-.003,(sm?.5:.186)*w-z*.189*w,sm?lower:h*(.694-.034*(i%2)),1.17,'gold',-.14+r,.064,true)
    }
   }else{
    const move=smooth(4.363,4.753,t);
    const x=w*((sm?.5:.802)-move*.263);
    write('等爱情',3.775,4.66,x,sm?lower-unit*.094:h*.449,.819,'cream',-.065,.098);
    write('回来',4.164,4.715,x+w*.017,sm?lower:h*.549,1.193,'gold',-.11,.113,true)
   }
  }else if(t<7.55){
   if(t<6.21){
    const x=w*(sm?.5:.673)-w*.15*smooth(5.8,6.22,t);
    write('青春',5.023,6.135,x-unit*.095,lower-.048*unit,.832,'cream',-.091,.104);
    write('属于表白',5.369,6.194,x+unit*.046,lower+unit*.012,.966,'gold',-.135,.102,true)
   }else{
    const y=sm?lower:h*(.614-.31*smooth(6.75,7.175,t));
    const x=sm?w*.5:w*.811;
    write('阳光',6.316,7.059,x-unit*.079,y-.081*unit,1.158,'gold',-.124,.121);
    write('窗台',6.824,7.482,x+unit*.041,y,.995,'cream',-.162,.141,true)
   }
  }else if(t<10.14){
   const [xx,yy,z,r]=cam(Math.min(t,9.64));
   for(let i=9;i<=14;i++){
    const q=times[i],until=i<14?times[i+1]+.018:10.072;
    if(t<q-.062||t>=until)continue;
    const [ax,ay]=pt(i),dx=(ax-xx)+(ay-yy)*.018,dy=(ay-yy)*.975;
    const x=w*.5+z*(dx*cos(r)-dy*sin(r)),y=h*(phone?.455:.449)+z*(dx*sin(r)+dy*cos(r));
    const leave=i===14?smooth(9.354,9.734,t):0;
    const tx=sm?mix(x,w*.5,leave):mix(x-z*282,w*.183,leave);
    const ty=sm?mix(y+z*188,lower,leave):mix(y+z*(.315*130),h*.44,leave);
    const text=['而我','想我','属于','一个','拥有','你的未来'][i-9];
    write(text,q-.025,until,tx,ty,i===14&&!sm?.857:1.14,sm?'cream':'ink',r-.116,i===14?[0,.117,.241,.373]:.065,i===14)
   }
  }else if(t<12.6){
   const x=w*(sm?.4:.636)-unit*.043*smooth(10.2,11.24,t),y=h*(sm?.188:.213);
   write('纸上的',10.15,10.994,x,y,.898,'ink',-.114,.11);
   write('彩虹',10.752,11.436,sm?w*.589:w*.216,sm?y+.082*unit:h*.666,1.381,'rain',-.091,.137,true,.095);
   const ax=sm?w*.48:w*.166-.028*S*smooth(11.65,12.56,t),ay=sm?Math.min(h*.757,lower+.045*unit):h*.503;
   write('用素描',11.452,12.51,ax-unit*.041,ay-.043*unit,.794,'ink',-.089,.112);
   write('画的钟',11.989,12.531,ax+unit*.038,ay+.059*unit,1.04,'red',-.103,.125,true)
  }else if(t<15.24){
   const S=dialMap(t),y=sm?lower:h*.461;
   const x=w*(sm?.5:.125)-S.l*.138*unit;
   write('我还在',12.694,13.716,x,y-.064*unit,.811,'ink',-.078,.109);
   write('修改',13.19,13.729,x+.047*unit,y+.038*unit,1.159,'red',-.094,.101,true);
   const bx=sm?w*.5:w*.84+.056*unit*(1-S.l);
   write('回忆之中',13.78,15.069,bx,y-.041*unit,.833,'ink',-.085,.123);
   write('你的笑容',14.45,15.104,bx+.022*unit,y+.065*unit,.928,'red',-.094,.099,true)
  }else if(t<20.3){
   const v=(side,id)=>{
    if(sm)return w*(.5-side*.034);
    // As each new shop approaches, follow the gap between the two facades.
    const rail={19:[.691,.332,15.997,16.655],20:[.248,.727,17.429,17.921],
     21:[.733,.313,18.524,19.003],22:[.311,.683,19.434,19.754],23:[.646,.595,19.85,20.235]}[id];
    return w*mix(rail[0],rail[1],smooth(rail[2],rail[3],t))
   };
   const y=sm?Math.min(safeBottom,h*.855):Math.min(h*.804,safeBottom-.044*unit);
   const gate=(side,id,line,a,b,delta,size=1,space=.09,spark=false)=>{
    const color=side<0?'cyan':'rose';
    const px=clamp(v(side,id)+side*delta*.38*unit,unit*.21,w-unit*.21);
    write(line,a,b,px,y+delta*unit,size,spark?color:'cream',side*.07,space,spark)
   };
   gate(-1,19,'该怎么',15.301,16.565,-.083,.794,.124);
   gate(-1,19,'去形容',15.876,16.624,.028,1.163,.145,true);
   gate(1,20,'为思念',16.69,17.909,-.081,.856,.123);
   gate(1,20,'酝酿的痛',17.249,17.963,.021,1.034,.117,true);
   gate(-1,21,'夜空',18,18.987,-.093,1.017,.148);
   gate(-1,21,'霓虹',18.45,19.08,.03,1.342,.153,true);
   gate(1,22,'我不要的',19.128,19.758,0,.945,.103);
   gate(-1,23,'繁荣',19.736,20.236,.017,1.37,.139,true)
  }else if(t<25.31){
   const groups=[['去趟沙滩',20.37,20.775,21.538,1],['去看看夕阳',21.585,21.952,22.838,-1],['任何一个',22.875,23.277,23.931,1]];
   for(const [line,a,b,e,dir] of groups){
    const x=sm?w*.48:w*(.5+dir*.32)-dir*S*.067*smooth(a,e,t);
    const y=sm?lower:h*(.263+.022*sin(t*4));
    write('或许',a,e,x-dir*S*.053,y-.08*unit,1.12,sm?'cream':'ink',-.101,.122);
    write(line,b,e,x,y+.029*unit,.839,sm?'gold':'red',-.089,.096,true,.061)
   }
   const x=sm?w*.463:w*.179;
   write('可以想心事',23.927,25.186,x,sm?lower-unit*.09:h*.191,.827,sm?'cream':'ink',-.094,.124);
   write('的地方',24.644,25.227,x+S*.07,sm?lower:h*.318,1.015,sm?'gold':'red',-.145,.106,true)
  }else if(t<27.727){
   const a=sm?w*.5:w*(.536-.32*smooth(25.778,26.167,t));
   write('情绪',25.375,26.479,a-S*.091,sm?lower-S*.084:h*.664,1.139,'cream',-.095,.158);
   write('在咖啡馆',25.829,26.555,a+S*.054,sm?lower:h*.745,.888,'gold',-.139,.111,true);
   write('被调成',26.654,27.508,sm?w*.375:w*.153,sm?lower-S*.091:h*.439,.804,'cream',-.093,.109);
   write('一篇文章',27.074,27.668,sm?w*.532:w*.153,sm?lower:h*.548,1.034,'gold',-.144,.082,true)
  }else if(t<30.27){
   for(const [txt,a,b,dir] of [['彻底',27.74,28.07,-1],['爱上你',28.04,28.56,1],['如诗一般',28.587,29.139,-1],['透明的',29.104,29.645,1],['泪光',29.612,30.113,-1]]){
    write(txt,a,b,(sm?.5:.5+dir*.303)*w,sm?lower:h*(.63+.059*(t-a)),txt.length===2?1.39:.979,dir===-1?'cream':'gold',-.149,.068)
   }
  }else{
   const x=w*(sm?.458:hero===cameo?.185:.156),y=sm?h*clamp(.214-.115*w/h,.153,.192):h*.45;
   const textUnit=sm?Math.min(unit,h*.524):unit;
   const v=sm?.96*textUnit/unit:1;
   const duet=(a,b,l,r,times,beats,side)=>{
    const z=sm?x:side<0?x:w-x;
    write(l,a,b,z-.038*S,y-.058*textUnit,.795*v,'cream',-.073,times);
    write(r,beats[0],b,z+.044*S,y+.067*textUnit,1.178*v,'gold',-.111,beats.map(q=>q-beats[0]),true,.077)
   };
   duet(30.27,32.617,'我看着','你的脸',[0,.23,.54],[31.08,31.37,32.04],-1);
   duet(32.69,35.539,'轻刷着','和弦',[0,.33,.66],[33.67,34.12],1);
   duet(35.66,37.896,'情人节','卡片',[0,.283,.61],[36.686,37.02],-1);
   duet(37.95,39.81,'手写的','永远',[0,.31,.63],[38.91,39.23],1)
  }
 }

 function accents(t,kick,shine){
  const c=C,H=Math.min(h,w*1.112);
  if(t>1.145&&t<2.708){
   const alpha=inBand(1.155,1.687,2.236,2.705,t);
   c.save();
   for(let i=0;i<39;i++){
    const [a,b,d,r]=sparkles[i],u=(d+(t-1.134)*.341)%1;
    const x=w*(a-.184*(t-1.36))+.121*H*cos(u*6.65+i),y=h*(u*1.15-.091);
    const rad=(.006+.015*b**2)*H;
    c.save();c.globalAlpha=alpha*(.34+.66*r)*clamp(Math.abs(x-w*.5)/(.301*w),.35,1);c.translate(x,y);c.rotate(i*24+t*(2+3*a));
    c.scale(Math.max(.27,Math.abs(sin(12*b+3*t))),1);
    c.beginPath();c.moveTo(0,rad);c.bezierCurveTo(-rad*1.392,-rad*.072,-rad*.51,-rad*1.17,0,-.756*rad);
    c.bezierCurveTo(rad*.814,-rad*1.32,rad*1.2,rad*.014,0,rad);c.fillStyle=i%5?'#ffddd0':'#fff9df';if(offline&&!fastExport){c.shadowColor='#fcc0579a';c.shadowBlur=rad*.751}c.fill();c.restore()
   }
   c.restore()
  }
  if(t>=2.45&&t<=9.45){
   const i=idx(times,t),u=clamp((t-times[i])/.286);
   if(((i>=2&&i<=5)||(i>=9&&i<=14))&&u<1){
    const side=i%2?1:-1,R=H*.313;
    const x=w*.5+side*R*(i<8?1.126:.94),y=h*.446-R*.82;
    star(c,x,y,H*(.035+.018*cos(pi*u)),t,.91*(1-u));
    for(let k=0;k<7;k++){
     const a=k*2.48+u*.4,r=R*(.065+.43*u)*(.495+.474*sin(k*42));
     glow(c,gold,x+r*cos(a),y+r*sin(a),H*.024*(1-u),1-u)
    }
   }
  }
  if(t>15.43&&t<20.26){
   const a=cityRide.focus;
   if(a){
    const impulse=bell(t,times[a.id]+.104,.191);
    const s=impulse*.668+.252*kick;
    glow(c,a.side===1?haze:mist,a.x,a.y-a.h*.542,a.w*1.013,.902*s,.088);
    star(c,a.x+a.w*.436,a.y-a.h*.513,H*.049,t,.997*impulse)
   }
  }
  if(t>20.302&&t<25.316){
   for(const q of [20.37,21.585,22.875]){
    const f=(t-q)/.805;if(f<0||f>1)continue;
    const side=q===21.585?-1:1;
    const x=.5*w+.392*side*H,y=.772*h;
    c.save();c.globalCompositeOperation='screen';c.translate(x,y);c.scale(1,.202);
    for(let i=0;i<3;i++){
     const v=clamp(f-i*.125);if(v<.01)continue;
     c.globalAlpha=.831*(1-v);c.strokeStyle='#ffdaa4';c.lineWidth=(1-v)*3+.5;
     c.beginPath();c.arc(0,0,H*(1-(1-v)**2)*.41,0,TAU);c.stroke()
    }
    c.restore();glow(c,gold,x,y,H*.58,(1-f)*.53,.111)
   }
  }
  if(t>30.136){
   const vis=inBand(30.174,30.54,38.83,39.561,t);
   const a=smooth(30.16,32.04,t);
   for(let k=0;k<4;k++){
    const start=[30.246,32.013,34.081,37.932][k],u=clamp((t-start)/1.283);
    if(u<.001||u>.999)continue;
    const b=1-(1-u)**2;
    c.save();c.translate(w*.5,h*.435);c.rotate(.12*sin(t*1.38));c.globalCompositeOperation='screen';
    const tone=k%2?gold:ice;
    for(let i=0;i<26;i++){
     const theta=(i+.2)*TAU/26+.281*b;
     const r=H*(.236+.42*b+.071*cos(i*13));
     if(Math.abs(cos(theta)*r)<.176*H && sin(theta)*r<.115*H)continue;
     if(i%5===0)star(c,cos(theta)*r,sin(theta)*r*.894,H*.023,t,.96*(1-u));
     else glow(c,tone,cos(theta)*r,sin(theta)*r*.89,H*.037*(.55+.43*sin(i*3.75)),.793*(1-u))
    }
    c.restore()
   }
   const wave=inBand(32.718,33.499,34.16,35.566,t);
   if(wave>0){
    for(let side of [-1,1]){
     c.save();c.globalCompositeOperation='screen';
     for(let k=0;k<5;k++){
      c.lineWidth=H*(k===1?.00168:.00093);
      const g=c.createLinearGradient(w*.5+side*.182*H,0,w*.5+side*.554*H,0);
      g.addColorStop(0,'#fffad600');g.addColorStop(.442,'#fbd692');g.addColorStop(1,'#cdeafa67');c.strokeStyle=g;
      c.globalAlpha=wave*(.42-k*.073);c.beginPath();
      for(let i=0;i<=120;i++){
       const v=i/120;
       const x=w*.5+side*(H*.138+v*(w*.529-H*.138));
       const y=h*.58+H*(.055*sin(v*8-5.6*t+k*.53)+.044*cos(v*15+t*5.25+k*.46)-.235*v+.014*k);
       c.lineTo(x,y)
      }c.stroke()
     }
     c.restore()
    }
   }
  }
 }


 function play(t,kick,shine){
  if(t<4.36){albumShot.frame(t);bookAtmosphere(t)}
  else if(t<9.573)table(t);
  else if(t<15.24)flight(t);
  else if(t<20.30)cityRide(t);
  else if(t<25.305)beach(t);
  else if(t<27.72)coffee(t);
  else if(t<30.27)snowCascade(t);
  else ending(t);
  clouds(t,15.24,.698);beam(t,20.30,.734,-.455);
  beam(t,25.305,.599,.389);
  beam(t,27.72,.326,.131,'ice');
  accents(t,kick,shine);
  if(lyricsOn){if(lyricStyle===0)kinetic(t);else words(t)}
  
 }
 function warm(){
  const save=photoOffset;photoOffset=extended?8:0;
  try{foldPrint();clouds.bitmap??=plates.cloud}finally{photoOffset=save}
 }
 return {play,woodBase,warm,scribe,avenue}
})();

