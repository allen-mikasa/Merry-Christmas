async function recordInRealTime({canvas,width,height,fps,duration,audioURL,frame,progress,signal}){
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!window.MediaRecorder||!canvas.captureStream||!AC)throw Error('当前浏览器不支持本地导出，请使用桌面版 Chrome 或 Edge。');
 const mimeType=['video/mp4;codecs=avc1.42001f,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
 if(!mimeType)throw Error('当前浏览器无法合成视频，请使用桌面版 Chrome 或 Edge。');
 const ac=new AC(),rec=canvas.captureStream(fps),dest=ac.createMediaStreamDestination();
 const chunks=[];let src,anim,job;
 const abort=()=>new DOMException('取消导出','AbortError');
 try{
  await ac.resume();
  if(ac.state!=='running')throw Error('无法启动音乐处理，请再次点开始导出。');
  src=ac.createBufferSource();src.buffer=await ac.decodeAudioData(await (await fetch(audioURL,{signal})).arrayBuffer());
  src.connect(dest);rec.addTrack(dest.stream.getAudioTracks()[0]);
  job=new MediaRecorder(rec,{mimeType,videoBitsPerSecond:Math.round(width*height*7*(fps/30)**.65),audioBitsPerSecond:192000});
  if(signal.aborted)throw abort();
  frame(0);progress(0);
  await new Promise((resolve,reject)=>{
   const cancel=()=>reject(abort());
   signal.addEventListener('abort',cancel,{once:true});
   job.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   job.onstop=()=>{signal.removeEventListener('abort',cancel);resolve()};
   job.onerror=e=>reject(e.error||Error('实时导出失败，请尝试降低分辨率。'));
   job.start(1000);
   const zero=ac.currentTime;src.start(zero);
   let last=-1;
   function paint(){
    if(signal.aborted)return;
    try{
     if(document.hidden)throw Error('实时导出需要保持页面可见。回到此页后请重新开始。');
     const t=ac.currentTime-zero,n=Math.floor(t*fps);
     if(n!==last){frame(Math.min(t,duration));progress(clamp(t/duration));last=n}
     if(t>=duration){job.stop();return}anim=requestAnimationFrame(paint)
    }catch(e){reject(e)}
   }
   paint()
  });
  if(signal.aborted)throw abort();
  if(!chunks.length)throw Error('浏览器未能录制视频。请降低画质后重试。');
  return new Blob(chunks,{type:mimeType.split(';')[0]})
 }finally{
  cancelAnimationFrame(anim);try{if(job&&job.state!=='inactive')job.stop()}catch{}
  try{src?.stop()}catch{}
  rec.getTracks().forEach(t=>t.stop());await ac.close()
 }
}
const videoPanel=(()=>{
 const dlg=$('movieBox'),download=$('saveMovie'),bar=$('jobProgress'),thumb=$('jobFrame'),note=$('jobNote');
 const mode=$('renderMode');
 mode.onchange=()=>{
  $('renderHelp').textContent=mode.value==='fast'?'快速模式简化光影和运动模糊，保留所选分辨率与帧率。':'精细模式保留完整光影和运动模糊，生成时间较长。'
 };
 let ctrl=null,result=null,restart=false,snapshotTime=-1,setShape=false;
 function cleanup(){
  if(result)URL.revokeObjectURL(result);
  result=null;download.removeAttribute('href');download.hidden=true
 }
 function open(){
  if(goingHome||exporting||studio.busy)return;
  restart=!song.paused;song.pause();revealUI();
  if(!setShape)$('shape').value=w<h?'port':'land';
  setShape=true;
  $('exportDesc').textContent=(extended?'加长版 · ':'短版 · ')+(useAlbum?'多场景':'相册版')+' · '+(lyricsOn?(useAlbum&&lyricStyle===0?'随镜歌词':'完整歌词'):'关闭歌词')+(useAlbum&&$('sfx').checked?' · 含音效':'')+' · '+totalDuration.toFixed(2)+' 秒';
  $('jobView').hidden=true;$('movieInputs').hidden=false;$('beginMovie').hidden=false;
  $('cancelMovie').textContent='返回';note.textContent='';cleanup();dlg.showModal()
 }
 function stop(){
  if(ctrl){ctrl.abort();$('jobNote').textContent='正在停止…';return}
  dlg.close()
 }
 $('movie').onclick=$('toMovie').onclick=open;
 $('quitMovie').onclick=$('cancelMovie').onclick=stop;
 dlg.oncancel=e=>{if(ctrl){e.preventDefault();stop()}};
 dlg.onclose=()=>{cleanup();if(restart&&!$('settings').open)start();lastUi=-5};
 function tick(progress){
  bar.value=progress;$('percent').textContent=Math.floor(progress*100)+'%';
  const stamp=performance.now();
  if(progress>0&&progress<1&&stamp-snapshotTime<(fastExport?400:220))return;
  const g=thumb.getContext('2d');g.drawImage(screenCanvas,0,0,thumb.width,thumb.height);snapshotTime=stamp
 }
 async function encode(params){
  const retryable=['NotSupportedError','EncodingError','OperationError','SecurityError','QuotaExceededError'];
  // The modal already shows a thumbnail. Keep the full-size scene out of
  // the compositor and the backdrop blur while feeding exact frame times.
  const visibility=screenCanvas.style.visibility;
  screenCanvas.style.visibility='hidden';
  try{
   let pref=fastExport?'prefer-hardware':'no-preference';
   while(true){
    try{return await encodeMovie(params,pref)}
    catch(e){
     if(params.signal.aborted||!retryable.includes(e.name))throw e;
     // Hardware support may be advertised even when the driver cannot
     // allocate a session. Retry with fresh timestamps and a clean muxer.
     if(pref==='prefer-hardware'&&e.name==='NotSupportedError'){pref='no-preference';continue}
     if(pref==='prefer-software'||e.name==='NotSupportedError'||e.name==='SecurityError')throw e;
     pref='prefer-software';
     note.textContent='硬件编码暂不可用，正改用软件编码重新生成。'
    }
   }
  }finally{screenCanvas.style.visibility=visibility}
 }
 async function render(){
  if(ctrl||goingHome)return;
  const side=+$('resolution').value,landscape=$('shape').value==='land',fps=+$('fps').value;
  const width=landscape?side*16/9:side,height=landscape?side:side*16/9;
  const settings=[width,height,fps,mode.value,$('sfx').checked].join('/');
  const previous=preview.reuse(settings);
  if(previous){
   result=URL.createObjectURL(previous);download.href=result;
   download.download='手写的从前·'+(extended?'加长版':'短版')+'-'+width+'x'+height+'.mp4';
   $('movieInputs').hidden=true;$('jobView').hidden=false;$('beginMovie').hidden=true;
   bar.value=1;$('percent').textContent='100%';$('actionName').textContent='可直接保存';
   $('cancelMovie').textContent='关闭';download.hidden=false;download.textContent='保存 MP4';
   note.textContent='画面、音效与导出设置未变，已取回上次生成的 MP4。';return
  }
  preview.stop();
  const savedClock=launchClock,savedOffline=offline;
  ctrl=new AbortController();exporting=true;fastExport=mode.value==='fast';renderBox={width,height};offline=true;launchClock=0;
  let fallback=false,success=false;
  $('movieInputs').hidden=true;$('jobView').hidden=false;$('beginMovie').hidden=true;
  $('cancelMovie').textContent='取消导出';$('actionName').textContent=fastExport?'正在快速导出':'正在精细导出';
  note.textContent='在本机逐帧生成 MP4，请勿关闭页面。';
  document.body.classList.add('outputting');
  bar.value=0;$('percent').textContent='0%';
  const previewW=fastExport?320:480,previewH=fastExport?180:270;
  thumb.width=landscape?previewW:previewH;thumb.height=landscape?previewH:previewW;
  try{
   await preparePrints();
   if(ctrl.signal.aborted)throw new DOMException("取消导出","AbortError");
   resize();sceneSet.warm();primeAlbum();
   const params={canvas:screenCanvas,width,height,fps,duration:totalDuration,audioURL:song.src,
    frame(sec){const t=sec-lead;drawAt(t<0||t>=D?t:clamp(t-offset,0,D-.0003))},
    progress:tick,signal:ctrl.signal};
   let blob;
   try{blob=await encode(params)}
   catch(e){
    if(ctrl.signal.aborted||!['NotSupportedError','EncodingError','OperationError','SecurityError','QuotaExceededError'].includes(e.name))throw e;
    note.textContent='当前浏览器改用实时录制，请保持页面在前台。画质和帧率取决于设备性能。';
    $('actionName').textContent='正在实时录制';fallback=true;
    blob=await recordInRealTime(params)
   }
   if(ctrl.signal.aborted)return;
   success=true;
   const ext=blob.type.includes('mp4')?'mp4':'webm',format=ext.toUpperCase();
   if(!fallback&&ext==='mp4')preview.remember(blob,landscape?'land':'port',settings);
   result=URL.createObjectURL(blob);download.href=result;download.download='手写的从前·'+(extended?'加长版':'短版')+'-'+width+'x'+height+'.'+ext;
   download.hidden=false;download.textContent='保存 '+format;
   $('actionName').textContent='视频已生成';tick(1);
   note.textContent=[format,width+' × '+height,(fallback?'实时录制':fps+' 帧 / 秒'),(blob.size/1048576).toFixed(1)+' MB'].join(' · ')+'。请先保存再关闭。'
  }catch(e){
   note.textContent=(ctrl.signal.aborted||e.name==='AbortError')?'已取消，照片和设置均已保留。':(e.message||'导出失败，请降低画质后重试。');
  }finally{
   ctrl=null;exporting=false;fastExport=false;renderBox=null;offline=savedOffline;launchClock=savedClock;lastImage=null;
   document.body.classList.remove('outputting');resize();if(!offline)scheduleWarmup();lastUi=-4;rendered=-1;
   if(!success){$('jobView').hidden=true;$('movieInputs').hidden=false;$('beginMovie').hidden=false}
   $('cancelMovie').textContent=success?'关闭':'返回'
  }
 }
 $('beginMovie').onclick=render;
 return {open}
})();

// The homepage clock advances only while the visitor is looking at the tree.
