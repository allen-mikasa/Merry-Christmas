let fastExport=false,flowPreview=true;

const plates=Object.fromEntries(["streetPhoto", "pinePhoto", "portraitPhoto", "fir", "fixtures", "reelA", "reelB", "shore", "desk",'bike','path','park','candy','creek','rain','book','cloud','air0','air1','air2','desk0','desk1','desk2','desk3','paper','trim0','trim1','trim2','trim3','trim4','camera','dragon','folio'].map(id=>[id,document.getElementById('source-'+id)]));
// Decode large prints off the drawing path. A normal img is the compatibility fallback.
const pinned=new Set(['paper','book','fixtures','streetPhoto','air0','desk','camera','dragon','folio']);
const treeAssets=new Set(['pinePhoto','portraitPhoto','fir','reelA','reelB']);
let filmReady;
function preparePrints(){
 if(!filmReady)filmReady=Promise.all(Object.entries(plates).map(async ([key,image])=>{
  if(treeAssets.has(key))return;
  if(pinned.has(key)&&typeof createImageBitmap==='function'){
   try{
    const blob=await (await fetch(image.src)).blob();
    plates[key]=await createImageBitmap(blob);return
   }catch{}
  }
  await image.decode()
 }));
 return filmReady
}
// Only decode what the tree will display. The remaining prints can stay
// compressed for as long as the visitor is looking through the branches.
await Promise.all([...treeAssets].map(key=>plates[key].decode()));
if(location.hash==='#render')await preparePrints();
const $=id=>document.getElementById(id), song=$('track'), screenCanvas=$('scene'),ctx=screenCanvas.getContext('2d',{alpha:false});
let offline=location.hash==='#render';let extended=false,D=39.862813,photoOffset=0;const introTime=10.408276644,P=60/94,WAVE=[67, 75, 71, 72, 65, 67, 57, 59, 72, 61, 58, 49, 72, 81, 73, 58, 65, 61, 63, 57, 57, 69, 61, 60, 59, 82, 72, 65, 59, 67, 67, 62, 59, 68, 75, 55, 68, 55, 61, 57, 53, 52, 78, 63, 50, 42, 81, 58, 66, 69, 57, 66, 58, 57, 59, 60, 54, 51, 49, 79, 73, 67, 58, 59, 53, 47, 44, 69, 76, 63, 56, 67, 70, 60, 56, 53, 78, 53, 42, 40, 75, 60, 62, 61, 65, 66, 60, 59, 54, 65, 60, 55, 53, 87, 63, 57, 57, 53, 51, 54, 50, 76, 69, 58, 50, 46, 56, 46, 50, 41, 72, 57, 52, 39, 78, 76, 54, 47, 57, 58, 57, 59, 65, 88, 63, 53, 50, 85, 66, 76, 65, 63, 56, 52, 54, 77, 96, 77, 62, 62, 69, 62, 55, 56, 86, 57, 54, 57, 86, 76, 69, 61, 58, 67, 52, 55, 56, 73, 60, 66, 59, 81, 59, 57, 70, 66, 53, 48, 48, 80, 95, 62, 61, 57, 67, 54, 56, 57, 85, 61, 43, 40, 89, 84, 78, 58, 63, 66, 54, 54, 70, 78, 73, 60, 69, 88, 73, 66, 58, 58, 54, 50, 49, 77, 89, 86, 75, 70, 74, 66, 57, 59, 76, 70, 51, 58, 87, 86, 71, 86, 70, 62, 74, 64, 65, 74, 64, 58, 72, 81, 70, 62, 65, 71, 57, 91, 76, 89, 93, 83, 70, 77, 75, 66, 62, 73, 79, 62, 60, 64, 100, 96, 59, 77, 81, 86, 66, 70, 84, 81, 81, 74, 71, 79, 68, 60, 42, 57, 53, 50, 50, 81, 79, 70, 61, 59, 73, 59, 56, 67, 81, 70, 52, 53, 81, 64, 61, 66, 80, 93, 56, 60, 63, 67, 56, 53, 68, 90, 84, 69, 66, 63, 55, 55, 54, 90, 82, 73, 66, 75, 62, 50, 54, 71, 74, 54, 48, 40, 91, 76, 68, 56, 74, 51, 52, 48, 84, 81, 62, 62, 66, 76, 63, 54, 48, 66, 52, 46, 41, 81, 83, 66, 55, 68, 71, 61, 60, 66, 75, 50, 43, 47, 84, 84, 66, 59, 77, 71, 59, 57, 70, 74, 57, 55, 71, 74, 64, 63, 53, 47, 59, 56, 53, 85, 76, 56, 48, 78, 75, 60, 56, 72, 82, 77, 57, 55, 93, 77, 73, 57, 84, 84, 60, 55, 86, 83, 71, 88, 88, 91, 87, 77, 90, 91, 76, 78, 67, 90, 84, 73, 71, 68, 71, 51, 56, 76, 61, 55, 53, 57, 88, 85, 83, 69, 75, 73, 66, 58, 86, 82, 71, 56, 74, 60, 43, 33, 43, 66, 53, 55, 52, 85, 80, 68, 61, 66, 62, 50, 51, 74, 80, 45, 46, 57, 78, 76, 73, 63, 74, 67, 57, 50, 85, 63, 60, 54, 74, 72, 66, 56, 53, 47, 46, 44, 53, 91, 80, 83, 80, 66, 68, 71, 70, 78, 63, 52, 43, 62, 91, 77, 71, 77, 72, 78, 64, 57, 91, 86, 59, 68, 77, 66, 55, 49, 43, 67, 64, 59, 59, 83, 78, 68, 62, 64, 55, 51, 49, 64, 54, 32, 43, 38, 37, 37, 26, 14, 15, 8, 4, 1],hits=[[84, 29], [59, 54], [40, 99], [92, 56], [44, 57], [62, 62], [54, 95], [64, 40], [88, 69], [59, 50], [30, 85], [99, 67], [60, 67], [52, 62], [40, 100], [45, 57], [77, 61], [54, 49], [47, 90], [96, 51], [57, 62], [51, 58], [55, 88], [54, 31], [92, 71], [25, 53], [16, 96], [92, 66], [36, 50], [100, 64], [55, 81], [49, 74], [83, 74], [46, 81], [20, 94], [80, 58], [41, 68], [45, 69], [46, 92], [35, 32], [86, 63], [43, 64], [30, 86], [76, 60], [42, 74], [100, 76], [54, 96], [33, 55], [75, 76], [46, 70], [28, 100], [90, 57], [37, 53], [47, 67], [38, 100], [29, 75], [81, 54], [47, 63], [38, 100], [90, 73], [46, 53], [100, 79], [40, 88], [47, 55], [83, 60], [51, 70], [35, 92], [91, 60], [57, 75], [50, 62], [43, 93], [54, 49], [76, 67], [52, 61], [44, 93], [94, 55], [60, 69], [67, 71], [43, 100], [38, 51], [91, 78], [59, 54], [41, 90], [85, 55], [59, 70], [50, 51], [43, 91], [37, 32], [92, 60], [51, 71], [35, 87], [80, 62], [66, 74], [92, 89], [67, 88], [52, 81], [73, 98], [47, 96], [34, 94], [77, 65], [41, 54], [100, 65], [58, 100], [37, 67], [71, 60], [59, 66], [47, 86], [89, 70], [61, 59], [100, 46], [45, 97], [45, 55], [86, 66], [62, 58], [35, 87], [84, 61], [46, 41], [100, 66], [43, 93], [38, 54], [93, 63], [24, 47], [37, 76], [52, 44], [11, 11], [0, 0]];
const bookStops=[[0,'相册','翻开相册'],[2.52,'四连','等终等于'],[7.62,'双字','双字切换'],[10.15,'纸上','素描与光'],[12.737,'回忆','你的笑容'],[15.29,'霓虹','夜空霓虹'],[20.37,'三连','三次起句'],[27.74,'快切','半拍快切'],[30.27,'人像','人像定格']];const routeStops=[[0,'相册','翻开相册'],[5.05,'情书','桌上的信'],[7.28,'摩天轮','手绘摩天轮'],[9.20,'纸飞机','纸飞机与时钟'],[15.29,'夜街','冬夜霓虹'],[20.37,'海边','海边日落'],[25.36,'咖啡馆','咖啡与纸笔'],[27.74,'快切','半拍快切'],[30.27,'人像','人像定格']];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,p)=>a+(b-a)*p,smooth=(a,b,v)=>{const p=clamp((v-a)/(b-a));return p*p*(3-2*p)},idx=(arr,t)=>Math.max(0,arr.findLastIndex(o=>o<=t+.0001));
let lyricStyle=0;let phases=routeStops;let useAlbum=true, started=false,lyricsOn=true,repeat=false,offset=0,clean=false, resumeAfter=false,clock=0, lastUi=-2,version=0,loading=0;
// Each anchor is the landing time. The approach is drawn in the preceding frames.
const times=[0,1.08,2.52,2.84,3.16,3.48,3.80,5.05,6.35,7.62,7.89,8.20,8.57,8.89,9.20,10.15,11.46,12.737,14.01,15.29,16.70,18.00,19.12,19.765,
 20.37,21.585,22.875,24.02,24.54, 25.36,26.14,26.65,27.18, 27.74,28.055,28.378,28.695,29.015,29.333,29.493,29.653,29.812];
// A lyric group remains fixed while its active syllables change with the picture.
const phrases=[
 [0,[[.108,'我傻傻等待']]],
 [1.08,[[1.08,'傻傻等春暖花开']]],
 [2.52,[[2.52,'等终'],[2.84,'等于'],[3.16,'等明'],[3.48,'等白']]],
 [3.80,[[3.80,'等爱情回来']]],
 [5.05,[[5.05,'青春属于表白']]],
 [6.35,[[6.35,'阳光属于窗台']]],
 [7.62,[[7.62,'而我'],[7.89,'想我'],[8.20,'属于']]],
 [8.57,[[8.57,'一个'],[8.89,'拥有'],[9.20,'你的未来']]]
];
const lineStarts=phrases.map(d=>d[0]);
function drawGroups(t){
 const group=phrases[idx(lineStarts,t)][1];
 const k=idx(group.map(v=>v[0]),t);
 const c=C,total=group.reduce((n,p)=>n+p[1].length,0);
 const fs=Math.max(15,Math.min(h*.05,w/(total*1.29+2.2)));
 const step=fs*1.098,gap=.37*fs,width=total*step+gap*(group.length-1);
 const y=offline?h*.853:Math.min(h*(phone?.766:.853),h-$('dock').offsetHeight-fs*.63);
 const g=c.createLinearGradient(0,y-fs*2.05,0,y+fs*2.65);
 g.addColorStop(0,'#02091600');g.addColorStop(.48,'#010712c5');g.addColorStop(1,'#01071100');
 c.fillStyle=g;c.fillRect(0,y-fs*2.05,w,fs*4.7);
 c.save();c.translate(w/2,y);c.textBaseline='middle';c.textAlign='center';c.font=fs+'px STXingkai, STKaiti, KaiTi, "Songti SC", serif';
 let left=-width*.5;
 for(let i=0;i<group.length;i++){
  const [at,word]=group[i],on=i===k;
  const flash=on?Math.exp(-Math.max(t-at,0)*15):0;
  c.fillStyle=on?'#ffe2a5':i<k?'#eae4d9':'#909db1';
  c.shadowBlur=on?7+13*flash:6;c.shadowColor=on?'#ffba4f73':'#010714';
  for(let l=0;l<word.length;l++){
   c.fillText(word[l],left+step*(l+.5),0)
  }
  if(on&&group.length>1){
   const mx=left+step*word.length*.5;
   c.shadowBlur=0;star(c,mx,fs*.71,fs*.108,t,.96)
  }
  left+=step*word.length+gap
 }
 c.shadowBlur=0;
 for(const side of [-1,1]){
  const p=side*(width*.5+fs*.52);
  star(c,p,0,fs*.129,t,.96);
  const grad=c.createLinearGradient(p,0,p+side*fs*1.41,0);
  grad.addColorStop(0,'#ffdc95bb');grad.addColorStop(1,'#ffdc9500');
  c.fillStyle=grad;c.fillRect(p+side*fs*.225,0,side*fs*1.48,1.3)
 }
 c.restore()
}


const textTrack=[[.11,'我傻傻等待'],[10.15,'纸上的彩虹'],[11.46,'用素描画的钟'],[12.737,'我还在修改'],[13.78,'回忆之中你的笑容'],
 [15.29,'该怎么去形容'],[16.70,'为思念酝酿的痛'],[18.00,'夜空霓虹'],[18.95,'都是我不要的繁荣'],
 [20.37,'或许去趟沙滩'],[21.585,'或许去看看夕阳'],[22.875,'或许任何一个'],[23.93,'可以想心事的地方'],
 [25.36,'情绪在咖啡馆'],[26.65,'被调成一篇文章'],[27.74,'彻底爱上你'],[28.59,'如诗一般透明的泪光'],[29.965,''],
 [30.27,'我看着你的脸'],[32.69,'轻刷着和弦'],[35.66,'情人节卡片'],[37.95,'手写的永远'],[39.86,'']
];
// Each film strip uses four columns by three rows. A narrow inset excludes adjoining prints.
const archive=[plates.reelA,plates.reelB].flatMap(roll=>Array.from({length:12},(_,k)=>{
 const c=document.createElement('canvas'),a=roll.naturalWidth/4,b=roll.naturalHeight/3;
 c.width=Math.floor(a-6);c.height=Math.floor(b-6);
 c.getContext('2d').drawImage(roll,Math.round(k%4*a+3),Math.round(Math.floor(k/4)*b+3),c.width,c.height,0,0,c.width,c.height);
 return c
}));
const examples=[0,12,1,8,10,3,4,13,5,2,19,21,9,11,14,20,15,6,23,18,7,22,17,16].map(i=>archive[i]),cameo=plates.portraitPhoto;
let album=examples,hero=cameo,plan=[];


function replan(){
 plan=[];

 while(plan.length<Math.max(193,times.length)){
  const batch=album.map((_,i)=>i);
  if($('order').value==='shuffle'){
   for(let i=batch.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[batch[j],batch[i]]=[batch[i],batch[j]]}
   if(batch.length>1&&batch[0]===plan.at(-1))[batch[0],batch[1]]=[batch[1],batch[0]];
  }
  plan.push(...batch)
 }
}
replan();
const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>';
function updateButtons(){
 const paused=song.paused;document.body.classList.toggle("playing",!paused);
 $('play').innerHTML=icon(paused?'<path fill="currentColor" stroke="none" d="M4.8 2.6Q4.8 1.6 6.2 2.3L22 11.5Q22.8 12 22 12.5L6.2 21.7Q4.8 22.4 4.8 21.4Z"/>':'<path d="M8 4v16M16 4v16" stroke-width="4"/>');
 $('play').setAttribute('aria-label',paused?'播放':'暂停');
 $('sound').innerHTML=icon('<path d="M3 9v6h4l5 4V5L7 9Z"/>'+(song.muted?'<path d="m16 9 6 6m0-6-6 6"/>':'<path d="M15.6 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>'));
 $('sound').setAttribute('aria-label',song.muted?'恢复声音':'静音');
}
const fmt=t=>[Math.floor(t/60),Math.floor(t)%60].map(x=>String(x).padStart(2,'0')).join(':');
const precise=t=>fmt(t)+'.'+String(Math.floor(t*100+1e-6)%100).padStart(2,'0');
const toSec=t=>t.toFixed(2)+' 秒';
function notify(s){$('notice').textContent=s;$('notice').hidden=false;clearTimeout(notify.timeout);notify.timeout=setTimeout(()=>$('notice').hidden=true,3300)}
function primeAlbum(){
 const old=photoOffset;photoOffset=extended?8:0;
 try{albumShot.ready()}finally{photoOffset=old}
}
function markStarted(){treeTitle.match=null;if(!started){explore.startTake();mixBus.movie();screenCanvas.classList.remove('overcard')}if(!started)prepareTake();if(!started||song.ended)launchClock=treeClock;started=true;document.body.classList.add('viewing');$('cover').classList.add('gone');$('cover').inert=true}
async function start(at){
 markStarted();
 if(typeof at==='number'){if(at===0&&!loopId)launchClock=treeClock;song.currentTime=(at===0&&!loopId)?0:lead+at;}
 else if(song.ended||song.currentTime>=D+lead-.01)song.currentTime=0;
 try{await song.play()}catch(e){if(e.name!=='AbortError')notify('无法播放音轨，请使用 Chrome 或 Edge 打开。')}
}
function toggle(){if(song.paused)start();else song.pause()}
song.volume=.8;song.onplay=song.onpause=()=>{updateButtons();revealUI()};
song.onended=()=>beginReturn();
function chooseShot(albumMode){
 useAlbum=albumMode;mixBus.source();setLyrics();$('albumOn').setAttribute('aria-pressed',useAlbum);$('albumOff').setAttribute('aria-pressed',!useAlbum);lastUi=-4;
 chapters();
 if(loopId==='loopFirst'||loopId==='loopFuture'){start(loops[loopId][0])}else playFrom(0)
}
$('albumOn').onclick=$('go').onclick=()=>chooseShot(true);
$('albumOff').onclick=()=>chooseShot(false); $('play').onclick=toggle;
$('sound').onclick=()=>{song.muted=!song.muted;updateButtons()};
$('seek').oninput=e=>{setLoop('');markStarted();song.currentTime=lead+(+e.target.value);lastUi=-2};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notify('请使用浏览器的全屏功能')}};
let hideID;
const loops={loopFirst:[0,5.045],loopFuture:[7.35,10.15],loopBtn:[26.64,D]};
let loopId='';
function setLoop(id){
 loopId=id;repeat=!!id;
 for(const key of Object.keys(loops))$(key).setAttribute('aria-pressed',id===key)
}
function playFrom(at){setLoop('');start(at)}
for(const id of Object.keys(loops))$(id).onclick=()=>{
 if(loopId===id){setLoop('');revealUI();return}
 setLoop(id);start(loops[id][0])
};
$('rate').onclick=()=>{
 const slow=song.playbackRate===1;song.playbackRate=slow?.75:1;
 $('rate').textContent=slow?'0.75×':'1×';$('rate').setAttribute('aria-pressed',slow);
};

function revealUI(){
 clearTimeout(hideID);document.body.classList.remove('clean');
 if(started&&!repeat&&!song.paused&&$('adjust').hidden&&!$('settings').open)
  hideID=setTimeout(()=>{if(!repeat&&!song.paused&&$('adjust').hidden&&!$('settings').open)document.body.classList.add('clean')},2450)
}
document.addEventListener('pointermove',revealUI);document.addEventListener('pointerdown',revealUI);
screenCanvas.onclick=e=>{if(!goingHome&&!exporting){if(started)cinematicTap(e)}};
function setLyrics(){
  lyricsOn=lyricStyle!==2;lastUi=-3;
  $('words').setAttribute('aria-pressed',lyricsOn);
  $('words').textContent=(!useAlbum&&lyricStyle===0)?'全词':['随镜','全词','词关'][lyricStyle]
 }
 $('words').onclick=()=>{lyricStyle=useAlbum?(lyricStyle+1)%3:(lyricStyle===2?1:2);setLyrics();$('words').setAttribute('aria-label',['随镜歌词，点击显示全词','完整歌词，点击关闭歌词','已关闭歌词，点击开启'][lyricStyle])};
$('sync').onclick=()=>{$('adjust').hidden=!$('adjust').hidden;revealUI()};
$('syncClose').onclick=()=>{$('adjust').hidden=true;revealUI()};
function nudge(ms){offset=clamp(Math.round(ms),-500,500)/1000;$('msec').textContent=(offset>0?'+':'')+Math.round(offset*1000)+' ms';lastUi=-4}
$('advance').onclick=()=>nudge(offset*1000-20);$('delay').onclick=()=>nudge(offset*1000+20);$('zero').onclick=()=>nudge(0);

phases.forEach(([t,label])=>{const el=document.createElement('button');el.textContent=label;el.title=toSec(t)+' · '+label;el.onclick=()=>playFrom(t);$('marks').append(el)});
document.addEventListener('keydown',e=>{if(treePaint.open||goingHome||exporting||$('movieBox').open||$('finder').open||$('settings').open||e.target.matches('input,select')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(!started){
  if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();deck.play()}
  if(e.key==='Enter'&&!e.target.closest('button'))explore.open(0);return
 }
 if(e.code==='Space'){e.preventDefault();toggle()} if(e.code==='KeyL')$('words').click()
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){setLoop('');markStarted();song.currentTime=clamp(song.currentTime+(e.key==='ArrowLeft'?-1:1)*P,lead,D+lead);lastUi=-2}
});
function ui(t){
 if(Math.abs(t-lastUi)<.041&&t<D-.01)return;
 lastUi=t;$('time').textContent=precise(t); $('seek').value=t;$('seek').setAttribute('aria-valuetext',toSec(t));
 const k=idx(phases.map(p=>p[0]),t-offset);
 const nav=$('marks'),here=nav.children[k];
 if(here&&!here.classList.contains('on')){
  nav.querySelector('.on')?.classList.remove('on');here.classList.add('on');
  if(nav.scrollWidth>nav.clientWidth){
   const left=here.getBoundingClientRect().left-nav.getBoundingClientRect().left;
   if(left<0||left+here.offsetWidth>nav.clientWidth-18)nav.scrollLeft+=left-nav.clientWidth*.28
  }
 }
 $('phase').textContent=started?(song.ended?'播放完毕':phases[k][2]):'圣诞相册工作室';
 const a=$('bars'),c=a.getContext('2d'),w=a.clientWidth,h=a.clientHeight,s=2;
 if(a.width!==w*s||a.height!==h*s){a.width=w*s;a.height=h*s}
 c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,w,h);
 const count=Math.floor(w/3.6),p=t/D*w;
 if(loopId){const [a,b]=loops[loopId];c.fillStyle='#e6b26e23';c.fillRect(a*w/D,1,(b-a)*w/D,h-2)}
 for(let i=0;i<count;i++){
  const wave=extended?longWave:WAVE,q=i/count,x=q*w,b=2+Math.pow(wave[Math.floor(q*wave.length)]/100,1.85)*(h-15);
  c.fillStyle=x<p?'#ffdda0':'#93abbd88';c.fillRect(x,(h-b)/2,2,b)
 }
 c.fillStyle='#fee0ab';c.fillRect(p,4,1.6,h-8);
 c.beginPath();c.arc((30.27+(extended?introTime:0))*w/D,4,3,0,Math.PI*2);c.fill();
 for(const x of (extended?longCuts.concat(encore.cuts||[]):times))if(x>0){c.fillStyle=x<t?'#ffdc9f99':'#b7cad360';c.fillRect(x*w/D,h-5,1,3)}
}

async function decodeFile(f,max){
 const blob=URL.createObjectURL(f);
 try{const im=new Image();im.src=blob;await im.decode();const scale=Math.min(1,max/Math.max(im.width,im.height)),can=document.createElement('canvas');can.width=Math.max(1,Math.round(im.width*scale));can.height=Math.max(1,Math.round(im.height*scale));can.getContext('2d').drawImage(im,0,0,can.width,can.height);return can}
 finally{URL.revokeObjectURL(blob)}
}

updateButtons();


const TAU=Math.PI*2,{sin,cos,pow}=Math;
