const sampleSequence=examples.map((_,i)=>i);
const studio=(()=>{
 const box=$('settings'),grid=$('photoGrid'),order=$('order'),status=$('msg');
 const entry=(source,name)=>({source,image:source,edit:null,name});
 const demo=()=>sampleSequence.map((i,k)=>entry(examples[i],'冬日胶片 '+String(k+1).padStart(2,'0')));
 let photos=demo(),selected=0,main=entry(cameo,'冬日人像'),demoMode=true,changeAll=false;
 let history=[],busy=false,dragging=null,dragTarget=null,dirty=false,demoOrder=true;
 function remember(){
  history.push({photos:photos.slice(),main,selected,demoMode,demoOrder,sequence:order.value,route:plan.slice(),name:$('recipient').value,message:$('greeting').value});
  if(history.length>8)history.shift()
 }
 function updateSequence(shuffle=true){
  encoreReel.forget();
  album=demoOrder?examples:photos.map(p=>p.image);
  if(shuffle)replan();
  if(hero!==main.image){hero=main.image;edgeMask=makeEdges(hero)}
  lastUi=-4;dirty=true;
 }
 function restore(){
  const prev=history.pop();if(!prev||busy)return;
  ({photos,main,selected,demoMode,demoOrder}=prev);
  order.value=prev.sequence;plan=prev.route.slice();$('recipient').value=prev.name;$('greeting').value=prev.message;
  updateSequence(false);renderAll();status.textContent='已撤销上一步'
 }
 function preview(canvas,img,heroSlot){
  const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  g.clearRect(0,0,w,h);
  if(heroSlot){drawPrintFit(g,img,0,0,w,h,null);return}
  // Leave the source untouched. A small archival print sits on the grid tile.
  const {w:iw,h:ih}=printFit(img,w-14,h-15);
  const x=(w-iw)*.5,y=(h-ih)*.5-1;
  g.fillStyle='#fff3db';g.fillRect(x-3,y-3,iw+6,ih+8);
  g.drawImage(img,x,y,iw,ih)
 }
 function choose(i,scroll=true){
  selected=clamp(i,0,photos.length-1);
  const prev=grid.querySelector('[aria-pressed=true]');if(prev)prev.setAttribute('aria-pressed','false');
  const active=grid.children[selected];
  if(active){
   active.setAttribute('aria-pressed','true');
   if(scroll){
    const top=active.offsetTop,bot=top+active.offsetHeight;
    if(top<grid.scrollTop)grid.scrollTop=Math.max(0,top-6);
    else if(bot>grid.scrollTop+grid.clientHeight)grid.scrollTop=bot-grid.clientHeight+6
   }
  }
  $('selName').textContent=(selected+1)+' · '+photos[selected].name;
  $('position').max=photos.length;$('position').value=selected+1;
  $('prevPos').disabled=selected===0;$('nextPos').disabled=selected===photos.length-1;
  $('deletePhoto').disabled=photos.length===1;
  $('undoChanges').disabled=!history.length
 }
 function renderAll(){
  const y=grid.scrollTop;grid.replaceChildren();
  const doc=document.createDocumentFragment();
  photos.forEach((p,i)=>{
   const thumb=document.createElement('button');thumb.className='photoCell';thumb.dataset.index=String(i);thumb.setAttribute('aria-label','第 '+(i+1)+' 张 '+p.name);thumb.title=p.name;
   const canvas=document.createElement('canvas');canvas.width=208;canvas.height=160;preview(canvas,p.image,false);
   const n=document.createElement('b');n.textContent=i+1;
   const grab=document.createElement('span');grab.className='grip';grab.title='拖动排序';grab.setAttribute('aria-hidden','true');
   thumb.append(canvas,n,grab);
   if(p.edit){const dot=document.createElement('i');dot.title='已编辑';thumb.append(dot)}
   thumb.onclick=e=>{if(e.detail===0||performance.now()>ignoreClick)choose(i,false)};
   thumb.ondblclick=()=>{choose(i);edit(false)};
   doc.appendChild(thumb)
  });grid.appendChild(doc);grid.scrollTop=y;
  $('albumPick').textContent=demoMode?'选择照片':'＋ 添加照片';$('totalPhotos').textContent=photos.length;
  $('replaceAll').hidden=demoMode;
  $('albumStatus').textContent=order.value==='shuffle'?'随机播放会先用完一轮。手动排序会切回按顺序。':'拖动照片角上的手柄排序，或选中照片后指定位置。';
  preview($('heroPreview'),main.image,true);$('clearHero').disabled=main.image===cameo;
  $('heroStatus').textContent=main.image===cameo?'推荐使用已抠好的透明 PNG':main.name;
  choose(selected)
 }
 function move(src,to){
  if(busy)return;
  to=clamp(Math.trunc(to),0,photos.length-1);
  if(!Number.isFinite(to)||to===src){choose(src);return}
  remember();const p=photos.splice(src,1)[0];photos.splice(to,0,p);selected=to;
  order.value='seq';demoOrder=false;updateSequence();renderAll();status.textContent='已移至第 '+(to+1)+' 张'
 }
 $('position').onchange=e=>move(selected,Number(e.target.value||selected+1)-1);
 $('position').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
 $('prevPos').onclick=()=>move(selected,selected-1);$('nextPos').onclick=()=>move(selected,selected+1);
 $('undoChanges').onclick=restore;
 $('deletePhoto').onclick=()=>{
  if(photos.length<=1||busy)return;
  remember();photos.splice(selected,1);demoOrder=false;selected=Math.min(selected,photos.length-1);
  updateSequence();renderAll();status.textContent='已从相册移除，原文件不受影响'
 };
 let ignoreClick=0;
 grid.addEventListener('pointerdown',e=>{
  const cell=e.target.closest('.photoCell');
  if(!cell||e.button!==0||busy||dragging||(e.pointerType!=='mouse'&&!e.target.closest('.grip')))return;
  dragging={id:e.pointerId,i:+cell.dataset.index,cell,x:e.clientX,y:e.clientY,moved:false};
  cell.setPointerCapture(e.pointerId)
 });
 grid.addEventListener('pointermove',e=>{
  const a=dragging;if(!a||e.pointerId!==a.id)return;
  if(!a.moved&&Math.hypot(a.x-e.clientX,a.y-e.clientY)<6)return;
  if(!a.moved){
   a.moved=true;choose(a.i,false);
   const rect=a.cell.getBoundingClientRect();
   a.ghost=document.createElement('canvas');a.ghost.width=208;a.ghost.height=160;a.ghost.className='sortGhost';
   a.ghost.getContext('2d').drawImage(a.cell.firstChild,0,0);
   a.ghost.style.width=rect.width+'px';a.ghost.style.height=rect.height+'px';
   box.appendChild(a.ghost);a.cell.classList.add('picked')
  }
  const r=grid.getBoundingClientRect();
  if(e.clientY>r.bottom-20)grid.scrollTop+=14;else if(e.clientY<r.top+20)grid.scrollTop-=14;
  const b=box.getBoundingClientRect();
  a.ghost.style.left=(e.clientX-b.left-8)+'px';a.ghost.style.top=(e.clientY-b.top-8+box.scrollTop)+'px';
  dragTarget?.classList.remove('insertHere');
  dragTarget=document.elementFromPoint(e.clientX,e.clientY)?.closest('.photoCell');
  dragTarget?.classList.add('insertHere')
 });
 function stopDrag(e,save){
  const a=dragging;if(!a||e.pointerId!==a.id)return;
  dragging=null;const dest=dragTarget;dragTarget=null;
  a.cell.classList.remove('picked');a.ghost?.remove();dest?.classList.remove('insertHere');
  if(!a.moved&&save){choose(a.i,false);ignoreClick=performance.now()+10}
  if(a.moved){ignoreClick=performance.now()+230;if(save&&dest)move(a.i,+dest.dataset.index)}
 }
 grid.onpointerup=e=>stopDrag(e,true);grid.onpointercancel=e=>stopDrag(e,false);grid.onlostpointercapture=e=>stopDrag(e,false);
 function edit(isHero){
  if(busy)return;
  const target=isHero?main:photos[selected];
  openPhotoEditor(target.source,target.edit,(image,edit)=>{
   remember();const fresh={...target,image,edit};
   if(isHero)main=fresh;else{photos[selected]=fresh;if(demoOrder&&order.value==='shuffle')plan=plan.map(p=>sampleSequence.indexOf(p));demoOrder=false;demoMode=false}
   updateSequence(order.value==='seq'&&!isHero);renderAll();status.textContent='构图已保存到本次相册'
  })
 }
 $('editPhoto').onclick=()=>edit(false);$('editHero').onclick=()=>edit(true);
 $('clearHero').onclick=()=>{remember();main=entry(cameo,'冬日人像');updateSequence(false);renderAll();status.textContent='已恢复示例人像'};
 function openTab(story){
  $('memoryPane').hidden=story;$('storyPane').hidden=!story;
  $('memoryTab').setAttribute('aria-pressed',!story);$('storyTab').setAttribute('aria-pressed',story);
  status.textContent='';if(!story)choose(selected)
 }
 $('memoryTab').onclick=()=>openTab(false);$('storyTab').onclick=()=>openTab(true);
 $('photos').onclick=()=>{
  if(goingHome||exporting)return;
  resumeAfter=!song.paused;song.pause();box.showModal();openTab(false);renderAll()
 };
 $('done').onclick=$('close').onclick=()=>{if(!busy)box.close()};
 box.oncancel=e=>{if(busy)e.preventDefault()};
 box.onclose=()=>{
  lastUi=-4;if(dirty){if(started)prepareTake();else scheduleWarmup();dirty=false}
  if(resumeAfter&&!exporting)start();resumeAfter=false
 };
 order.onchange=()=>{replan();lastUi=-4;dirty=true;renderAll();status.textContent=order.value==='shuffle'?'已生成随机顺序，预览和导出使用同一顺序。':''};
 $('reset').onclick=()=>{
  if(busy)return;
  remember();photos=demo();main=entry(cameo,'冬日人像');selected=0;demoMode=demoOrder=true;
  $('recipient').value=$('greeting').value='';order.value='seq';updateSequence();renderAll();openTab(false);status.textContent='已恢复示例，点击撤销可以找回照片。'
 };
 $('albumPick').onclick=()=>{changeAll=demoMode;$('album').click()};
 $('replaceAll').onclick=()=>{changeAll=true;$('album').click()};
 $('heroPick').onclick=()=>$('hero').click();$('swapPhoto').onclick=()=>$('onePhoto').click();
 for(const key of ['album','hero','onePhoto'])$(key).onchange=async e=>{
  const files=[...e.target.files].sort((a,b)=>a.name.localeCompare(b.name,'zh-CN',{numeric:true}));
  e.target.value='';if(!files.length||busy)return;
  if(key==="album"&&demoMode)changeAll=true;
  busy=true;box.classList.add('loading');
  const updated=[];
  try{
   const max=key==='hero'?1800:Math.max(662,Math.min(1600,Math.round(Math.sqrt(43000000/(files.length+(changeAll?0:photos.length))))));
   for(let i=0;i<files.length;i++){
    status.textContent='读取照片 '+(i+1)+' / '+files.length;
    try{const image=await decodeFile(files[i],max);updated.push(entry(image,files[i].name))}catch{}
   }
   if(updated.length){
    remember();
    if(key==='hero')main=updated[0];
    if(key==='onePhoto'){photos[selected]=updated[0];if(demoOrder&&order.value==='shuffle')plan=plan.map(p=>sampleSequence.indexOf(p));demoOrder=demoMode=false}
    if(key==='album'){selected=changeAll?0:photos.length;photos=changeAll?updated:photos.concat(updated);demoOrder=demoMode=false}
    updateSequence(key==='album'||(key==='onePhoto'&&order.value==='seq'));renderAll()
   }
   status.textContent=files.length!==updated.length?(files.length-updated.length)+' 张无法读取，其他照片已保留。':key==='album'?'已载入 '+updated.length+' 张照片':'照片已替换'
  }finally{busy=changeAll=false;box.classList.remove('loading')}
 };
 return {get count(){return photos.length},get selected(){return selected},get busy(){return busy}}
})();

// Local H.264 encoding, with the original AAC samples and gapless timing.
