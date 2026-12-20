async function encodeMovie({canvas,width,height,fps,duration,audioURL,frame,progress,signal},hardware='no-preference'){
  const unsupported=()=>new DOMException('此浏览器暂不支持逐帧 MP4 导出。','NotSupportedError');
  if(typeof VideoEncoder!=='function'||typeof VideoFrame!=='function')throw unsupported();
  if(!(fps>0&&duration>0&&width>0&&height>0)||width%2||height%2||canvas.width!==width||canvas.height!==height)
    throw new RangeError('请检查导出画布尺寸和帧率。');
  const count=Math.max(1,Math.round(duration*fps)),ts=i=>Math.round(1e6*i/fps);
  const checkAbort=()=>{if(signal?.aborted)throw new DOMException('已取消视频导出。','AbortError')};
  checkAbort();
  const level=width*height>1280*720?(fps>30?'2A':'28'):(fps>30?'20':'1F');
  let config;
  for(const profile of ['6400','4D00','42E0']){
    const proposal={
      codec:'avc1.'+profile+level,width,height,framerate:fps,bitrate:Math.round(width*height*6.5*Math.pow(fps/30,.72)),
      latencyMode:'realtime',hardwareAcceleration:hardware,avc:{format:'avc'}
    };
    try{if((await VideoEncoder.isConfigSupported(proposal)).supported){config=proposal;break}}catch{}
  }
  if(!config)throw unsupported();
  const source=await (await fetch(audioURL,{signal})).arrayBuffer();
  const bytes=new Uint8Array(source),reader=new DataView(source);
  function child(parent,tag){
    const end=parent?parent.start+parent.size:bytes.length;
    for(let n=parent?parent.start+8:0;n+8<=end;){
      const size=reader.getUint32(n)||end-n;
      if(size<8||n+size>end)break;
      if(String.fromCharCode(...bytes.subarray(n+4,n+8))===tag)return {start:n,size};
      n+=size
    }
    throw new Error('内置音轨缺少 '+tag+' 数据。')
  }
  const moov=child(null,'moov'),audio=child(moov,'trak'),audioData=child(null,'mdat');
  const mvhd=child(moov,'mvhd'),audioHead=child(audio,'tkhd');
  const offsets=['mdia','minf','stbl','stco'].reduce((p,k)=>child(p,k),audio);
  if(bytes[mvhd.start+8]||bytes[audioHead.start+8])throw new Error('暂不支持此音轨的时间格式。');
  const movieScale=reader.getUint32(mvhd.start+20),trackID=reader.getUint32(audioHead.start+20)+1;
  const ticks=Math.round(count*movieScale/fps);
  const zero=n=>new Uint8Array(n),str=s=>Uint8Array.from(s,k=>k.charCodeAt(0));
  const small=(...v)=>{const a=zero(v.length*2),d=new DataView(a.buffer);v.forEach((x,i)=>d.setUint16(i*2,x));return a};
  const ints=(...v)=>{const a=zero(v.length*4),d=new DataView(a.buffer);v.forEach((x,i)=>d.setUint32(i*4,x));return a};
  function box(type,...parts){
    const n=8+parts.reduce((a,x)=>a+x.length,0),out=zero(n);
    out.set(ints(n));out.set(str(type),4);let p=8;
    for(const part of parts){out.set(part,p);p+=part.length}
    return out
  }
  const atom=(type,flags,...parts)=>box(type,ints(flags),...parts);
  const matrix=ints(65536,0,0,0,65536,0,0,0,1<<30);
  const sizes=[],keys=[],parts=[];
  let fault=null,description=null,total=0,group=[],groupLen=0;
  function seal(){
    if(!groupLen)return;
    parts.push(new Blob(group));group=[];groupLen=0
  }
  function receive(chunk,meta){
    if(fault||signal?.aborted)return;
    try{
      if(Math.abs(chunk.timestamp-ts(sizes.length))>2)throw new DOMException('编码器改变了帧序。','EncodingError');
      const data=meta?.decoderConfig?.description;
      if(data&&!description)description=new Uint8Array(data).slice();
      const sample=zero(chunk.byteLength);
      chunk.copyTo(sample);group.push(sample);
      groupLen+=sample.length;total+=sample.length;
      if(chunk.type==='key')keys.push(sizes.length+1);
      sizes.push(sample.length);if(groupLen>=4194304)seal()
    }catch(e){fault=e}
  }
  function check(){checkAbort();if(fault)throw fault}
  // Never poll a busy encoder. Its dequeue event wakes the producer, and
  // the watchdog also covers browsers without a working dequeue event.
  const encoder=new VideoEncoder({output:receive,error:e=>fault=e});
  const depth=fastExport?(width*height>1000000?5:7):3;
  function waitForRoom(){
    return new Promise(resolve=>{
      const timer=setTimeout(resume,40);
      function resume(){
        clearTimeout(timer);
        encoder.removeEventListener('dequeue',resume);
        signal?.removeEventListener('abort',resume);
        resolve()
      }
      encoder.addEventListener('dequeue',resume);
      signal?.addEventListener('abort',resume,{once:true});
      if(encoder.encodeQueueSize<depth||fault||signal?.aborted)resume()
    })
  }
  // Use browser scheduling where available, so yielding for cancel and
  // progress events doesn't incur the nested timeout delay on every batch.
  const cooperate=()=>globalThis.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0));
  try{
    encoder.configure(config);
    progress?.(0);let yielded=performance.now();
    for(let i=0;i<count;i++){
      check();
      while(encoder.encodeQueueSize>=depth){await waitForRoom();check()}
      frame(i/fps);
      const pic=new VideoFrame(canvas,{timestamp:ts(i),duration:ts(i+1)-ts(i),alpha:'discard'});
      try{encoder.encode(pic,{keyFrame:i%(fps*2)===0})}finally{pic.close()}
      if(performance.now()-yielded>=(fastExport?78:48)||i===count-1){
        progress?.((i+1)/count*.985);
        await cooperate();yielded=performance.now()
      }
    }
    check();await encoder.flush();check();seal()
  }finally{if(encoder.state!=='closed')encoder.close()}
  if(sizes.length!==count||!description?.length||keys[0]!==1)throw new DOMException('没有得到完整的视频帧。','EncodingError');
  if(total>=0xff000000)throw new Error('文件过大，请降低分辨率。');
  const ftyp=box('ftyp',str('isom'),ints(512),str('isomiso2avc1mp41'));
  const entry=box('avc1',zero(6),small(1),zero(16),small(width,height),ints(0x480000,0x480000,0),small(1),zero(32),small(24,65535),box('avcC',description));
  const header=atom('tkhd',3,ints(0,0,trackID,0,ticks),zero(16),matrix,ints(width*65536,height*65536));
  const mdhd=atom('mdhd',0,ints(0,0,fps*1000,count*1000),small(0x55c4,0));
  const hdlr=atom('hdlr',0,ints(0),str('vide'),zero(12),str('VideoHandler'),zero(1));
  const url=atom('url ',1),dinf=box('dinf',atom('dref',0,ints(1),url));
  function videoData(offset){
    const table=box('stbl',atom('stsd',0,ints(1),entry),
      atom('stts',0,ints(1,count,1000)),atom('stss',0,ints(keys.length,...keys)),
      atom('stsc',0,ints(1,1,count,1)),atom('stsz',0,ints(0,count,...sizes)),
      atom('stco',0,ints(1,offset)));
    const minf=box('minf',atom('vmhd',1,zero(8)),dinf,table);
    return box('trak',header,box('mdia',mdhd,hdlr,minf))
  }
  // Use the original edit list so AAC encoder delay never moves the first beat.
  const head=bytes.slice(mvhd.start,mvhd.start+mvhd.size),hd=new DataView(head.buffer);
  hd.setUint32(24,ticks);hd.setUint32(head.length-4,trackID+1);
  const sound=bytes.slice(audio.start,audio.start+audio.size),ad=new DataView(sound.buffer);
  const aStart=ftyp.length+8+head.length+sound.length+videoData(0).length;
  const base=offsets.start-audio.start;
  for(let i=0;i<ad.getUint32(base+12);i++){
    const at=base+16+i*4;
    ad.setUint32(at,ad.getUint32(at)-audioData.start+aStart)
  }
  const meta=box('moov',head,videoData(aStart+audioData.size+8),sound);
  const payload=bytes.subarray(audioData.start,audioData.start+audioData.size);
  check();const file=new Blob([ftyp,meta,payload,ints(total+8),str('mdat'),...parts],{type:'video/mp4'});
  progress?.(1);return file
}

// The export uses the same draw functions as playback. No DOM controls are captured.
