// ---------- the score. No recordings: every sound is made here, from where you are.
// The cursor blinks every 1,100 ms, and that is the beat. Depth decides the rest.
const Score=(()=>{let ac,on=false,out,end,wet,box,boxF,tickG,drone,droneF,shep=[],shepG,clus=[],clusG,clusF,pad,air,airF,hum,pings,beat=0,camL=0,ring=-1,ringT=0,ghost=0,stillT=0,off=0,timer,noise,stuck=false,dread,nx={},root=0,vel=0,tell=()=>{};
const B=1100/3000,m=n=>440*2**((n-69)/12),gain=(v,to)=>{const g=ac.createGain();g.gain.value=v;if(to)for(const d of[].concat(to))g.connect(d);return g},filt=(type,f,q,to)=>{const n=ac.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;n.connect(to);return n},
osc=(type,f,to,det=0)=>{const o=ac.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=det;o.connect(to);o.start();return o},
to=(p,v,k=.25)=>p.setTargetAtTime(v,ac.currentTime,k);
// value at a depth, from [depth, value] pairs
const env=(c,...p)=>{if(c<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(c<p[i][0]){const a=p[i-1],b=p[i];return mix(a[1],b[1],(c-a[0])/(b[0]-a[0]))}return p[p.length-1][1]};
function hit(type,f0,f1,t,a,d,v,dst,det=0){const g=ac.createGain(),o=ac.createOscillator();o.type=type;o.detune.value=det;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+d*.5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(1e-4,t+a+d);o.connect(g);for(const x of[].concat(dst))g.connect(x);o.start(t);o.stop(t+a+d+.05);o.onended=()=>g.disconnect()}
function puff(t,f,q,d,v,dst,type='bandpass'){const s=ac.createBufferSource(),g=ac.createGain(),n=ac.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;s.buffer=noise;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(1e-4,t+d);s.connect(n);n.connect(g);for(const x of[].concat(dst))g.connect(x);s.start(t,Math.random()*2,d+.05);s.onended=()=>g.disconnect()}
// a small music box: a tine, its overtone and the pluck
const tine=(n,t,v,c=0,d=1.5)=>{const f=m(n);hit('triangle',f,f,t,.002,d,v,box,c);hit('sine',f*2.756,f*2.756,t,.001,d*.28,v*.22,box,c);hit('sine',f*5.404,f*5.404,t,.001,.07,v*.16,box,c)};
const TUNE=[[79,0,76],[77,0,0],[76,0,72],[74,0,71],[72,0,69],[71,0,74],[76,0,0],[0,0,0],[79,0,76],[81,0,0],[79,0,72],[77,0,74],[76,0,69],[68,0,71],[74,0,0],[0,0,71]],
BASS=[[48,64,67],[53,60,65],[48,64,67],[55,59,65],[57,60,64],[56,59,64],[57,60,64],[52,59,62],[48,64,67],[53,60,65],[52,59,67],[50,57,65],[57,60,64],[52,56,62],[50,57,65],[55,59,65]];
// ---------- dread. Nothing down here holds a note: things come, go quiet, and come back closer
const pan=(v,...d)=>{const p=ac.createStereoPanner?ac.createStereoPanner():gain(1);if(p.pan)p.pan.value=v;for(const x of d)p.connect(x);return p};
// something large breathing in the dark: a low swell that sinks as it fades. x is how far down you are, 0 to 1
function swell(t,x,d,v){let n;do n=[31,32,33,35,36,38][Math.random()*6|0];while(n===root);root=n;const g=ac.createGain(),f=filt('lowpass',160,1,g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.55);g.gain.linearRampToValueAtTime(0,t+d);f.frequency.setValueAtTime(130,t);f.frequency.linearRampToValueAtTime(260+520*x,t+d*.55);f.frequency.linearRampToValueAtTime(120,t+d);g.connect(dread);
 for(const[k,a]of[[0,.4],[12,.3],[12.12,.3],[19-x*1.2,.12],[25,.2*x],[30.4,.12*x]]){if(a<.02)continue;const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(m(n+k),t);o.frequency.linearRampToValueAtTime(m(n+k-.4-x*1.6),t+d);o.connect(gain(a,f));o.start(t);o.stop(t+d+.1);if(!k)o.onended=()=>g.disconnect()}}
// the first thing it ever said to you, whispered. No voice, only breath shaped like one
const SAY=[[760,1250,.17],[640,1750,.15],[780,1350,.2],[560,1850,.24],[330,950,.16],[350,1000,.13],[520,2050,.42]];
function whisper(t,v,syl,where,sp=1){const o=pan(where,dread),a=syl||SAY;let u=t;a.forEach(([f1,f2,d],i)=>{d*=sp;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=noise;g.gain.setValueAtTime(0,u);g.gain.linearRampToValueAtTime(v,u+d*.3);g.gain.linearRampToValueAtTime(0,u+d*.95);for(const[f,k]of[[f1,1.6],[f2,1.8],[f2*1.9,.7]]){const b=filt('bandpass',f,7,gain(k,g));b.frequency.linearRampToValueAtTime(f*.88,u+d);s.connect(b)}g.connect(o);s.start(u,Math.random()*2,d+.05);if(i===a.length-1)s.onended=()=>o.disconnect();u+=d*1.12})}
// a fingernail along a wire: it climbs toward you and stops
function scrape(t,v){const d=1.1+Math.random()*1.3,s=ac.createBufferSource(),o=pan(Math.random()*1.6-.8,dread),g=gain(0,o);s.buffer=noise;for(const k of[1,1.47,2.09]){const f=filt('bandpass',500*k,38,gain(5/k,g));f.frequency.setValueAtTime(480*k,t);f.frequency.exponentialRampToValueAtTime((900+Math.random()*900)*k,t+d);s.connect(f)}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.25,t+d*.6);g.gain.linearRampToValueAtTime(v,t+d-.03);g.gain.linearRampToValueAtTime(0,t+d);s.start(t,Math.random()*.4,d+.05);s.onended=()=>o.disconnect()}
// someone at a door that isn't there
function knock(t,v){const o=pan(Math.random()*1.4-.7,dread);[0,.31,.58+Math.random()*.25].slice(0,2+(Math.random()<.5)).forEach(k=>{hit('triangle',170,82,t+k,.002,.16,v,o);puff(t+k,420,2,.07,v*.8,o)})}
function init(){nx={};root=0;vel=0;shep=[];clus=[];ring=-1;camL=0;beat=0;off=0;stillT=0;ghost=0;stuck=false;
 // without this, iPhones mute web audio while the ring switch is on silent
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 ac=new(self.AudioContext||self.webkitAudioContext)();ac.onstatechange=()=>{if(ac.state==='interrupted')stuck=true;tell()};const sr=ac.sampleRate;
 const cp=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=6;cp.attack.value=.004;cp.release.value=.2;const lim=ac.createWaveShaper(),lc=F(2049);for(let i=0;i<2049;i++){const x=i/1024-1,a=Math.abs(x);lc[i]=Math.sign(x)*(a<.6?a:.6+.34*Math.tanh((a-.6)/.34))}lim.curve=lc;cp.connect(lim);end=gain(1,ac.destination);lim.connect(end);out=gain(0,cp);
 noise=ac.createBuffer(1,sr*3,sr);const nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const ir=ac.createBuffer(2,sr*4,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){const u=i/d.length;l+=(Math.random()*2-1-l)*mix(.6,.06,u**.5);d[i]=l*(1-u)**3.2*Math.min(1,i/(sr*.012))}}
 const cv=ac.createConvolver();cv.buffer=ir;cv.connect(gain(.85,out));wet=gain(1,cv);
 box=gain(0);boxF=filt('lowpass',7000,.3,out);boxF.connect(wet);box.connect(boxF);tickG=gain(0,out);tickG.connect(gain(.35,wet));
 drone=gain(0,out);drone.connect(gain(.3,wet));droneF=filt('lowpass',340,1.2,drone);for(const[f,d,v]of[[55,0,.5],[110,7,.4],[110,-9,.4],[164.8,4,.22],[233.1,-5,.1]])osc('sawtooth',f,gain(v*.3,droneF),d);
 shepG=gain(0,out);shepG.connect(gain(.5,wet));for(let k=0;k<7;k++){const g=gain(0,shepG);shep.push({o:osc(k<3?'triangle':'sine',100,g),g,p:-1})}
 clusG=gain(0,out);clusG.connect(gain(.8,wet));clusF=filt('bandpass',900,.45,clusG);for(let k=0;k<16;k++){const pn=ac.createStereoPanner?ac.createStereoPanner():gain(1);if(pn.pan)pn.pan.value=Math.random()*1.6-.8;pn.connect(clusF);const b=68+k*.93;clus.push({b,o:osc(k%3?'triangle':'sawtooth',m(b),gain(k%3?.13:.06,pn))})}
 pad=gain(0,out);pad.connect(gain(.8,wet));const pf=filt('lowpass',1500,.3,pad);for(const n of[48,55,60,64,67,71,74])for(const d of[-6,6])osc('triangle',m(n),gain(.07,pf),d);
 dread=gain(0,out);dread.connect(gain(.75,wet));
 air=gain(0,out);airF=filt('bandpass',700,.8,air);const s=ac.createBufferSource();s.buffer=noise;s.loop=true;s.connect(airF);s.start();
 hum=gain(0,out);osc('sine',120,gain(.5,hum));osc('triangle',240,gain(.3,hum));osc('sawtooth',360,gain(.05,hum));osc('sine',3150,gain(.018,hum));pings=gain(0,out);pings.connect(wet)}
function slam(low){const t=ac.currentTime+.01;puff(t,low?260:2400,.4,low?1.6:.5,low?1:.5,[out,wet],'lowpass');hit('triangle',low?120:300,low?41:90,t,.002,low?2.2:.5,low?.9:.35,[out,wet]);if(!low)hit('sine',2093,2093,t,.002,2.4,.09,[out,wet])}
function tick(){if(!on||!mk||!mk.fin)return;const c=scrollY+H/2,now=performance.now(),t=now/1000,A=ac.currentTime,fin=mk.fin.y-.5*H,still=c>fin;
 const ts=ac.getOutputTimestamp?.(),o1=A-t;let o2=ts&&ts.performanceTime>0?ts.contextTime-ts.performanceTime/1000:o1;if(Math.abs(o2-o1)>.4)o2=o1;/* after a pause some browsers report an old time */off=off&&Math.abs(o2-off)<.08?off+(o2-off)*.05:o2;
 const S=mk.sea;if(camL)vel+=(Math.min(6,Math.abs(c-camL)/H/.04)-vel)*.12;const cut=v=>still?0:v,k=still?.012:.22,room=c>mk.h0&&c<mk.hx,rk=room||Math.abs(c-mk.hx)<H*.4||Math.abs(c-mk.h0)<H*.4?.02:k;
 const sink=ss(S-.3*H,mk.w0,c);
 to(box.gain,cut(env(c,[S,.5],[mk.c1,.34],[mk.c3,.17],[mk.w0,.07],[mk.w0+H,0],[mk.l0,0],[mk.l0+H,.34],[mk.l1-H,.3],[mk.l1,0]))||(still&&ghost?.42:0),k);to(boxF.frequency,still?2600:mix(8000,700,sink),.2);
 to(tickG.gain,cut(env(c,[S-H,.16],[S,.3],[mk.w0,.34],[mk.te,.4],[mk.h0,.55],[mk.h0+1,1],[mk.hx-1,.8],[mk.hx,.45],[mk.l1,.6],[mk.e0,.9],[fin,1.5])),k);
 // the only held sound in the piece, and it is the end
 to(drone.gain,cut(env(c,[mk.e0-.2*H,0],[mk.e0+.6*H,.22],[mk.e1,.7],[fin,1.25])),rk);to(droneF.frequency,env(c,[S,220],[mk.w0,360],[mk.hx,300],[mk.e0,380],[fin,1100])*(1+.18*Math.sin(t*.31)),.3);
 to(shepG.gain,cut(env(c,[mk.e0,0],[mk.e1,.2],[fin,.42])),rk);
 // an endless fall: it drops as you go down, and climbs if you go back up
 shep.forEach((s,i)=>{const p=(((i-c/(H*3.2)-t*.035)%7)+7)%7,f=46*2**p;if(Math.abs(p-s.p)>3)s.o.frequency.setValueAtTime(f,A);else to(s.o.frequency,f,.05);s.p=p;to(s.g.gain,.32*Math.sin(Math.PI*p/7)**2/(1+p*.22),.05)});
 const cr=mk.nt,cl2=env(c,[mk.h0,0],[cr,0],[cr+.5*H,.1],[mk.h1,.85],[mk.hx-1,1],[mk.hx,0],[mk.e0,0],[mk.e1,.22],[fin,1.25]);const wv=c<mk.hx?mix(Math.max(0,Math.sin(t*.8))**2,1,ss(mk.h1-.9*H,mk.h1+.3*H,c)):1;to(clusG.gain,cut(cl2*wv),room?.12:rk);to(clusF.frequency,c>mk.hx?mix(420,1300,ss(mk.e1,fin,c)):1100,.3);
 const low=c>mk.hx?-12:0;for(const v of clus)if(Math.random()<.035)to(v.o.frequency,m(v.b+low+(Math.random()-.5)*1.7),.5);
 const lungs=ss(mk.tr,mk.tr+.7*H,c)*(1-ss(mk.te-.3*H,mk.te+.4*H,c)),br=.5+.5*Math.sin(t*1.1);to(pad.gain,cut(Math.max(env(c,[mk.w1-.9*H,0],[mk.w1-.08*H,.75],[mk.w1+.5*H,.42],[mk.w1+1.3*H,0]),lungs*(.3+.2*br))),.3);
 const paper=ss(mk.pa,mk.pa+.6*H,c)*(1-ss(mk.pb,mk.pb+.4*H,c));to(air.gain,cut(lungs*(.02+.09*br)+paper*(Math.random()<.3?.075:.012)+(c>S&&!room?Math.min(.075,vel*.03):0)),paper>.1?.03:.25);to(airF.frequency,paper>.1?2600+Math.random()*2600:420+520*br,paper>.1?.03:.3);
 to(hum.gain,cut(env(c,[mk.h0-1,0],[mk.h0,.2],[mk.h0+.5*H,.14],[mk.h0+1.1*H,0])+(room&&Math.sin(t*.9)+Math.sin(t*2.3)>1.72?.09:0)),.02);
 to(pings.gain,cut(env(c,[mk.l0,0],[mk.l0+.6*H,.9],[mk.l1,.9],[mk.e0,0])),k);
 // how near it is. The proof and the lungs are the only places it leaves you alone
 const calmer=1-ss(mk.w1-.6*H,mk.w1,c)*(1-ss(mk.pa-.3*H,mk.pa+.5*H,c)),x=env(c,[S,0],[mk.w0,.3],[mk.w1-H,.68],[mk.pa,.6],[mk.tr,.72],[mk.te,.78],[mk.h0,1],[mk.hx,.7],[mk.l1,1]),near=calmer*(1-lungs*.96),dark=c>S-.2*H&&!room&&c<mk.e0+.3*H;
 to(dread.gain,cut(room?env(c,[cr-.4*H,0],[cr,.5],[mk.h1,1]):dark?near*env(c,[S,.5],[mk.w0,.75],[mk.h0,1]):0),room||c>mk.h0-1?.05:.4);
 const due=(k,first,gap)=>{if(!nx[k]||nx[k]<t-3)nx[k]=t+first;if(t<nx[k])return 0;nx[k]=t+gap*(.7+Math.random()*.6);return 1},A1=A+.06;
 if(dark&&near>.1&&!still){
  if(due('swell',.8,mix(11,6.5,x)))swell(A1,x,mix(5.2,4,x),mix(.5,.85,x));
  if(x>.16&&due('knock',5,mix(17,10,x)))knock(A1,mix(.12,.42,x));
  if(x>.3&&due('whisper',4,mix(19,8,x)))whisper(A1,mix(.18,.7,x),0,(Math.random()<.5?-1:1)*(.9-x*.5),mix(1.5,1.05,x));
  if(x>.5&&due('scrape',7,mix(18,9,x)))scrape(A1,mix(.2,.62,x));
  // the tune it was playing, a few notes at a time, further and further out of true
  if(x>.24&&c<mk.h0&&due('tune',6,13)){const i=Math.random()*13|0;[0,1,2].forEach(k=>{const a=TUNE[i+k][0];if(a){const f=m(a-12-x*1.4+Math.random()*x*.5);hit('triangle',f,f*.985,A1+k*mix(.5,.95,x),.004,2.6,.16,dread)}})}}
 // in the white room they talk to each other, more of them all the time
 if(room&&c>cr&&!still&&due('talk',.2,mix(1.5,.16,ss(cr,mk.h1,c)))){const i=Math.random()*5|0;whisper(A1,.4+Math.random()*.4,SAY.slice(i,i+2+Math.random()*3|0),Math.random()*1.9-.95,.7+Math.random()*.7)}
 // things you pass
 const passed=y=>(camL<y)!==(c<y);if(camL){if(passed(mk.h0))slam(0);if(passed(mk.hx))slam(1);if(passed(S))slam(1);
  if(passed(mk.w1)&&c>mk.w1)[72,76,79,83,86,91].forEach((n,i)=>{hit('sine',m(n),m(n),A+.02+i*.07,.004,3.2,.13,[out,wet]);hit('sine',m(n)*2.756,m(n)*2.756,A+.02+i*.07,.002,.6,.03,[out,wet])})}camL=c;
 const r=Math.floor((c-mk.w0)/mk.py);if(r!==ring){if(r>=0&&r<=167&&now-ringT>42&&!still){const dec=r%10===1,f=420*2**(r/167*1.5);hit('sine',f,f,A+.005,.001,dec?1.6:.12,dec?.15:.05,[out,wet]);if(dec)hit('sine',f*2.4,f*2.4,A+.005,.001,.5,.04,[out,wet]);ringT=now}ring=r}
 // the end: it stops. Then, once, the greeting comes back wrong
 if(still){if(!stillT){stillT=t;ghost=0}if(!ghost&&t-stillT>4.2){ghost=1;box.gain.cancelScheduledValues(A);[[79,0],[76,1.1],[77,2.2]].forEach(([n,d])=>tine(n-7,A+.3+d*1.5,.5,-34,4))}}else{stillT=0;ghost=0}
 // the beat
 const ahead=t+.16;let n=Math.max(beat,Math.ceil((t+.02)/B));for(;n*B<ahead;n++){const at=n*B+off;if(at<A)continue;if(still)continue;const q=n%3,bar=(n/3|0)%16;
  if(q===0){hit('sine',1850,1500,at,.001,.035,.22,tickG);puff(at,3200,1.2,.03,.3,tickG);const h=Math.max(ss(mk.l1,mk.e0+.5*H,c),dark&&n%2===0?ss(.42,1,x)*near*.5:0);if(h>0){hit('triangle',98,46,at,.004,.42,.75*h,tickG);hit('triangle',84,42,at+.24,.004,.3,.4*h,tickG)}}
  const gone=ss(mk.sea,mk.w0,c)*.72,wow=-190*sink+Math.sin(n*.7)*26*sink+(c>H*1.3?-7*Math.sin(n):0);
  if(c<mk.w0+H){const a=TUNE[bar][q],b=BASS[bar][q];if(a&&Math.random()>=gone)tine(a,at,.42,wow);if(Math.random()>=gone)tine(b,at,q?.1:.2,wow,1)}
  if(c>mk.l0&&c<mk.e0){const u=(c-mk.l0)/(mk.l1-mk.l0);if(Math.random()<.2)tine([48,52,55,59,60][Math.random()*5|0],at,.5,-12,2.6);if(Math.random()<mix(.03,.16,cl(u*1.4))+ss(.72,1,u)*.75){const f=m([98,99,101,104,105,110][Math.random()*6|0]);hit('sine',f,f,at+Math.random()*B,.001,.16,.11,pings)}}}
 beat=n}
// Phones stop the sound when you leave, and sometimes never give it back: the clock says it runs, but it stands still.
// So after every return we watch the clock, and if it is stuck the next tap builds the whole thing again.
const poke=()=>{try{const b=ac.createBufferSource();b.buffer=ac.createBuffer(1,1,22050);b.connect(ac.destination);b.start(0)}catch{}ac.resume?.()?.catch?.(()=>{})};
const watch=()=>{const a=ac,c=a.currentTime;setTimeout(()=>{if(on&&a===ac&&!document.hidden&&a.currentTime===c){stuck=true;tell()}},500)};
const start=()=>{poke();clearInterval(timer);timer=setInterval(tick,40);tick();to(out.gain,.9,.25);watch()};
return{get on(){return on},get heard(){return on&&ac.state==='running'&&!stuck},set tell(f){tell=f},toggle(){if(!ac)init();on=!on;if(on){camL=0;beat=0;off=0;start()}else{to(out.gain,0,.06);clearInterval(timer);setTimeout(()=>{if(!on)ac.suspend?.()},400)}tell();return on},
// called from a tap, the only moment a phone lets sound start
wake(){if(!on||document.hidden)return;if(stuck){try{ac.onstatechange=null;ac.close()}catch{}init();start();tell()}else if(ac.state!=='running'){poke();watch()}},
hide(){if(!on||!ac)return;if(document.hidden)ac.suspend?.()?.catch?.(()=>{});else{camL=0;ac.resume?.()?.catch?.(()=>{});watch();tell()}}}})();
{const b=document.getElementById('snd'),KEY='imagine-sound',save=v=>{try{v?sessionStorage.setItem(KEY,'1'):sessionStorage.removeItem(KEY)}catch{}};let want=false,was=false;try{want=!!sessionStorage.getItem(KEY)}catch{}
const say=()=>{const top=scrollY<innerHeight*.35;b.classList.toggle('first',top);const l=Score.heard?'Mute':Score.on||want?'Tap for sound':top?'Play with sound':'Sound';if(b.textContent!==l)b.textContent=l};Score.tell=say;
// the tap itself may wake it, so decide what the button means before that happens
b.addEventListener('pointerdown',()=>{was=Score.on&&!Score.heard});b.addEventListener('click',()=>{if(was&&Score.on){was=false;Score.wake()}else{Score.toggle();want=false;save(Score.on)}say()});addEventListener('scroll',say,{passive:true});say();b.hidden=false;
for(const e of['pointerup','touchend','click'])addEventListener(e,v=>{if(want&&!Score.on&&v.type==='click'&&!b.contains(v.target)){want=false;Score.toggle()}else Score.wake();say()},{passive:true});
document.addEventListener('visibilitychange',()=>Score.hide());addEventListener('pageshow',e=>{if(e.persisted)Score.hide()})}
