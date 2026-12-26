// ---------- the sound. All of it is worked out in Blood (score/*.blood), sample by sample, on the browser's audio thread.
// This is only the plug in the wall: it says how far down you are, what time it is, and carries the samples to the speaker.
const Score=(()=>{let ac,out,node,timer,on=false,stuck=false,off=0,sent='',tell=()=>{};
const BYTES='__SCORE_WASM__';
// memory for the score: what it remembers, voices, mouths, turning tones, the echo, scratch, two ears, the map
const plug=(S,sr)=>{const b=new Uint8Array(S.length);let n=0,v=0,k=0;for(const c of S){const i='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.indexOf(c);if(i<0)break;v=v<<6|i;k+=6;if(k>=8){k-=8;b[n++]=v>>k&255}}
const x=new WebAssembly.Instance(new WebAssembly.Module(b.subarray(0,n)),{}).exports,a=[];x.__wasm_call_ctors?.();for(const[bytes,len]of[[2048,1],[18432,72],[2560,8],[320,80],[160000,40000],[6144,1536],[1024,256],[80,1]]){const p=x.blood_alloc(bytes,16)>>>0;if(!p)throw Error('no memory');a.push(p,len);new Uint8Array(x.memory.buffer,p,bytes).fill(0)}
const ears=new Float32Array(x.memory.buffer,a[12],256),map=new Float32Array(x.memory.buffer,a[14],20);let c=0,off=0,ready=false,dead=false;
return{hear(m){c=m.c;off=m.off;if(m.map)map.set(m.map);ready=true},play(l,r,t){if(!ready||dead)return;try{for(let i=0;i+128<=l.length;i+=128){x.score_run(...a,c,t+i/sr-off,sr);l.set(ears.subarray(0,128),i);(r||l).set(ears.subarray(128),i)}}catch(e){dead=true}}}};
const WORK=()=>`const plug=${plug};registerProcessor('blood',class extends AudioWorkletProcessor{constructor(){super();const p=plug('${BYTES}',sampleRate);this.port.onmessage=e=>p.hear(e.data);this.p=p}process(i,[o]){this.p.play(o[0],o[1],currentTime);return true}})`;
function init(){stuck=false;off=0;sent='';node=null;
 // without this, iPhones mute web audio while the ring switch is on silent
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 const a=ac=new(self.AudioContext||self.webkitAudioContext)();a.onstatechange=()=>{if(a.state==='interrupted')stuck=true;tell()};out=a.createGain();out.gain.value=0;out.connect(a.destination);const g=out;
 // where the browser won't give us its audio thread, the same score plays from the page
 const here=()=>{if(a!==ac)return;const p=plug(BYTES,a.sampleRate),n=a.createScriptProcessor(1024,0,2);n.onaudioprocess=e=>{const b=e.outputBuffer;p.play(b.getChannelData(0),b.getChannelData(1),e.playbackTime||a.currentTime)};n.connect(g);node={say:m=>p.hear(m),n};sent=''};
 if(a.audioWorklet){const u=URL.createObjectURL(new Blob([WORK()],{type:'text/javascript'}));a.audioWorklet.addModule(u).then(()=>{if(a!==ac)return;const n=new AudioWorkletNode(a,'blood',{numberOfInputs:0,outputChannelCount:[2]});n.onprocessorerror=()=>{n.disconnect();here()};n.connect(g);node={say:m=>n.port.postMessage(m),n};sent=''}).catch(here).finally(()=>URL.revokeObjectURL(u))}else here()}
function tick(){if(!on||!node||!mk||!mk.fin)return;const t=performance.now()/1000,ts=ac.getOutputTimestamp?.(),o1=ac.currentTime-t;let o2=ts&&ts.performanceTime>0?ts.contextTime-ts.performanceTime/1000:o1;if(Math.abs(o2-o1)>.4)o2=o1;/* after a pause some browsers report an old time */off=off&&Math.abs(o2-off)<.08?off+(o2-off)*.05:o2;
 const map=[...['sea','c1','c3','w0','w1','pa','pb','tr','te','h0','nt','h1','hx','l0','l1','e0','e1'].map(k=>mk[k]),mk.fin.y,mk.py,H],key=map.join();node.say({c:scrollY+H/2,off,map:key!==sent&&map});sent=key}
// Phones stop the sound when you leave, and sometimes never give it back: the clock says it runs, but it stands still.
// So after every return we watch the clock, and if it is stuck the next tap builds the whole thing again.
const fade=(v,k)=>out.gain.setTargetAtTime(v,ac.currentTime,k);
const poke=()=>{try{const b=ac.createBufferSource();b.buffer=ac.createBuffer(1,1,22050);b.connect(ac.destination);b.start(0)}catch{}ac.resume?.()?.catch?.(()=>{})};
const watch=()=>{const a=ac,c=a.currentTime;setTimeout(()=>{if(on&&a===ac&&!document.hidden&&a.currentTime===c){stuck=true;tell()}},500)};
const start=()=>{poke();clearInterval(timer);timer=setInterval(tick,16);tick();fade(1,.25);watch()};
return{get on(){return on},get heard(){return on&&ac.state==='running'&&!stuck},set tell(f){tell=f},toggle(){if(!ac)init();on=!on;if(on){off=0;start()}else{fade(0,.06);clearInterval(timer);setTimeout(()=>{if(!on)ac.suspend?.()},400)}tell();return on},
// called from a tap, the only moment a phone lets sound start
wake(){if(!on||document.hidden)return;if(stuck){try{ac.onstatechange=null;ac.close()}catch{}init();start();tell()}else if(ac.state!=='running'){poke();watch()}},
hide(){if(!on||!ac)return;if(document.hidden)ac.suspend?.()?.catch?.(()=>{});else{off=0;ac.resume?.()?.catch?.(()=>{});watch();tell()}}}})();
{const b=document.getElementById('snd'),KEY='imagine-sound',save=v=>{try{v?sessionStorage.setItem(KEY,'1'):sessionStorage.removeItem(KEY)}catch{}};let want=false,was=false;try{want=!!sessionStorage.getItem(KEY)}catch{}
const say=()=>{const top=scrollY<innerHeight*.35;b.classList.toggle('first',top);const l=Score.heard?'Mute':Score.on||want?'Tap for sound':top?'Play with sound':'Sound';if(b.textContent!==l)b.textContent=l};Score.tell=say;
// the tap itself may wake it, so decide what the button means before that happens
b.addEventListener('pointerdown',()=>{was=Score.on&&!Score.heard});b.addEventListener('click',()=>{if(was&&Score.on){was=false;Score.wake()}else{Score.toggle();want=false;save(Score.on)}say()});addEventListener('scroll',say,{passive:true});say();b.hidden=!self.WebAssembly;
for(const e of['pointerup','touchend','click'])addEventListener(e,v=>{if(want&&!Score.on&&v.type==='click'&&!b.contains(v.target)){want=false;Score.toggle()}else Score.wake();say()},{passive:true});
document.addEventListener('visibilitychange',()=>Score.hide());addEventListener('pageshow',e=>{if(e.persisted)Score.hide()})}
