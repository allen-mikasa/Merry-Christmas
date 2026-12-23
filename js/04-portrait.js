const frostLight=(()=>{
 const contours=new WeakMap();
 function trace(pic){
  if(contours.has(pic))return contours.get(pic);
  // Follow clockwise boundary edges. Keep disconnected silhouettes separate.
  const tex=document.createElement('canvas'),size=Math.max(pic.width,pic.height);
  const res=228;
  const width=tex.width=Math.max(2,Math.round(res*pic.width/size));
  const height=tex.height=Math.max(2,Math.round(res*pic.height/size));
  const c=tex.getContext('2d',{willReadFrequently:true});
  c.drawImage(pic,0,0,width,height);
  const src=c.getImageData(0,0,width,height).data;
  const stride=width+1,side=[1,stride,-1,-stride];
  const edges=new Uint8Array((height+1)*stride);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const i=(y*width+x)*4+3,j=y*stride+x;
   if(src[i]<115)continue;
   if(!y||src[i-4*width]<115)edges[j]|=1;
   if(x===width-1||src[i+4]<115)edges[j+1]|=2;
   if(y===height-1||src[i+4*width]<115)edges[j+stride+1]|=4;
   if(!x||src[i-4]<115)edges[j+stride]|=8;
  }
  const rings=[];
  for(let i=0;i<edges.length;i++)while(edges[i]){
   const loop=[];let j=i,dir=0;
   do{
    const k=(dir+1)%4;
    dir=edges[j]&(1<<k)?k:edges[j]&(1<<dir)?dir:edges[j]&(1<<((dir+3)%4))?(dir+3)%4:31-Math.clz32(edges[j]);
    loop.push(j);edges[j]&=~(1<<dir);j+=side[dir];
   }while(j!==i&&edges[j]);
   if(loop.length>64)rings.push(loop)
  }
  rings.sort((a,b)=>b.length-a.length);
  const lines=[];
  for(const loop of rings.slice(0,4)){
   const n=loop.length;if(n<.15*rings[0].length)break;
   let length=0;
   const smoothed=[];
   for(let i=0;i<=n;i++){
    let a=0,b=0;
    for(let l=-3;l<=3;l++){
     const id=loop[(i+n+l)%n],k=4-Math.abs(l);
     a+=(id%stride)*k;b+=Math.floor(id/stride)*k
    }
    a/=16;b/=16;
    if(i)length+=Math.hypot(a-smoothed[i-1][0],b-smoothed[i-1][1]);
    smoothed.push([a,b,length])
   }
   if(length<40)continue;
   // Resample by distance so streams maintain speed around diagonals and curves.
   const line=[],count=clamp(Math.ceil(length*2),64,3200);
   for(let j=0,k=1;j<count;j++){
    const dist=length*j/count;
    while(k<n&&smoothed[k][2]<dist)k++;
    const a=smoothed[k-1],b=smoothed[k],f=(dist-a[2])/Math.max(.001,b[2]-a[2]);
    line.push([mix(a[0],b[0],f)/width,mix(a[1],b[1],f)/height])
   }
   lines.push({line,length:length/res})
  }
  contours.set(pic,lines);return lines
 }
 // Wind lifts loose edges more than the centre of the photo.
 function wave(c,img,x,y,W,H,t,vis,beat){
  const d=t-30.27,m=Math.min(W,H),manual=hero!==cameo;
  const phase=d*3.42+.28*sin(d*2.45);
  const lift=(.006*sin(d*2.39)+.0024*cos(d*5.04))*m;
  const wind=(.72+.14*cos(phase*.5)+beat*.17)*smooth(30.53,30.92,t);
  const wx=x+m*(.005*sin(d*1.91)+.0023*sin(phase))*smooth(30.53,30.92,t);
  const at=a=>{
   const u=1-smooth(0,manual?.28:.432,a),v=smooth(manual?.72:.79,1,a);
   const side=manual?u+v:u+.18*v;
   const flutter=m*wind*side*((manual?.018:.03)*sin(phase+12.6*a)+.0049*sin(phase*1.8+23*a));
   const swell=(manual?.006:.015)*wind*side*cos(phase+12.6*a);
   const horizon=y+lift*smooth(30.53,30.92,t)+flutter-H*swell*.35;
   return [horizon,H*(1+swell)]
  };
  // Align slice edges on exact device pixels. Shearing each strip follows the
  // local slope continuously and avoids both staircase edges and alpha seams.
  const left=Math.round(wx*dpr),right=Math.max(left+1,Math.round((wx+W)*dpr));
  const width=right-left,step=Math.max(2,Math.ceil(width/(offline&&!fastExport?68:36)));
  c.save();c.globalAlpha=vis;
  let [p,r]=at(0);
  const fixedL=Math.ceil(width*(manual?.28:.432)),fixedR=Math.floor(width*(manual?.72:.79));
  for(let k=0;k<width;){
   const stop=k>=fixedL&&k<fixedR?fixedR:Math.min(width,k+step),dx=stop-k,[q,s]=at(stop/width);
   c.setTransform(1,(q-p)*dpr/dx,0,1,left+k,p*dpr);
   c.drawImage(img,img.width*k/width,0,img.width*dx/width,img.height,0,0,dx,(r+s)*dpr*.5);
   p=q;r=s;k=stop
  }
  c.restore();
  return (a,b)=>{const [q,s]=at(a);return [(left+width*a)/dpr,q+s*b]}
 }
 function stream(c,point,t,unit,vis,beat){
  const lines=trace(hero),d=t-30.27;
  c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
  for(let m=0;m<lines.length;m++){
   const {line,length}=lines[m],n=line.length,count=clamp(Math.round(length*1.61),1,6);
   const speed=d*.407+.035*sin(2.46*d)+.018*sin(4.95*d);
   for(let i=0;i<count;i++){
    const head=(i+.11*cos(i*8.11)+.46)/count+speed/length;
    const cold=i%4===1,tone=cold?ice:gold;
    const base=vis*(.398+.167*beat+.102*cos(t*4.4+i*3.6));
    const tail=(.23+.046*cos(3*d+5*i)+.052*beat)/length;
    let prev;
    const steps=offline&&!fastExport?32:19;
    for(let j=0;j<steps;j++){
     const f=j/steps,u=(head-f*tail)*n,idx=Math.floor(u),v=u-idx;
     const a=line[(idx%n+n)%n],b=line[((idx+1)%n+n)%n];
     const X=mix(a[0],b[0],v),Y=mix(a[1],b[1],v),pos=point(X,Y);
     const detail=hero===cameo?1-.95*smooth(.51,.65,X)*bell(Y,.323,.179):1-.38*bell(X,.5,.31)*bell(Y,.34,.196);
     const px=pos[0],py=pos[1],alpha=base*detail*(1-f)**1.33*(1-smooth(.765,.935,Y));
     if(alpha>.005){
      if(prev){
       c.globalAlpha=alpha*.96;c.strokeStyle=cold?'#d4f0ff':'#ffbd50';c.lineWidth=Math.max(.52,unit*(.0025-.002*f));
       c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(px,py);c.stroke()
      }else{
       star(c,px,py,unit*(.012+.004*sin(t*7+i)+.006*beat),t,clamp(alpha*1.38));
       glow(c,tone,px,py,unit*.063,alpha*.75)
      }
      if(j%2===0)glow(c,tone,px,py,unit*(.024-.013*f),alpha*.78);
      const sway=unit*f*(.024+.016*sin(f*9+i));
      const phase=d*4+i+j*2.4;
      glow(c,j%3?tone:ice,px+sway*sin(phase),py+sway*cos(phase*1.14),unit*(.009+.005*sin(phase*3)),alpha*1.43)
     }
     prev=pos
    }
   }
  }
  const sweep=smooth(32.69,33.95,t);
  const spacing=Math.max(3,Math.ceil(edgeMask.length/(offline&&!fastExport?118:69)));
  for(let j=0;j<edgeMask.length;j+=spacing){
   const [a,b,s,r]=edgeMask[j];if(b>.927)continue;
   const [p,q]=point(a,b);
   const f=(s+Math.max(0,d)*(.43+.12*r))%1,drift=f*f*unit;
   const line=bell(b,sweep*1.46-.21,.09);
   const bright=(.185+.19*beat+.38*line)*vis*Math.sin(Math.PI*f)*(.87+.13*sin(t*8+61*s));
   glow(c,j%4?gold:ice,p+drift*((r-.68)*.075-.015*beat),q-drift*(.027+.026*r),unit*(.005+.01*r+line*.013),bright)
  }
  c.restore()
 }
 let seed=810477;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const flakes=Array.from({length:648},(_,i)=>[rand(),rand(),rand(),rand(),rand()*TAU,rand()*TAU]);
 const soft=sprite('218,238,255',true);
 function crystal(c,px,py,r,angle,alpha){
  c.save();c.translate(px,py);c.rotate(angle);
  c.globalAlpha=alpha;c.lineCap='round';c.lineWidth=Math.max(.7,r*.088);c.strokeStyle='#effaff';
  c.beginPath();
  for(let j=0;j<6;j++){
   c.rotate(pi/3);c.moveTo(0,0);c.lineTo(r,0);
   c.moveTo(.77*r,-r*.23);c.lineTo(.53*r,0);c.lineTo(.77*r,r*.23)
  }
  c.stroke();c.restore()
 }
 function storm(c,t,front,vis,unit){
  const d=t-30.27,intro=smooth(30.19,31.15,t);
  const travel=d+.136*sin(d*1.69)+.08*sin(3.136*d);
  const drift=d*.24+.092*sin(1.52*d)+.063*cos(2.4*d);
  const count=offline&&!fastExport?430:phone?147:191,near=offline&&!fastExport?177:phone?88:103;
  c.save();
  c.fillStyle='#eef8ff';
  for(let i=front?430:0;i<(front?430+near:count);i++){
   const [a,b,z,r,p,q]=flakes[i];
   const depth=front?.52+.48*z:z*.57;
   const speed=.105+depth**2*.496;
   const py=(b+travel*speed+.029*sin(p+d*2.22))%1;
   const y=((py+1)%1*1.12-.06)*h;
   const shift=unit*(-drift*(.076+.79*depth)+(.014+.046*depth)*sin(p+d*(1+r))+.009*cos(q+d*4.71));
   const x=((a+shift/(w+.16*unit)+10)%1)*(w+.16*unit)-.08*unit;
   const centre=front?1-.993*bell(x,w*(hero===cameo?.55:.5),unit*(hero===cameo?.294:.34))*bell(y,h*.41,.324*h):1;
   const alpha=vis*(.54+.46*intro)*centre*(.4+.57*r)*(.8+.18*sin(q+3.1*d));
   const rad=Math.max(.55,unit*(.00083+.0048*depth**2+.0008*r))*(front&&i%13===0?1.51:1);
   if(!front&&rad<1.5){
    c.globalAlpha=alpha*.87;c.fillRect(x,y,rad*1.27,rad*1.9)
   }else if(front&&i%13===0){
    glow(c,soft,x,y,rad*4,alpha*.59,1.24)
   }else if(front&&i%14===0){
    crystal(c,x,y,rad*(2.85+1.23*r),p+1.69*d,alpha*.84)
   }else{
    c.globalAlpha=alpha*(front?1:.81);
    c.beginPath();c.ellipse(x,y,rad*.83,rad*(1.05+.48*z),.37+.32*sin(p+1.43*d),0,TAU);c.fill();
    if(front&&i%4===0)glow(c,soft,x,y,rad*3,alpha*.43)
   }
  }
  c.restore()
 }
 return {wave,stream,storm,trace,crystal}
})();
let extraFlakes=0;

// An irregular ivory edge is cut once around the same silhouette as the
// particle stream. The extra paper margin keeps opaque, rectangular prints
// from losing their outside stroke at the source image bounds.
const ivoryCutout=(()=>{
 const cache=new WeakMap();
 return pic=>{
  if(cache.has(pic))return cache.get(pic);
  const scale=clamp(1220/Math.max(pic.width,pic.height),.2,1.6);
  const X=Math.max(1,Math.round(pic.width*scale)),Y=Math.max(1,Math.round(pic.height*scale));
  const unit=Math.min(X,Y),pad=Math.ceil(.028*unit)+2;
  const paper=document.createElement('canvas');
  paper.width=X+2*pad;paper.height=Y+2*pad;
  const c=paper.getContext('2d');c.translate(pad,pad);c.lineCap='round';c.lineJoin='round';
  for(const {line} of frostLight.trace(pic)){
   const n=line.length,path=new Path2D(),pencil=new Path2D();
   // The ink marks vary in width and pressure. Their phase stays locked to
   // the paper even if the viewer scrubs, changes quality or exports.
   for(let i=0;i<n;i+=2){
    let [u,v]=line[i];
    // Smooth individual loose strands as a paper cutter would. Restrict
    // this to the hair edge so a normal photo keeps clean square corners.
    if(pic===cameo&&u<.46&&v<.68){
     let sx=0,sy=0;
     for(let k=-12;k<=12;k++){
      const p=line[(i+k+n)%n];sx+=p[0];sy+=p[1]
     }
     u=sx/25;v=sy/25
    }
    const a=i*TAU/n;
    const x=u*X+unit*(.00096*sin(a*29)+.00063*cos(a*74));
    const y=v*Y+unit*(.00104*sin(a*38)+.00051*cos(a*91));
    path[i?'lineTo':'moveTo'](x,y);
    pencil[i?'lineTo':'moveTo'](x+.0018*unit*cos(a*41),y+.002*unit*sin(a*34))
   }
   path.closePath();pencil.closePath();
   c.save();c.translate(-unit*.003,unit*.007);
   c.lineWidth=.034*unit;c.strokeStyle='#080c2178';c.stroke(path);c.restore();
   c.lineWidth=.029*unit;c.strokeStyle='#dec6a5';c.stroke(path);
   c.lineWidth=.024*unit;c.strokeStyle='#fffbef';c.stroke(path);
   c.lineWidth=.020*unit;c.strokeStyle='#ffffffee';c.stroke(pencil);
   c.save();c.setLineDash([.068*unit,.028*unit,.015*unit,.054*unit]);
   c.lineWidth=.038*unit;c.strokeStyle='#fff8e299';c.stroke(pencil);c.restore()
  }
  c.drawImage(pic,0,0,X,Y);
  const result={paper,X,Y,pad};cache.set(pic,result);return result
 }
})();



// Soft, static falloff, contact shadows and the two nearest snowy sprigs are
// small textures. Avoid repainting a full-resolution radial gradient per frame.
const valleyArt=(()=>{
 let spruce=null;
 function swatch(width,height,paint){
  const out=document.createElement('canvas');out.width=width;out.height=height;
  const c=out.getContext('2d');paint(c,width,height);return out
 }
 const flake=swatch(28,28,(c,X,Y)=>{
  const g=c.createRadialGradient(14,14,0,14,14,14);
  g.addColorStop(0,'#f2faff');g.addColorStop(.54,'#f2faffdd');g.addColorStop(1,'#f2faff00');
  c.fillStyle=g;c.fillRect(0,0,X,Y)
 });
 const shade=swatch(216,172,(c,X,Y)=>{
  c.scale(X,Y);
  const g=c.createRadialGradient(.51,.43,.12,.5,.48,.72);
  g.addColorStop(0,'#04112302');g.addColorStop(.75,'#02091745');g.addColorStop(1,'#000515ad');
  c.fillStyle=g;c.fillRect(0,0,1,1);
  const floor=c.createLinearGradient(0,.754,0,1);
  floor.addColorStop(0,'#02112300');floor.addColorStop(1,'#010c1ee3');
  c.fillStyle=floor;c.fillRect(0,0,1,1)
 });
 const shadow=swatch(200,152,(c,X,Y)=>{
  for(let i=0;i<10;i++){c.fillStyle='rgba(7,3,10,'+(.104-i*.009)+')';c.fillRect(16-i,15-i,X-32+2*i,Y-30+2*i)}
 });
 const lower=swatch(12,108,(c,X,Y)=>{
  const g=c.createLinearGradient(0,0,0,Y);
  g.addColorStop(0,'#03112100');g.addColorStop(.49,'#06112148');g.addColorStop(1,'#030d19ab');
  c.fillStyle=g;c.fillRect(0,0,X,Y)
 });
 function branch(side){
  const src=plates.pinePhoto;
  const scale=side===1?.264:.453;
  return swatch(Math.round(1480*scale),450,(c,X,Y)=>{
   c.drawImage(src,side===1?src.naturalWidth*(1-scale):0,0,src.naturalWidth*scale,src.naturalHeight*.56,0,0,X,Y);
   c.globalCompositeOperation='destination-in';
   const x=c.createLinearGradient(side===1?X:0,0,side===1?0:X,0);
   x.addColorStop(0,'black');x.addColorStop(side===1?.49:.88,'black');x.addColorStop(side===1?.768:1,'transparent');
   c.fillStyle=x;c.fillRect(0,0,X,Y);
   const y=c.createLinearGradient(0,0,0,Y);
   y.addColorStop(0,'black');y.addColorStop(side===1?.365:.457,'black');y.addColorStop(side===1?.609:1,'transparent');
   c.fillStyle=y;c.fillRect(0,0,X,Y)
  })
 }
 return {shade,shadow,lower,flake,get spruce(){return spruce??=[branch(-1),branch(1)]}}
})();

function winterVista(c,t){
 const image=plates.pinePhoto, a=image.naturalWidth/image.naturalHeight;
 const depth=smooth(29.93,32.04,t),time=t-30.27;
 const drift=.016*sin(.81*time)+.009*sin(1.91*time);
 const wide=Math.max(w,h*a)*(1.205-.129*depth+drift),high=wide/a;
 const x=(w-wide)*(.514+.036*sin(.8*time)),y=(h-high)*(.35+.044*sin(.67*time));
 c.drawImage(image,x,y,wide,high);
 // Leave the valley still in world space. Only the two near boughs bend
 // around their fixed outer tips. Reframe them at the edges on narrow phones.
 const tall=w/h<1.27;
 const fw=tall?w*1.264:wide,fh=tall?fw/a:high;
 const gust=.63*sin(1.84*time)+.27*sin(3.68*time+.87)+.1*cos(5.23*time);
 for(let i=0;i<2;i++){
  const side=i===0?-1:1;
  const baseX=tall?(i?1.067:-.067)*w:x+i*fw;
  const baseY=tall?-.079*fh:y;
  const span=i===0?.453*fw:.264*fw;
  c.save();c.translate(baseX,baseY);
  c.rotate((i?.040:-.029)*(gust+.43*sin(2.51*time+3*i))+(tall?(i?-.089:.052):0));
  c.drawImage(valleyArt.spruce[i],i?-span:0,0,span,fh*.56);
  c.restore()
 }
 c.drawImage(valleyArt.shade,0,0,w,h);
 const lights=[[.254,.634],[.212,.872],[.343,.839],[.669,.915],[.808,.81],[.163,.59],[.352,.865],[.261,.9]];
 for(let i=0;i<lights.length;i++){
  const [a,b]=lights[i],r=.064*high;
  const xx=x+a*wide,yy=y+b*high;
  if(xx>-r&&xx<w+r)glow(c,gold,xx,yy,r,.26+.16*sin(t*(2.3+i*.1)+17*i))
 }
}

// Coordinates of every print live on one slightly tilted plane. In flight
// each centre follows the same screen-space ray from upper right to lower
// left. Only distance, scale, focus and travel time change between prints.
const driftPrints=(()=>{
 const tilt=-.184,ct=cos(tilt),st=sin(tilt);
 const base=[[0,2],[1,2],[0,1],[2,2],[1,1],[0,0],[3,2],[2,1],[1,0],[3,1],[2,0],[3,0]];
 // Four ranks of twelve. Landings tighten from ~100 to ~20 ms. The
 // subdivisions converge on the vocal accents, with the final close print
 // still moving when a gust begins at the far edge of the screen.
 const timing=[
  [27.864,.463,.43],[27.965,.537,.25],[28.055,.465,.38],
  [28.157,.523,.48],[28.244,.571,.33],[28.312,.486,.18],
  [28.378,.575,.35],[28.456,.546,.57],[28.532,.521,.27],
  [28.614,.552,.46],[28.695,.532,.38],[28.762,.478,.21],
  [28.827,.457,.61],[28.891,.497,.74],[28.957,.493,.66],
  [29.015,.491,.63],[29.072,.433,.54],[29.131,.472,.71],
  [29.188,.48,.78],[29.233,.411,.59],[29.282,.414,.68],
  [29.333,.435,.71],[29.373,.388,.58],[29.413,.392,.74],
  [29.453,.382,.54],[29.493,.367,.63],[29.526,.379,.77],
  [29.558,.361,.65],[29.589,.378,.88],[29.621,.347,.62],
  [29.653,.348,.73],[29.681,.325,.64],[29.709,.341,.78],
  [29.735,.318,.87],[29.762,.337,.69],[29.787,.317,.78],
  [29.812,.311,.89],[29.836,.329,.72],[29.859,.284,.79],
  [29.881,.296,.87],[29.906,.302,.85],[29.928,.271,.72],
  [29.949,.278,1],[29.971,.264,.78],[29.992,.252,.86],
  [30.013,.258,.94],[30.032,.236,.81],[30.054,.262,.9]
 ];
 // The first twelve make a continuous backing. The following three rows
 // interleave edges, mid-field and near prints around the lyric pocket.
 const wide=[
  [.068,.483,.46],[.469,.68,.553],[.745,.131,.437],[.292,.282,.53],
  [.872,.649,.471],[.066,.908,.534],[.618,.424,.487],[.945,.187,.365],
  [.32,.869,.47],[.712,.914,.54],[.205,.596,.419],[.531,.187,.486],
  [.078,.776,.548],[.344,.634,.624],[.043,.182,.564],[.709,.742,.486],
  [.309,.349,.557],[.174,.093,.434],[.936,.818,.507],[.573,.498,.606],
  [.388,.091,.473],[.948,.353,.596],[.658,.154,.469],[.787,.346,.539],
  [.097,.596,.462],[.764,.086,.389],[.432,.837,.633],[.914,.808,.534],
  [.307,.226,.552],[.684,.609,.491],[.068,.119,.666],[.967,.414,.394],
  [.195,.889,.417],[.78,.958,.681],[.324,.521,.438],[.518,.448,.641]
 ];
 const tall=[
  [.096,.354,.514],[.596,.608,.574],[.611,.143,.511],[.363,.33,.512],
  [.918,.522,.534],[.122,.967,.554],[.65,.769,.572],[.952,.178,.454],
  [.314,.737,.446],[.733,.949,.59],[.179,.566,.537],[.232,.123,.574],
  [.192,.939,.639],[.417,.651,.573],[.065,.456,.496],[.917,.809,.582],
  [.561,.461,.556],[.249,.181,.496],[.541,.981,.621],[.877,.583,.552],
  [.661,.197,.624],[.956,.37,.531],[.37,.042,.478],[.913,.118,.523],
  [.121,.434,.472],[.701,.189,.515],[.839,.782,.71],[.256,.855,.615],
  [.812,.374,.483],[.159,.288,.465],[.097,.063,.732],[.903,.053,.613],
  [.138,.649,.517],[.527,.978,.894],[.657,.617,.543],[.466,.478,.657]
 ];
 // Keep exactly one raster per on-screen slot even after a long run of
 // shuffled previews. The identity map does not hold deleted photos alive.
 const stockBySlot=[],identities=new WeakMap();
 let nextID=0;
 function identity(pic){
  if(!identities.has(pic))identities.set(pic,++nextID);
  return identities.get(pic)
 }
 function stock(pic,i,width,height,z){
  // Near, in-focus and distant layers use different optical resolutions.
  // The exposed highlights and soft contact shadow are baked into each card.
  const limit=z<.29?140:z<.5?246:z>.97?326:
    i<24?(offline&&!fastExport?508:330):i<36?(offline&&!fastExport?640:396):offline&&!fastExport?1024:540;
  const f=Math.min(dpr,limit/Math.max(width,height));
  const X=Math.max(5,Math.round(width*f)),Y=Math.max(5,Math.round(height*f));
  const p=stockBySlot[i],id=identity(pic);
  if(p&&p.id===id&&p.X===X&&p.Y===Y&&p.width===width&&p.height===height&&p.albumDefault===(album===examples))return p;
  const b=Math.min(X,Y),rim=Math.max(1,b*.032),pad=Math.ceil(.101*b);
  const sheet=document.createElement('canvas');
  sheet.width=X+2*pad;sheet.height=Y+2*pad;
  const c=sheet.getContext('2d');
  c.drawImage(valleyArt.shadow,0,0,sheet.width,sheet.height);
  c.translate(pad,pad);
  c.fillStyle=i%5?'#fff8e9':'#f1f6fb';c.fillRect(0,0,X,Y);
  if(album===examples){
   // Original framing of the pre-rendered sample reel.
   const iw=X-2*rim,ih=Y-2.57*rim,ar=iw/ih;
   const cw=Math.min(pic.width,ar*pic.height),ch=cw/ar;
   c.drawImage(pic,(pic.width-cw)*.5,(pic.height-ch)*.42,cw,ch,rim,rim,iw,ih)
  }else{
   // Frame and picture share logical units, even when the raster was rounded.
   c.save();c.scale(X/width,Y/height);
   const margin=Math.min(width,height)*.032;
   drawPrintFit(c,pic,margin,margin,width-2*margin,height-2.57*margin,null);
   c.restore()
  }
  c.fillStyle='#071128';c.globalAlpha=Math.max(.015,.41*(1-z));c.fillRect(0,0,X,Y);
  c.globalAlpha=1;
  return stockBySlot[i]={sheet,X,Y,pad,id,width,height,albumDefault:album===examples}
 }
 // Adapt the twelve back prints as a contact sheet. Try each row count and
 // keep the arrangement with the least overflow on the tilted screen plane.
 // Every row has its own height. No cutouts or gaps on the final downbeat.
 function aspect(pic){
  const a=pic.width/pic.height,r=.032;
  // Invert the same margin used by stock(), measured on the shorter side.
  const wide=a*(1-2.57*r)+2*r;
  return wide>=1?wide:a/(1-2*r+2.57*r*a)
 }
 let backing;
 function layout(){
  if(backing&&backing.w===w&&backing.h===h&&backing.plan===plan&&backing.offset===photoOffset&&backing.albumID===identity(album))return backing.slots;
  const W=w*ct-h*st,H=h*ct-w*st;
  const ids=base.map(([x,y],i)=>({i,a:aspect(img(33+i)),order:w<h?3-x+(2-y)/3:y+x/4})).sort((a,b)=>a.order-b.order);
  const total=ids.reduce((s,item)=>s+item.a,0);
  let bestScore=Infinity,best;
  for(let rows=1;rows<=12;rows++){
   let n=0,height=0,spent=0;
   const strips=[];
   for(let j=0;j<rows;j++){
    const start=n,goal=(j+1)*total/rows;
    let sum=0;
    do{sum+=ids[n].a;spent+=ids[n++].a}
    while(n<12-(rows-1-j)&&(j===rows-1||spent+ids[n].a*.5<goal));
    strips.push({start,end:n,H:W/sum});height+=W/sum
   }
   const score=Math.abs(Math.log(height/H));
   if(score<bestScore){bestScore=score;best={strips,height}}
  }
  const scale=Math.max(1,H/best.height),slots=[];
  let y=-best.height*scale/2;
  for(const strip of best.strips){
   const high=strip.H*scale;
   let x=-W*scale/2;
   for(let k=strip.start;k<strip.end;k++){
    const {i,a}=ids[k],wide=high*a,u=x+wide/2,v=y+high/2;
    slots[i]=[w*.5+ct*u-st*v,h*.5+st*u+ct*v,wide*1.065,high*1.065];x+=wide
   }
   y+=high
  }
  backing={w,h,albumID:identity(album),plan,offset:photoOffset,slots};return slots
 }
 function placement(i){
  const narrow=w<h,unit=Math.min(w,h);
  if(album!==examples){
   if(i<12)return layout()[i];
   const [x,y,size]=(narrow?tall:wide)[i-12],a=aspect(img(33+i));
   const long=size*unit*Math.min(1.28,Math.sqrt(.78*Math.max(a,1/a)));
   return [x*w,y*h,long*Math.min(1,a),long*Math.min(1,1/a)]
  }
  if(i>=12){
   const [x,y,size]=(narrow?tall:wide)[i-12];
   return [x*w,y*h,size*unit,size*unit*(i%3===0?.86:.731)]
  }
  const [gx,gy]=base[i],cols=narrow?3:4,rows=narrow?4:3;
  const cellX=(w*ct-h*st)/cols,cellY=(h*ct-w*st)/rows;
  const u=((narrow?2-gy:gx)+.5+.054*sin(i*4.53)-cols*.5)*cellX;
  const v=((narrow?3-gx:gy)+.5+.054*cos(i*7.5)-rows*.5)*cellY;
  return [w*.5+ct*u-st*v,h*.5+st*u+ct*v,cellX*(1.209+.089*sin(i*3.71)),cellY*(1.235+.112*cos(i*4.9))]
 }
 // Once a print has landed and its glint has passed, flatten it onto the
 // stationary pile. Only the incoming prints and the gust cost live draws.
 const pile=document.createElement('canvas'),stack=pile.getContext('2d'),laid=[];
 let lastW=0,lastH=0,lastRatio=0,lastQuality=false,lastGrid;
 function draw(c,t){
  let count=0;
  if(t<29.973){
   while(count<timing.length&&t>=timing[count][0]+.114)count++;
   const grid=album===examples?null:layout();
   if(grid!==lastGrid||w!==lastW||h!==lastH||dpr!==lastRatio||lastQuality!==(offline&&!fastExport)||
      count<laid.length||laid.some((id,i)=>identity(img(i+33))!==id)){
    lastGrid=grid;lastW=w;lastH=h;lastRatio=dpr;lastQuality=offline&&!fastExport;
    pile.width=screenCanvas.width;pile.height=screenCanvas.height;
    stack.setTransform(dpr,0,0,dpr,0,0);laid.length=0
   }
   if(laid.length<count){
    render(stack,t,laid.length,count);
    while(laid.length<count)laid.push(identity(img(33+laid.length)))
   }
   if(count){c.save();c.resetTransform();c.drawImage(pile,0,0);c.restore()}
  }
  render(c,t,count,timing.length)
 }
 function render(c,t,first,end){
  for(let i=first;i<end;i++){
   const [arrival,travel,z]=timing[i];
   if(t<arrival-travel)continue;
   const [px,py,B,H]=placement(i);
   const remain=clamp((arrival-t)/travel);
   // Ease the last few centimetres so even fast cards can be read on the beat.
   const distance=Math.min(w-px+.54*B+.16*H,py+.54*H+.16*B);
   const taper=.108+.197*i/(timing.length-1);
   const along=Math.max(0,distance)*remain*(taper+(1-taper)*remain*(1.76-.76*remain));
   const side=px<w*.5?-1:1;
   const begin=29.973+.119*(1-z)+.064*px/w;
   const force=smooth(begin,begin+.297+.038*sin(i*4.026),t);
   if(force>=1)continue;
   const fan=sin(force*pi),unit=Math.min(w,h);
   const x=px+along+side*force*(w*.762+B);
   const y=py-along+(py-h*.5)*force*.984-unit*fan*(.134+.096*cos(i*3.2));
   if(x>w+B*.75+H*.3||y<-H*.75-B*.3||x<-B*.7-H*.35||y>h+H*.7+B*.35)continue;
   const {sheet,pad,X,Y}=stock(img(33+i),i,B,H,z);
   c.save();c.translate(x,y);c.rotate(tilt+side*force*(.255+.57*z));
   if(force>0){
    c.transform(1-.214*fan,.27*side*fan,0,1+.072*fan,0,0);
    c.globalAlpha=1-smooth(.56,1,force)
   }
   c.drawImage(sheet,-B*(.5+pad/X),-H*(.5+pad/Y),B*(1+2*pad/X),H*(1+2*pad/Y));
   if(z>.54&&Math.abs(t-arrival)<.088){
    const blink=bell(t,arrival,.043);
    glow(c,haze,-B*.258,-H*.48,B*.532,.57*blink,.062);
    star(c,-B*.467,-H*.448,unit*.015,t,.78*blink)
   }
   c.restore()
  }
 }
 return {draw,placement}
})();

// A travelling spring, applied to the whole composited scene. Every strip
// samples continuous source rows. Horizontal shear is interpolated between
// the two boundary displacements, with exact device-pixel joins.
const gustRipple=(()=>{
 const film=document.createElement('canvas'),g=film.getContext('2d',{alpha:false});
 return (c,t)=>{
  const u=t-29.987;
  if(u<=0||u>=.763)return;
  const amp=smooth(0,.121,u)*(1-smooth(.521,.763,u))*Math.exp(-Math.max(0,u-.126)*4.09);
  const swing=sin(24.7*u-1.29),roll=sin(21.2*u-.727);
  const W=screenCanvas.width,H=screenCanvas.height;
  if(film.width!==W||film.height!==H){film.width=W;film.height=H}
  g.drawImage(screenCanvas,0,0);
  const face=smooth(.101,.186,u),crop=amp*.084;
  const frame=a=>{
   // By the time the face is visible only the periphery is still ringing.
   const gain=amp*(1-face*(1-smooth(.564,.94,a))*smooth(0,.073,a));
   const left=W*(.5*crop+.037*gain*sin((a-.5)*5.1+u*20.55));
   const top=H*(.5*crop+(1-crop)*a+.038*gain*swing*sin(TAU*a)+.014*gain*roll*sin(pi*a));
   return [left,top,W*(1-crop)]
  };
  c.save();
  const stride=Math.max(3,Math.ceil(H/(offline&&!fastExport?86:42)));
  let [x,y,s]=frame(0);
  for(let j=0;j<H;j+=stride){
   const end=Math.min(j+stride,H),dy=end-j;
   const [xx,yy,ss]=frame(end/H),width=(s+ss)*.5;
   const shift=(x-xx)*W/width;
   // One extra band-height horizontally keeps the sheared outer pixels full.
   const margin=Math.abs(shift)*.5+.7;
   const sx=Math.max(0,(x+xx)*.5-margin*width/W);
   const sw=Math.min(W-sx,width*(1+2*margin/W));
   c.setTransform(1,0,shift/dy,1,-margin-shift*.5,j);
   c.drawImage(film,sx,y,sw,Math.max(.1,yy-y),0,0,W+2*margin,dy);
   x=xx;y=yy;s=ss
  }
  c.restore()
 }
})();

const driftPocket=sprite('4,9,20',true);
function snowPaper(c,t){
 const unit=Math.min(w,h),stamp=t-27.72,protect=smooth(30.111,30.225,t);
 const clear=(x,y)=>1-protect*bell(x,.537*w,.29*unit)*bell(y,.39*h,.29*h);
 const push=smooth(29.96,30.49,t),snow=1-smooth(30.164,30.554,t);
 // Accelerate the flurry toward the downbeat. Distance is integrated in
 // song seconds, so dropped frames and 30/60 fps exports keep identical paths.
 const elapsed=Math.max(0,stamp),flight=h*(elapsed+.102*elapsed*elapsed);
 const wind=Math.min(h,w*1.28),squall=.017*sin(5.3*stamp)+.012*sin(9.1*stamp);
 const wrap=v=>v-Math.floor(v);
 const fine=offline&&!fastExport;
 const count=fine?346:214;
 c.save();c.lineCap='round';
 for(let i=0;i<count;i++){
  const [a,b,z,r]=dust[i],speed=.39+.64*z;
  const dx=wind*(.72*speed*flight/h+squall*z+.023*sin(stamp*3+i));
  const x=(wrap(a-dx/(1.12*w)+push*(.54+z*.81))*1.12-.06)*w;
  const y=(wrap(b+speed*flight/(1.12*h)-push*.23*r)*1.12-.06)*h;
  const size=unit*(.0014+.0047*r*r+.002*z*z)*(1+.48*push);
  const alpha=(.46+.51*r)*snow*clear(x,y);
  if(z>.55&&i%3===0&&push<.45){
   const tail=(.005+.012*r)*h*speed;
   c.globalAlpha=alpha*.53;c.strokeStyle='#f6fbff';c.lineWidth=Math.max(.65,size*.51);
   c.beginPath();c.moveTo(x,y);c.lineTo(x+.72*tail*wind/h,y-tail);c.stroke()
  }
  glow(c,i%7?valleyArt.flake:ice,x,y,size*(i%7?1.22:2.28),alpha,1.22)
 }
 c.restore();
 // Closer crystals cross the frame faster, with just a hint of turbulence.
 for(let i=0;i<(fine?27:21);i++){
  const [a,b,z,r]=sparkles[79+i],speed=.46+.46*z;
  const dx=wind*(.68*speed*flight/h+.018*sin(4.3*stamp+i)+squall);
  const x=(wrap(a-dx/(1.22*w)+push*(.72+z*.65))*1.22-.11)*w;
  const y=(wrap(b+speed*flight/(1.22*h)-push*.17*r)*1.22-.11)*h;
  const size=unit*(.012+.024*r+.012*z),angle=i*2.4+stamp*(1.1+z*1.6)+push*2.34;
  const opacity=snow*clear(x,y)**4;
  glow(c,ice,x,y,size*2.32,opacity*.77);
  frostLight.crystal(c,x,y,size,angle,opacity*(.63+.35*z));
  if(i%3===0)frostLight.crystal(c,x,y,size*.523,-angle,opacity*.76)
 }
 c.globalAlpha=1;
 if(t<30.113&&lyricsOn&&lyricStyle===0){
  const side=(t<28.04||(t>=28.587&&t<29.104)||t>=29.612)?-1:1;
  glow(c,driftPocket,(w/h<1.1?.5:.5+side*.303)*w,h*(w/h<1.1?.712:.65),unit*.458,1,.563)
 }
}
function gustLight(c,t){
 const strength=bell(t,30.213,.071),cross=smooth(29.989,30.371,t);
 const life=sin(pi*cross),x=w*(-.13+1.29*cross),y=h*(.55-.13*cross),unit=Math.min(w,h);
 c.save();c.translate(x,y);c.rotate(-.181);
 c.globalCompositeOperation='lighter';
 glow(c,mist,0,0,unit*.91,.64*strength,.68);
 glow(c,haze,0,0,unit*.65,.70*strength,.426);
 glow(c,gold,0,0,w*.776,.89*strength,.034);
 star(c,0,0,unit*.052,t,.82*strength);
 // Fine ribbons of blown snow follow the travelling pressure front.
 for(let i=0;i<6;i++){
  const trail=(i%2?-1:1)*unit*(.03+.036*i);
  c.globalAlpha=life*.55;c.strokeStyle=i%2?'#e5f4ff':'#fff7cc';c.lineWidth=unit*(.00087+.00022*i);
  c.beginPath();c.moveTo(-w*.42,trail-.07*unit);
  c.bezierCurveTo(-w*.166,trail+unit*.16*cos(i),w*.08,trail*.42,w*.23,trail);
  c.stroke();glow(c,i%2?gold:ice,w*.23,trail,unit*.043,life*.88)
 }
 c.restore()
}

function snowCascade(t){
 const c=C;
 if(t<30.091){
  if(t<29.09||t>29.97){
   winterVista(c,t);
   c.fillStyle='#0310243a';c.fillRect(0,0,w,h)
  }
  if(t>27.85)frostLight.trace(hero);
  if(t>28.098)ivoryCutout(hero)
 }else snowyPortrait(t);
 driftPrints.draw(c,t);
 snowPaper(c,t);
 if(t>29.989&&t<30.091)gustLight(c,t);
 gustRipple(c,t)
}

function ending(t){
 if(t<30.554){snowCascade(t);return}
 snowyPortrait(t);
 if(t<30.751)gustRipple(C,t)
}


function snowyPortrait(t){
 const d=t-30.27,c=C,st=Math.min(w*1.27,h),cx=w*.5,cy=h*.443;
 const zoom=smooth(30.27,32.04,t);
 winterVista(c,t+extraFlakes);
 const rebound=bell(t,34.17,.187),ring=bell(t,30.278,.117);
 const beat=ring+rebound+.73*bell(t,32.04,.245)+.52*bell(t,36.686,.205)+.74*bell(t,39.23,.29);
 glow(c,haze,cx,cy,st*.686,.31+.19*beat);
 for(let i=0;i<42;i++){
  const [a,b,s,r]=sparkles[i],x=w*a+sin(t*.45+r*24)*12,y=h*(.16+.710*b)+cos(t*.5+s*23)*8;
  glow(c,i%3?gold:ice,x,y,(s**3*.064+.008)*st,(.14+.17*r)*(.7+.27*cos(t*2.12+i)))
 }
 const asp=hero.width/hero.height,stacked=w/h<1.13;
 const H0=(hero===cameo?Math.min(h*(stacked?.651:.902),w*(phone?.936:.771)/asp):Math.min(h*(stacked?.638:.863),w*(stacked?.906:.481)/asp))*(.963+.037*zoom);
 const lift=smooth(-.149,.024,d),visibility=smooth(-.142,-.012,d);
 // The landscape takes the recoil. The face travels upright with a small
 // rigid pop and is already in place when the first syllable lands.
 const size=1-.129*(1-lift)+.018*bell(d,.014,.063);
 const H=H0*size,W=H*asp,x=cx-W*.5;
 const y0=hero===cameo?(stacked?h*.609-.5*H0:h*1.018-H0):h*(stacked?.591:.485)-.5*H0;
 const y=y0+.54*(H0-H)+(1-lift)*.055*H;
 if(d<1.27)for(let i=0;i<66;i++){
  const [a,b,s,r]=sparkles[i],angle=a*TAU,u=clamp((d+.075)*(.7+b*.74));
  const rr=st*(.133+.64*(1-(1-u)**3))*(s*.78+.48);
  const px=cx+cos(angle)*rr*1.42,py=cy+sin(angle)*rr-.12*st*u*u;
  glow(c,i%4?gold:ice,px,py,(.006+.029*r)*st,(1-u)*.83)
 }
 const disp=t+extraFlakes;
 frostLight.storm(c,disp,false,1,st);
 if(t<30.371)gustLight(c,t);
 if(visibility>.001){
  const {paper,X,Y,pad}=ivoryCutout(hero),extraX=W*pad/X,extraY=H*pad/Y;
  const raw=frostLight.wave(c,paper,x-extraX,y-extraY,W+2*extraX,H+2*extraY,disp,visibility,beat);
  const map=(a,b)=>raw((a*X+pad)/paper.width,(b*Y+pad)/paper.height);
  frostLight.stream(c,map,disp,Math.min(st,Math.max(H,W)),visibility,beat)
 }
 if(t>35.61)streak(t,cx+w*.153,h*.23,Math.min(w*.61,st*.99),(t-35.74)/1.14,-.45,ice);
 c.drawImage(valleyArt.lower,0,.714*h,w,.286*h);
 frostLight.storm(c,disp,true,1,st)
}



function words(t){
 if(!lyricsOn||t<textTrack[0][0])return; if(t<10.15){drawGroups(t);return}
 const [time,s]=textTrack[idx(textTrack.map(v=>v[0]),t)];if(!s)return;
 const dt=t-time,c=C;
 const size=Math.max(17,Math.min(h*(t<30.27?.046:.052),w/(s.length*1.38+2.3))),gap=size*.145;
 const y=offline?h*.853:Math.min(h*(phone?.766:.853),h-$('dock').offsetHeight-size*.61),x=w*.5;
 const bg=c.createLinearGradient(0,y-size*2.1,0,y+size*2.75);
 bg.addColorStop(0,'#03081300');bg.addColorStop(.41,'#02081596');bg.addColorStop(1,'#02081500');
 c.fillStyle=bg;c.fillRect(0,y-size*2.1,w,size*4.85);
 c.save();c.translate(x,y);c.textBaseline='middle';c.textAlign='center';
 c.font=size+'px STXingkai, STKaiti, KaiTi, "Songti SC", serif';
 const step=size+gap,length=step*s.length-gap;
 for(let i=0;i<s.length;i++){
  const stamps=time===30.27?[0,.23,.54,.81,1.10,1.77]:time===32.69?[0,.33,.66,.98,1.43]:time===35.66?[0,.283,.61,1.026,1.36]:time===37.95?[0,.31,.63,.96,1.28]:null;
  const delay=stamps?stamps[i]:i*.018;
  const a=ease((dt-delay+.016)/.122);
  const pos=(i-(s.length-1)/2)*step;
  c.globalAlpha=(stamps?.14:.25)+(stamps?.86:.75)*a;c.fillStyle=stamps&&Math.abs(dt-delay)<.21?'#ffda8c':'#fff6d9';c.shadowColor='#000a';c.shadowBlur=7;
  c.fillText(s[i],pos,(1-a)*size*.35);
 }
 c.shadowBlur=0;c.globalAlpha=1;
 for(let k of [-1,1]){
  const xx=k*(length*.5+size*.78);
  star(c,xx,0,size*.142,t,.93);
  const g=c.createLinearGradient(xx,0,xx+k*size*1.6,0);g.addColorStop(0,'#ffe7abcf');g.addColorStop(1,'#ffdc8600');
  c.fillStyle=g;c.fillRect(xx+k*size*.21,0,k*size*1.49,1.2)
 }
 c.restore()
}
