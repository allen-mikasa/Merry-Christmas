function openPhotoEditor(source,initialEdit,onApply){
 if(!source || !source.width || !source.height || document.getElementById('photoCrop')?.open) return;
 const base={ratio:'original',turn:0,mirror:false,zoom:1,brightness:0,fx:.5,fy:.5};
 let state={...base,...initialEdit},bounds;
 const dlg=document.createElement('dialog');
 dlg.id='photoCrop';dlg.lang='zh-CN';dlg.setAttribute('aria-labelledby','pe-title');
 dlg.innerHTML=`
 <style>
 #photoCrop{color:#fff5df;background:linear-gradient(145deg,#132738,#0a1825 59%);padding:22px 24px 18px;width:min(824px,96vw);max-width:96vw;max-height:96vh;max-height:96dvh;box-shadow:0 16px 80px #0009;overflow:auto;border:1px solid #f9e6c230;border-radius:21px;overscroll-behavior:contain;cursor:auto;user-select:none;-webkit-user-select:none}
 #photoCrop::backdrop{background:#010811b8;backdrop-filter:blur(7px)}
 #photoCrop .pe-head,#photoCrop .pe-actions,#photoCrop .pe-label,#photoCrop .pe-tools{display:flex;align-items:center;justify-content:space-between;gap:10px}
 #photoCrop h2{font:normal 24px STSong,SimSun,'Songti SC',serif;letter-spacing:2px;color:#fff5de;margin:0}
 #photoCrop button{font:inherit;line-height:1.25;font-size:14px;color:#e5e8ea;border:1px solid #b7ced531;min-height:38px;padding:8px 12px;border-radius:10px;background:#718ca90c;gap:7px;display:inline-flex;justify-content:center;align-items:center;cursor:pointer}
 #photoCrop button svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
 #photoCrop button:hover{color:#ffdfa6;border-color:#ffdfa676}
 #photoCrop button[aria-pressed=true]{background:#ffdda51c;border-color:#f8d596ba;color:#ffe2ad}
 #photoCrop .pe-quiet{background:none;border:none;color:#c4d4e1;padding:6px 2px}
 #photoCrop #pe-close{width:36px;padding:0}
 #photoCrop #pe-apply{color:#142431;background:linear-gradient(120deg,#ffefcf,#f2ca88);border-color:transparent;padding-inline:24px;font-weight:600;border-radius:28px}
 #photoCrop #pe-cancel{padding-inline:20px;border-radius:28px}
 #photoCrop .pe-actions{margin-top:15px;border-top:1px solid #d1e5ed25;padding-top:15px}
 #photoCrop #pe-undo{margin-right:auto}
 #photoCrop .pe-body{display:grid;grid-template-columns:minmax(0,1fr) 256px;gap:23px;align-items:center;margin-top:15px}
 #photoCrop .pe-screen{min-width:0}
 #photoCrop .pe-frame{position:relative;overflow:hidden;border-radius:12px;height:clamp(274px,48vh,445px);height:clamp(274px,48dvh,445px);background-color:#111e2b;background-image:conic-gradient(#223345 25%,transparent 25% 50%,#223345 50% 75%,transparent 75%);background-position:center;background-size:22px 22px;box-shadow:0 0 0 1px #a3b6c226}
 #photoCrop canvas{display:block;position:absolute;inset:0;height:100%;width:100%;touch-action:none;cursor:grab}
 #photoCrop canvas:active{cursor:grabbing}
 #photoCrop canvas:focus-visible{outline:1px dashed #ffe1b7;outline-offset:-4px}
 #photoCrop .pe-hint{margin:10px 0 0;color:#aac1d3;text-align:center;font-size:12px;letter-spacing:.3px;line-height:1.45}
 #photoCrop .pe-controls{display:grid;min-width:0;gap:18px}
 #photoCrop .pe-label{font-size:13px;letter-spacing:.8px;color:#d4dfe5}
 #photoCrop .pe-ratios{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:9px}
 #photoCrop .pe-tools{gap:8px}
 #photoCrop .pe-tools button{flex:1}
 #photoCrop output{font:13px Consolas,monospace;color:#ffe1af;letter-spacing:0}
 #photoCrop input{display:block;margin:2px 0 0;height:26px;accent-color:#f6cd89;width:100%;min-width:0}
 #photoCrop .pe-touch{display:none}
 @media(pointer:coarse){#photoCrop .pe-touch{display:inline}#photoCrop .pe-mouse{display:none}}
 @media(max-width:710px),(max-height:600px){#photoCrop{padding:12px 16px 14px}#photoCrop .pe-body{grid-template-columns:minmax(0,1fr) 215px;gap:14px;margin-top:8px}#photoCrop .pe-controls{gap:11px}#photoCrop .pe-actions{margin-top:12px;padding-top:12px}#photoCrop .pe-ratios{margin-top:6px}#photoCrop .pe-frame{height:clamp(224px,48dvh,340px)}#photoCrop button{font-size:13px;padding:7px 9px;min-height:34px}#photoCrop h2{font-size:21px}}
 @media(max-width:570px) and (orientation:portrait),(max-width:432px){#photoCrop{padding:12px 14px;border-radius:16px}#photoCrop .pe-body{grid-template-columns:1fr;gap:12px}#photoCrop .pe-label{font-size:13px}#photoCrop .pe-ratios{display:flex;gap:6px}#photoCrop .pe-ratios button{flex:1;min-height:38px;padding:6px 3px;gap:4px}#photoCrop .pe-frame{height:clamp(154px,calc(94vh - 378px),406px);height:clamp(154px,calc(94dvh - 378px),406px)}#photoCrop .pe-controls{gap:10px}#photoCrop button svg{height:16px;width:16px}#photoCrop .pe-hint{margin-top:7px}#photoCrop .pe-actions{gap:7px}#photoCrop #pe-apply,#photoCrop #pe-cancel{padding-inline:16px}#photoCrop #pe-apply{min-height:39px}}
 @media(max-height:420px) and (min-width:433px){#photoCrop{padding:8px 13px;max-height:99dvh}#photoCrop .pe-actions{margin-top:6px;padding-top:6px}#photoCrop .pe-body{margin-top:4px}#photoCrop .pe-controls{gap:6px}#photoCrop .pe-frame{height:max(189px,calc(98dvh - 132px))}#photoCrop .pe-hint{font-size:11px;margin-top:5px}#photoCrop input{height:20px}#photoCrop .pe-ratios{gap:4px;margin-top:4px}#photoCrop h2{font-size:18px}#photoCrop button{min-height:30px;padding-block:5px}}
 @media(max-width:492px) and (min-width:433px) and (max-height:420px){#photoCrop .pe-body{gap:10px;grid-template-columns:minmax(0,1fr) 194px}#photoCrop .pe-tools button{font-size:12px;gap:3px}}
 @media(max-width:354px){#photoCrop .pe-ratios button svg{display:none}}
 #cover #find{font-size:15px;border:0;background:none;padding:10px 0;gap:7px;color:#fff4df}
#cover #find:hover{color:#ffda92}
#cover #find svg{display:inline;width:19px;height:20px}
#backHome,.viewing #musicBtn,body:not(.viewing) #dock,body.returning.landing #dock{opacity:0;pointer-events:none;visibility:hidden}
#backHome,.viewing #musicBtn{display:none}
body.viewing #backHome{display:inline-flex;opacity:1;visibility:visible;pointer-events:auto}
#musicBtn{gap:9px;border:0;padding:7px 2px;background:none;color:#ffdfa0}
#musicBtn.audible{color:#f7eede}
.equalizer{display:flex;align-items:center;height:20px;gap:2px}
.equalizer i{display:block;width:2px;border-radius:3px;height:6px;background:currentColor}
.equalizer i:nth-child(2){height:14px;animation-delay:-.53s!important}
.equalizer i:nth-child(3){height:10px;animation-delay:-.29s!important}
.equalizer i:nth-child(4){height:7px;animation-delay:-.77s!important}
.audible .equalizer i{animation:equalize .76s ease-in-out infinite alternate}
@keyframes equalize{from{height:4px}to{height:17px}}
#carousel{position:absolute;bottom:max(4.4vh,env(safe-area-inset-bottom));left:50%;width:min(620px,87vw);transform:translateX(-50%);display:flex;align-items:center;gap:28px;transition:opacity .46s,filter .46s;white-space:nowrap}
.viewing #carousel,.finding #carousel,.outputting #carousel{pointer-events:none;opacity:0;filter:blur(5px);visibility:hidden}
.returning #carousel{pointer-events:none}
.slideControls{display:flex;gap:10px;align-items:center}.slideControls button{width:34px;height:42px}
.slideControls svg{width:18px;height:18px}
.slideControls #slidePlay{color:#ffdfa6;border:1px solid #ffe4af88;border-radius:50%;width:42px;height:42px;background:#1e2a3770}
#slidePlay:hover{background:#ffdfa6;color:#0c1b2c}
.slideControls button:disabled,#slideMode:disabled{opacity:.35;cursor:default}
#slideMeta{font-size:13px;letter-spacing:2px;flex:1;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px 10px}
.number{font:14px Consolas,monospace;letter-spacing:.5px;color:#becdda}
#slideIndex{color:#ffe5b8;font-weight:400}
#slideRail{display:block;width:100%;height:2px;background:#d4e2ff3a}
#slideLine{display:block;transform-origin:left center;background:#ffdda2;width:100%;height:100%;box-shadow:0 0 8px #ffbd5199;transform:scaleX(0)}
#slideMode{font-size:13px;color:#e5ebef}
#slideMode[aria-pressed=true]{color:#ffdd9b}
#slideMode svg{width:18px;height:18px}
#sfxRow{display:flex;align-items:center;gap:9px;font-size:13px;color:#f5dfb7;cursor:pointer;margin:12px 0}
#sfxRow input{width:16px;height:16px;margin:0}
body.returning header *,body.returning #carousel *{pointer-events:none!important}
@media(max-width:1090px){.viewing .brand small{display:none}}
@media(max-width:930px){.viewing .opts{gap:9px}#backHome span{display:none}#backHome.thin{padding:7px}}
@media(max-width:820px){.viewing .brand{display:none}.viewing .opts{justify-content:space-between;width:100%}}
@media(max-width:740px){#carousel{gap:17px;bottom:max(4.6vh,22px,env(safe-area-inset-bottom))}.slideControls{gap:4px}#slideMeta{font-size:12px;letter-spacing:.7px}#cover #find{font-size:14px}#musicBtn{gap:5px;font-size:12px}#cover .group{gap:22px;justify-content:center}.number{font-size:12px}#slideMode{gap:5px}#slidePlay{transform:scale(.96)}}
@media(max-width:440px){#carousel{gap:12px;width:91vw}.slideControls{gap:1px}.slideControls button{width:32px}#slideMeta{gap:7px 2px}#musicBtn{margin-right:3px}#backHome.thin{border:none;padding:4px}#slideMode{font-size:12px}#backHome svg{width:22px}}
@media(max-width:370px){#slideState{letter-spacing:0;font-size:11px}#slideMeta{font-size:11px}#carousel{gap:8px}.slideControls button{width:28px}.slideControls #slidePlay{width:35px;height:35px}#slideMode svg{width:16px}.viewing #angle button{padding:5px 7px}.brand{letter-spacing:0}#musicBtn{font-size:11px}#backHome.thin{padding:0}}
@media(max-height:560px) and (orientation:landscape){#carousel{bottom:2.5vh}.slideControls #slidePlay{width:35px;height:35px}}
@media(max-width:336px){#fullscreen{display:none}}


#settings .setTabs button{transition:none}
#scene.overcard{cursor:zoom-in}
@media(max-height:460px) and (orientation:landscape){#carousel{width:min(590px,84vw)}}
@media(min-width:736px) and (max-width:915px){.viewing .brand{display:none}.viewing .opts{width:100%;justify-content:space-between}}
</style>
 <div class="pe-head"><h2 id="pe-title">调整照片</h2><button id="pe-close" class="pe-quiet" aria-label="关闭照片编辑"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
 <div class="pe-body">
  <div class="pe-screen">
   <div class="pe-frame"><canvas id="pe-canvas" tabindex="0" aria-label="照片取景框，方向键移动，增减键调整缩放"></canvas></div>
   <p class="pe-hint"><span class="pe-mouse">拖动照片调整构图 · 滚轮缩放</span><span class="pe-touch">单指拖动照片 · 双指缩放</span></p>
  </div>
  <div class="pe-controls">
   <div><div class="pe-label">裁剪比例</div>
    <div class="pe-ratios" role="group" aria-label="裁剪比例">
     <button data-ratio="original"><svg viewBox="0 0 24 24"><path d="M3 10V4h6m6 0h6v6M3 14v6h6m6 0h6v-6"/></svg>原图</button>
     <button data-ratio="square" title="1 ∶ 1"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1.6"/></svg>方形</button>
     <button data-ratio="landscape" title="4 ∶ 3"><svg viewBox="0 0 24 24"><rect x="2" y="4.5" width="20" height="15" rx="1.6"/></svg>横版</button>
     <button data-ratio="portrait" title="3 ∶ 4"><svg viewBox="0 0 24 24"><rect x="4.5" y="2" width="15" height="20" rx="1.6"/></svg>竖版</button>
    </div>
   </div>
   <div class="pe-tools"><button id="pe-spin" title="顺时针旋转 90°"><svg viewBox="0 0 24 24"><path d="M21 10a9 9 0 1 0-.7 6M21 4v6h-6"/></svg>旋转 90°</button><button id="pe-mirror"><svg viewBox="0 0 24 24"><path d="M12 2v3m0 5v4m0 5v3M8 5 2 19h6ZM16 5l6 14h-6Z"/></svg>镜像</button></div>
   <div><div class="pe-label"><label for="pe-zoom">缩放</label><output id="pe-size" for="pe-zoom"></output></div><input type="range" id="pe-zoom" min="100" max="400" step="1" value="100"></div>
   <div><div class="pe-label"><label for="pe-light">亮度</label><output id="pe-level" for="pe-light"></output></div><input type="range" id="pe-light" min="-60" max="60" step="1" value="0"></div>
  </div>
 </div>
 <div class="pe-actions"><button id="pe-undo" class="pe-quiet"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2.2 7M3 4v7h7"/></svg>恢复原图</button><button id="pe-cancel">取消</button><button id="pe-apply">保存修改</button></div>`;
 document.body.append(dlg);
 const item=id=>dlg.querySelector('#pe-'+id),cv=item('canvas'),zoom=item('zoom'),light=item('light');
 const buttons=Array.from(dlg.querySelectorAll('[data-ratio]')),pointers=new Map();
 const limit=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
 function geometry(){
  const odd=state.turn%2===1;
  const w=odd?source.height:source.width,h=odd?source.width:source.height;
  const ratio=({square:1,landscape:4/3,portrait:3/4})[state.ratio]||w/h;
  const fw=Math.min(w,h*ratio)/state.zoom,fh=fw/ratio;
  state.fx=limit(state.fx,.5*fw/w,1-.5*fw/w);
  state.fy=limit(state.fy,.5*fh/h,1-.5*fh/h);
  return {w,h,fw,fh,ratio}
 }
 function paint(c,rect,g){
  const {x,y,width,height}=rect,{w,h,fw,fh}=g;
  c.save();c.translate(x+width*.5,y+height*.5);
  c.scale(width/fw,height/fh);c.translate((.5-state.fx)*w,(.5-state.fy)*h);
  c.scale(state.mirror?-1:1,1);c.rotate(state.turn*Math.PI/2);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  const f=1+state.brightness*.01;
  const manual=state.brightness && !('filter' in c);
  if(!manual && state.brightness)c.filter='brightness('+f+')';
  c.drawImage(source,-source.width/2,-source.height/2);
  c.restore();
  if(manual){
   const im=c.getImageData(0,0,c.canvas.width,c.canvas.height),d=im.data;
   for(let i=0;i<d.length;i+=4){d[i]*=f;d[i+1]*=f;d[i+2]*=f}
   c.putImageData(im,0,0)
  }
 }
 function refresh(){
  if(!dlg.open)return;
  const g=geometry(),w=cv.clientWidth,h=cv.clientHeight;
  if(!w||!h)return;
  const dpr=Math.min(window.devicePixelRatio||1,2.5);
  const tw=Math.round(w*dpr),th=Math.round(h*dpr);
  if(cv.width!==tw||cv.height!==th){cv.width=tw;cv.height=th}
  const c=cv.getContext('2d');c.setTransform(tw/w,0,0,th/h,0,0);c.clearRect(0,0,w,h);
  const pad=w<300?10:15,scale=Math.min((w-2*pad)/g.fw,(h-2*pad)/g.fh);
  const width=g.fw*scale,height=g.fh*scale,x=(w-width)*.5,y=(h-height)*.5;
  bounds={x,y,width,height,w:g.w,h:g.h,scale,fw:g.fw,fh:g.fh};
  paint(c,bounds,g);
  c.fillStyle='#020b16ad';c.beginPath();c.rect(0,0,w,h);c.rect(x,y,width,height);c.fill('evenodd');
  c.strokeStyle='#fffbebac';c.lineWidth=1;c.strokeRect(x,y,width,height);
  if(pointers.size || document.activeElement===zoom){
   c.beginPath();for(let n=1;n<3;n++){
    c.moveTo(x+n*width/3,y);c.lineTo(x+n*width/3,y+height);
    c.moveTo(x,y+n*height/3);c.lineTo(x+width,y+n*height/3)
   }
   c.strokeStyle='#fffdf97e';c.lineWidth=.85;c.stroke()
  }
  const l=Math.min(16,.18*width,.18*height);
  c.strokeStyle='#ffdb98';c.lineWidth=2.5;c.lineCap='round';c.beginPath();
  for(const i of [-1,1])for(const j of [-1,1]){
   const a=w/2+i*width/2,b=h/2+j*height/2;
   c.moveTo(a-l*i,b);c.lineTo(a,b);c.lineTo(a,b-l*j)
  }
  c.stroke();
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.ratio===state.ratio));
  item('mirror').setAttribute('aria-pressed',state.mirror);
  zoom.value=Math.round(state.zoom*100);light.value=state.brightness;
  item('size').textContent=zoom.value+'%';item('level').textContent=(state.brightness>0?'+':'')+state.brightness;
 }
 function adjust(ox,oy,nx,ny,z){
  if(!bounds)return;
  const g=bounds,newZoom=limit(z,1,4),f=state.zoom/newZoom;
  state.fx+=(ox-nx*f)/(g.scale*g.w);state.fy+=(oy-ny*f)/(g.scale*g.h);
  state.zoom=newZoom;refresh()
 }
 function coord(e){const r=cv.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]}
 function gesture(){
  const [u,v]=pointers.values();
  if(!v)return [u[0],u[1],1];
  return [(u[0]+v[0])*.5,(u[1]+v[1])*.5,Math.max(1,Math.hypot(u[0]-v[0],u[1]-v[1]))]
 }
 cv.onpointerdown=e=>{
  if(e.button!==0||pointers.size>=2)return;
  cv.setPointerCapture(e.pointerId);pointers.set(e.pointerId,coord(e));refresh()
 };
 cv.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return;
  const [x,y,d]=gesture();pointers.set(e.pointerId,coord(e));
  const [u,v,l]=gesture();adjust(x,y,u,v,state.zoom*l/d)
 };
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{if(pointers.delete(e.pointerId))refresh()};
 cv.addEventListener('wheel',e=>{
  e.preventDefault();const [a,b]=coord(e);adjust(a,b,a,b,state.zoom*Math.exp(-e.deltaY*(e.deltaMode===1?.029:.0014)))
 },{passive:false});
 dlg.onkeydown=e=>{e.stopPropagation()};
 cv.onkeydown=e=>{
  const step=e.shiftKey?15:3,p=({ArrowDown:[0,step],ArrowUp:[0,-step],ArrowLeft:[-step,0],ArrowRight:[step,0]})[e.key];
  if(p){e.preventDefault();adjust(0,0,...p,state.zoom)}
  if(['=','+','-'].includes(e.key)){e.preventDefault();adjust(0,0,0,0,state.zoom+(e.key==='-'?-.05:.05))}
 };
 zoom.oninput=()=>{state.zoom=Number(zoom.value)/100;refresh()};zoom.onblur=refresh;
 light.oninput=()=>{state.brightness=Number(light.value);refresh()};
 buttons.forEach(b=>b.onclick=()=>{state.ratio=b.dataset.ratio;refresh()});
 item('spin').onclick=()=>{
  state.turn=(state.turn+(state.mirror?3:1))%4;
  [state.fx,state.fy]=[1-state.fy,state.fx];refresh()
 };
 item('mirror').onclick=()=>{state.mirror=!state.mirror;state.fx=1-state.fx;refresh()};
 item('undo').onclick=()=>{state={...base};refresh()};
 item('cancel').onclick=item('close').onclick=()=>dlg.close();
 item('apply').onclick=()=>{
  const g=geometry();
  if(!state.turn&&!state.mirror&&!state.brightness&&state.zoom===1&&state.ratio==='original'){
   dlg.close();onApply(source,null);return
  }
  const result=document.createElement('canvas');
  result.width=Math.max(1,Math.round(g.fw));result.height=Math.max(1,Math.round(g.fh));
  paint(result.getContext('2d'),{x:0,y:0,width:result.width,height:result.height},g);
  dlg.close();onApply(result,{...state})
 };
 const observer=new ResizeObserver(refresh);
 dlg.onclose=()=>{observer.disconnect();pointers.clear();dlg.remove()};
 dlg.showModal();observer.observe(cv);refresh()
}

