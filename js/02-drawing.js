let seed=97311;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function sprite(rgb,soft=false){
 const o=document.createElement('canvas');o.width=o.height=96;const a=o.getContext('2d'),g=a.createRadialGradient(48,48,0,48,48,48);
 (soft?[[0,.85],[.16,.68],[.42,.32],[.7,.09],[1,0]]:[[0,1],[.075,1],[.135,.72],[.23,.26],[.4,.115],[.7,.032],[1,0]]).forEach(([p,v])=>g.addColorStop(p,'rgba('+rgb+','+v+')'));
 a.fillStyle=g;a.fillRect(0,0,96,96);if(!soft){a.fillStyle='#fffbe4';a.beginPath();a.arc(48,48,4,0,TAU);a.fill()}return o
}
const gold=sprite('255,188,86'),ice=sprite('178,218,255'),red=sprite('255,83,48'),haze=sprite('238,166,87',true),mist=sprite('77,160,214',true);
function glow(c,sp,x,y,r,alpha=1,ratio=1){if(alpha<=0||r<=0)return;c.globalAlpha=clamp(alpha);c.drawImage(sp,x-r,y-r*ratio,r*2,r*2*ratio);c.globalAlpha=1}
function star(c,x,y,size,t,alpha=1,tip=false){
 glow(c,gold,x,y,size*3.6,alpha*.9);
 c.save();c.translate(x,y);c.rotate(.06*sin(t));
 c.globalAlpha=alpha;c.fillStyle='#fff6cf';
 for(let j=0;j<2;j++){
  c.beginPath();const r=size*(j?.53:1),s=r*(tip?.17:.085);
  c.moveTo(0,-r*1.32);c.quadraticCurveTo(s*.45,-s*.3,r,0);c.quadraticCurveTo(s*.3,s*.45,0,r*1.32);
  c.quadraticCurveTo(-s*.5,s*.3,-r,0);c.quadraticCurveTo(-s*.3,-s*.5,0,-r*1.32);c.fill();c.rotate(Math.PI/4)
 }
 c.restore()
}
const dust=Array.from({length:350},(_,i)=>[rng(),rng(),rng(),rng(),i%13]),
 tree=[],cards=[];
for(let i=0;i<2080;i++){
 const ribbon=i<630,u=ribbon?.024+i/660:Math.sqrt(rng())*.985,angle=ribbon?u*TAU*4.32-1.6+(rng()-.5)*.08:rng()*TAU;
 const rad=ribbon?1.055+rng()*.04:Math.sqrt(rng())*(.87+.15*cos(26*u)+.13*rng());
 const kind=rng(),s=rng();
 tree.push([u,rad,cos(angle),sin(angle),s,s**4*(ribbon?8:9)+1.7+(ribbon?2:0),ribbon?gold:kind<.23?ice:kind>.966?red:gold,ribbon,i%97===0])
}
let ix=0;[3,5,7,9,11].forEach((count,k)=>{
 for(let j=0;j<count;j++)cards.push({q:.205+.173*k+.013*sin(j*3+k*4),a:j/count*TAU+k*2.28,rot:(rng()-.5)*.48,id:ix++,size:.123+.011*k})
});
let w,h,dpr,sky,phone,land,base,topY,stageH,mid,edgeMask=makeEdges(hero);
let goingHome=null,lastImage=null,renderBox=null,exporting=false;
// Frame timing changes the preview backing store only. The audio clock and exported frames stay exact.
const playbackBudget=(()=>{
 let limit=720000,slow=false,frames=0,over=0,elapsed=0,last=0;
 function tick(ms){
  const dt=ms-last;last=ms;
  if(offline||exporting||goingHome||document.hidden||finder.open||started&&(song.paused||preview.visible)||dt>155||dt<2){
   frames=over=elapsed=0;return
  }
  ++frames;elapsed+=dt;if(dt>30.5)++over;
  if(elapsed<730||frames<7)return;
  if(!started&&flowPreview&&over>frames*.24)slow=true;
  if((over>frames*.30||elapsed/frames>27)&&limit>460000&&screenCanvas.width*screenCanvas.height>491000){
   limit=Math.max(460000,Math.round(Math.min(limit,screenCanvas.width*screenCanvas.height)*(elapsed/frames>34?.69:.82)));
   const target=Math.min(devicePixelRatio||1,1.65,Math.sqrt(limit/(w*h)),1792/w);
   if(target<dpr-.028){
    dpr=target;screenCanvas.width=Math.round(w*dpr);screenCanvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    lastUi=-4
   }
  }
  frames=over=elapsed=0
 }
 return {tick,get interval(){return slow?30:13},reset(){slow=false;limit=flowPreview?720000:1470000;last=frames=over=elapsed=0},get pixels(){return limit}}
})();
// Smooth lighting masks depend on the viewport, not on the playback time.
// Composite the static parts once and keep moving glints above them.
const previewLight=(()=>{
 const layers=new Map();
 return function(id,paint,live=false){
  if((offline&&!fastExport)||live){paint(C);return}
  let layer=layers.get(id);
  if(!layer||layer.w!==w||layer.h!==h){
   const canvas=document.createElement('canvas'),z=416/Math.max(w,h);
   canvas.width=Math.max(1,Math.round(w*z));canvas.height=Math.max(1,Math.round(h*z));
   const c=canvas.getContext('2d');
   c.scale(canvas.width/w,canvas.height/h);paint(c);
   layer={w,h,canvas};layers.set(id,layer)
  }
  C.drawImage(layer.canvas,0,0,w,h)
 }
})();
function resize(){
 w=renderBox?.width??innerWidth;h=renderBox?.height??innerHeight;phone=(w<=740||w/h<=.8)&&w<h;land=h<=560&&w>h;
 dpr=renderBox?1:Math.min(devicePixelRatio||1,1.65,Math.sqrt(playbackBudget.pixels/(w*h)),1792/w);screenCanvas.width=Math.round(w*dpr);screenCanvas.height=Math.round(h*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 seed=675412; base=offline?h*.875:h-$('dock').offsetHeight+5;
 topY=phone?Math.max(87,h*.14):Math.max(land?51:85,h*.152);
 stageH=Math.min(base-topY,w*1.1);mid=(base+topY)*.5;
 sky=document.createElement('canvas');sky.width=screenCanvas.width;sky.height=screenCanvas.height;
 const c=sky.getContext('2d');c.scale(dpr,dpr);
 const bg=c.createLinearGradient(0,0,0,h);
 ['#040a16','#081827','#0c2434','#06131f','#030812'].forEach((v,i)=>bg.addColorStop(i/4,v));c.fillStyle=bg;c.fillRect(0,0,w,h);
 const landscape=plates.pinePhoto,scale=Math.max(w/landscape.naturalWidth,h/landscape.naturalHeight);
 const Lw=landscape.naturalWidth*scale,Lh=landscape.naturalHeight*scale;
 c.save();c.globalAlpha=.66;c.drawImage(landscape,(w-Lw)*.53,(h-Lh)*.53,Lw,Lh);
 const shadows=c.createLinearGradient(0,0,phone?0:w,phone?h:0);
 shadows.addColorStop(0,'#061324d9');shadows.addColorStop(.32,'#07162798');shadows.addColorStop(.73,'#06152624');shadows.addColorStop(1,'#02091778');
 c.globalAlpha=1;c.fillStyle=shadows;c.fillRect(0,0,w,h);
 const floor=c.createLinearGradient(0,base-h*.09,0,h);
 floor.addColorStop(0,'#07172700');floor.addColorStop(1,'#02091ce8');c.fillStyle=floor;c.fillRect(0,0,w,h);c.restore();
 c.globalCompositeOperation='lighter';glow(c,mist,.61*w,.35*h,w*.56,.17,.65);glow(c,haze,.83*w,.53*h,h*.46,.08);
 for(let j=0;j<16;j++){let x=rng()*w;glow(c,mist,x,h*(.68-.41*x/w+.07*rng()),h*(.13+rng()*.23),.025,.5)}
 for(let j=0;j<Math.floor(w*h/3200);j++){let x=rng()*w,y=rng()*base,s=rng();c.globalAlpha=.08+.49*s;c.fillStyle=j%3?'#cee4f6':'#ffdb90';c.fillRect(x,y,s*1.25,s*1.25)}
 c.globalAlpha=1;
 for(let j=0;j<65;j++){const x=rng()*w,y=rng()*base;glow(c,rng()>.6?gold:ice,x,y,3+12*rng(),.2+rng()*.48)}
 for(let j=0;j<22;j++)star(c,rng()*w,rng()*base,1+rng()*5,j,.35+rng()*.52);
 for(let j=0;j<335;j++){
  const x=rng()*w,y=base+(.5-rng())*(.035*h+(x/w)**2*h*.19);
  glow(c,j%7?ice:gold,x,y,1+3*rng(),rng()*.55, .72)
 }
 lastUi=-5
}
window.addEventListener('resize',()=>{if(!exporting)resize()});resize();
function makeEdges(pic){
 const o=document.createElement('canvas');const a=o.getContext('2d',{willReadFrequently:true});
 const nw=o.width=Math.max(2,Math.round(220*pic.width/Math.max(pic.width,pic.height))),nh=o.height=Math.max(2,Math.round(220*pic.height/Math.max(pic.width,pic.height)));
 a.drawImage(pic,0,0,nw,nh);const data=a.getImageData(0,0,nw,nh).data;
 const edge=[];
 for(let y=0;y<nh;y++)for(let x=0;x<nw;x++){
  const i=(x+y*nw)*4+3;
  if(data[i]>120&&(x===0||y===0||x===nw-1||y===nh-1||[i-4,i+4,i-4*nw,i+4*nw].some(p=>data[p]<120)))edge.push([x/nw,y/nh,rng(),rng()])
 }
 return edge
}
// Measure in the local plane of the prop, before camera and paper transforms.
// Canvas imports already include any intentional edits from the crop tool.
function printFit(pic,maxW,maxH){
 const iw=pic.naturalWidth||pic.width,ih=pic.naturalHeight||pic.height;
 const k=Math.max(0,Math.min(maxW/iw,maxH/ih));
 return {w:iw*k,h:ih*k}
}
function drawPrintFit(c,pic,x,y,W,H,mat='#f8eedc'){
 const box=printFit(pic,W,H);
 const left=x+(W-box.w)*.5,top=y+(H-box.h)*.5;
 if(mat!==null&&(box.w<W-.01||box.h<H-.01)){
  c.save();c.fillStyle=mat;c.fillRect(x,y,W,H);c.restore()
 }
 if(box.w>0&&box.h>0)c.drawImage(pic,left,top,box.w,box.h);
 return {x:left,y:top,...box}
}
// All tree poses, hits, pins and transitions use the same outside dimensions.
function paperBorder(ratio){return Math.min(.036,.065/ratio)}
function paperHeight(ratio){
 const rim=paperBorder(ratio);
 return (1-2*rim)/ratio+3.45*rim
}
function paper(pic,x,y,width,angle,opacity,detail=false,foreshorten=1){
 if(opacity<=.01)return;
 const c=ctx;c.save();c.translate(x,y);c.rotate(angle);c.scale(foreshorten,1);
 const border=width*paperBorder(pic.width/pic.height),iw=width-border*2,ih=iw*pic.height/pic.width,ht=ih+border*3.45;
 c.globalAlpha=clamp(opacity);c.fillStyle='#fff1d5';
 if(detail&&(!offline||fastExport)){
  c.fillStyle='#160f103b';c.fillRect(-width*.503,-ht*.482,width*1.01,ht*1.016);
  c.fillStyle='#fff1d5'
 }
 if(detail&&offline&&!fastExport){c.shadowBlur=25;c.shadowColor='#0109109c';c.shadowOffsetY=10}
 c.fillRect(-width/2,-ht/2,width,ht);
 c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;
 c.drawImage(pic,-iw/2,-ht/2+border,iw,ih);
 c.restore()
}
// Only the wide, stationary pools of light are cached. The branches, ribbon,
// photos, highlights and falling snow keep their own depth and animation.
function treeLight(c,x,y,H,alpha,shine,flat){
 if(!flat||(offline&&!fastExport)){
  paint(c,x,y,H);return
 }
 if(!treeLight.surface){
  const layer=document.createElement('canvas');
  layer.width=512;layer.height=512;
  paint(layer.getContext('2d'),256,128,256);
  treeLight.surface=layer
 }
 c.drawImage(treeLight.surface,x-H,y-.5*H,2*H,2*H);
 function paint(c,x,y,H){
   glow(c,mist,x,y+H*.5,H*.97,.13*alpha);
   glow(c,haze,x,y+H*.64,H*.61,(.15+.09*shine)*alpha,1.22);
   glow(c,haze,x,y+H*.985,H*.58,.34*alpha,.136);
   glow(c,gold,x,y+H*.985,H*.8,.38*alpha,.036);
 }
}
function drawTree(x,y,H,t,angle,alpha,kick,shine,scatter,noCards=false){
 if(alpha<.005)return;
 const c=ctx,scale=H/550,ca=cos(angle),sa=sin(angle),fl=.35+.025*kick;
 treeLight(c,x,y,H,alpha,shine,noCards&&alpha===.74&&shine===.58);
 c.save();c.globalCompositeOperation='lighter';
 for(let pass=0;pass<2;pass++){
  for(let i=0;i<tree.length;i+=offline&&!fastExport?1:i<630?2:6){
   const [u,rad,a,b,s,r,sp,ribbon,twinkle]=tree[i];
   const dz=rad*(b*ca+a*sa),depth=dz>0;
   if(depth!==!!pass)continue;
   const v=u*fl*(1+scatter*3.5*(s+.15)),dx=(a*ca-b*sa)*rad*v;
   const z=1/(1-.32*v*dz),px=x+H*dx*z,py=y+H*(u+.024+dz*v*.132+scatter*(s-.5)*2.6);
   if(px<-40||py<-40||px>w+40||py>h+40)continue;
   const blink=.75+.25*sin(t*(2+s*3)+i*51);
   const a1=alpha*(offline&&!fastExport?1:1.35)*(.54+.44*dz)*(.38+.62*blink)*(ribbon?1.06:.86)*(.76+.33*shine+.19*kick);
   const size=scale*(offline&&!fastExport?1:1.12)*(r*(.76+.42*blink)+kick*1.5)*z;
   if(twinkle&&depth&&s>.35)star(c,px,py,size*1.15,t,clamp(a1));
   else if(size<3.2){c.globalAlpha=clamp(a1*.9);c.fillStyle=sp===ice?'#bedcfe':'#ffe39a';c.fillRect(px,py,size*.5,size*.5)}
   else glow(c,sp,px,py,size*1.68,a1);
  }
  c.globalAlpha=1;
  if(pass&&!noCards){
   const list=[];
   for(const card of cards){
    const z=cos(card.a+angle),q=card.q,dx=sin(card.a+angle);
    if(z<-.18)continue;
    const rx=x+H*(.395*q*dx)*(1+scatter*(1+card.id%4)),ry=y+H*(q+.05*z*q+scatter*(cos(card.id)*2));
    list.push({...card,x:rx,y:ry,z});
   }
   c.globalCompositeOperation='source-over';
   for(const p of list.sort((a,b)=>a.z-b.z)){
    const pic=album[album===examples&&$('order').value==='seq'?p.id%album.length:plan[p.id]],size=H*p.size*(.82+.2*p.z)*Math.min(1,1.01*pic.width/pic.height);
    paper(pic,p.x,p.y,size,p.rot+.06*sin(t+p.id)+scatter*p.z,alpha*smooth(-.18,.4,p.z)*.98,false,.69+.31*p.z)
   }
   c.globalCompositeOperation='lighter'
  }
 }
 c.restore();
 glow(c,haze,x,y,H*.203,.42*alpha);
 star(c,x,y,H*(.064+.009*sin(t*2.25)+kick*.015),t,alpha,true);
 glow(c,gold,x,y,H*.28,alpha*.84,.024)
}
function veil(a){ctx.fillStyle='rgba(2,9,18,'+clamp(a)+')';ctx.fillRect(0,0,w,h)}
function ripple(x,y,H,elapsed){
 if(elapsed<0||elapsed>1.8)return;
 const c=ctx,u=elapsed/1.8,progress=1-(1-u)**3;
 c.save();c.globalCompositeOperation='lighter';glow(c,haze,x,y,H*(.16+.52*progress),.86*(1-u)**3);
 for(let i=0;i<3;i++){
  const r=H*(progress*.96-.037*i);if(r<0)continue;
  c.beginPath();
  for(let n=0;n<=144;n++){
   const a=n*TAU/144,l=r*(1+.016*sin(8*a+elapsed*3)+.01*cos(14*a-11*elapsed));
   c.lineTo(x+l*cos(a)*1.21,y+l*sin(a)*.84)
  }
  c.strokeStyle='rgba(255,221,162,'+.34*(1-u)**3+')';c.lineWidth=(i+1)*1.5;c.stroke()
 }
 c.restore()
}
const C=ctx, pi=Math.PI, ease=v=>1-(1-clamp(v))**3, bell=(x,m,s)=>Math.exp(-((x-m)**2)/(s*s));
const sparkles=Array.from({length:158},()=>[rng(),rng(),rng(),rng()]);
const img=i=>album[plan[(i+photoOffset+plan.length)%plan.length]];
function matte(x,y,r,col,a){glow(C,col,x,y,r,a)}
function fall(t,front,accel=0){
 C.save();
 for(let j=0;j<dust.length;j+=offline&&!fastExport?1:3){
  const [x,y,z,r,k]=dust[j];
  if(front!==(z>.69))continue;
  const s=(.36+.83*z),q=((y+(.025*t+.066*accel)*s)%1)-.015;
  const px=((x*w+sin(t*.58+6*r)*16+t*5*s+w)%w)-3,py=q*(h+22);
  const size=clamp(h/850,.55,1.3)*(.51+z*z*1.92);
  if(k===0)glow(C,r<.65?ice:gold,px,py,size*(r>.3?5:9),.13+r*.23);
  else {C.globalAlpha=(.38+.22*sin(3*t+r*49))*(front?.92:.78);
   C.fillStyle=k%4?'#e2f0ff':'#ffe2aa';C.beginPath();C.ellipse(px,py,size,size*(1+accel*.28),0,0,TAU);C.fill()}
 }
 C.restore()
}
function streak(t,x,y,span,life,tilt=0,light=gold){
 if(life<=0||life>=1)return;
 const c=C;c.save();c.translate(x,y);c.rotate(tilt);c.globalCompositeOperation='lighter';
 const a=sin(pi*life),start=-.58+1.18*life;
 for(let i=0;i<48;i++){
  const d=i/48,u=start-d*.27;
  const px=span*u,py=span*(.028*sin(6*u+t*1.75)+.0035*cos(i*3.9));
  glow(c,light,px,py,span*(i===0?.046:.012),a*(1-d)**2*.86)
 }
 c.restore()
}
function sheet(i,x,y,size,rot,alpha=1,pan=0,sx=1){
 if(alpha<.004||size<1)return;
 const pic=img(i),c=C;const ratio=pic.width/pic.height;
 // Let the camera move the complete print instead of enlarging its contents.
 const custom=album!==examples;
 const span=custom?size*(1+.31*pan):size;
 const fw=Math.min(span,span*ratio*1.125),fh=fw/ratio;
 const b=custom?Math.min(fw*.055,fh*.055,Math.max(span*.016,fw*.028)):clamp(fw*.028,size*.016,size*.032);
 const left=-fw*.5,top=-fh*.5;
 c.save();c.translate(x,y);c.rotate(rot);c.scale(sx,1);
 c.globalAlpha=clamp(alpha);c.fillStyle='#fff6df';c.shadowColor='#01070db8';c.shadowOffsetY=size*.026;c.shadowBlur=offline&&!fastExport?clamp(size*.046,3,45):0;
 c.fillRect(left-b,top-b,fw+b*2,fh+b*3.23);
 c.shadowBlur=0;c.shadowOffsetY=0;c.shadowColor='transparent';
 const offset=Math.max(0,pan*.5);
 if(custom)c.drawImage(pic,left,top,fw,fh);
 else c.drawImage(pic,pic.width*offset,pic.height*offset,pic.width*(1-pan),pic.height*(1-pan),left,top,fw,fh);
 c.strokeStyle='#3722064a';c.lineWidth=.9;c.strokeRect(left,top,fw,fh);
 c.restore()
}
function rainbow(t,x,y,R,a){
 if(a<.01)return;
 const c=C;c.save();c.translate(x,y);c.rotate(-.15);
 const p=smooth(10,10.84,t);
 c.lineCap='round';c.globalCompositeOperation='lighter';
 ['#ff976a','#ffd573','#f6f2ae','#88dace','#84b9fb','#ae8bde'].forEach((color,k)=>{
  c.beginPath();c.strokeStyle=color;c.globalAlpha=.35*a;c.lineWidth=R*.011;
  c.arc(0,0,R*(1-k*.015),pi*.99,pi*.99+pi*p);c.stroke()
 });
 for(let j=0;j<75;j++){
  const u=pi*(1+j/75),r=R*(.933+.08*sin(j*941)); if(j/75>p)break;
  glow(c,j%2?gold:ice,cos(u)*r,sin(u)*r,R*.022,(.52+.47*sin(t*4+j*7))*a)
 }
 c.restore()
}
function dial(t,x,y,R,a){
 if(a<=0)return;
 const c=C;c.save();c.translate(x,y);c.globalAlpha=.6*a;c.strokeStyle='#fbd995';c.lineWidth=1.2;
 c.rotate(.25*(t-11.45));c.beginPath();c.arc(0,0,R,0,TAU);c.stroke();
 for(let k=0;k<60;k++){c.rotate(pi/30);c.lineWidth=k%5?1:2.5;c.beginPath();c.moveTo(0,-R*.97);c.lineTo(0,-R*(k%5?.94:.87));c.stroke()}
 c.rotate((t-11.22)*1.35);c.lineWidth=3;c.beginPath();c.moveTo(0,R*.12);c.lineTo(0,-R*.85);c.stroke();c.rotate(1.67);c.beginPath();c.moveTo(0,0);c.lineTo(0,-R*.61);c.stroke();c.restore()
}
const arrivals=times.map((time,i)=>i>=24&&i<=26?time-.14:time);
