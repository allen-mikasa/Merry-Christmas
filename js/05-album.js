function makeScrap(i){
const e=document.createElement('canvas'),c=e.getContext('2d');e.width=e.height=540;
let seed=5483+i*17;
const R=(max=1)=>((seed=seed*16807%2147483647)/2147483647)*max;
const white='#fff7cd',deep='#580816',red='#b62023',gold='#d59441';
function stops(f,k){k.forEach((v,j)=>f.addColorStop(j/(k.length-1),v));return f}
function g(x,y,w,h,...k){return stops(c.createLinearGradient(x,y,w,h),k)}
function glow(x,y,r,...k){return stops(c.createRadialGradient(x,y,0,x,y,r),k)}
function p(k,d,w=0){let a=typeof d==='string'?new Path2D(d):d;if(w){c.lineWidth=w;c.strokeStyle=k;c.stroke(a)}else{c.fillStyle=k;c.fill(a)}}
function l(k,w,x,y,u,v){let a=new Path2D();a.moveTo(x,y);a.lineTo(u,v);p(k,a,w)}
function b(k,x,y,w,h){c.fillStyle=k;c.fillRect(x,y,w,h)}
function d(k,x,y,r,h=r){let a=new Path2D();a.ellipse(x,y,r,h,0,0,Math.PI*2);p(k,a)}
function sh(n=0,a=.38){c.shadowColor='rgba(26,8,0,'+a+')';c.shadowBlur=n;c.shadowOffsetY=n*.55;c.shadowOffsetX=n*.14;if(!n)c.shadowColor='transparent'}
function at(x,y,t,f){c.save();c.translate(x,y);c.rotate(t);f();c.restore()}
function cable(x,y,u,v,w,k=red,z='#ffc15c'){
 let h=Math.hypot(v-y,u-x);at(x,y,Math.atan2(v-y,u-x),()=>{
  b(g(0,-w/2,0,w/2,deep,k,k,deep),0,-w/2,h,w);
  for(let m=1;m<h-w/2;m+=w*1.25){l(z,w*.31,m,-w/2,m+w*.51,w*.5);l('#fff5ba88',.7,m+1,-w*.4,m+w*.49,w*.2)}
 })
}
c.lineCap=c.lineJoin='round';
if(i===0){
 const hues=[['#152d27','#2d5044','#5d7861'],['#203c32','#3f6451','#839579'],['#142d23','#2b5041','#456858'],['#244536','#557564','#b5bda2']];
 function sprig(x,y,u,v,t){
   let a=Math.atan2(v-y,u-x),h=Math.hypot(u-x,v-y);
   at(x,y,a,()=>{
    p('#5a3824',`M0 ${t} Q${h*.5} 4 ${h} 0 Q${h*.52} -4 0 ${-t}Z`);
    l('#a4744b',t*.33,0,-t*.64,h,0);
    if(t>4)for(let j=0;j<9;j++){
      let r=.13+j*.087,n=115+R(50)-48*r;
      for(let sign of [-1,1]){
        let b=sign*(.57+R(.58));
        if(j===0&&sign===1)continue;
        sprig(h*r,0,h*r+n*Math.cos(b),n*Math.sin(b),2.7)
      }
    }
    for(let j=0;j<h*1.28;j++){
       let start=R(h*.96),q=start/h,sign=R()>.5?1:-1,
           angle=sign*(.38+R(.99))*(1.04-q*.34),n=(17+R(36))*(1-q*.28);
       let hue=hues[Math.floor(R(4))];
       at(start,R(3)-1,angle,()=>{
         let curve=R(10)-5,w=1.25+R(1.8);
         p(g(0,0,n,0,...hue),`M0 0 Q${n*.46} ${curve-w} ${n} ${curve} Q${n*.41} ${curve+w} 0 0`);
         if(R()>.5)l('#d8e1c14f',.55,n*.3,curve*.54,n*.91,curve*.99);
       })
    }
   })
 }
 sh(7,.27);l('#56391e',11,50,494,154,388);sh();l('#96714d',3,49,489,154,386);
 sprig(94,449,431,95,6);
 for(let [x,y] of [[198,338],[312,208],[345,273]]){
  for(let j=0;j<5;j++){
    let u=x+Math.cos(j*2.4)*32,v=y+Math.sin(j*2.4)*31,r=16+R(8);
    l('#704c29',3,x-32,y+44,u,v);sh(7,.51);d(glow(u-r*.33,v-r*.42,r*1.47,'#ff9773','#de3225','#9e0918','#430715'),u,v,r);sh();
    d('#fff5d982',u-r*.38,v-r*.43,r*.21,r*.12);
    d('#490f14',u+r*.32,v-r*.2,2.6);
    d('#a3452b',u+r*.33,v-r*.24,1.1)
  }
 }
}else if(i===1){
 const silk=(x,y,u,v)=>g(x,y,u,v,'#540519','#941122','#db2633','#ab0d23','#6e071d','#cb1929','#640719');
 function fold(k,s){p(k,s);p('#ff9c7355',s,1.4)}
 sh(9);
 fold(silk(108,307,228,360),'M247 178 C218 274 137 251 73 449 L147 420 L182 511 C182 396 257 322 273 211Z');
 fold(silk(337,359,457,312),'M251 184 C362 190 342 292 488 371 L410 387 L393 482 C267 411 322 310 251 184Z');
 sh();
 p('#ff685445','M240 222 C170 319 130 294 76 446 C152 300 184 319 240 222');
 p('#ff756245','M270 208 C359 287 316 337 391 478 C350 348 366 288 270 208');
 p('#54061a','M45 77 Q-11 208 65 273 Q126 315 260 211 L231 137Z');
 p('#530518','M468 48 Q536 60 508 196 Q500 268 394 248 L262 195Z');
 fold(g(86,205,87,299,deep,'#860f1d','#df2931',deep),'M45 225 Q88 273 234 194 Q87 334 45 225');
 fold(g(461,174,441,266,deep,'#971327','#e73932',deep),'M279 192 C358 192 460 240 508 175 C481 278 371 273 279 192');
 sh(8);
 fold(g(152,62,105,240,'#a41223','#cc1c2a','#ef423d','#a0091e','#720616','#be1026','#7a071d'),'M263 168 C182 114 116 9 55 71 C20 116 19 201 47 240 C89 196 155 237 262 213 Z');
 fold(g(366,52,411,232,'#b10e20','#ef433f','#ca1728','#87091c','#bd132a','#690519'),'M259 161 C353 103 448 -24 497 74 Q531 145 503 208 C466 170 335 225 266 205 Z');sh();
 p('#57031199','M49 206 Q132 176 250 205 C200 203 129 143 49 206 M93 92 Q154 122 238 176 Q170 107 93 92 M282 183 Q398 107 457 125 Q333 157 282 183 M271 197 Q448 143 484 188 Q411 172 271 197');
 p('#ff8c7057','M36 132 Q79 60 166 118 Q78 45 36 132 M306 145 Q434 22 480 65 Q428 2 306 145 M91 201 Q156 200 239 209 Q154 190 91 201 M318 177 Q465 128 497 165 Q472 115 318 177');
 sh(11,.7);fold(silk(222,157,303,170),'M218 150 Q242 126 297 144 Q325 178 300 231 Q268 252 220 236 Q205 193 218 150');sh();
 p('#ff887248','M219 166 Q255 141 301 157 L293 146 Q238 135 219 166');
}else if(i===2){
 sh(13);rect();
 function rect(){b(g(30,120,501,448,'#d9bf93','#fff5d8','#d5bc97'),28,102,484,336)}
 sh();p('#ceaf7d','M28 102 L276 291 L512 102 L512 438 L28 438Z');
 p('#ead4aa','M28 105 L249 284 L28 436Z M512 105 L290 282 L512 437Z');
 sh(5);p(g(0,272,0,445,'#cfaf83','#f9e9ca','#e1c193'),'M28 438 L248 262 Q270 244 293 262 L512 438Z');
 sh(11,.45);p(g(269,99,269,315,'#eddbb8','#fff2d1','#ddc094'),'M28 102 L512 102 L287 307 Q270 322 250 306Z');sh();
 p('#b38c51','M55 112 L485 112 L270 304 Z',1.4);
 p('#fff7e6','M61 114 L479 114 L270 300 Z',1);
 for(let j=0;j<2800;j++)d('#87663e24',29+R(480),102+R(335),R(1.2),R(.5));
 cable(28,268,510,277,7);cable(28,281,510,270,4);cable(255,102,280,437,6);cable(279,102,265,437,4);
 at(270,273,-.1,()=>{
  for(let side of [1,-1]){
    let a=new Path2D();a.moveTo(0,0);a.bezierCurveTo(56*side,-83,132*side,-80,98*side,-40);a.quadraticCurveTo(66*side,-12,0,0);
    p(deep,a,6);p(gold,a,3);p(white,a,1)
  }
  let a=new Path2D();for(let j=0;j<100;j++){let u=j*Math.PI*.02,r=73+Math.sin(u*7)*2+Math.cos(u*5)*4+R(2);a.lineTo(Math.cos(u)*r,Math.sin(u)*r)}a.closePath();
  sh(9,.6);p(glow(-27,-39,125,'#ff7750','#a80e1a','#66091a'),a);sh();
  d('#ff8d6c',1,3,60);d('#6f0916',0,-1,60);
  d(glow(16,34,102,'#e53225','#9c0717','#680718'),1,2,57);
  let heart='M0 40 C-8 31 -45 10 -43 -14 C-43 -42 -14 -46 0 -25 C13 -45 43 -43 43 -15 Q47 5 0 40';
  sh(6,.74);p(glow(-14,-28,70,'#e44d30','#ba1720','#790516'),heart);sh();p(g(0,-35,0,40,'#ffab7c','#ea5038','#570614'),heart,3);
 })
}else if(i===3){
 let verts=[];for(let j=0;j<10;j++){let a=j*Math.PI/5,r=j%2?105:240;verts.push([270+Math.sin(a)*r,286-Math.cos(a)*r])}
 let outline=new Path2D();verts.forEach(([x,y])=>outline.lineTo(x,y));outline.closePath();
 sh(11);p('#a26b2b',outline);sh();
 for(let j=0;j<10;j++){
   let [x,y]=verts[j],[u,v]=verts[(j+1)%10];
   for(let n=0;n<150;n++){
     let t=n/150,a=270+(x-270)*t,h=286+(y-286)*t,r=270+(u-270)*t,s=286+(v-286)*t;
     l(g(a,h,r,s,...(j%2?['#a26622','#f4c668','#fff3a5','#d09333']:['#75451f','#a7631f','#dfb44f','#936126'])),2.9,a,h,r,s);
     l(R()>.5?'#fffdb773':'#57280b53',.8,a,h,r,s)
   }
   cable(x,y,u,v,10,'#ca8f32',white);
 }
 for(let j=0;j<10;j++){let [x,y]=verts[j];l('#8a4d16',2,270,286,x,y);l('#fff9b8',1,270,285,x,y)}
 d(glow(264,283,24,white,gold,'#6b390f'),270,286,19);
 for(let j=0;j<55;j++){let t=j*.11424;let x=270+17*Math.cos(t),y=36+16*Math.sin(t);d(glow(x-2,y-2,6,white,gold,'#743d15'),x,y,4)}
}else{
 sh(9);b('#e8d5a4',78,22,384,496);sh();
 c.globalCompositeOperation='destination-out';
 for(let t of [78,462])for(let y=22;y<=520;y+=16)d('black',t,y,5);
 for(let t of [22,518])for(let x=78;x<=462;x+=16)d('black',x,t,5);
 c.globalCompositeOperation='source-over';
 for(let [n,k] of [[16,'#892c25'],[20,white],[23,'#9d3026'],[39,'#eed9ab'],[43,'#932c21'],[45,'#153d39']])b(k,78+n,22+n,384-2*n,496-2*n);
 for(let n=0;n<4;n++)at(n%2?432:108,n<2?52:488,.75,()=>{b(white,-7,-7,14,14);d(red,0,0,4)});
 c.save();c.beginPath();c.rect(126,70,288,400);c.clip();
 b(g(0,76,0,332,'#133438','#2f6356','#cb995b'),125,70,290,402);d('#f6cc73',313,181,71);
 for(let n=0;n<48;n++){let x=R(373)+64,y=R(118)+80;l(white,.85,x-4,y,x+4,y);l(white,.85,x,y-4,x,y+4)}
 p('#34574c','M124 296 L201 190 L266 242 L339 211 L418 278 L413 389 L125 375Z');
 p('#efe3b7','M144 268 L201 190 L266 242 L220 222 L226 240 L201 204 L163 254 L183 226Z M280 236 L339 211 L411 276 L341 219 L366 248 L322 226Z');
 d('#e5d59f',257,437,317,134);
 for(let j=0;j<7;j++)at(137+R(245),315+R(26),0,()=>{c.scale(.46,.46);p('#143831','M0 -211 L-42 -59 L-21 -72 L-54 -6 L55 -6 L22 -72 L43 -57Z')});
 b('#9f3729',183,291,110,74);b('#532b28',293,291,73,74);
 p('#902e21','M172 292 L237 222 L300 292Z');
 p('#edd9a7','M237 219 L321 219 L377 293 L301 293Z');
 p('#fff4ca','M161 295 L236 214 L323 214 L378 289 L365 284 L317 224 L237 224 L180 296Z');
 d(gold,237,266,11);b('#4f2925',223,313,25,52);
 for(let x of [192,261,303,339]){b('#ffc459',x,308,20,28);b('#733225',x+9,308,2,28);b('#733225',x,320,20,2)}
 p('#fff0bd','M125 411 Q238 353 415 378 L415 472 L124 472Z');
 for(let [x,y,s] of [[121,409,1.13],[401,411,.95],[159,463,.66],[372,461,.53]])at(x,y,0,()=>{
   c.scale(s,s);for(let j=0;j<7;j++){let y=-242+j*30,w=16+j*8;p('#113630',`M0 ${y} L${-w} ${y+79} L0 ${y+66} L${w} ${y+79}Z`);l('#e6daaa',3,0,y,-w,y+79)}
 });
 for(let n=0;n<250;n++)d('#fff6dba3',125+R(290),70+R(400),R(2.4));
 c.restore();
 for(let y=75;y<472;y+=16)for(let x of [108,432])d('#f3dfa1',x,y,3.1);
 for(let x=133;x<410;x+=16)for(let y of [52,488])d('#f3dfa1',x,y,3.1);
}
const img=c.getImageData(0,0,540,540),a=img.data;
for(let u=0;u<a.length;u+=4){let n=R(i===4?43:30)-(i===4?22:15);a[u]+=n;a[u+1]+=n;a[u+2]+=n}
c.putImageData(img,0,0);return e
}

// A bound album. Everything except the camera and reflections stays put in page space.
const albumShot=(()=>{
 const map=[
  [0,0,-.058],[1,0,.047],
  [1,1,.034],[2,1,-.044],[3,1,.032],[4,1,-.023],[5,1,.052],
  [4,2,-.061],[5,2,.045],
  [5,3,-.033],[4,3,.029],[3,3,-.033],[2,3,.044],[1,3,-.016],[0,3,.041]
 ];
 const pos=map.map(([i,j,r],k)=>[908+i*1088+Math.sin(7.3*k)*18,624+j*892+Math.sin(4.7*k)*14,r]);
 const decor=Array.from({length:5},(_,i)=>plates['trim'+i]);
 let surface=null,ratio=1,cached,oldKey='';
 const W=7264,H=3920;
 // Both versions of the album and the flying print use the very same mount.
 // On narrow strips, shrink the corners and tape along with the border.
 function mount(pic){
  const {w:ww,h:hh}=printFit(pic,862,680);
  const trim=clamp(Math.min(ww,hh)/290,.09,1);
  return {ww,hh,fw:ww+50*trim,fh:hh+64*trim,trim}
 }
 function create(){
  const thumb=!offline&&Math.min(innerWidth,innerHeight)<624;
  ratio=offline?(fastExport?.73:1):thumb?.418:.553;
  const canvas=surface??document.createElement('canvas');
  canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
  let z=316615;
  const R=(n=1)=>((z=z*16807%2147483647)/2147483647)*n;
  const c=canvas.getContext('2d',{alpha:false});
  c.scale(ratio,ratio);
  const rect=(x,y,ww,hh,f)=>{c.fillStyle=f;c.fillRect(x,y,ww,hh)};
  const dot=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  function stroke(p,color,width){
   c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(p[0],p[1]);
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.stroke()
  }
  function rectline(x,y,ww,hh,f,l){c.strokeStyle=f;c.lineWidth=l;c.strokeRect(x,y,ww,hh)}
  function ramp(x,y,xx,yy,...stops){const g=c.createLinearGradient(x,y,xx,yy);stops.forEach((k,i)=>g.addColorStop(i/(stops.length-1),k));return g}
  // Preview uses the pre-printed page and adds just the selected photographs.
  // Keep the fine-grained procedural original for full-resolution output.
  if(!offline||fastExport){
   c.drawImage(plates.book,0,0,W,H);
   for(let k=0;k<15;k++){
    const [x,y,angle]=pos[k],pic=img(k),{ww,hh,fw,fh,trim}=mount(pic);
    const a=-fw*.5,b=-fh*.5;
    c.save();c.translate(x,y);c.rotate(angle);
    rect(a-1,b+8,fw+9,fh+10,'#0004');rect(a+2,b+4,fw+3,fh+5,'#0005');
    rect(a,b,fw,fh,ramp(a,b,-a,-b,'#f6eed5','#fff7df','#ebd7b9'));
    const ix=a+25*trim,iy=b+24*trim;
    c.drawImage(pic,ix,iy,ww,hh);rectline(ix,iy,ww,hh,'#30180066',2*trim);
    for(const i of [-1,1])for(const j of [-1,1]){
     c.save();c.scale(i,j);c.translate(fw*.5,fh*.5);c.scale(trim,trim);
     c.fillStyle=ramp(-45,-11,3,10,'#91693a','#fbe3a6','#966330');
     c.beginPath();c.moveTo(12,12);c.lineTo(-66,12);c.lineTo(12,-66);c.closePath();c.fill();
     stroke([-42,6,6,-42],'#715933',1.4);c.restore()
    }
    if(k%3!==2){
     c.translate((k%2?-.115:.135)*fw,b+2*trim);c.scale(trim,trim);c.rotate(.071*sin(k*5.63)-.1);
     rect(-104,-24,208,49,k%3?'#e1cda6d9':'#a3312fef');
     if(k%3===0)for(let j=-100;j<90;j+=21)stroke([j,-24,j+22,24],'#f7cf9e88',6)
    }
    c.restore()
   }
   surface=canvas;cached=album;oldKey=plan.slice(photoOffset,photoOffset+15).join('-');
   return
  }
  let texture=document.createElement('canvas');texture.width=texture.height=384;
  const b=texture.getContext('2d'),pix=b.createImageData(384,384);
  for(let i=0;i<pix.data.length;i+=4){
   const n=R(255);pix.data[i]=pix.data[i+1]=pix.data[i+2]=n;pix.data[i+3]=36
  }
  b.putImageData(pix,0,0);
  for(let j=0;j<384;j+=3){
   b.fillStyle=j%2?'#fff1cc13':'#03091515';b.fillRect(0,j,384,1);b.fillRect(j,0,1,384)
  }
  for(let j=0;j<700;j++){
   const x=R(384),y=R(384);b.strokeStyle=j%2?'#cbb98a28':'#03161233';b.lineWidth=.76;b.beginPath();b.moveTo(x,y);b.lineTo(x+R(13)-5,y+R(8)-4);b.stroke()
  }
  const pat=c.createPattern(texture,'repeat');
  rect(0,0,W,H,'#4a201e');rect(0,0,W,H,pat);
  rect(112,27,W-218,H-54,'#1f100c');
  for(let i=0;i<8;i++)rect(138+i*3,44+i*3,W-257-i*6,H-83-i*6,i%2?'#847559':'#c0a779');
  rect(155,65,W-293,H-132,ramp(0,0,W*.2,H,'#112d2a','#183b36','#112e2c','#193533'));
  c.save();c.globalCompositeOperation='overlay';rect(155,65,W-293,H-132,pat);c.restore();
  rect(155,65,255,H-132,ramp(155,0,410,0,'#040c10cf','#020a1088','#09181115','#0000'));
  rectline(351,131,W-560,H-262,'#d4ab6582',2);rectline(360,140,W-578,H-280,'#d4ab6559',1);
  c.setLineDash([7,7]);rectline(95,20,W-176,H-40,'#e0bd8abc',2);c.setLineDash([]);
  for(let y=240;y<H-80;y+=212){
   const x=263;
   dot(x,y,35,'#071412');dot(x,y,30,'#aa8251');dot(x,y,26,'#38271f');dot(x,y,23,'#030f0e');
   c.save();c.shadowBlur=16;c.shadowOffsetY=13;c.shadowColor='#000c';c.lineCap='round';
   const rg=ramp(38,y,259,y,'#5c3e2b','#b38a59','#ffecba','#8b6532','#d1ad70','#72513a');
   c.strokeStyle=rg;c.lineWidth=24;c.beginPath();c.moveTo(78,y+5);c.bezierCurveTo(110,y-20,215,y-35,263,y);c.stroke();
   c.shadowBlur=0;c.shadowOffsetY=0;c.lineWidth=2.6;c.strokeStyle='#ffefbd97';c.stroke();c.restore()
  }
  for(let k=0;k<8600;k++){
   const x=R(W-580)+360,y=R(H-300)+150;
   dot(x,y,R(1.7)+.3,'rgba(234,205,136,'+(.1+R(.38))+')')
  }
  for(let k=0;k<148;k++){
   const x=R(W-640)+390,y=R(H-360)+180;
   c.save();c.translate(x,y);c.rotate(R(.5));const size=6+R(13);c.scale(size,size);c.fillStyle='#f1d997b0';
   c.fill(new Path2D('M0 -1.3 Q.06 -.08 .88 0 Q.06 .08 0 1.3 Q-.06 .08 -.88 0 Q-.06 -.08 0 -1.3'));c.restore()
  }
  function mark(i,x,y,size,a,shadow=.6){
   c.save();c.translate(x,y);c.rotate(a);
   c.shadowColor='rgba(0,5,10,'+shadow+')';c.shadowBlur=16;c.shadowOffsetY=9;c.shadowOffsetX=3;
   c.drawImage(decor[i],-size/2,-size/2,size,size);c.restore()
  }
  function tape(x,y,a,n,trim){
   c.save();c.translate(x,y);c.rotate(a);c.scale(trim,trim);
   const color=['#a3312fef','#e1cda6d9','#28534bf0'][n];
   c.beginPath();c.moveTo(-104,-25);c.lineTo(104,-25);
   for(let j=0;j<16;j++)c.lineTo(104-R(8),j*3.3-25);
   c.lineTo(-104,25);for(let j=0;j<16;j++)c.lineTo(-104+R(8),25-j*3.3);
   c.closePath();c.fillStyle=color;c.fill();c.clip();
   if(n===0)for(let j=-120;j<=130;j+=21)stroke([j,-28,j+23,28],'#f7cf9e88',6)
   if(n===2)for(let j=-92;j<=97;j+=21)dot(j,0,3,'#ffe1a3');
   c.globalAlpha=.43;rect(-104,-25,208,50,pat);c.restore()
  }
  function mounted(k){
   const [x,y,a]=pos[k],pic=img(k),{ww,hh,fw,fh,trim}=mount(pic);
   c.save();c.translate(x,y);c.rotate(a);
   const u=-fw*.5,v=-fh*.5;
   c.shadowColor='#02090ce0';c.shadowBlur=21*ratio;c.shadowOffsetY=11*ratio;c.shadowOffsetX=4*ratio;
   rect(u,v,fw,fh,'#f8e7c6');c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0;
   rect(u,v,fw,fh,ramp(u,v,-u,-v,'#f5ebd5','#fff8e6','#eaddc3'));rect(u,v,fw,fh,pat);
   const ix=u+25*trim,iy=v+24*trim;
   c.drawImage(pic,ix,iy,ww,hh);
   rectline(ix,iy,ww,hh,'#32160075',1.75*trim);
   rect(ix,iy,ww,hh,ramp(u,v,-u,-v,'#fff9dc17','#ffd89900','#4d16020d'));
   for(let s of [-1,1])for(let d of [-1,1]){
    c.save();c.scale(s,d);c.translate(fw*.5,fh*.5);c.scale(trim,trim);
    c.beginPath();c.moveTo(12,12);c.lineTo(-66,12);c.lineTo(12,-66);c.closePath();
    c.shadowColor='#150e0966';c.shadowBlur=4;c.shadowOffsetY=3;c.fillStyle=ramp(-49,-16,6,12,'#8b6137','#ffe4a2','#b07638','#f6d7a1');c.fill();c.shadowColor='transparent';
    stroke([-48,8,8,-48],'#705132',1.6);stroke([-37,8,8,-37],'#79542bb0',1);c.restore()
   }
   if(k%3!==2)tape((k%2?-.115:.135)*fw,v+2*trim,.071*sin(k*5.63)-.1,k%3,trim);
   c.restore()
  }
  for(let i=0;i<15;i++)mounted(i);
  mark(0,437,365,365,-.65);mark(1,480,322,190,-.27);
  mark(4,1458,812,204,.275);mark(3,2450,260,193,.19);
  mark(0,2495,838,424,.61);mark(4,568,1328,288,-.28);
  mark(0,1203,1488,561,.25);mark(1,1420,1538,187,.19);
  mark(2,944,1760,525,-.22);mark(3,2527,1803,147,.17);
  mark(0,3630,1848,267,.06);mark(4,4751,1370,173,.18);mark(3,5895,1285,201,-.05);
  mark(0,6854,1639,367,-.4);mark(1,6848,1673,172,.34);
  mark(2,4567,2413,689,-.21);mark(4,5791,2540,180,.25);
  mark(0,6854,2242,412,-.15);mark(3,6841,2395,194,-.1);
  mark(3,6857,3138,278,.1);mark(0,5856,3546,381,-.87);mark(1,5841,3483,182,-.23);
  mark(4,4698,3151,188,.12);mark(0,3603,3020,298,.18);
  mark(3,2551,3348,139,-.235);mark(1,1470,3087,163,.25);
  mark(0,548,3530,394,-1.41);mark(4,488,3477,182,-.36);
  const lampRows=[1039,1959,2831,3765];
  c.save();c.lineWidth=3;
  for(const [n,y] of lampRows.entries()){
   const yy=x=>y+19*sin(x/201+n)+26*sin(x/466+n*2);
   c.strokeStyle='#080a09b3';c.beginPath();for(let x=190;x<W-160;x+=8)c.lineTo(x,yy(x));
   c.stroke();c.translate(0,-2);c.lineWidth=1.8;c.strokeStyle='#cc985daa';c.stroke();c.translate(0,2);
   for(let x=303;x<W-190;x+=164+R(94)){
    const v=yy(x),r=6+R(4);
    dot(x,v,12,'#3c2619');
    glow(c,gold,x,v,r*8,.88);glow(c,haze,x,v,r*13,.32);
    dot(x,v,r*.87,'#fff2c8');dot(x,v-1,r*.41,'white')
   }
  }
  c.restore();
  surface=canvas;cached=album;oldKey=plan.slice(photoOffset,photoOffset+15).join('-')
 }
 function ready(){if(!surface||cached!==album||(offline&&!fastExport)!==(ratio===1)||(fastExport&&ratio!==.73)||oldKey!==plan.slice(photoOffset,photoOffset+15).join('-'))create()}
 const easePos=t=>{t=clamp(t);return t*t*t*(t*(6*t-15)+10)};
 const flights=[0,.233,.266,.14,.14,.14,.137,.29,.24,.26,.125,.132,.141,.136,.14];
 const sizes=[.998,.925,.818,.809,.827,.838,.901,.897,.914,.809,.797,.811,.829,.843,.937];
 const roll=[.091,-.097,-.066,-.018,.044,.081,-.036,.076,-.041,.002,.045,.027,.006,-.017,-.064];
 function pose(t){
  const j=Math.min(idx(times,t),14),next=Math.min(14,j+1);
  const from=pos[j],to=pos[next],length=flights[next];
  const q=j===14?0:clamp(1+(t-times[next])/length),u=easePos(q),run=sin(pi*u);
  const v=1-smooth(.055,.827,t),fly=smooth(9.758,10.24,t);
  const baseZoom=Math.min(h,w*1.109)*.001,example=album===examples;
  const swing=1-(length>.27?.123:.032)*run,breath=1+.011*sin(t*4);
  const dx=21*sin(2*t-.5)+v*(example?34:7);
  const dy=14*cos(1.6*t)+v*(example?81:12)-fly*52;
  const x=mix(from[0],to[0],u)+dx+run*(to[1]-from[1])*.11;
  const y=mix(from[1],to[1],u)+dy-run*(to[0]-from[0])*(length>.26?.087:.018);
  const a=mix(roll[j],roll[next],u)+.016*sin(t*1.9)+run*.026*(to[0]>from[0]?1:-1)+v*.027+fly*.053;
  const ca=cos(a),sa=sin(a),skew=.018*ca-.975*sa,rise=.018*sa+.975*ca;
  function zoom(i){
   const pic=img(i),lock=Math.min(1,pic.width/pic.height*1.086);
   const normal=baseZoom*sizes[i]*breath*(1+(1-lock)*.12);
   if(example)return normal*(1+1.45*Math.pow(v,2.65));
   // Fit the rotated mount, not just the unrotated image. Include drift and
   // paper corners, but leave the deliberate page-to-page flight untouched.
   const {fw,fh,trim}=mount(pic),rot=pos[i][2],cr=cos(rot),sr=sin(rot);
   const X=fw*.5+12*trim,Y=fh*.5+15*trim;
   const halfW=Math.abs(ca*cr+skew*sr)*X+Math.abs(skew*cr-ca*sr)*Y+Math.abs(ca*dx+skew*dy);
   const halfH=Math.abs(sa*cr+rise*sr)*X+Math.abs(rise*cr-sa*sr)*Y+Math.abs(sa*dx+rise*dy);
   const fit=Math.min(w*.47/halfW,h*.416/halfH);
   const rest=Math.min(normal,fit*(i===0?.91:1));
   return mix(rest,Math.min(fit,normal*1.52),v*v)
  }
  const z=mix(zoom(j),zoom(next),u)*swing*(1+fly*.63);
  return {x,y,a,z,q,j,run}
 }
 function light(x,y,r,g){
  const c=C,gl=c.createRadialGradient(x,y,0,x,y,r);gl.addColorStop(0,g);gl.addColorStop(1,'#ddaa5e00');c.fillStyle=gl;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function frame(t,over=null){
  ready();
  const c=C,shot=over||pose(t),wide=w/h>1.25;
  const center=over?.cy??h*(phone?.455:.449),sx=over?.cx??w*.5;
  c.save();c.fillStyle='#141f20';c.fillRect(0,0,w,h);
  const ns=offline&&!fastExport&&shot.run>.075?4:1;
  const shutter=(offline?.006:.004);
  for(let j=0;j<ns;j++){
   const l=ns===1?shot:(over?.sample??pose)(t+shutter*(j/(ns-1)-.5));
   c.save();c.translate(sx,center);
   c.rotate(l.a);c.transform(l.z,0,l.z*.018,l.z*.975,0,0);
   c.translate(-l.x,-l.y);c.globalAlpha=1/(j+1);
   if(useAlbum&&t>3.35&&t<4.36){c.save();c.translate(W,1516);sceneSet.woodBase();c.restore()}
   c.drawImage(surface,0,0,W,H);c.restore()
  }
  c.save();if(offline&&!fastExport)c.globalCompositeOperation='screen';
  if(!offline)glow(c,haze,w*(.246+.19*sin(t*.55)),h*.05,h*.86,.184);
  else light(w*(.246+.19*sin(t*.55)),h*.05,h*.86,'#ffd49522');
  const beam=w*.5+w*1.08*sin(.614*t-.96);
  const g=c.createLinearGradient(beam-w*.143,0,beam+w*.165,h*.12);
  g.addColorStop(0,'#ffeba000');g.addColorStop(.3,'#ffeba00c');g.addColorStop(.55,'#ffefd216');g.addColorStop(1,'#ffefd200');
  c.fillStyle=g;c.fillRect(0,0,w,h);c.restore();
  previewLight('album',c=>{
   const falloff=c.createRadialGradient(sx,center,h*.123,sx,center,Math.hypot(w*.59,h*.53));
   falloff.addColorStop(0,'#030d1400');falloff.addColorStop(.46,'#020d1307');falloff.addColorStop(.74,'#03101a39');falloff.addColorStop(1,'#010711be');
   c.fillStyle=falloff;c.fillRect(0,0,w,h);
   const low=c.createLinearGradient(0,h*.661,0,h);
   low.addColorStop(0,'#040b1300');low.addColorStop(.7,'#040b139b');low.addColorStop(1,'#010815e2');
   c.fillStyle=low;c.fillRect(0,h*.66,w,h*.34);
  },!!over);
  for(let i=0;i<64;i++){
   const [a,b,s,r]=sparkles[i];
   const x=(w*(a+.154)+sin(t*.4+s*19)*19-shot.x*.018+w)%w;
   const y=(h*(b+.31)-t*13*s-shot.y*.021+h)%h;
   const r2=r>.88?h*.013:h*.003;
   glow(c,r>.13?gold:ice,x,y,r2*(.74+.72*r),(.15+.1*sin(t*2+r*62))*s)
  }
  c.restore()
 }
 function edge(c){
  ready();c.save();
  c.fillStyle='#150b0842';c.fillRect(-W+13,-1502,W,H);
  c.drawImage(surface,-W,-1516,W,H);c.restore()
 }
 return {frame,ready,pose,edge,mount};
})();

