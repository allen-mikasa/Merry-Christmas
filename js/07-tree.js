// Paint individual boughs in tree space. Only needle textures are tinted, once
// per colour. Snow, ribbons, ornaments and photo paper retain their own light.
const treePaint=(()=>{
 const green='#509979',colors=[['粉色','#ff91bb'],['蓝色','#68b8ff'],['绿色',green],['红色','#fa5559'],['紫色','#bd94ff'],['黄色','#ffcf54']];
 const panel=$('treePalette'),tool=$('paintTree'),picker=$('paintColor'),storageKey='christmas.pine.v1';
 const history=[],swatches=[],inks=new Map(),originals=new WeakMap();
 let baseColor=green,ink=green,marks={},brush=false,savePoint,stroke,rotation;
 const valid=s=>typeof s==='string'&&/^#[a-f0-9]{6}$/.test(s);
 const state=()=>JSON.stringify([baseColor,marks]);
 function restore(data){
  const [base,strokes]=JSON.parse(data);
  if(valid(base)&&strokes&&typeof strokes==='object'&&Object.keys(strokes).length<=250&&
    Object.entries(strokes).every(([key,v])=>/^(tip|[0-9]{1,3})$/.test(key)&&valid(v))){
   baseColor=base;marks=strokes
  }
 }
 if(!offline)try{const stored=localStorage.getItem(storageKey);if(stored)restore(stored)}catch{}
 function remap(image,hex){
  if(hex===green)return image;
  let cache=inks.get(hex);
  if(!cache){cache=new WeakMap();inks.set(hex,cache)}
  if(cache.has(image))return cache.get(image);
  let src=originals.get(image);
  if(!src){src=image.getContext('2d').getImageData(0,0,image.width,image.height).data;originals.set(image,src)}
  const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
  const g=canvas.getContext('2d'),pixels=g.createImageData(canvas.width,canvas.height),out=pixels.data;
  const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const lut=new Uint8ClampedArray(768);
  for(let j=0;j<256;j++){
   const exposure=Math.min(1,(j/134)**1.26),light=clamp((j-102)/153)**1.3;
   for(let k=0;k<3;k++)lut[j*3+k]=mix(rgb[k]*exposure,255,light)
  }
  for(let i=0;i<src.length;i+=4){
   if(!src[i+3])continue;
   const j=((src[i]*54+src[i+1]*183+src[i+2]*19)>>8)*3;
   out[i]=lut[j];out[i+1]=lut[j+1];out[i+2]=lut[j+2];out[i+3]=src[i+3]
  }
  g.putImageData(pixels,0,0);cache.set(image,canvas);return canvas
 }
 function clean(){
  const used=new Set([baseColor,...Object.values(marks)]);
  for(const key of inks.keys())if(!used.has(key))inks.delete(key)
 }
 function redraw(){lastUi=-4;deck.reset()}
 function refresh(){
  const swatch=brush?ink:baseColor;
  for(const [el,value] of swatches)el.setAttribute('aria-pressed',String(value===swatch));
  const custom=!swatches.some(([,value])=>value===swatch);
  $('pickColor').classList.toggle('chosen',custom);picker.value=swatch;
  $('wholeTree').setAttribute('aria-pressed',String(!brush));$('paintBrush').setAttribute('aria-pressed',String(brush));
  $('paintUndo').disabled=!history.length;
  $('paintHint').textContent=brush?'在枝叶上涂色，拖动空白处转树':'选颜色染整棵树，拖动预览各面';
  document.body.classList.toggle('brushing',brush&&!panel.hidden);
  tool.style.setProperty('--fir',baseColor);
  tool.classList.toggle('painted',Object.keys(marks).length>0);
  clean();redraw()
 }
 function record(previous){
  if(previous!==state()){history.push(previous);if(history.length>25)history.shift()}
 }
 function choose(hex){
  if(!valid(hex))return;
  ink=hex;
  if(!brush){
   const before=state();baseColor=hex;marks={};record(before)
  }
  refresh()
 }
 function finish(cancel){
  if(panel.hidden)return;
  if(cancel){restore(savePoint);deck.rotate(rotation)}
  else try{localStorage.setItem(storageKey,state())}catch{}
  stroke=null;panel.hidden=true;brush=false;history.length=0;
  document.body.classList.remove('painting');tool.setAttribute('aria-expanded','false');
  refresh();tool.focus({preventScroll:true})
 }
 function open(){
  if(started||goingHome||exporting)return;
  explore.reset();savePoint=state();rotation=deck.yaw;brush=false;ink=baseColor;history.length=0;
  screenCanvas.classList.remove('overcard');panel.hidden=false;
  document.body.classList.add('painting');tool.setAttribute('aria-expanded','true');
  refresh();$('wholeTree').focus({preventScroll:true})
 }
 for(const [label,col] of colors){
  const el=document.createElement('button');el.title=label;el.setAttribute('aria-label',label);
  el.style.setProperty('--ink-tone',col);el.onclick=()=>choose(col);
  swatches.push([el,col]);$('paintTones').insertBefore(el,$('pickColor'))
 }
 picker.onchange=()=>choose(picker.value);
 tool.onclick=open;
 $('paintBrush').onclick=()=>{brush=true;refresh()};
 $('wholeTree').onclick=()=>{brush=false;refresh()};
 $('paintUndo').onclick=()=>{if(history.length){restore(history.pop());refresh()}};
 $('paintReset').onclick=()=>{const before=state();marks={};ink=baseColor=green;record(before);refresh()};
 $('paintExit').onclick=$('mobileCancel').onclick=()=>finish(true);$('paintDone').onclick=()=>finish(false);
 for(const [id,dir] of [['turnLeft',-1],['turnRight',1]])$(id).onclick=()=>{deck.rotate(deck.yaw+dir*pi/5);redraw()};
 document.addEventListener('keydown',e=>{
  if(panel.hidden)return;
  if(e.key==='Escape'){e.preventDefault();finish(true)}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$('paintUndo').click()}
 },true);
 function dab(x,y,cam){
  const {H,x:cx,y:top}=cam,R=Math.max(13,H*.049);
  let hit=false;
  if(Math.hypot(x-cx,y-top-H*.079)<R){if(ink===baseColor)delete marks.tip;else marks.tip=ink;hit=true}
  for(const b of firCrown.branches){
   if(b.z<-.13)continue;
   const px=x-cx,py=y-top-H*b.q;
   const ex=b.rx*.92,ey=b.ry*.88;
   const u=clamp((px*ex+py*ey)/(ex*ex+ey*ey+1),.24,1);
   if(Math.hypot(px-u*ex,py-u*ey)<R){
    if(ink===baseColor)delete marks[b.id];else marks[b.id]=ink;
    hit=true
   }
  }
  if(hit)redraw();return hit
 }
 function down(e,cam){
  if(panel.hidden)return false;
  if(stroke)return true;
  screenCanvas.setPointerCapture(e.pointerId);
  const x=e.clientX,y=e.clientY,before=state();
  stroke={x,y,start:x,id:e.pointerId,yaw:deck.yaw,before,painting:brush&&dab(x,y,cam)};return true
 }
 function move(e,cam){
  if(panel.hidden)return false;
  if(!stroke||e.pointerId!==stroke.id)return true;
  const x=e.clientX,y=e.clientY;
  if(stroke.painting){
   const n=Math.max(1,Math.ceil(Math.hypot(x-stroke.x,y-stroke.y)/Math.max(10,cam.H*.04)));
   for(let i=1;i<=n;i++)dab(mix(stroke.x,x,i/n),mix(stroke.y,y,i/n),cam)
  }else{deck.rotate(stroke.yaw+(x-stroke.start)/Math.max(54,cam.H*.28));redraw()}
  stroke.x=x;stroke.y=y;return true
 }
 function up(e){
  if(panel.hidden)return false;
  if(stroke?.id===e.pointerId){record(stroke.before);stroke=null;refresh()}
  return true
 }
 tool.style.setProperty('--fir',baseColor);tool.classList.toggle('painted',Object.keys(marks).length>0);
 return {down,move,up,get open(){return !panel.hidden},get brushing(){return brush&&!panel.hidden},
  get key(){return state()},get base(){return baseColor},
  tint(image,id){return remap(image,marks[id]||baseColor)},
  shade(hex,factor){return 'rgb('+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*factor)).join(',')+')'}
 }
})();

const pineArt=plates.fir, slots=[];
[3,4,5,6,7].forEach((n,row)=>{
 for(let j=0;j<n;j++)slots.push({row,q:.235+.163*row+(j%2?.022:0),a:[.18,-.65,.63,-.44,.53][row]+j*TAU/n,j})
});
slots.sort((a,b)=>Math.min(a.j,[3,4,5,6,7][a.row]-a.j)-Math.min(b.j,[3,4,5,6,7][b.row]-b.j)||a.row-b.row);
// Needle textures come from individual boughs in the fir photograph. Each
// branch has a fixed bearing, height and reach. Nothing on the crown is a
// whole-tree billboard. Derive every projected position from the same yaw.
const firCrown=(()=>{
 let sequence=121525;
 const random=()=>((sequence=(Math.imul(sequence,1664525)+1013904223)>>>0)/4294967296);
 const rings=[];
 for(let i=0;i<13;i++){
  const q=.068+i*.069,n=5+Math.floor(10*q),start=random()*TAU;
  const ring=[];
  for(let j=0;j<n;j++){
   const a=start+TAU*(j+(random()-.5)*.34)/n;
   const length=(.032+.387*q)*(.872+.205*random());
   const ornament=i>2&&((i+j*3)%5===2)?((i+j)%2?1:2):0;
   ring.push({dx0:sin(a),z0:cos(a),q:q+(.009+.026*q)*(random()-.5),length,sag:.81+random()*.32,
    side:Math.floor(random()*5),end:Math.floor(random()*4),ornament})
  }
  rings.unshift(ring)
 }
 const branches=rings.flat();
 branches.forEach((b,i)=>b.id=i);
 let textures;
 function prepare(){
  // The photograph is measured in an 800 by 1200 reference frame.
  const atlas=(x,y,a,b,mode,mirror=false)=>{
   const z=pineArt.naturalWidth/800;
   const img=document.createElement('canvas');
   const W=img.width=Math.round(a*z),B=img.height=Math.round(b*z);
   const g=img.getContext('2d',{willReadFrequently:true});
   if(mirror){g.translate(W,0);g.scale(-1,1)}
   g.drawImage(pineArt,x*z,y*z,a*z,b*z,0,0,W,B);
   const data=g.getImageData(0,0,W,B),rgba=data.data;
   for(let j=0,k=0;j<B;j++)for(let i=0;i<W;i++,k+=4){
    const v=j/B,u=i/W,du=2*u-1;
    let opacity=1;
    if(mode===0){
     const axis=.526-.135*u;
     const d=Math.abs(v-axis)/(.563-.13*u);
     opacity=clamp((1-d)*4)*clamp(7*u)*clamp(28*(1-u))*clamp(20*v)*clamp(16*(1-v))
    }else if(mode===1){
     const dv=(v-.492-.041*du*du)*1.85;
     opacity=clamp((1-du*du-dv*dv)*3.3)*clamp(12*(1-v))*clamp(20*v)
    }else if(mode===2){
     opacity=clamp((.89-du*du-(2*v-1)**2)*11)
    }else if(mode===3){
     const r=rgba[k],m=rgba[k+1];
     opacity=clamp((r-m-3)/12)*clamp(12*v)*clamp((1-v)*10)
    }
    if(mode<2){
     const g=rgba[k+1];
     const needles=clamp((g*2+rgba[k+2]+rgba[k]-105)/145);
     const edge=mode===1?clamp(1.67-(du*du+(v-.5)*(v-.5)*4)*2.28):clamp(1.9-Math.abs(v-.49)*3.11);
     opacity*=edge+(1-edge)*needles
    }
    rgba[k+3]*=opacity
   }
   g.putImageData(data,0,0);
   return img
  };
  return {
   sides:[atlas(529,548,189,100,0),atlas(545,649,202,109,0),atlas(504,398,154,88,0),
    atlas(120,383,205,116,0,true),atlas(11,923,205,125,0,true)],
   ends:[atlas(292,528,204,104,1),atlas(284,891,243,147,1),
    atlas(247,1034,291,157,1),atlas(167,791,209,133,1)],
   tip:atlas(377,0,51,133,4),bauble:atlas(507,534,17,19,2),bow:atlas(550,789,49,55,3)
  }
 }
 function render(c,x,y,H,yaw,pitch){
  const art=textures??(textures=prepare());

  const sy=sin(yaw),cy=cos(yaw);
  for(const band of rings)for(const b of band){
   const dx=b.dx0,z=b.z0;
   b.dx=dx*cy+z*sy;b.z=z*cy-dx*sy;
   const depth=b.z*b.length;
   b.rx=H*b.dx*b.length/(1-.293*depth);
   b.ry=H*pitch*depth;
   b.ambient=.878+.109*b.z-.066*b.dx
  }
  c.save();c.translate(x,y);
  // The inner crown closes gaps between tiers. Its scalloped edge follows
  // the projected branch bases, without a static image behind the tips.
  const shade=c.createLinearGradient(-H*.28,0,H*.34,0);
  if(treePaint.base==='#509979'){
   shade.addColorStop(0,'#0d261f');shade.addColorStop(.45,'#051510');shade.addColorStop(1,'#112a20')
  }else{
   shade.addColorStop(0,treePaint.shade(treePaint.base,.21));shade.addColorStop(.45,treePaint.shade(treePaint.base,.095));shade.addColorStop(1,treePaint.shade(treePaint.base,.24))
  }
  c.fillStyle=shade;c.beginPath();c.moveTo(0,H*.068);
  for(let side=-1;side<2;side+=2){
   for(let j=0;j<rings.length;j++){
    const b=rings[side<0?rings.length-j-1:j][0],q=b.q;
    c.lineTo(H*side*(q*.224+.009+b.dx*.007),H*(q+.015)+b.ry*.31)
   }
   if(side<0)c.lineTo(0,H*.948)
  }
  c.closePath();c.fill();
  c.drawImage(treePaint.tint(art.tip,'tip'),-H*.024,H*.009,H*.048,H*.113);
  for(const band of rings){
   // The flanking boughs foreshorten and expose their forward-facing tips.
   for(const b of band){
    if(b.z<-.81)continue;
    const depth=b.z,L=b.length,A=Math.abs(b.dx);
    const reach=Math.abs(b.rx),top=H*b.q;
    const height=H*(.037+.25*L)*b.sag;
    const vis=smooth(-.81,-.16,depth)*b.ambient;
    if(A>.106){
     const branch=treePaint.tint(art.sides[b.side],b.id);
     const span=reach*.975;
     c.globalAlpha=clamp(vis*smooth(.106,.59,A));
     if(b.dx<0)c.scale(-1,1);
     c.drawImage(branch,.086*reach,top-height*.481+.74*b.ry,span,height*1.12);
     if(b.dx<0)c.scale(-1,1)
    }
    if(depth<.01)continue;
    const width=H*(.019+L*(.192+.293*depth)+.031*smooth(.06,.56,b.q))*b.sag;
    const xx=b.rx*.731,yy=top+b.ry*.818;
    c.globalAlpha=clamp(vis*smooth(.01,.65,depth));
    c.drawImage(treePaint.tint(art.ends[b.end],b.id),xx-width*.5,yy-height*.436,width,height);
    if(b.ornament&&depth>.146){
     const bow=b.ornament===2,u=H*(bow?.048:.029)*(.83+.2*depth);
     const px=b.rx*.915,py=yy+height*(bow?.034:.435);
     c.globalAlpha=clamp(smooth(.146,.61,depth));
     if(!bow){c.strokeStyle='#d9ac6b';c.lineWidth=Math.max(.5,H*.0012);c.beginPath();c.moveTo(px,py-u*1.44);c.lineTo(px,py-u*.35);c.stroke()}
     c.drawImage(bow?art.bow:art.bauble,px-u*.5,py-u*.5,u,u*1.1)
    }
   }
  }
  c.restore()
 }
 function cover(c,b,h,t){
  const tint=img=>treePaint.tint(img,-1);
  const tex=textures??(textures=prepare());
  c.drawImage(tint(tex.sides[1]),-b*.15,t,b*.83,h*.561);
  c.scale(-1,1);c.drawImage(tint(tex.sides[0]),-b*.185,t+.087*h,b*.889,h*.532);c.scale(-1,1);
  c.drawImage(tint(tex.ends[0]),-b*.413,t+.058*h,b*.913,h*.617)
 }
 return {render,cover,branches}
})();
function treeAngle(t){
 if(offline)return .154*t-.09;
 return deck.yaw+(started&&!goingHome&&deck.playing?.154*clamp(t-launchClock,0,lead):0)
}
let pinOrigin=0;
function treePin(x,y,H,t,count=album.length){
 const a=treeAngle(t);
 if(goingHome&&!offline)pinOrigin=a;
 const shift=offline&&t>lead?0:a-(offline?0:pinOrigin);
 const az=count<=2?.874*sin(shift):shift;
 const z=cos(az);
 return {x:x+H*.194*sin(az)/(1-.057*z),y:y+H*(.516+.023*z),visibility:smooth(-.095,.29,z)}
}
function winterTree(x,y,H,t,angle,tilt=0){
 const c=C;
 glow(c,haze,x,y+H*.64,H*.72,.27);
 firCrown.render(c,x,y,H,-angle,.126+tilt*.89);
 drawTree(x,y,H,t,angle,.74,0,.58,0,true)
}

function onTwigs(x,y,H,t,yaw,tilt,offset=0,title=false,pull=null,peek=-1,omit=-1){
 const c=C,out=[];
 const count=Math.min(25,album.length-offset);
 for(let i=0;i<count;i++){
  if(title&&i===0)continue;
  const k=title?[2,0,1,3,4][i]??i:i,s=slots[k];
  const bias=title&&s.row===2?.63+(offline?(t>lead?yaw:0):pinOrigin):0;
  const a=s.a+yaw-bias,q=s.q,z=cos(a),seq=offset+i;
  const open=s.j===0||count<=4||title&&i%3===1?1:title?smooth(.786,.992,z):0;
  const front=open>.999;
  if(z<-.075)continue;
  const xx=x+H*.373*q*sin(a)/(1-.109*q*z);
  const yy=y+H*(q+.373*q*z*(.126+.89*tilt));
  const art=img(seq),r=art.width/art.height,wide=H*(.126+s.row*.012)*mix(.83,1.095,open)*(.76+.24*z)*Math.min(1,r*1.11);
  const tall=wide*paperHeight(r),angle=.148*sin(57*k+1.45)+.019*sin(t*.57+k);
  out.push({x:xx,y:yy,b:wide,h:tall,rot:angle,art,i:seq,z,front,open})
 }
 out.sort((a,b)=>a.z-b.z);
 for(const p of out){
  const {x:X,y:Y,b,h:B,art,rot,i,z,front,open}=p;
  if(i===omit||i===pull?.i)continue;
  const show=peek===i?.55:0;
  const vis=smooth(-.075,.31,z);
  const scale=1+.17*show;
  if(open||show>.3)glow(c,gold,X,Y,b*1.06,(.46*open+show*.35)*vis);
  c.save();c.translate(X,Y);c.rotate(rot);
  paper(art,0,-show*B*.09,b*scale,0,vis*mix(.85+.15*show,1,open),false,.76+.24*z);
  if(!front){
   const u=-B*.17+show*B*.52+open*B*.215;
   c.save();c.globalAlpha=vis*(1-show*.95)*(1-open);
   firCrown.cover(c,b,B,u);c.restore();
   star(c,-b*.274,-B*.395,H*(.008+.003*sin(t*2+i)),t,(.66+.26*sin(i+t*3))*vis*(1-open))
  }else{
   c.fillStyle='#ebba6c';c.beginPath();c.arc(0,-B*.47,b*.025,0,TAU);c.fill()
  }
  c.restore()
 }
 return out.filter(p=>p.z>.035).reverse()
}
function titlePine(c,x,y,H,t){
 const a=treeAngle(t);
 winterTree(x,y,H,t,-a);
 deck.register(onTwigs(x,y,H,t,a,0,0,true))
}
const finder=$('finder'),surfaceTouch=$('treeSurface');
// A card has the same branch, perspective and camera on both sides of the viewer.
const explore=(()=>{
 let tilt=0,zoom=1,shift=0,pan=0,origin=null,drag=null,peek=-1,view=-1,opened,closing=0,auto=false,due=0,group=0,phase=0;
 let backdrop,landing,slideFrom,slideDir=1,releaseFrom,previousPose,swipe,dirty=true,lastN=0,frameTime=0,pausedAt=0,launch=null;
 const now=()=>performance.now()*.001,n=()=>album.length,groups=()=>Math.ceil(n()/25);
 const pointers=new Map();
 function refresh(){
  lastN=n();group=Math.min(group,groups()-1);
  $('treeCount').textContent=(view+1)+' / '+n();
  $('treeTips').textContent=auto?'每张停留 3 秒':'左右滑动换照片 · 轻点放回树上';
  $('treeMode').textContent=$('order').value==='shuffle'?'随机':'顺序';
  $('treeSlide').textContent=auto?'暂停轮播':'自动轮播';$('treeSlide').setAttribute('aria-pressed',auto);
  $('treeSlide').disabled=$('prevPic').disabled=$('nextPic').disabled=n()<=1;
  $('prevSet').hidden=$('nextSet').hidden=groups()===1;
  $('setCount').textContent=groups()>1?(group+1)+' / '+groups():'';
  $('treeHint').classList.toggle('sets',groups()>1);
  dirty=true
 }
 function reset(){
  tilt=pan=shift=0;zoom=1;peek=-1;drag=origin=pinch=null;pointers.clear();dirty=true;
  document.body.classList.remove('zoomed')
 }
 function camera(){
  const H0=Math.min(base-(phone?Math.max(h*.336,h<=610?171:h<=780?209:252):topY),w*1.04);
  return {H:H0*zoom,x:w*(phone?.5:.687)+pan,y:base-H0*(1+zoom)*.5+shift}
 }
 function paint(t,omit=-1){
  const {H,x,y}=camera(),yaw=deck.yaw,ix=group*25;
  C.drawImage(sky,0,0,w,h);
  winterTree(x,y,H,t,-yaw,tilt);
  if(treePaint.brushing){deck.register([]);fall(t,false);fall(t,true);return}
  deck.register(onTwigs(x,y,H,t,yaw,tilt,ix,true,drag,peek,omit));
  fall(t,false);
  const pin=treePin(x,y,H,t,n()-ix),ar=img(ix).width/img(ix).height;
  if(pin.visibility>.005){
   const b=H*.163*Math.min(1,ar),B=b*paperHeight(ar),rot=-.112+.028*sin(t*.87);
   const X=pin.x,Y=pin.y+H*tilt*.17*cos(yaw-pinOrigin);
   if(omit!==ix){
    glow(C,gold,X,Y,b*1.18,.48*pin.visibility);
    const held=drag?.i===ix;
    if(!held)paper(img(ix),X,Y,b,rot,pin.visibility,true);
    star(C,X+b*.463,Y-b*.42/ar,H*.02,t,.8*pin.visibility)
   }
   if(pin.visibility>.36)deck.pin({i:ix,x:X,y:Y,b,h:B,rot,z:1,open:1})
  }
  if(drag&&omit<0){
   const p=origin.card;
   paper(img(p.i),p.x+drag.dx,p.y+drag.dy,p.b*1.08,p.rot,1,true,.76+.24*p.z)
  }
  fall(t,true)
 }
 // Never let the time spent reading a photo advance its branch or twinkle.
 function home(ms){
  if(lastN!==n())refresh();
  const frozen=treePaint.open||pointers.size>0||now()<pausedAt;
  if(frozen)deck.reset();else deck.tick(ms);
  if(!dirty&&(!deck.playing||treePaint.open)&&lastUi>=0)return;
  treeClock+=frameTime?clamp((ms-frameTime)*.001,0,.048):ms*.001;
  frameTime=ms;dirty=false;paint(treeClock)
 }
 function capture(){
  const q=document.createElement('canvas');q.width=screenCanvas.width;q.height=screenCanvas.height;
  q.getContext('2d').drawImage(screenCanvas,0,0);return q
 }
 function locate(){
  group=Math.floor(view/25);
  const key=view%25,k=[2,0,1,3,4][key]??key,s=slots[k];
  const target=()=>deck.spots.find(p=>p.i===view);
  paint(treeClock,view);
  let p=target();
  if(!p||p.x<0||p.x>w||p.y<0||p.y>h){
   if(zoom!==1||tilt!==0)reset();
   const front=key===0?pinOrigin:-s.a+(s.row===2?.63+pinOrigin:0);
   deck.rotate(front);paint(treeClock,view);p=target()
  }
  landing=p;backdrop=capture()
 }
 function open(initial=group*25,pin=null){
  if(started||goingHome||exporting||finder.open)return;
  view=(initial+n())%n();auto=false;closing=0;slideFrom=previousPose=null;
  peek=-1;origin=drag=null;pointers.clear();deck.reset();
  screenCanvas.classList.remove('overcard');
  locate();opened=pin||landing;phase=now();due=phase+3;
  document.body.classList.add('finding');finder.showModal();refresh();draw(phase)
 }
 function next(step){
  if(view<0||n()<=1||closing)return;
  slideFrom=img(view);slideDir=step;
  if(auto&&view+step>=n()&&$('order').value==='shuffle'){
   const last=plan[n()-1];replan();
   if(plan[0]===last)[plan[0],plan[1]]=[plan[1],plan[0]]
  }
  view=(view+step+n())%n();locate();opened=landing;phase=now();due=phase+3;previousPose=null;refresh()
 }
 function putBack(){
  if(closing||view<0)return;
  auto=false;
  if(!previousPose)draw(now());
  releaseFrom=previousPose;slideFrom=null;closing=now();
  document.body.classList.add('settling');refresh()
 }
 function finish(){
  view=-1;closing=0;swipe=previousPose=backdrop=null;
  deck.reset();pausedAt=now()+.2;finder.close();paint(treeClock);
  document.body.classList.remove('finding','settling');refresh();revealUI()
 }
 function draw(t){
  if(auto&&t>=due)next(1);
  if(!backdrop||backdrop.width!==screenCanvas.width||backdrop.height!==screenCanvas.height){
   locate();opened=landing;dirty=true
  }
  if(!dirty&&!closing&&!auto&&t>phase+.55&&previousPose?.done)return;
  dirty=false;
  const art=img(view),r=art.width/art.height;
  function width(r){return Math.min(w*.887,Math.max(62,h-185)/paperHeight(r),h*Math.max(1.32,.78*r))}
  const full={x:w*.5,y:h*.477,b:width(r),rot:0,z:1,veil:1};
  const start=closing?releaseFrom:slideFrom?full:opened,end=closing?landing:full;
  const f=closing?smooth(0,.605,t-closing):slideFrom?1:smooth(0,.49,t-phase);
  if(closing&&f>=1){finish();return}
  C.drawImage(backdrop,0,0,w,h);
  const arc=sin(pi*f),unit=Math.min(w,h),u=slideFrom?smooth(phase,phase+.41,t):1;
  const shade=mix(start.veil||0,end.veil||0,f);veil(shade*.887);
  const x=mix(start.x,end.x,f)+unit*.051*arc*(landing.x>w/2?-1:1);
  const y=mix(start.y,end.y,f)-unit*(closing?.119:.074)*arc;
  const b=mix(start.b,end.b,f**(closing?.78:1)),z=mix(start.z??1,end.z??1,f);
  const angle=mix(start.rot,end.rot,f)+.086*arc*(closing?-1:1);
  if(slideFrom&&u<1){
   const edge=width(slideFrom.width/slideFrom.height);
   paper(slideFrom,x-edge*.24*u*slideDir,y+edge*.046*u,edge*(1-.16*u),-.099*u*slideDir,1-u,true)
  }else slideFrom=null;
  const pose=previousPose={x:x+b*.33*(1-u)*slideDir,y:y-b*.024*(1-u),b:b*(.92+.08*u),rot:angle+.072*slideDir*(1-u),z,veil:shade,done:f===1&&u===1};
  if(closing)glow(C,gold,landing.x,landing.y,landing.b*1.61,.64*bell(f,.87,.15));
  const nest=closing?smooth(.69,1,f):1-smooth(0,.28,f);
  const visible=smooth(-.075,.31,z);
  paper(art,pose.x,pose.y,pose.b,pose.rot,u*mix(1,visible*(.85+.15*landing.open),nest),nest<.5,.76+.24*z);
  if(nest>.001&&landing.open<1){
   const B=b*paperHeight(r);C.save();C.translate(x,y);C.rotate(angle);
   C.globalAlpha=visible*nest*(1-landing.open);
   firCrown.cover(C,b,B,-B*.17+landing.open*B*.215);C.restore()
  }
  if(auto){C.fillStyle='#f8ce84';C.fillRect(x-b*.48,y+b*paperHeight(r)*.5-3,b*.96*clamp(1-(due-t)/3),2)}
 }
 function setZoom(z,x,y){
  const {x:cx,y:top,H}=camera(),cy=top+H/2;
  const k=clamp(z,.77,3.2),factor=k/zoom;
  pan=clamp(pan+(cx-(x??cx))*(factor-1),-w*(k-.77)*.32,w*(k-.77)*.32);
  shift=clamp(shift+(cy-(y??cy))*(factor-1),-h*(k-.77)*.34,h*(k-.77)*.34);
  zoom=k;dirty=true;document.body.classList.toggle('zoomed',zoom>1.25)
 }
 let pinch=null,taps=0,lastTap=0;
 function span(){let [a,b]=pointers.values();return [Math.hypot(a.x-b.x,a.y-b.y),(a.x+b.x)/2,(a.y+b.y)/2]}
 screenCanvas.onpointerdown=e=>{
  if(started||goingHome||exporting||e.button!==0)return;
  if(treePaint.open){treePaint.down(e,camera());return}
  const {clientX:x,clientY:y,pointerId:id}=e;
  screenCanvas.setPointerCapture(id);pointers.set(id,{x,y});dirty=true;
  if(pointers.size>1){pinch=[span()[0],zoom];origin=drag=null;return}
  origin={x,y,card:deck.hit(e),tilt,yaw:deck.yaw,shift,pan}
 };
 screenCanvas.onpointermove=e=>{
  if(treePaint.open){treePaint.move(e,camera());return}
  if(started||goingHome||exporting)return;
  const {clientX:x,clientY:y,pointerId:id}=e;
  if(!pointers.has(id)){
   const hover=deck.hit(e)?.i??-1;
   if(hover!==peek){peek=hover;dirty=true;screenCanvas.classList.toggle('overcard',hover>=0)}
   return
  }
  dirty=true;pointers.set(id,{x,y});
  if(pointers.size>=2&&pinch){const [dist,ax,ay]=span();setZoom(pinch[1]*dist/Math.max(1,pinch[0]),ax,ay);return}
  if(!origin)return;
  const dx=x-origin.x,dy=y-origin.y;
  if(origin.card){
   if(Math.hypot(dx,dy)>4)drag={i:origin.card.i,dx,dy};return
  }
  if(zoom>1.08){
   shift=clamp(origin.shift+dy,-h*(zoom-.77)*.34,h*(zoom-.77)*.34);
   pan=clamp(origin.pan+dx*.42,-w*(zoom-.77)*.32,w*(zoom-.77)*.32)
  }
  deck.rotate(origin.yaw+dx/(Math.min(w,h)*.275*zoom));tilt=clamp(origin.tilt+dy/h*.83,-.37,.37)
 };
 screenCanvas.onpointerleave=()=>{peek=-1;dirty=true;screenCanvas.classList.remove('overcard')};
 screenCanvas.onpointerup=e=>{
  if(treePaint.up(e))return;
  if(!pointers.delete(e.pointerId))return;
  dirty=true;pausedAt=now()+.62;if(pointers.size<2)pinch=null;
  if(!origin)return;
  const dx=e.clientX-origin.x,dy=e.clientY-origin.y,d=Math.hypot(dx,dy);
  const card=origin.card;
  if(card)open(card.i,{...card,x:card.x+dx,y:card.y+dy,b:card.b*(drag?1.08:1)});
  else if(d<10){
   const t=now();taps=t-lastTap<.34?taps+1:1;lastTap=t;
   if(taps===2){if(zoom>1.3)reset();else setZoom(1.76,e.clientX,e.clientY)}
   if(taps===3){reset();deck.rotate(pinOrigin);taps=0}
  }
  origin=drag=null;peek=-1
 };
 screenCanvas.onpointercancel=e=>{if(treePaint.up(e))return;pointers.delete(e.pointerId);origin=drag=pinch=null;dirty=true};
 screenCanvas.onwheel=e=>{
  if(treePaint.open||started||goingHome||exporting||e.ctrlKey)return;
  e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.001),e.clientX,e.clientY)
 };
 surfaceTouch.onpointerdown=e=>{if(!closing){surfaceTouch.setPointerCapture(e.pointerId);swipe={x:e.clientX,y:e.clientY}}};
 surfaceTouch.onpointerup=e=>{
  if(!swipe||closing)return;
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
  if(Math.abs(dx)>39)next(dx<0?1:-1);else if(Math.hypot(dx,dy)<15)putBack()
 };
 surfaceTouch.onpointercancel=()=>swipe=null;
 $('treeMore').onclick=()=>setZoom(zoom*1.24);
 $('treeLess').onclick=()=>setZoom(zoom/1.24);
 $('homeTree').onclick=()=>{reset();deck.rotate(pinOrigin)};
 function changeGroup(step){group=(group+step+groups())%groups();reset();deck.rotate(pinOrigin);refresh()}
 $('prevSet').onclick=()=>changeGroup(-1);$('nextSet').onclick=()=>changeGroup(1);
 $('prevPic').onclick=()=>next(-1);$('nextPic').onclick=()=>next(1);
 $('putBack').onclick=$('leaveTree').onclick=putBack;
 $('treeMode').onclick=()=>{
  if(closing)return;
  const current=plan[view],order=$('order');
  order.value=order.value==='seq'?'shuffle':'seq';replan();
  const dest=plan.indexOf(current);
  if(order.value==='shuffle'){[plan[dest],plan[0]]=[plan[0],plan[dest]];view=0}else view=dest;
  locate();opened=landing;due=now()+3;refresh()
 };
 $('treeSlide').onclick=()=>{if(!closing){auto=!auto;due=now()+3;refresh()}};
 finder.oncancel=e=>{e.preventDefault();putBack()};
 finder.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();next(e.key==='ArrowRight'?1:-1)}
 };
 function startTake(){
  launch=group||zoom!==1||tilt?capture():null;group=0;reset();refresh()
 }
 function bridge(t){
  if(!launch)return;
  if(t>-.72){launch=null;return}
  C.globalAlpha=1-smooth(-lead,-.72,t);C.drawImage(launch,0,0,w,h);C.globalAlpha=1
 }
 refresh();return {draw,home,open,reset,startTake,bridge,get active(){return !!pointers.size||dirty}}
})();
function cinematicTap(e){
 if(!started||song.ended)return;
 if(e.pointerType!=='touch'&&!matchMedia('(pointer:coarse)').matches){toggle();return}
 revealUI();
 const t=performance.now();
 clearTimeout(cinematicTap.timer);
 if(t-cinematicTap.last>310||Math.hypot(cinematicTap.x-e.clientX,cinematicTap.y-e.clientY)>64)cinematicTap.n=0;
 cinematicTap.x=e.clientX;cinematicTap.y=e.clientY;cinematicTap.last=t;
 cinematicTap.n=(cinematicTap.n||0)+1;
 if(cinematicTap.n===3){
  cinematicTap.n=0;
  if(loopId)start(loops[loopId][0]);else playFrom(phases[idx(phases.map(p=>p[0]),song.currentTime-lead)][0])
 }else cinematicTap.timer=setTimeout(()=>{
  if(cinematicTap.n===2&&!$('settings').open&&!finder.open&&!song.ended)toggle();
  cinematicTap.n=0
 },315)
}

const lead=1.2;
let treeClock=0, launchClock=0;
function treeTitle(now,elapsed){
 const c=C;
 const f=clamp(elapsed/lead),camera=smooth(.025,.9,f),move=smooth(.065,.97,f),tail=smooth(.69,.975,f);
 const x=phone?w*.5:w*.687,top=phone?Math.max(h*.336,h<=610?171:h<=780?209:252):topY,H=Math.min(base-top,w*1.04);
 const pick=0;
 const {x:px,y:py,visibility}=treePin(x,base-H,H,now);
 c.drawImage(sky,0,0,w,h);
 const scale=1+.48*camera;
 c.save();c.translate(px+(w*.5-px)*camera,py+(h*.486-py)*camera);c.scale(scale,scale);c.translate(-px,-py);
 titlePine(c,x,base-H,H,now);
 fall(now,false);c.restore();

 const pic=img(0),ar=pic.width/pic.height;
 const bw=H*.163*Math.min(1,ar),p=albumShot.pose(0);
 const {ww,hh,fw,trim}=albumShot.mount(pic),rim=bw*paperBorder(ar);
 const u=smooth(.043,.922,f),sz=Math.pow(move,2.23);
 const startScale=(bw-2*rim)/ww;
 const xx=mix(px,w*.5,u)-.055*w*sin(pi*u),yy=mix(py,h*(phone?.455:.449),u)-H*.115*sin(pi*u);
 const angle=mix(mix(-.112+.028*sin(now*.87),.044*sin(now*.87+.41)-.04,pick),p.a,move)+sin(pi*u)*.084;
 const z=mix(startScale,p.z,sz),lock=smooth(.2,.69,f);
 const show=mix(visibility,1,smooth(.012,.207,f));
 glow(c,gold,xx,yy,fw*z*1.2,(.48+.28*camera)*(1-sz)*show);
 c.save();c.globalAlpha=show;c.translate(xx,yy);c.rotate(angle);
 c.transform(z*(1-.112*sin(pi*move)*(1-lock)),0,z*.018*lock,z*(1-.025*lock),0,0);
 c.translate((908-p.x)*sz,(624-p.y)*sz);c.rotate(-.058*lock);
 const paperX=mix(rim/startScale,25*trim,move),paperY=mix(1.725*rim/startScale,32*trim,move);
 if(offline&&!fastExport){c.shadowColor='#01091093';c.shadowBlur=16;c.shadowOffsetY=7}
 c.fillStyle='#fff1d5';
 c.fillRect(-ww*.5-paperX,-hh*.5-paperY,ww+paperX*2,hh+paperY*2);
 c.shadowColor='transparent';c.drawImage(pic,-ww*.5,-hh*.5-mix(.725*rim/startScale,8*trim,move),ww,hh);
 c.restore();
 star(c,xx+bw*.463,yy-bw*.42/ar,H*.02,now,(1-camera)*.8*show);
 if(show>.36&&!offline&&!started&&!goingHome)deck.pin({i:0,x:xx,y:yy,b:bw,h:bw*paperHeight(ar),rot:angle});
 fall(now,true);
 // The creek match frame is stationary until the first syllable.
 if(tail<=.001)treeTitle.match=null;
 if(tail>.001&&extended&&!offline&&treeTitle.match?.width===screenCanvas.width&&treeTitle.match.height===screenCanvas.height){
  c.globalAlpha=tail;c.drawImage(treeTitle.match,0,0,w,h);c.globalAlpha=1
 }else if(tail>.001){
  if(!treeTitle.under||treeTitle.under.width!==screenCanvas.width||treeTitle.under.height!==screenCanvas.height){
   const tmp=treeTitle.under=document.createElement('canvas');tmp.width=screenCanvas.width;tmp.height=screenCanvas.height
  }
  treeTitle.under.getContext('2d').drawImage(screenCanvas,0,0);
  if(extended)prologue(0);else albumShot.frame(0,{cx:xx,cy:yy,x:908-(908-p.x)*sz,y:624-(624-p.y)*sz,z,a:angle,run:0});
  if(extended&&!offline){
   const frame=treeTitle.match=document.createElement('canvas');
   frame.width=screenCanvas.width;frame.height=screenCanvas.height;
   frame.getContext('2d').drawImage(screenCanvas,0,0)
  }
  c.globalAlpha=1-tail;c.drawImage(treeTitle.under,0,0,w,h);c.globalAlpha=1;
 }
 if(f>0){
  const brightness=Math.pow(sin(pi*smooth(.47,1,f)),1.55);
  glow(c,haze,w*.5,h*.41,h*1.35,brightness*.8);
  glow(c,gold,w*.48,h*.48,h*1.4,brightness*.61,.041);
 }
}
