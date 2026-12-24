/* ---------- lab kit shared by every ICT world ----------
   voices: each line waits for the line before it, so nothing is cut off
   motion: labs redraw their SVG from JS every frame (frames), so motion is smooth and pauses during breaks
   tests: each lab sets window.__lab = {step, wrong} so the test tools can play it from start to end */
function buzzy(cls='av'){return bitIcon(cls,'wave')}
BGS.tech=['💻','🖱️','⌨️','🤖','💡','🖨️','🎧','📱'];BGS.web=['🌐','🔒','✉️','🛡️','🔎','💬','📶','🔑'];
const wait=ms=>new Promise(r=>later(r,ms));
const talking=()=>VB>0||!!(curA&&!curA.paused&&!curA.ended)||!!(window.speechSynthesis&&speechSynthesis.speaking);
const afterTalk=(max=30000)=>{const tk=actTok,t0=performance.now();return new Promise(r=>{const go=()=>{if(tk!==actTok)return;if(talking()&&performance.now()-t0<max&&!(DEV.on&&DEV.fast))return setTimeout(go,120);r()};go()})};
const talk=(t,o={})=>afterTalk().then(()=>speakP(t,o));
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v)),lerpN=(a,b,k)=>a+(b-a)*k;
function svgPt(svg,e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
function askBtns(box,q,qar,opts,cb){let first=true;$(box).innerHTML=`<div class="card pop" style="box-shadow:none;border:3px solid #fcd34d;background:#fffbeb"><b style="font-size:24px">${q}</b>${AR(qar)}<div class="row" style="justify-content:flex-start;margin-top:8px"><button class="btn sm w" id="${box}en">🔊 English</button><button class="btn sm w" id="${box}ar">🔊 عربي</button></div><div>${shuffle(opts.map((o,k)=>({o,k}))).map(x=>`<button class="btn opt" data-k="${x.k}">${x.o[0]}${x.o[1]?`<span class="ar" style="font-size:18px">${x.o[1]}</span>`:''}</button>`).join('')}</div></div>`;
 const qs=q.replace(/<[^>]+>/g,'');talk(qs);$(box+'en').onclick=()=>speak(qs);$(box+'ar').onclick=()=>sayAr(qar);
 window.__ask=w=>{const b=document.querySelector(`#${box} .opt[data-k="${w?1:0}"]`);if(b)b.click()};
 document.querySelectorAll(`#${box} .opt`).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k===0){b.classList.add('right');SFX.good();document.querySelectorAll(`#${box} .opt`).forEach(x=>x.disabled=true);cb(first)}else{first=false;b.classList.add('wrong','shake');b.disabled=true;SFX.bad();speak('Hmm, not that one. Try again!')}})}
function factLine(box,en,ar){$(box).innerHTML=`<div class="say pop" style="margin-top:8px">${bitIcon('av','cheer')}<div class="bubble">✅ ${en}${AR(ar)}</div></div>`;return talk(en)}
function misBox(id,i,n,t,ar){$(id).innerHTML=`<b>Mission ${i+1} of ${n}:</b> ${t} ${AR(ar)}`;return afterTalk().then(()=>sayMission(i,t))}
const starsBy=m=>m<=1?3:m<=3?2:1;
const endLab=(id,miss,en,ar)=>afterTalk().then(()=>wait(500)).then(()=>finish(id,starsBy(miss),en,ar));
function frames(fn){const tk=actTok;let last=performance.now(),on=true;const f=n=>{if(!on||tk!==actTok||!document.getElementById('lsv'))return;if(n-last<24){requestAnimationFrame(f);return}const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;if(!onBreak&&fn(dt,n)===false){on=false;return}requestAnimationFrame(f)};requestAnimationFrame(f);return()=>{on=false}}
/* pointer helper: h.down(p) -> true starts a drag (then h.move, h.up); otherwise h.tap(p) */
function dragSvg(sv,h){let on=false;window.__drag=h;
 sv.addEventListener('pointerdown',e=>{const p=svgPt(sv,e);if(h.down&&h.down(p,e)){on=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}else if(h.tap)h.tap(p,e)});
 sv.addEventListener('pointermove',e=>{const p=svgPt(sv,e);if(h.hover)h.hover(p);if(on&&h.move)h.move(p)});
 const up=e=>{if(on){on=false;if(h.up)h.up(svgPt(sv,e))}};sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up)}
function labShell(id,W,H,extra='',top=''){$('act').innerHTML=head(id)+`<div class="card" style="padding:14px">${top}<div id="mis" class="mission"></div><div id="sv"><svg viewBox="0 0 ${W} ${H}" id="lsv" style="display:block;width:100%;border-radius:16px;touch-action:none;user-select:none;cursor:default">${IDEFS}<g id="lbg"></g><g id="llay"></g></svg></div>${extra}<div id="fb"></div></div>`;return $('lsv')}
/* a lab drawn as a list of missions; each mission: {t, ar, k} ; the lab gives run(k) */
function missionRunner(list,o){let i=0,miss=0,mm=0,busy=true;const R={get i(){return i},get k(){return list[i]?list[i].k:''},get busy(){return busy},set busy(v){busy=v},get mm(){return mm},
 start(){return this.show()},show(){mm=0;busy=true;return misBox('mis',i,list.length,list[i].t,list[i].ar).then(()=>{busy=false;if(o.onShow)o.onShow(list[i])})},
 ok(line,lar){busy=true;SFX.good();const p=line?factLine('fb',line,lar):Promise.resolve();return p.then(()=>wait(350)).then(()=>{i++;$('fb').innerHTML='';if(i>=list.length)return o.end(miss);return this.show()})},
 bad(line){miss++;mm++;SFX.bad();busy=true;return talk(line||'Not that one. Try again!').then(()=>{busy=false})},get miss(){return miss}};return R}

/* ---------- people (simple children and grown-ups) ---------- */
function kidG(x,y,s=1,o={}){const sk=o.skin||'#d9a27c',sh=o.shirt||'#3b82f6',hr=o.hair||'#2b1d12',pa=o.pants||'#334155',girl=o.girl,face=o.face||'happy',arm=o.arm||0,hij=o.hijab;
 const mouth=face==='sad'?`<path d="M-8 14 q8 -6 16 0" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/>`:face==='wow'?`<ellipse cx="0" cy="13" rx="5" ry="6" fill="#7c2d12"/>`:`<path d="M-9 10 q9 9 18 0" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const eyes=o.closed?`<path d="M-14 -2 q5 4 10 0 M4 -2 q5 4 10 0" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/>`:o.glasses?`<circle cx="-9" cy="-2" r="8" fill="#1f2937"/><circle cx="9" cy="-2" r="8" fill="#1f2937"/><path d="M-1 -2 h2" stroke="#1f2937" stroke-width="3"/>`:`<circle cx="-9" cy="-2" r="4" fill="#1f2937"/><circle cx="9" cy="-2" r="4" fill="#1f2937"/><circle cx="-8" cy="-3.5" r="1.3" fill="#fff"/><circle cx="10" cy="-3.5" r="1.3" fill="#fff"/>`;
 const hair=hij?`<path d="M-30 4 Q-34 -40 0 -42 Q34 -40 30 4 Q30 40 0 44 Q-30 40 -30 4Z" fill="${hr}"/>`:girl?`<path d="M-28 6 Q-34 -38 0 -38 Q34 -38 28 6 L30 30 Q20 18 22 -8 Q0 -22 -22 -8 Q-20 18 -30 30Z" fill="${hr}"/>`:`<path d="M-26 -6 Q-28 -36 0 -36 Q28 -36 26 -6 Q16 -22 0 -20 Q-16 -22 -26 -6Z" fill="${hr}"/>`;
 return `<g transform="translate(${r1(x)},${r1(y)}) scale(${s})">${shadowI(0,4,34,7)}<rect x="-16" y="-58" width="12" height="58" rx="6" fill="${pa}"/><rect x="4" y="-58" width="12" height="58" rx="6" fill="${pa}"/><path d="M-26 -120 Q-26 -132 -14 -132 L14 -132 Q26 -132 26 -120 L28 -58 L-28 -58Z" fill="${sh}"/>
 <g transform="translate(-24,-124) rotate(${18+arm})"><rect x="-6" y="0" width="12" height="46" rx="6" fill="${sh}"/><circle cx="0" cy="48" r="7" fill="${sk}"/></g><g transform="translate(24,-124) rotate(${-18-(o.armR!=null?o.armR:arm)})"><rect x="-6" y="0" width="12" height="46" rx="6" fill="${sh}"/><circle cx="0" cy="48" r="7" fill="${sk}"/></g>
 <g transform="translate(0,-160)">${hij?hair:''}<circle r="26" fill="${sk}"/>${hij?`<path d="M-26 -4 Q-24 -30 0 -30 Q24 -30 26 -4 Q14 -16 0 -16 Q-14 -16 -26 -4Z" fill="${hr}"/>`:hair}${eyes}${mouth}<circle cx="-17" cy="8" r="4" fill="#f87171" opacity=".35"/><circle cx="17" cy="8" r="4" fill="#f87171" opacity=".35"/></g></g>`}
/* the Byte Bug: Lesson 2 villain, a cute purple pixel bug */
function byteBugG(x,y,s=1,t=0,o={}){const w=Math.sin(t*14)*8;return `<g transform="translate(${r1(x)},${r1(y)}) scale(${s}) ${o.flip?'scale(-1,1)':''}">${shadowI(0,30,40,8)}${[-1,1].map(d=>[0,1,2].map(i=>`<path d="M${d*20} ${10+i*8} l${d*22} ${8+i*4}" stroke="#4c1d95" stroke-width="5" stroke-linecap="round" transform="rotate(${d*(i%2?w:-w)} ${d*20} ${10+i*8})"/>`).join('')).join('')}<ellipse cx="0" cy="8" rx="34" ry="26" fill="#7c3aed" stroke="#4c1d95" stroke-width="3"/><path d="M-30 4 Q0 -10 30 4" stroke="#a78bfa" stroke-width="4" fill="none"/>${[[-14,14],[0,18],[14,14]].map(([a,b])=>`<rect x="${a-4}" y="${b-4}" width="8" height="8" fill="#a3e635"/>`).join('')}<circle cx="0" cy="-22" r="20" fill="#8b5cf6" stroke="#4c1d95" stroke-width="3"/><circle cx="-8" cy="-24" r="6" fill="#a3e635"/><circle cx="8" cy="-24" r="6" fill="#a3e635"/><circle cx="-7" cy="-24" r="2.5" fill="#1a2e05"/><circle cx="9" cy="-24" r="2.5" fill="#1a2e05"/><path d="M-7 -12 q7 6 14 0" stroke="#1a2e05" stroke-width="2.5" fill="none"/><path d="M-8 -40 l-8 -14 M8 -40 l8 -14" stroke="#4c1d95" stroke-width="4"/><rect x="-21" y="-60" width="8" height="8" fill="#a3e635"/><rect x="13" y="-60" width="8" height="8" fill="#a3e635"/></g>`}

/* ---------- on-screen keyboard (HTML), linked to the real keyboard ----------
   kbHTML(id) draws it; kbLight(id, keys) lights keys; kbListen(id, fn) calls fn(key) for real presses and taps.
   Keys are named as on the keys: 'A'..'Z', '0'..'9', 'Space', 'Enter', 'Backspace', 'Shift', 'Ctrl', 'Alt', 'Del'.
   The real Ctrl + Alt + Del opens a Windows screen, so labs that teach it use only the on-screen keys. */
const KBL=[['1','2','3','4','5','6','7','8','9','0','Backspace'],['Q','W','E','R','T','Y','U','I','O','P','Del'],['A','S','D','F','G','H','J','K','L','Enter'],['Shift','Z','X','C','V','B','N','M','Shift'],['Ctrl','Alt','Space','Alt','Ctrl']];
const KBW={Backspace:'w2 sm',Del:'w15 sm',Enter:'w2 sm',Shift:'w2 sm',Ctrl:'w15 sm',Alt:'w15 sm',Space:'w6 sm'};
function kbHTML(id,o={}){return `<div class="kb" id="${id}">${KBL.filter((r,i)=>!(o.noNum&&i===0)).map(r=>`<div class="kr">${r.map(k=>`<button class="k ${KBW[k]||''}" data-k="${k}">${k==='Space'?'space bar':k}</button>`).join('')}</div>`).join('')}</div>`}
function kbLight(id,keys){const el=$(id);if(!el)return;el.querySelectorAll('.k').forEach(b=>b.classList.toggle('on',keys.includes(b.dataset.k)))}
function kbFlash(id,k){const el=$(id);if(!el)return;el.querySelectorAll(`.k[data-k="${k}"]`).forEach(b=>{b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),140)})}
const realKey=e=>{const k=e.key;if(k===' ')return 'Space';if(k==='Backspace'||k==='Enter'||k==='Shift'||k==='Alt')return k;if(k==='Control')return 'Ctrl';if(k==='Delete')return 'Del';if(k.length===1&&/[a-z0-9]/i.test(k))return k.toUpperCase();return ''};
function kbListen(id,fn,o={}){const tk=actTok;const el=$(id);
 if(el)el.querySelectorAll('.k').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();kbFlash(id,b.dataset.k);fn(b.dataset.k,'tap')}));
 if(o.real!==false){const h=e=>{if(tk!==actTok||!document.getElementById(id)){document.removeEventListener('keydown',h);return}if(e.ctrlKey&&e.key!=='Control'||e.metaKey)return;const k=realKey(e);if(!k)return;if(['Space','Backspace','Enter'].includes(k)||k.length===1)e.preventDefault();kbFlash(id,k);fn(k,'real')};document.addEventListener('keydown',h)}}

/* ---------- world page: cover banner + Bit's memory chips (one chip per finished lesson) ---------- */
{const _ws=worldScreen;worldScreen=function(){const ls=WORLD.lessons.filter(l=>l.chip!=null);const got=l=>l.acts.every(a=>prog(a[0])>0);
 const n=ls.filter(l=>typeof l.chip==='number'&&got(l)).length;const banner=`<div class="card" style="margin-bottom:16px;padding:0;overflow:hidden"><div style="background:linear-gradient(90deg,#0f172ae6,#1e3a8a99 55%,#0000),url(${HUB}${WORLD.cover||'img/cover_lab.webp'}) center/cover;padding:18px;color:#fff;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="width:110px">${bitIcon('','wave').replace('<svg ','<svg style="width:110px;height:150px" ')}</div><div style="flex:1;min-width:220px"><h2 style="color:#fff;margin:0">Bit's memory chips</h2><span class="ar" style="color:#e0e7ff">رَقَائِقُ ذَاكِرَةِ بِتْ</span><div class="chips" style="margin-top:8px">${ls.map(l=>`<div class="chip2 ${got(l)?'got':''}" title="${esc(l.t)}">${l.chip}</div>`).join('')}</div><div style="margin-top:6px;font-weight:800">${n} of 12 chips back</div></div></div></div>`;
 return banner+_ws()}}
