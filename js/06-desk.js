function deskArt(index){
 const c=document.createElement('canvas'),g=c.getContext('2d');
 [c.width,c.height]=[[1400,1030],[880,880],[360,1450],[1400,1050]][index];
 g.lineCap=g.lineJoin='round';
 let seed=27529;
 const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),
 save=(x=0,y=0,rot=0,scale=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(scale,scale)},end=()=>g.restore(),
 grad=(a,cols)=>{cols.forEach((v,i)=>a.addColorStop(i/(cols.length-1),v));return a},
 L=(x,y,u,v,...cols)=>grad(g.createLinearGradient(x,y,u,v),cols),
 R=(x,y,w,...cols)=>grad(g.createRadialGradient(x,y,0,x,y,w),cols),
 draw=(a,f,s,w=1)=>{if(f){g.fillStyle=f;g.fill(a)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(a)}return a},
 p=(d,...z)=>draw(new Path2D(d),...z),
 l=(d,s,w)=>p(d,null,s,w),
 oval=(x,y,a,b,...z)=>{const t=new Path2D();t.ellipse(x,y,a,b,0,0,7);return draw(t,...z)},
 circle=(x,y,a,...z)=>oval(x,y,a,a,...z),
 rect=(x,y,w,h,k,...z)=>{let t=new Path2D();t.roundRect(x,y,w,h,k);return draw(t,...z)},
 shadow=(blur=0,x=0,y=0,col='#38120a70')=>{g.shadowColor=blur?col:'transparent';g.shadowBlur=blur;g.shadowOffsetX=x;g.shadowOffsetY=y},
 brass=['#623a1f','#b27737','#fff1bd','#c68a3b','#fff0ac','#8d5529','#482916'],
 gold='#bb8b42',ink='#224539',paper='#fff6dd',red='#b82431',
 heart=(x,y,s,f,b)=>{save(x,y,0,s);p('M0 33 C-8 22 -42 4 -37 -16 C-34 -34 -14 -39 0 -21 C14 -39 34 -34 37 -16 C42 4 8 22 0 33Z',f,b,2);end()},
 foliage=(x,y,k,s=1)=>{save(x,y,k,s);l('M0 0 Q8 -94 -36 -172',gold,2.2);
 for(let i=0;i<6;i++){
  let t=i/6,xx=16*t*(1-t)-36*t*t,yy=-188*t*(1-t)-172*t*t;
  for(let j of [-1,1]){save(xx,yy,(j<0?-1:.85)-.4*t,1-t*.45);
   p('M0 0 Q-22 -31 0 -62 Q19 -24 0 0',L(-7,-6,8,-54,'#284d40','#759277','#426459'));
   l('M0 -3 Q-1 -26 0 -49','#f6ce7d',1);end()}
 }
 for(let i=0;i<6;i++){let u=-30+r()*40,v=-152-r()*37;l('M-23 -140 L'+u+' '+v,gold,1.2);circle(u,v,5+r()*2,R(u-2,v-3,9,'#ffaf79','#c7392f','#751a24'))}
 end()};
 if(index===0){
  shadow(22,4,9);p('M50 493 L598 175 Q700 102 802 175 L1350 493 L1350 993 H50Z',L(0,189,0,709,'#b52a32','#8b1d28','#500f19'));shadow();
  shadow(19,2,9);
  rect(113,40,1174,912,5,L(135,70,555,933,'#fff9e8','#fffbef','#fff7e3','#e4c49d'),'#eed5a4',2);shadow();
  rect(143,70,1114,830,1,null,gold,2);rect(151,78,1098,815,1,null,'#d8b576',1);
  for(let m of [-1,1]){
   save(700,0);g.scale(m,1);
   p('M457 67 H562 V172 H541 Q526 104 457 89',paper);
   foliage(550,216,-.53,.95);foliage(523,79,-1.27,.72);
   l('M375 70 Q458 79 487 120 Q537 129 557 255',gold,1.7);
   for(let i=0;i<8;i++)circle(347-i*13,74,1.4,gold);
   end();
  }
  l('M545 100 H628 L651 107 H664 M736 107 H749 L772 100 H855',gold,2);
  heart(700,104,.56,L(-33,0,25,32,'#986226','#dbac5a','#f8d384','#ad7530'));
  for(let i of [-1,1]){save(700,0);g.scale(i,1);p('M568 620 Q578 562 644 547 L650 548 V989 H562Z','#56182211');end()}
  shadow(18,0,-5,'#440e1260');
  p('M48 493 L856 979 L48 989Z',L(30,470,460,1010,'#e64842','#bb2431','#8e1929'),'#f98767',2);
  p('M1352 493 L544 979 L1352 989Z',L(1460,510,1063,990,'#eb5341','#c52630','#981728'),'#fc8d6a',2);shadow();
  l('M60 519 L586 837 M1340 519 L814 837','#f7b771',2);
  shadow(17,2,-4);
  p('M48 985 L632 681 Q700 645 768 681 L1352 985 Q1352 999 1337 999 H63 Q48 999 48 985Z',L(657,666,710,1010,'#f45942','#cc2930','#ae2029'),'#fc8660',2);shadow();
  l('M82 990 L644 698 Q699 666 756 698 L1318 990','#ffce86',2.5);
  for(let side of [-1,1]){save(700,811);g.scale(side,1);foliage(55,2,1.53,.64);end()}
  save(700,813,-.11);
  shadow(13,3,8);let d='';
  for(let i=0;i<44;i++){let t=i*Math.PI/22,a=99+Math.sin(5*t)*4+r()*5;d+=(i?'L':'M')+Math.cos(t)*a+' '+Math.sin(t)*a}
  p(d+'Z',L(-68,-77,63,74,'#ff8964','#c73028','#7c1020','#d84732'),'#911727',2);shadow();
  circle(0,0,85,L(-67,-65,63,65,'#8a1d23','#ff7852','#ac1421','#fc7851'));
  circle(0,0,76,R(22,61,145,'#ef5b3d','#b81721','#6a111a'),'#77161a',3);
  for(let i=0;i<36;i++)circle(Math.cos(i*.17453)*66,Math.sin(i*.17453)*66,1.9,'#f5b164');
  shadow(5,1,3);heart(0,1,1.16,L(-38,-30,29,40,...brass),'#fad482');shadow();end();
 }else if(index===1){
  save(399,420);
  shadow(23,8,14);circle(0,0,359,L(-232,-323,203,342,'#fffde8','#d6be9d','#fffceb','#a88367'));shadow();
  circle(0,-4,354,L(-312,-280,340,243,'#e1c498','#fffdeb','#faeacf','#c5ae92','#fff7e4'),gold,3);
  circle(0,-4,341,null,'#bd8f4d',2);circle(0,-4,336,null,'#dbba74',1);
  circle(0,0,321,R(-26,-26,351,'#ad896e','#ae927a','#c8ae90','#ffedd2','#fffaea','#e8d4b5'));
  circle(0,0,256,null,'#fffdf2',4);
  save(0,0,-.29);shadow(19,13,20);
  p('M191 -68 C371 -139 407 93 203 72 L202 33 C323 48 323 -64 197 -34Z','#8a1c29');shadow();
  l('M206 -57 C345 -100 370 87 212 49','#bd2733',28);l('M213 -64 C338 -102 360 56 246 50','#f66c56',9);end();
  shadow(24,13,21);circle(0,0,242,L(-195,-166,175,174,'#ea5543','#b71c29','#5a091b'));shadow();
  circle(-3,-5,237,L(-160,-165,164,172,'#ff8f72','#da2f34','#a00d21','#e9473e','#940819'));
  circle(-1,-6,222,L(-193,-127,122,210,'#ab8056','#fbe4c2','#fffceb'),'#ffffde',6);
  circle(1,0,213,R(-35,-45,269,'#b26630','#b66932','#a14a1b','#743116','#48220f'));
  for(let i=0;i<3600;i++){
   let t=r()*6.283,a=204-51*r()**2,x=a*Math.cos(t),y=a*Math.sin(t),b=.25+r()**4*3.8;
   circle(x,y,b,r()>.52?'#ffd08044':'#54211140',b>2?'#ffe9a563':null,.8);
  }
  save(-3,8,-.18);
  for(let i=0;i<6;i++){
    save(0,-11*i,.02*i,1-i*.114);
    p('M0 142 C-22 99 -153 41 -150 -48 C-144 -146 -42 -145 0 -75 C42 -145 144 -146 150 -48 C153 41 22 99 0 142Z',i===5?'#fff6cf':L(-85,-116,52,136,'#fff7da','#f7d492','#fff7cc'));
    if(i<5)p('M0 119 C-47 67 -161 -16 -128 -89 C-121 -82 -113 -133 0 -63 C113 -133 121 -82 128 -89 C161 -16 47 67 0 119Z',L(0,-106,0,106,'#bc6027','#df9c55','#b86926'));
    end();
  }
  p('M-10 -96 Q-18 56 0 160 Q14 174 17 175 Q1 147 9 -96Z','#fff4ca');end();
  l('M-194 -32 A197 197 0 0 1 -140 -141 M176 78 Q147 146 90 168','#ffdfa975',4);
  end();
  save(709,484,.39);shadow(17,7,7);
  let spoon='M-10 -103 C-135 -211 -33 -348 30 -270 Q88 -197 10 -103 Q1 106 19 251 C29 304 -29 304 -19 251 Q1 106 -10 -103Z';
  p(spoon,L(-22,0,24,0,...brass),'#986335',2);shadow();
  oval(-3,-204,52,83,L(-66,-237,40,-171,...brass));
  oval(-3,-202,46,76,L(-32,-256,32,-130,'#805329','#be8f4b','#fff6ce','#e4b360','#b67c31'));
  l('M-3 -83 Q-3 119 -9 253','#fff2be',3);end();
  for(let [x,y,k] of [[129,769,.63],[206,807,-1.28],[88,702,-.52],[776,137,.48],[728,91,-1.26]]){
   save(x,y,k);shadow(8,4,7);oval(0,0,23,36,R(-9,-17,49,'#ae754b','#653116','#311711'));shadow();
   l('M0 -32 C18 -13 -17 9 0 31','#25100b',6);l('M-2 -32 C13 -13 -20 9 -3 29','#bb8355',2);end();
  }
 }else if(index===2){
  save(180,0);
  const metal=L(-72,0,72,0,...brass),green=L(-67,0,67,0,'#07171b','#16463d','#477966','#184539','#092d2e','#021d21','#2f574e');
  shadow(15,9,8);
  p('M-70 568 L-52 336 L-32 294 L-68 202 Q-33 134 -4 36 H4 Q33 134 68 202 L32 294 L52 336 L70 568 L71 1189 Q71 1320 42 1396 Q0 1420 -42 1396 Q-71 1320 -71 1189Z',green);shadow();
  p('M-38 310 L-72 202 Q-33 134 -4 36 H4 Q33 134 72 202 L38 310Z',metal,'#69442a',3);
  l('M0 36 V183','#3b271e',3);circle(0,184,9,'#2a1b18','#eac06b',3);
  for(let side of [-1,1]){save();g.scale(side,1);l('M5 100 Q24 172 58 208 L31 289 M8 143 Q27 194 43 212 Q32 257 14 232 Q3 217 23 212 Q36 220 23 225','#735123',2.5);end()}
  heart(0,266,.33,'#705638');
  rect(-64,302,128,35,11,metal);rect(-76,533,152,52,8,metal);
  for(let [x,y,w,h] of [[-67,344,134,7],[-75,521,150,5],[-74,597,148,10],[-73,611,146,4],[-65,1282,130,10],[-61,1300,122,6],[-49,1386,98,16]])rect(x,y,w,h,3,metal);
  for(let i=0;i<7;i++)l('M-57 '+(357+i*18)+' h114','#04191a66',2);
  for(let i=0;i<12;i++){save(0,558,i*Math.PI/6);end()}
  l('M-33 635 V1155 Q-33 1285 -22 1359','#d5f4d137',5);
  for(let i=0;i<8;i++)p('M'+(-63+18*i)+' 558 l8 -12 8 12 -8 12Z',null,'#715021',2);
  end();
 }else{
  shadow(17,2,9);rect(30,57,1340,960,35,L(0,0,1420,0,'#552b25','#ab5e37','#351c22','#7f3726','#4a201e'));shadow();
  rect(42,67,1316,934,30,null,'#d19f5e',3);
  for(let side of [-1,1]){
   save(700,0);g.scale(side,1);
   for(let i=7;i>=0;i--){
    save(i*2.6,i*4.5);
    p('M0 93 Q91 40 234 45 L620 62 L620 953 L233 933 Q86 927 0 980Z',i?(i%2?'#eddebc':'#d7bb96'):L(0,0,620,0,'#af8a65','#f0ddbc','#fff8df','#fff9e8','#fff9e6','#fff4d9'),'#b49768',1.3);end();
   }
   l('M1 94 Q42 69 90 61 M3 975 Q62 952 124 939','#fdf4d6',3);
   end();
  }
  for(let i=0;i<9;i++){oval(700,137+i*96,4,8,'#806950');l('M700 '+(137+i*96)+' v57','#dbc299',3)}
  p('M1108 49 L1112 171 L1141 147 L1170 172 L1167 51Z',L(1108,0,1172,0,'#811822','#c5342f','#911f2b'));
  l('M1114 57 L1118 155 M1161 57 L1164 154',gold,2);
  save(107,168,.017);
  for(let i=0;i<12;i++){
    const y=i*54,x0=i===0?24:0,stop=i===0?184:i===5?330:i===11?274:468+r()*29;
    let x=x0,style=i===0?'#554234c4':'#634639b0',z=i===0?1.3:1;
    while(x<stop){
      save(x,y+r()*3,(r()-.55)*.055,z);
      let xx=0;
      for(let a=0,b=2+Math.floor(r()*6);a<b;a++){
       let h=6+r()*12,w=7+r()*9;
       if(r()>.76)l('M0 0 C18 -12 13 -38 9 -23 Q1 16 '+w+' -3',style,2.3);
       else if(r()>.74)l('M0 0 Q14 -25 5 7 C-10 37 -4 13 '+w+' -3',style,2);
       else l('M0 0 q'+w+' '+(-2*h)+' '+w*.5+' '+(-h*.4)+' Q4 6 '+w+' -2',style,1.5+r());
       g.translate(w,-.15);xx+=w;if(x+xx*z>stop)break;
      }
      end();x+=xx*z+10+r()*13;
    }
  }
  save(374,672,-.22,1.04);l('M-12 37 C-92 -60 -14 -44 -2 -20 C40 -79 82 -27 -2 37 C-41 -1 -44 -32 -19 -31','#a8453c',4);l('M-16 37 Q40 3 124 12','#b3574d',2);end();end();
 }
 // Fine paper and enamel grain
 const pixels=g.getImageData(0,0,c.width,c.height),d=pixels.data;
 for(let i=0;i<d.length;i+=4)if(d[i+3]){const a=(r()+r()-1)*(index===0||index===3?11:13);d[i]+=a;d[i+1]+=a;d[i+2]+=a}
 g.putImageData(pixels,0,0);return c;
}

function wheelPaper(){
  const el=document.createElement('canvas'), c=el.getContext('2d');
  el.width=2800;el.height=2380;c.lineCap='round';c.lineJoin='round';
  let state=293825;
  const r=(n=1)=>((state=state*16807%2147483647)/2147483647)*n,
    j=(n=1)=>r(n*2)-n,pi=Math.PI,T=pi*2,ox=1400,oy=1110,
    ink='#3a5264',blue='#496378',thin='#688294',faint='#80939d88',ghost='#7c879658',
    teal='#668c91',ruby='#b65040',gold='#c68b39',paper='#fbf4e2',pearl='#faf2de';
  function at(x,y,a,f){c.save();c.translate(x,y);c.rotate(a);f();c.restore()}
  function fade(a,f){c.save();c.globalAlpha*=a;f();c.restore()}
  function path(k,w,p){c.beginPath();c.moveTo(p[0],p[1]);for(let a=2;a<p.length;a+=2)c.lineTo(p[a],p[a+1]);
    if(w){c.strokeStyle=k;c.lineWidth=w;c.stroke()}else{c.fillStyle=k;c.fill()}}
  const fill=(k,...p)=>path(k,0,p);
  function line(k,w,x,y,u,v,twice=false){
    const h=Math.hypot(u-x,v-y),m=Math.ceil(h/44),a=j(.75),b=j(.75),s=j(3),q=[x+a,y+b];
    for(let l=1;l<m;l++){let t=l/m,A=Math.sin(pi*t)*s;q.push(x+(u-x)*t+j(.69)+A,y+(v-y)*t+j(.69)+A*.46)}
    q.push(u+j(.74),v+j(.76));path(k,w*(.85+r(.3)),q);
    if(twice)fade(.53,()=>line(k,w*.53,x+j(2.8),y+j(2.8),u+j(3),v+j(3)))
  }
  function draw(k,w,...a){for(let n=2;n<a.length;n+=2)line(k,w,a[n-2],a[n-1],a[n],a[n+1],w>2.6)}
  function circle(k,w,x,y,R,H=R,a=0,b=T){
    let n=Math.max(13,Math.ceil((b-a)*Math.max(R,H)/(R>90?11:5))),s=[];
    for(let m=0;m<=n;m++){let t=a+(b-a)*m/n; s.push(x+R*Math.cos(t)+j(.79),y+H*Math.sin(t)+j(.79))}
    path(k,w,s)
  }
  function poly(k,w,x,y,R,H,n,a=0){
    let p=[];for(let q=0;q<=n*2;q++){let d=a+pi*q/n,h=q%2?H:R;p.push(x+h*Math.sin(d),y-h*Math.cos(d))}path(k,w,p)
  }
  function star(x,y,s,a=0,k=gold){
    poly(k+'28',0,x,y,s,s*.43,5,a);poly(k,2.6,x,y,s,s*.43,5,a);
    poly(k+'95',1.6,x+1.7,y-1.4,s+3,s*.46,5,a+.02);
    for(let q=-.44;q<.3;q+=.16)line(k,1.8,x+s*q,y-s*.32,x+s*(q+.26),y+s*.25)
  }
  function wash(x,y,w,h,k,a=.07){
    at(x,y,0,()=>{c.scale(w,h);const f=c.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,k);f.addColorStop(.73,k+'77');f.addColorStop(1,k+'00');
      fade(a,()=>{c.fillStyle=f;c.fillRect(-1,-1,2,2)})})
  }
  function pencilArc(x,y,R,a,b,k){
    for(let t=a;t<b;t+=22/R)circle(k,2.5,x,y,R,R,t,t+11/R);
    at(x+R*Math.cos(b),y+R*Math.sin(b),b,()=>draw(k,3,-10,-25,0,2,12,-25))
  }
  const sheet=new Path2D('M31 36 L912 32 L1764 34 L2584 29 L2769 196 L2771 958 L2766 1658 L2770 2346 L1548 2347 L825 2345 L35 2350 L31 1716 L32 763 Z');
  let fg=c.createLinearGradient(0,0,2300,2500);
  for(let [p,k] of [[0,'#e6d7b5'],[.08,'#fbf2d9'],[.32,'#fff8e7'],[.81,'#faf1dc'],[1,'#ead8b7']])fg.addColorStop(p,k);
  c.shadowColor='#41220e50';c.shadowBlur=12;c.shadowOffsetY=9;c.fillStyle=fg;c.fill(sheet);c.shadowColor='transparent';
  c.save();c.clip(sheet);
  for(let q=0;q<490;q++)wash(r(2800),r(2380),32+r(320),28+r(200),q%3?'#b18445':'#fffdef',.014+r(.038));
  for(let x=48;x<2790;x+=32)for(let y=55;y<2350;y+=32){
    c.fillStyle=(x%160===48&&y%160===55)?'#78776e58':'#81796639';c.fillRect(x,y,2.5,2.5)
  }
  for(let q=0;q<23000;q++){let x=r(2800),y=r(2390);line(q%2?'#8b5e2720':'#ffffff67',.36+r(.9),x,y,x+j(10),y+j(3))}
  for(let [x,y,n] of [[138,536,480],[2446,1460,492],[699,1960,430],[1616,1116,388],[1632,380,270]])wash(x,y,n,n*.55,'#7abac6',.14);
  function cloud(x,y,s){
    at(x,y,0,()=>{c.scale(s,s);wash(6,-34,217,84,'#7aa7b6',.15);
      for(let [u,v,q,a,b] of [[-142,2,47,3.15,5.4],[-99,-30,38,3.8,5.42],[-14,-42,76,3.16,6.1],[76,-51,47,4.2,6.42],[134,-14,42,4.22,6.42],[179,1,22,4.4,6.29]]){
        circle(thin,2,u,v,q,q*.87,a,b);circle(faint,1.7,u-3,v+1,q+3,q*.9,a+.1,b-.15)}
      for(let t=0;t<9;t++){let a=j(180);line(faint,1.4+r(1.2),a-40,j(9)+9,a+41+r(61),7+j(11))}
      line(thin,2.4,-174,5,135,5);for(let q=0;q<17;q++)line(faint,1,-135+q*6,-8,-123+q*6,-22)
    })
  }
  cloud(353,924,1.14);cloud(558,1014,.58);cloud(2439,682,.91);cloud(2299,746,.45);cloud(2482,1418,.65);
  for(let [x,y,s] of [[376,626,29],[289,676,21],[451,688,17],[2319,1003,25],[2452,931,27],[2375,942,18]]){
    circle(blue,2.9,x-s*.62,y,s*.73,s*.52,3.65,6);
    circle(blue,2.9,x+s*.6,y,s*.67,s*.71,3.49,5.81)
  }
  // An irregular roofline with faded distant trees.
  wash(1176,2063,1700,241,'#b78841',.16);
  function bush(x,y,s){
    wash(x,y-s*.5,s,s*.8,'#70977a',.34);
    for(let a=0;a<22;a++){let t=a*pi/21,h=.67+j(.1),u=x+Math.cos(t)*h*s,v=y-s*.2-Math.sin(t)*s*.92;
      circle(teal,1.7,u,v,s*.17,s*.19,pi*1.22-t,pi*2.5-t)}
    for(let a=0;a<48;a++){let u=x+j(.61*s),v=y-r(.94*s);line('#49746480',1.4,u,v,u+6+r(9),v-8-r(10))}
    line(ink,2,x,y+19,x-4,y-s*.9);for(let a of [-1,1])line(blue,2,x,y-s*.24,x+a*s*.38,y-s*.76)
  }
  for(let x=104;x<2740;x+=34+r(82))fade(.63,()=>bush(x,2050+j(69),61+r(138)));
  function building(x,y,w,h,k){
    let b=y-h,m=x+w*.4,t=b-w*.36;
    fill('#eee4cc',x,y,x,b,m,t,x+w,b,x+w,y);
    fill('#819fa22d',m,t,x+w,b,x+w,y,m,y);
    draw(blue,2,x,y,x,b,m,t,x+w,b,x+w,y);
    fill(k+'64',x-9,b+2,m,t-10,x+w+11,b,m,t+5);
    draw(k,3.6,x-8,b+2,m,t-10,x+w+12,b);
    draw(thin,2,x+12,b-17,x+12,t-9,x+21,t-9,x+21,b-25);
    for(let v=b+10;v<y-20;v+=30)for(let a=x+8;a<x+w-14;a+=24){
      fill(r()>.49?'#daa34f5b':'#7596a55c',a,v,a+11,v,a+11,v+17,a,v+17);
      draw(blue,1.5,a,v+16,a,v,a+12,v,a+12,v+16,a,v+16);
      line(faint,1.2,a,v+9,a+11,v+9)
    }
    circle(ink,1.6,m,b-10,5)
  }
  for(let x=148;x<2603;){let w=58+r(79);building(x,2111+j(5),w,43+r(95),r()>.4?teal:ruby);x+=w+8+r(16)}
  for(let x of [184,342,575,2170,2383,2563])bush(x,2149,67+r(84));
  function stall(x,y,s,k){
    at(x,y,0,()=>{c.scale(s,s);
      fill(pearl,-89,0,-89,-110,89,-110,89,0);line(ink,4,-89,0,-89,-109);line(ink,4,89,0,89,-109);
      for(let n=0;n<8;n++){
        let a=-110+n*27.5,b=a*.69,m=n%2?paper:k+'ae';
        fill(m,a,-85,a+27.5,-85,b+19,-133,b,-133);line(blue,1.7,b,-133,a,-85);
        circle(m,0,a+13.75,-85,13.75,14,0,pi);circle(ink,1.8,a+13.75,-85,13.75,14,0,pi)
      }
      draw(blue,3,-110,-85,-76,-133,76,-133,110,-85);
      for(let t=0;t<19;t++)circle(t%2?gold:ruby,1.9,j(71),-32-r(15),4+r(4));
      fill('#cf995b50',-92,-32,92,-32,92,2,-92,2);draw(ink,3,-97,-32,97,-32,92,1,-92,1,-92,-32);
      for(let a=-83;a<=88;a+=12)line(thin,1.5,a,-27,a,1);
      line(blue,2,0,-131,0,-188);fill(k,0,-185,61,-172,0,-162)
    })
  }
  stall(475,2203,1,ruby);stall(727,2168,.72,teal);stall(2360,2202,.93,teal);stall(2117,2173,.75,ruby);
  for(let q=0;q<110;q++){let x=r(2520)+91,y=2180+j(68);line('#62738165',1+r(1.5),x,y,x+22+r(139),y+j(3))}
  function brace(a,b,x,y,w){
    at(a,b,Math.atan2(y-b,x-a),()=>{
      let h=Math.hypot(x-a,y-b),s=h/20;
      fill('#eae9da',0,-w,0,w,h,w,h,-w);
      fill('#5b86932b',0,0,h,0,h,w,0,w);
      for(let t of [-1,1]){line(ink,4.5,0,w*t,h,w*t,true);line(thin,2,0,(w-6)*t,h,(w-6)*t)}
      for(let n=0;n<20;n++){
        let t=n*s;draw(blue,2.6,t,-w+6,t+s,w-6,t+s,-w+6,t,w-6);
        if(n%2===0)circle(ink,1.7,t+s/2,0,4)
      }
    })
  }
  for(let t of [-1,1]){
    let x=ox+t*531;
    brace(ox,oy,x,2181,34);
    fill('#c9c9b9',x-122,2205,x-109,2158,x+106,2158,x+122,2205);
    draw(ink,3.4,x-122,2205,x-109,2158,x+106,2158,x+122,2205,x-122,2205);
    for(let q=0;q<24;q++){let a=x-105+q*9;line(thin,1.3,a,2200,a+18,2176)}
    for(let q of [-70,0,70])circle(blue,2,x+q,2174,6)
  }
  // Wheel: all coordinates below are relative to the exact drawing centre.
  at(ox,oy,0,()=>{
    for(let t of [246,555,690,900,954])circle(ghost,1.5,0,0,t);
    line(faint,1.3,-997,0,1016,0);line(faint,1.2,0,-1016,0,991);
    for(let n=0;n<48;n++)at(0,0,T*n/48,()=>{
      let a=n%2?1:-1;
      line('#5c778ba9',2.2,a*67,-65,0,-751);
      line('#47647d97',1.45,-a*85,-24,0,-747);
      if(n%4===0){
        line(ink,3.5,0,-84,0,-839,true);line(thin,2.1,8,-89,6,-831);
        line(blue,1.9,-39,-128,0,-448);line(blue,1.9,39,-128,0,-448)
      }
      let a1=T/48,u=865*Math.sin(a1),v=-865*Math.cos(a1),m=744*Math.sin(a1),b=-744*Math.cos(a1);
      fill(n%2?'#49728a10':'#6896a016',0,-865,0,-744,m,b,u,v);
      draw(blue,3.2,0,-744,0,-865,m,b);line(blue,3.2,0,-744,u,v,true);
      line(thin,1.7,5,-854,m+2,b-6);
      circle(n%4?ink:ruby,2.3,53,-801,6);
      circle(blue,1.9,53,-801,2);
      for(let z of [-865,-744]){circle(pearl,0,0,z,8);circle(ink,2,0,z,8);circle(blue,1.5,0,z,3)}
      if(n%4===2){
        line(gold,2.3,-15,-882,15,-882);circle(ruby,2,0,-882,7)
      }
      for(let q=0;q<5;q++)at(0,0,q*T/240,()=>line(faint,1.6,0,-901,0,q===0?-922:-912))
    });
    for(let [t,w,k] of [[729,2.1,blue],[737,3.5,ink],[751,3.5,blue],[807,1.6,thin],[849,3.4,ink],[865,4.1,ink],[875,2.1,blue]]){
      circle(k,w,0,0,t);circle(faint,w*.54,2,-2,t+2)
    }
    for(let n=0;n<12;n++){
      let a=n*pi/6,x=865*Math.sin(a),y=-865*Math.cos(a);
      at(x,y,0,()=>{
        circle(pearl,0,0,0,22);circle(ink,3.5,0,0,22);circle(ruby,2.8,0,0,15);circle(blue,3.6,0,0,6);
        draw(ink,4,-21,3,-68,91,68,91,21,3);
        draw(blue,2.1,-15,12,-50,83,50,83,14,12);
        draw(ink,3.2,-68,90,-77,117,-62,164,-42,178,42,178,62,164,77,117,68,90);
        line(blue,2,-75,122,77,122);line(ruby,4,-63,158,63,158);
        for(let x=-48;x<=49;x+=24)line(ink,2,x,92,x,157);
        for(let x=-40;x<=40;x+=20)circle(gold,2.2,x,168,3);
      })
    }
    circle(pearl,0,0,0,151);
    for(let n=0;n<24;n++)at(0,0,n*T/24,()=>{
      fill(n%2?'#729ca32a':'#b4844935',-19,-144,19,-144,0,-82);
      draw(blue,2,-19,-144,0,-82,19,-144);line(ink,1.7,0,-80,0,-149);
      circle(ruby,2.3,0,-139,5);circle(gold,1.9,0,-108,3);
      line(ink,2,0,-152,0,-176)
    });
    for(let t of [158,151,145,86,79,73])circle(t===79?ruby:ink,3,0,0,t);
    circle('#c592431c',0,0,0,71);
    poly(ruby,2.7,0,0,66,22,8);poly('#c6933f8a',0,0,0,62,17,8);
    for(let n=0;n<8;n++)at(0,0,T*n/8,()=>fill('#a13c36a0',0,-62,0,0,8,-17));
    circle(paper,0,0,0,15);circle(ink,2.5,0,0,15);circle(gold,0,0,0,9)
  });
  pencilArc(ox,oy,1057,3.58,4.1,ruby);pencilArc(ox,oy,1043,.12,.52,teal);
  for(let [x,y,s,a,k] of [[692,316,35,.28,ruby],[607,365,16,-.3,gold],[2032,242,31,-.29,gold],[2117,275,14,.24,ruby],[2446,1681,34,.08,ruby],[439,1460,26,.32,gold],[325,1386,14,-.2,ruby],[2244,501,15,.1,gold]])star(x,y,s,a,k);
  for(let [x,y] of [[608,358],[2472,1651],[1001,253],[2432,1056],[356,1321],[2111,247]])for(let q=0;q<9;q++){
    let a=x+j(91),b=y+j(77),s=3+r(7);
    line(gold,1.9,a-s,b,a+s,b);line(gold,1.9,a,b-s*1.5,a,b+s*1.5)
  }
  draw(ruby,2.2,410,1535,545,1535,621,1480);circle(ruby,2.1,621,1480,10);
  draw(thin,2,2183,581,2290,483,2433,483);circle(blue,2.7,2183,581,9);
  for(let q=0;q<5;q++)line(blue,1.9,2288+q*7,494,2294+q*7,507);
  c.shadowColor='#6942284a';c.shadowBlur=27;c.shadowOffsetY=12;
  fill('#e6d1ab',2583,29,2565,219,2770,196);c.shadowColor='transparent';
  fill((()=>{let a=c.createLinearGradient(2592,192,2672,102);a.addColorStop(0,'#fffae7');a.addColorStop(1,'#c9b089');return a})(),2584,28,2566,216,2770,196);
  c.restore();
  const img=c.getImageData(0,0,2800,2380),a=img.data;
  for(let n=0;n<a.length;n+=4){let k=(r()+r()-1)*14;if(a[n]<154)k*=2.85;a[n]+=k;a[n+1]+=k;a[n+2]+=k}
  c.putImageData(img,0,0);return el
}


