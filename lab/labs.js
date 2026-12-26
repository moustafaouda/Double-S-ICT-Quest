/* ---------- World 1 labs: story films, Boot Camp (mouse, keys) and Lesson 2 (build, iosort, ipo, helpers) ---------- */

/* ===== story player =====
   STORY[id] = scenes {d: seconds, say:[en, ar], draw:(t, st)=>svg, tap:{x,y,r,en,ar}}; a tap scene waits for a tap on its spot */
function story(id){const sc=STORY[id];let i=0,t=0,st={},waitTap=false,lineDone=false,adv=null;const W=640,H=360;
 $('act').innerHTML=head(id)+`<div class="card story" style="padding:14px;background:#0b1020;color:#e2e8f0"><div class="stage"><svg viewBox="0 0 ${W} ${H}" id="lsv" style="display:block;width:100%;touch-action:none;user-select:none">${IDEFS}<g id="llay"></g></svg><div class="tapme" id="tapme"></div></div><div class="sub" id="sub"></div><div class="row" style="justify-content:space-between;margin-top:10px"><button class="btn w" id="rp">🔁 Replay</button><span id="dots" style="font-size:22px"></span><button class="btn g big" id="nx" disabled>Next ➜</button></div></div>`;
 const sv=$('lsv');
 const dots=()=>$('dots').textContent='🟣'.repeat(i+1)+'⚪'.repeat(sc.length-i-1);
 const say=s=>{lineDone=false;$('nx').disabled=true;$('sub').innerHTML=`${s[0]}${AR(s[1])}`;return talk(s[0]).then(()=>{lineDone=true;if(!waitTap){$('nx').disabled=false;adv=later(()=>{if(lineDone&&!waitTap)next()},Math.max(450,Math.min(1400,(sc[i].d||0)*1000-t*1000)))}})};
 const show=()=>{const s=sc[i];t=0;st={};waitTap=!!s.tap;clearTimeout(adv);dots();$('tapme').innerHTML=s.tap?`👆 ${s.tap.en} <span dir="rtl" style="font-size:18px;display:block">${s.tap.ar}</span>`:'';$('nx').textContent=i<sc.length-1?'Next ➜':'Start ✓';
  if(s.tap){$('sub').innerHTML=`${s.tap.en}${AR(s.tap.ar)}`;talk(s.tap.en).then(()=>{lineDone=true})}else say(s.say)};
 const next=()=>{clearTimeout(adv);if(waitTap)return;if(i<sc.length-1){i++;show()}else finish(id,3,'Great story! Now let\'s learn. 📖','قِصَّةٌ رَائِعَةٌ! هَيَّا نَتَعَلَّمُ الْآنَ.')};
 const tapped=()=>{const s=sc[i];if(!waitTap)return;waitTap=false;st.tapAt=t;SFX.good();$('tapme').innerHTML='';say(s.say)};
 window.__lab={step:()=>{if(waitTap)tapped();else if(!$('nx').disabled)next()},wrong:()=>{}};
 $('nx').onclick=()=>{SFX.click();next()};$('rp').onclick=()=>{SFX.click();hush();show()};
 sv.addEventListener('pointerdown',e=>{const s=sc[i];if(!s.tap||!waitTap)return;const p=svgPt(sv,e);if(Math.hypot(p.x-s.tap.x,p.y-s.tap.y)<s.tap.r)tapped();else talk('Tap the glowing circle.')});
 frames(dt=>{t+=dt;const s=sc[i];$('llay').innerHTML=s.draw(t,st)+(s.tap&&waitTap?ringI(s.tap.x,s.tap.y,s.tap.r*.6):'')});
 show()}

/* ----- story scenes ----- */
const nightLab=(lit,t)=>labBG(W_,H_,{dark:true,desk:[300,320,252]})+(lit<1?`<rect width="${W_}" height="${H_}" fill="#020617" opacity="${r1(.55*(1-lit))}"/>`:'');
const W_=640,H_=360;
const zzz=t=>[0,1,2].map(i=>{const k=((t*.6+i/3)%1);return `<text x="${r1(220+k*40)}" y="${r1(160-k*70)}" font-size="${r1(16+k*14)}" font-weight="900" fill="#93c5fd" opacity="${r1(1-k)}">Z</text>`}).join('');
const chipFly=(t0,t,n=12)=>Array.from({length:n},(_,i)=>{const k=clampN((t-t0-i*.08)/1.6,0,1);if(k<=0)return '';const a=-1.2+i*.22,x=200+Math.cos(a)*k*420,y=190-Math.sin(a+.4)*k*160-k*80+k*k*40;return memChip(x,y,.42*(1-k*.4),String(i+1),false)}).join('');
const STORY={
st0:[
 {d:7,say:['This is Bit\'s Lab. Bit is a little robot who loves computers. Tonight, Bit is fast asleep.','هَذَا مَعْمَلُ بِتْ. بِتْ رُوبُوتٌ صَغِيرٌ يُحِبُّ الْكُمْبِيُوتَرَ. اللَّيْلَةَ، بِتْ نَائِمٌ نَوْمًا عَمِيقًا.'],
  draw:t=>IS(W_,H_,nightLab(0,t)+monitorG(420,252,150,{on:false})+bitG(200,170,.7,{sleep:1,t:t*.4})+zzz(t)+sparkles([[80,40,.8],[560,30,1],[600,120,.6]]))},
 {tap:{x:200,y:180,r:80,en:'Tap Bit to wake Bit up!',ar:'اضْغَطْ عَلَى بِتْ لِتُوقِظَهُ!'},say:['Good morning! Thank you for waking me up!','صَبَاحُ الْخَيْرِ! شُكْرًا لِأَنَّكَ أَيْقَظْتَنِي!'],
  draw:(t,st)=>{const w=st.tapAt==null?0:clampN((t-st.tapAt)/1.2,0,1),up=ease(w);return IS(W_,H_,nightLab(w,t)+monitorG(420,252,150,{on:w>.6,scr:w>.6?desktopScr(134,77):''})+bitG(200,170-up*30,.7,{sleep:w<.3,pose:w>.5?'cheer':'idle',t})+(w<.3?zzz(t):sparkles([[140,80],[260,70],[200,40]])))}},
 {d:8,say:['Hello, agents! I am Bit. Oh no! My twelve memory chips flew away!','مَرْحَبًا أَيُّهَا الْعُمَلَاءُ! أَنَا بِتْ. يَا إِلَهِي! طَارَتْ رَقَائِقُ ذَاكِرَتِي الِاثْنَتَا عَشْرَةَ!'],
  draw:t=>IS(W_,H_,nightLab(1,t)+monitorG(420,252,150,{scr:desktopScr(134,77)})+bitG(200,140,.7,{pose:t<1.2?'wave':'worry',t,chest:t<1.2?'#22c55e':'#ef4444'})+chipFly(1.2,t))},
 {d:8,say:['Every lesson you finish brings back one chip. Let\'s start by meeting the computer on your desk!','كُلُّ دَرْسٍ تُنْهِيهِ يُعِيدُ رُقَاقَةً وَاحِدَةً. هَيَّا نَبْدَأُ بِالتَّعَرُّفِ عَلَى الْكُمْبِيُوتَرِ الَّذِي عَلَى مَكْتَبِكَ!'],
  draw:t=>IS(W_,H_,nightLab(1,t)+monitorG(420,252,150,{scr:desktopScr(134,77)})+keyboardG(350,254,140,{labels:false,persp:.42})+bitG(200,150,.7,{pose:'point',t})+memChip(540,90,.6+Math.sin(t*3)*.04,'★')+pillI(540,150,'Boot Camp star chip','#7c3aed','#fff',14))}],
st2:[
 {d:8,say:['Oh no! The Byte Bug took Bit\'s computer apart, and scattered the parts everywhere!','يَا إِلَهِي! فَكَّتْ حَشَرَةُ الْبَايْتِ كُمْبِيُوتَرَ بِتْ، وَبَعْثَرَتْ أَجْزَاءَهُ فِي كُلِّ مَكَانٍ!'],
  draw:t=>{const bx=-80+((t*120)%880);return IS(W_,H_,labBG(W_,H_,{dark:false,desk:[340,280,252]})+monitorG(120,330,110,{on:false})+towerG(560,336,.5,{on:false})+speakerG(250,334,.5)+printerG(440,340,.45)+keyboardG(60,318,120,{labels:false,persp:.4})+mouseG(360,322,.45,{cable:false,rot:40})+byteBugG(bx,300,.7,t)+pillI(bx,240,'hee hee!','#7c3aed','#fff',14))}},
 {d:8,say:['Without a computer, Bit cannot work. Each part has its own job.','بِدُونِ الْكُمْبِيُوتَرِ، لَا يَسْتَطِيعُ بِتْ أَنْ يَعْمَلَ. لِكُلِّ جُزْءٍ وَظِيفَتُهُ.'],
  draw:t=>IS(W_,H_,labBG(W_,H_,{dark:false,desk:[340,280,252]})+bitG(470,150,.7,{pose:'sad',t,chest:'#ef4444'})+monitorG(120,330,110,{on:false})+towerG(300,336,.5,{on:false})+keyboardG(140,320,120,{labels:false,persp:.4})+speakerG(220,334,.5)+[0,1,2].map(i=>`<text x="${r1(130+i*80)}" y="${r1(230-Math.abs(Math.sin(t*2+i))*20)}" font-size="34" font-weight="900" fill="#7c3aed">?</text>`).join(''))},
 {tap:{x:470,y:212,r:60,en:'Tap Bit\'s chip slot!',ar:'اضْغَطْ عَلَى مَكَانِ الرُّقَاقَةِ عِنْدَ بِتْ!'},say:['Learn what each part does, then build the computer again, to win memory chip number 2!','تَعَلَّمْ وَظِيفَةَ كُلِّ جُزْءٍ، ثُمَّ ابْنِ الْكُمْبِيُوتَرَ مِنْ جَدِيدٍ، لِتَفُوزَ بِرُقَاقَةِ الذَّاكِرَةِ رَقْمِ ٢!'],
  draw:(t,st)=>{const k=st.tapAt==null?0:clampN((t-st.tapAt)/1,0,1);return IS(W_,H_,labBG(W_,H_,{dark:false,desk:[340,280,252]})+bitG(470,150,.7,{pose:k>.5?'cheer':'think',t})+(k>0?memChip(470-k*0,212-ease(k)*130,.4+ease(k)*.5,'2'):'')+(k>.5?sparkles([[400,60],[540,70],[470,30]]):'')+monitorG(120,330,110,{on:false})+towerG(300,336,.5,{on:false}))}}]};

/* ===== Boot Camp: mouse school ===== */
function mouse(id){const W=760,H=420;const sv=labShell(id,W,H);let pops=[],parts=[],t=0;
 const L=[{k:'pop',t:'Click the 3 balloons to pop them. To click, press the left mouse button one time, or tap with your finger.',ar:'انْقُرْ عَلَى الْبَالُونَاتِ الثَّلَاثَةِ لِتُفَرْقِعَهَا. لِلنَّقْرِ، اضْغَطْ زِرَّ الْفَأْرَةِ الْأَيْسَرَ مَرَّةً وَاحِدَةً، أَوِ انْقُرْ بِإِصْبَعِكَ.'},
  {k:'drag',t:'Drag the 3 stars into the box. Press on a star, hold, move it to the box, then let go.',ar:'اسْحَبِ النُّجُومَ الثَّلَاثَ إِلَى الصُّنْدُوقِ. اضْغَطْ عَلَى نَجْمَةٍ، وَاسْتَمِرَّ ضَاغِطًا، وَحَرِّكْهَا إِلَى الصُّنْدُوقِ، ثُمَّ اتْرُكْهَا.'}];
 const balloons=[{x:180,y:250,c:'#ef4444',ph:0},{x:380,y:220,c:'#3b82f6',ph:2},{x:580,y:260,c:'#22c55e',ph:4}].map(b=>Object.assign(b,{on:true}));
 const stars=[{x:150,y:330},{x:300,y:350},{x:450,y:330}].map(s=>Object.assign(s,{x0:s.x,y0:s.y,in:false}));const BOX={x:560,y:300,w:150,h:96};let drag=null,ptr={x:-99,y:-99};
 const R=missionRunner(L,{end:m=>{askBtns('fb','Which mouse button do we press to click?','أَيَّ زِرٍّ فِي الْفَأْرَةِ نَضْغَطُ لِلنَّقْرِ؟',[['the left button','الزِّرُّ الْأَيْسَرُ'],['the right button','الزِّرُّ الْأَيْمَنُ'],['the cable','السِّلْكُ'],['the wheel','الْعَجَلَةُ']],f=>endLab(id,m+(f?0:1),'You can click and drag like a pro! 🖱️','تَسْتَطِيعُ النَّقْرَ وَالسَّحْبَ مِثْلَ الْمُحْتَرِفِينَ!'))},onShow:()=>{}});
 const balloon=(b)=>{const y=b.y+Math.sin(t*1.6+b.ph)*12;return `<g><path d="M${b.x} ${y+44} q-6 30 4 60" stroke="#64748b" stroke-width="2" fill="none"/><ellipse cx="${b.x}" cy="${r1(y)}" rx="38" ry="46" fill="${b.c}"/><ellipse cx="${b.x-12}" cy="${r1(y-16)}" rx="9" ry="14" fill="#fff" opacity=".45"/><path d="M${b.x-6} ${r1(y+44)} l6 8 l6 -8Z" fill="${b.c}"/></g>`};
 const star=(s,glow)=>`<g transform="translate(${r1(s.x)},${r1(s.y)})">${glow?`<circle r="34" fill="url(#iGlowY)"/>`:''}<path d="M0 -26 L7 -8 L26 -8 L11 4 L17 24 L0 12 L-17 24 L-11 4 L-26 -8 L-7 -8Z" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/></g>`;
 const scene=()=>{let a=`<linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#f0f9ff"/></linearGradient><rect width="${W}" height="${H}" rx="16" fill="url(#mSky)"/><ellipse cx="620" cy="90" rx="70" ry="24" fill="#fff"/><ellipse cx="170" cy="70" rx="56" ry="20" fill="#fff"/><rect y="380" width="${W}" height="40" fill="#86efac"/><rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="none" stroke="#1e293b" stroke-width="10"/>`;
  if(R.k==='pop'||R.i===0)balloons.forEach(b=>{if(b.on)a+=balloon(b)});
  pops.forEach(p=>{const k=clampN((t-p.t)/.6,0,1);for(let j=0;j<10;j++){const ang=j*.63;a+=`<circle cx="${r1(p.x+Math.cos(ang)*k*70)}" cy="${r1(p.y+Math.sin(ang)*k*70)}" r="${r1(6*(1-k))}" fill="${p.c}"/>`}if(k<1)a+=`<text x="${p.x}" y="${r1(p.y-k*40)}" text-anchor="middle" font-size="28" font-weight="900" fill="#fff" opacity="${r1(1-k)}">POP!</text>`});
  if(R.k==='drag'||R.i>=1){a+=`<rect x="${BOX.x}" y="${BOX.y}" width="${BOX.w}" height="${BOX.h}" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="5" stroke-dasharray="${drag?'0':'12 8'}"/>${pillI(BOX.x+BOX.w/2,BOX.y-14,'box','#92400e','#fff',16)}`;stars.forEach(s=>a+=star(s,!R.busy&&R.k==='drag'&&!s.in&&R.mm>=2&&!drag))}
  a+=pillI(380,40,R.k==='pop'?'click = press one time':R.k==='drag'?'drag = press, hold, move, let go':'well done!','#1e3a8a','#fff',18);
  if(ptr.x>0&&!('ontouchstart' in window))a+=`<path transform="translate(${r1(ptr.x)},${r1(ptr.y)}) scale(1.5)" d="M0 0 L0 22 L6 16 L10 26 L14 24 L10 14 L18 14Z" fill="#fff" stroke="#0f172a" stroke-width="1.4" pointer-events="none"/>`;
  $('llay').innerHTML=a};
 const popAt=(b)=>{b.on=false;pops.push({x:b.x,y:b.y,c:b.c,t});SFX.good();const left=balloons.filter(x=>x.on).length;if(!left){R.ok('You clicked all 3 balloons!','نَقَرْتَ عَلَى الْبَالُونَاتِ الثَّلَاثَةِ كُلِّهَا!')}};
 const inBox=s=>s.x>BOX.x-10&&s.x<BOX.x+BOX.w+10&&s.y>BOX.y-10&&s.y<BOX.y+BOX.h+10;
 const drop=(s)=>{if(inBox(s)){s.in=true;s.x=BOX.x+30+stars.filter(z=>z.in).length*30;s.y=BOX.y+52;SFX.good();if(stars.every(z=>z.in))R.ok('All 3 stars are in the box. You dragged them!','النُّجُومُ الثَّلَاثُ فِي الصُّنْدُوقِ. لَقَدْ سَحَبْتَهَا!')}else{s.x=s.x0;s.y=s.y0;R.bad('Keep holding until the star is inside the box, then let go.')}};
 dragSvg(sv,{down:p=>{if(R.busy||R.k!=='drag')return false;const s=stars.find(z=>!z.in&&Math.hypot(z.x-p.x,z.y-p.y)<40);if(!s)return false;drag=s;SFX.click();return true},
  move:p=>{if(drag){drag.x=p.x;drag.y=p.y}},up:()=>{if(drag){const s=drag;drag=null;drop(s)}},hover:p=>{ptr=p},
  tap:p=>{if(R.busy)return;if(R.k==='pop'){const b=balloons.find(b=>b.on&&Math.hypot(b.x-p.x,b.y+Math.sin(t*1.6+b.ph)*12-p.y)<50);if(b)popAt(b)}}});
 window.__lab={step:()=>{if(R.busy)return;if(R.k==='pop'){const b=balloons.find(b=>b.on);if(b)popAt(b)}else if(R.k==='drag'){const s=stars.find(z=>!z.in);s.x=BOX.x+40;s.y=BOX.y+40;drop(s)}else if(window.__ask)window.__ask()},wrong:()=>{if(R.k==='drag'&&!R.busy){const s=stars.find(z=>!z.in);s.x=100;s.y=100;drop(s)}}};
 frames(dt=>{t+=dt;scene()});R.start()}

/* ===== Boot Camp: keyboard school ===== */
function keys(id){$('act').innerHTML=head(id)+`<div class="card" style="padding:14px"><div id="mis" class="mission"></div><div class="typed" id="typed"><span class="cur"></span></div>${kbHTML('kb')}<div id="fb"></div></div>`;
 let txt='',pos=0;const L=[{k:'B',seq:['B'],t:'Find the letter B on your keyboard and press it. It is glowing on the screen keyboard too.',ar:'جِدْ حَرْفَ B عَلَى لَوْحَةِ مَفَاتِيحِكَ وَاضْغَطْهُ. إِنَّهُ يَلْمَعُ عَلَى لَوْحَةِ الْمَفَاتِيحِ الَّتِي عَلَى الشَّاشَةِ أَيْضًا.'},
  {k:'BIT',seq:['B','I','T'],t:'Now type the word BIT, one letter at a time.',ar:'الْآنَ اكْتُبْ كَلِمَةَ BIT، حَرْفًا حَرْفًا.'},
  {k:'Space',seq:['Space'],t:'Press the space bar, the long key at the bottom, to make a space.',ar:'اضْغَطْ مِفْتَاحَ الْمَسَافَةِ، الْمِفْتَاحَ الطَّوِيلَ فِي الْأَسْفَلِ، لِتَصْنَعَ مَسَافَةً.'},
  {k:'ICT',seq:['I','C','T'],t:'Type the word ICT.',ar:'اكْتُبْ كَلِمَةَ ICT.'},
  {k:'Backspace',seq:['Backspace'],t:'Oops! Press Backspace to delete the last letter.',ar:'أُوبْس! اضْغَطْ مِفْتَاحَ الرُّجُوعِ لِتَمْسَحَ آخِرَ حَرْفٍ.'},
  {k:'Enter',seq:['Enter'],t:'Press Enter to start a new line.',ar:'اضْغَطْ مِفْتَاحَ الْإِدْخَالِ لِتَبْدَأَ سَطْرًا جَدِيدًا.'}];
 const FACT={B:['You found B!','وَجَدْتَ حَرْفَ B!'],BIT:['You typed BIT, my name!','كَتَبْتَ BIT، اسْمِي!'],Space:['The space bar made a space.','صَنَعَ مِفْتَاحُ الْمَسَافَةِ مَسَافَةً.'],ICT:['You typed ICT!','كَتَبْتَ ICT!'],Backspace:['Backspace deleted the last letter.','مَسَحَ مِفْتَاحُ الرُّجُوعِ آخِرَ حَرْفٍ.'],Enter:['Enter started a new line.','بَدَأَ مِفْتَاحُ الْإِدْخَالِ سَطْرًا جَدِيدًا.']};
 const show=()=>{$('typed').innerHTML=esc(txt).replace(/\n/g,'<br>')+'<span class="cur"></span>'};
 const R=missionRunner(L,{end:m=>{kbLight('kb',[]);askBtns('fb','Which key puts a space between two words?','أَيُّ مِفْتَاحٍ يَضَعُ مَسَافَةً بَيْنَ كَلِمَتَيْنِ؟',[['the space bar','مِفْتَاحُ الْمَسَافَةِ'],['Enter','مِفْتَاحُ الْإِدْخَالِ'],['Backspace','مِفْتَاحُ الرُّجُوعِ'],['Shift','مِفْتَاحُ شِيفْتْ']],f=>endLab(id,m+(f?0:1),'You know your keyboard! ⌨️','أَنْتَ تَعْرِفُ لَوْحَةَ مَفَاتِيحِكَ!'))},onShow:()=>{pos=0;kbLight('kb',[L[R.i].seq[0]])}});
 const press=k=>{if(R.busy)return;const m=L[R.i],want=m.seq[pos];if(k!==want){if(['Shift','Ctrl','Alt'].includes(k))return;R.bad('That is not the glowing key. Look again.');return}
  SFX.click();if(k==='Space')txt+=' ';else if(k==='Backspace')txt=txt.slice(0,-1);else if(k==='Enter')txt+='\n';else txt+=k;show();pos++;
  if(pos>=m.seq.length){kbLight('kb',[]);R.ok(...FACT[m.k])}else kbLight('kb',[m.seq[pos]])};
 kbListen('kb',press);window.__lab={step:()=>{const m=L[R.i];if(m&&!R.busy)press(m.seq[pos])},wrong:()=>{if(!R.busy)press('Q')}};
 R.start()}

/* ===== Lesson 2: build Bit's computer ===== */
function build(id){const W=760,H=440,DY=262;const sv=labShell(id,W,H);let t=0,drag=null,boot=-1,placed={};
 /* slots on the desk and parts on the floor tray */
 const P_={tower:{nm:'system unit',slot:[640,DY],tray:[90,420],draw:(x,y,s,o)=>towerG(x,y,.62*s,o)},
  screen:{nm:'screen',slot:[420,DY-4],tray:[220,420],draw:(x,y,s,o)=>monitorG(x,y,200*s,o)},
  keyboard:{nm:'keyboard',slot:[330,DY+2],tray:[330,396],draw:(x,y,s)=>keyboardG(x,y,180*s,{labels:false,persp:.42}),off:[0,0]},
  mouse:{nm:'mouse',slot:[548,DY+14],tray:[460,416],draw:(x,y,s)=>mouseG(x,y,.6*s,{cable:false})},
  speaker:{nm:'speaker',slot:[230,DY],tray:[560,420],draw:(x,y,s,o)=>speakerG(x,y,.7*s,o)},
  printer:{nm:'printer',slot:[110,DY],tray:[680,420],draw:(x,y,s,o)=>printerG(x,y,.62*s,o)}};
 const L=[['tower','Drag the system unit to its place on the desk. The CPU is inside it.','اسْحَبْ وَحْدَةَ النِّظَامِ إِلَى مَكَانِهَا عَلَى الْمَكْتَبِ. الْمُعَالِجُ بِدَاخِلِهَا.','The system unit makes the computer work.','وَحْدَةُ النِّظَامِ تُشَغِّلُ الْكُمْبِيُوتَرَ.'],
  ['screen','Now drag the screen to its place.','الْآنَ اسْحَبِ الشَّاشَةَ إِلَى مَكَانِهَا.','The screen is an output device. It shows us information.','الشَّاشَةُ جِهَازُ إِخْرَاجٍ. تَعْرِضُ لَنَا الْمَعْلُومَاتِ.'],
  ['keyboard','Drag the keyboard in front of the screen.','اسْحَبْ لَوْحَةَ الْمَفَاتِيحِ أَمَامَ الشَّاشَةِ.','The keyboard is an input device. We type data with it.','لَوْحَةُ الْمَفَاتِيحِ جِهَازُ إِدْخَالٍ. نَكْتُبُ بِهَا الْبَيَانَاتِ.'],
  ['mouse','Drag the mouse next to the keyboard.','اسْحَبِ الْفَأْرَةَ بِجَانِبِ لَوْحَةِ الْمَفَاتِيحِ.','The mouse is an input device. It moves the pointer.','الْفَأْرَةُ جِهَازُ إِدْخَالٍ. تُحَرِّكُ الْمُؤَشِّرَ.'],
  ['speaker','Drag the speaker to its place.','اسْحَبِ السَّمَّاعَةَ إِلَى مَكَانِهَا.','The speaker is an output device. It lets out sound.','السَّمَّاعَةُ جِهَازُ إِخْرَاجٍ. تُخْرِجُ الصَّوْتَ.'],
  ['printer','Drag the printer to the end of the desk.','اسْحَبِ الطَّابِعَةَ إِلَى طَرَفِ الْمَكْتَبِ.','The printer is an output device. It puts information on paper.','الطَّابِعَةُ جِهَازُ إِخْرَاجٍ. تَضَعُ الْمَعْلُومَاتِ عَلَى الْوَرَقِ.'],
  ['power','Press the power button on the system unit to turn the computer on!','اضْغَطْ زِرَّ التَّشْغِيلِ عَلَى وَحْدَةِ النِّظَامِ لِتُشَغِّلَ الْكُمْبِيُوتَرَ!','You built the computer! It has input devices and output devices.','لَقَدْ بَنَيْتَ الْكُمْبِيُوتَرَ! فِيهِ أَجْهِزَةُ إِدْخَالٍ وَأَجْهِزَةُ إِخْرَاجٍ.']].map(a=>({k:a[0],t:a[1],ar:a[2],f:a[3],far:a[4]}));
 const pos={};Object.keys(P_).forEach(k=>pos[k]=P_[k].tray.slice());
 const R=missionRunner(L,{end:m=>{askBtns('fb','Which of these is an input device?','أَيٌّ مِمَّا يَأْتِي جِهَازُ إِدْخَالٍ؟',[['the keyboard','لَوْحَةُ الْمَفَاتِيحِ'],['the screen','الشَّاشَةُ'],['the printer','الطَّابِعَةُ'],['the speaker','السَّمَّاعَةُ']],f=>endLab(id,m+(f?0:1),'You built Bit\'s computer! 🖥️','لَقَدْ بَنَيْتَ كُمْبِيُوتَرَ بِتْ!'))}});
 const PWR=[640,DY-104];
 const scene=()=>{const on=boot>=0,bk=on?t-boot:0;let a=labBG(W,H,{dark:false,desk:[40,700,DY],floor:300,window:true,wx:470,shelf:false});
  a+=`<rect x="0" y="362" width="${W}" height="78" fill="#e0e7ff"/><rect x="0" y="362" width="${W}" height="5" fill="#a5b4fc"/>${pillI(380,378,'parts box','#4338ca','#fff',13)}`;
  /* ghost outlines for parts not placed */
  Object.keys(P_).forEach(k=>{if(placed[k])return;const s=P_[k].slot,cur=R.k===k;a+=`<g opacity="${cur?.55:.18}">${P_[k].draw(s[0],s[1],1,{on:false})}</g>`;if(cur&&!R.busy&&R.mm>=2)a+=ringI(s[0],s[1]-40,46)});
  /* cables from placed parts to the system unit */
  Object.keys(placed).forEach(k=>{if(k==='tower'||!placed.tower)return;const s=P_[k].slot;a+=cableG(`M${s[0]} ${s[1]-6} Q${(s[0]+640)/2} ${DY+26} 640 ${DY-10}`,k==='keyboard'||k==='mouse'?'#22c55e':'#f59e0b',on,3)});
  Object.keys(placed).forEach(k=>{const s=P_[k].slot;const o={on:k==='screen'?on&&bk>1:undefined,scr:k==='screen'&&on?(bk<2.6?`<rect width="184" height="108" fill="#0f172a"/>${bitG(92,44,.3,{pose:'wave',t})}<rect x="52" y="90" width="80" height="6" rx="3" fill="#334155"/><rect x="52" y="90" width="${r1(clampN((bk-1)/1.5,0,1)*80)}" height="6" rx="3" fill="#38bdf8"/>`:desktopScr(184,108)):'',wave:k==='speaker'&&on&&bk>2.6,out:k==='printer'&&on?clampN((bk-3)/1.2,0,1):0,page:`<text x="0" y="-12" text-anchor="middle" font-size="12" font-weight="900" fill="#1d4ed8">Hello!</text>`};a+=P_[k].draw(s[0],s[1],1,o)});
  if(R.k==='power'&&!on)a+=`<circle cx="${PWR[0]}" cy="${PWR[1]}" r="14" fill="#38bdf8" opacity="${r1(.3+.3*Math.sin(t*6))}"/>`+(R.mm>=1?ringI(PWR[0],PWR[1],26):'');
  /* tray parts */
  Object.keys(P_).forEach(k=>{if(placed[k]||drag===k)return;const p=pos[k];a+=P_[k].draw(p[0],p[1],.55,{on:false})});
  if(drag){const p=pos[drag];a+=`<g opacity=".95">${P_[drag].draw(p[0],p[1],1,{on:false})}</g>`}
  a+=bitG(724,DY-56,.42,{pose:on?'cheer':R.busy?'idle':'point',t,look:-1});
  $('llay').innerHTML=a};
 const near=(k,p)=>{const s=P_[k].slot;return Math.abs(p[0]-s[0])<70&&Math.abs(p[1]-s[1]+30)<80};
 const place=k=>{placed[k]=true;pos[k]=P_[k].slot.slice();const m=L[R.i];R.ok(m.f,m.far)};
 const drop=k=>{const p=pos[k];if(k===R.k&&near(k,p))return place(k);
  const other=Object.keys(P_).find(o=>!placed[o]&&o!==k&&near(o,p));pos[k]=P_[k].tray.slice();
  if(k!==R.k)return R.bad('That is not the part we need now. Read the mission again.');
  return R.bad(other?'That is the place for another part. Look for the glowing outline.':'Drop it on its glowing outline.')};
 const power=()=>{if(R.busy||R.k!=='power')return;boot=t;SFX.click();R.busy=true;wait(4600).then(()=>{const m=L[R.i];R.ok(m.f,m.far)})};
 dragSvg(sv,{down:p=>{if(R.busy||R.k==='power')return false;const k=Object.keys(P_).find(k=>!placed[k]&&Math.abs(pos[k][0]-p.x)<55&&p.y>pos[k][1]-70&&p.y<pos[k][1]+20);if(!k)return false;drag=k;SFX.click();pos[k]=[p.x,p.y+30];return true},
  move:p=>{if(drag)pos[drag]=[p.x,p.y+30]},up:()=>{if(drag){const k=drag;drag=null;drop(k)}},
  tap:p=>{if(R.k==='power'&&Math.hypot(p.x-PWR[0],p.y-PWR[1])<40)return power();if(R.k==='power'&&!R.busy)R.bad('The power button is the round button on the front of the system unit.')}});
 window.__lab={step:()=>{if(R.busy)return;if(R.k==='power')return power();const k=R.k;pos[k]=[P_[k].slot[0],P_[k].slot[1]-20];drop(k)},wrong:()=>{if(R.busy||R.k==='power')return;const k=Object.keys(P_).find(o=>!placed[o]&&o!==R.k);if(k){pos[k]=[P_[R.k].slot[0],P_[R.k].slot[1]];drop(k)}}};
 frames(dt=>{t+=dt;scene()});R.start()}

/* ===== Lesson 2: input or output? (sorting on a moving belt) ===== */
const IODEV=[['mouse','in','The mouse sends data in when we move and click it.','الْفَأْرَةُ تُرْسِلُ الْبَيَانَاتِ إِلَى الدَّاخِلِ عِنْدَمَا نُحَرِّكُهَا وَنَنْقُرُ.'],['keyboard','in','We type data on the keyboard, so it is input.','نَكْتُبُ الْبَيَانَاتِ بِلَوْحَةِ الْمَفَاتِيحِ، فَهِيَ جِهَازُ إِدْخَالٍ.'],['microphone','in','The microphone puts sound into the computer.','الْمِيكْرُوفُونُ يُدْخِلُ الصَّوْتَ إِلَى الْكُمْبِيُوتَرِ.'],['camera','in','The camera puts pictures into the computer.','الْكَامِيرَا تُدْخِلُ الصُّوَرَ إِلَى الْكُمْبِيُوتَرِ.'],['scanner','in','The scanner puts text and pictures from paper into the computer.','الْمَاسِحُ الضَّوْئِيُّ يُدْخِلُ النُّصُوصَ وَالصُّوَرَ مِنَ الْوَرَقِ.'],['touch screen','in','When we tap the touch screen, data goes in.','عِنْدَمَا نَنْقُرُ عَلَى شَاشَةِ اللَّمْسِ، تَدْخُلُ الْبَيَانَاتُ.','The touch screen is input when we tap it.'],['screen','out','The screen shows us words and pictures, so it is output.','الشَّاشَةُ تَعْرِضُ الْكَلِمَاتِ وَالصُّوَرَ، فَهِيَ جِهَازُ إِخْرَاجٍ.'],['speaker','out','The speaker lets sound out, so it is output.','السَّمَّاعَةُ تُخْرِجُ الصَّوْتَ، فَهِيَ جِهَازُ إِخْرَاجٍ.'],['printer','out','The printer puts information on paper, so it is output.','الطَّابِعَةُ تَضَعُ الْمَعْلُومَاتِ عَلَى الْوَرَقِ، فَهِيَ جِهَازُ إِخْرَاجٍ.'],['speech synthesizer','out','The speech synthesizer gives a voice out, so it is output.','مُرَكِّبُ الْكَلَامِ يُخْرِجُ صَوْتًا، فَهُوَ جِهَازُ إِخْرَاجٍ.']];
const devDraw=(nm,x,y,s=1)=>({mouse:()=>mouseG(x,y-10,.7*s,{cable:false}),keyboard:()=>keyboardG(x-60*s,y-30*s,120*s,{labels:false}),microphone:()=>micG(x,y+20*s,.8*s),camera:()=>webcamG(x,y+10*s,1.1*s),scanner:()=>scannerG(x,y+14*s,.6*s,{}),'touch screen':()=>tabletG(x,y-10*s,46*s)+touchHand(x+6*s,y-6*s,.45*s),screen:()=>monitorG(x,y+30*s,100*s,{scr:desktopScr(84,46,{icons:false})}),speaker:()=>speakerG(x,y+30*s,.62*s),printer:()=>printerG(x,y+30*s,.5*s),'speech synthesizer':()=>synthG(x,y+22*s,.6*s,{talk:'Hi'})}[nm]||(()=>''))();
function iosort(id){const W=760,H=420;const sv=labShell(id,W,H,`<div id="cnt" style="font-weight:800;margin-top:6px"></div>`);let t=0,q=shuffle(IODEV),cur=null,drag=null,score={in:0,out:0},misses=0,busy=true,flyT=null,belt=0;
 const BIN={in:{x:40,y:70,w:220,h:170,c:'#16a34a',t:'INPUT',ar:'إِدْخَالٌ',s:'data goes in'},out:{x:500,y:70,w:220,h:170,c:'#ea580c',t:'OUTPUT',ar:'إِخْرَاجٌ',s:'information comes out'}};
 const cnt=()=>$('cnt').innerHTML=`✅ ${score.in+score.out} of ${IODEV.length} sorted ${AR(`رَتَّبْتَ ${score.in+score.out} مِنْ ${IODEV.length}`)}`;
 const nextItem=()=>{if(!q.length)return end();cur={d:q.shift(),x:900,y:330,arrive:false};busy=true};
 const end=()=>{busy=true;askBtns('fb','Which group has only output devices?','أَيُّ مَجْمُوعَةٍ فِيهَا أَجْهِزَةُ إِخْرَاجٍ فَقَطْ؟',[['screen, speaker, printer','الشَّاشَةُ وَالسَّمَّاعَةُ وَالطَّابِعَةُ'],['screen, camera, printer','الشَّاشَةُ وَالْكَامِيرَا وَالطَّابِعَةُ'],['mouse, speaker, printer','الْفَأْرَةُ وَالسَّمَّاعَةُ وَالطَّابِعَةُ'],['microphone, screen, speaker','الْمِيكْرُوفُونُ وَالشَّاشَةُ وَالسَّمَّاعَةُ']],f=>endLab(id,misses+(f?0:1),'You sorted all the devices! 🔀','لَقَدْ رَتَّبْتَ كُلَّ الْأَجْهِزَةِ!'))};
 const bin=(b,k)=>{const glow=drag&&inBin(k,drag);return `<g><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="22" fill="#fff" stroke="${b.c}" stroke-width="${glow?8:5}"/><rect x="${b.x}" y="${b.y}" width="${b.w}" height="46" rx="22" fill="${b.c}"/><text x="${b.x+b.w/2}" y="${b.y+32}" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">${b.t}</text><text x="${b.x+b.w/2}" y="${b.y+b.h-14}" text-anchor="middle" font-size="16" font-weight="800" fill="${b.c}">${b.s}</text>${glow?`<rect x="${b.x-6}" y="${b.y-6}" width="${b.w+12}" height="${b.h+12}" rx="26" fill="none" stroke="#facc15" stroke-width="4"/>`:''}${pillI(b.x+b.w/2,b.y+100,(k==='in'?score.in:score.out)+' inside','#334155','#f1f5f9',15)}</g>`};
 const inBin=(k,p)=>{const b=BIN[k];return p.x>b.x-20&&p.x<b.x+b.w+20&&p.y>b.y-20&&p.y<b.y+b.h+40};
 const scene=()=>{let a=labBG(W,H,{dark:true,floor:300,window:false,shelf:false});
  a+=`<g transform="translate(380,170)"><circle r="70" fill="url(#iGlowB)"/>${towerG(0,60,.42)}</g>${pillI(380,74,'computer','#1e3a8a','#fff',15)}${arrowLine(270,150,330,165,'#16a34a')}${arrowLine(430,165,490,150,'#ea580c')}`;
  a+=bin(BIN.in,'in')+bin(BIN.out,'out');
  /* moving belt */
  a+=`<rect x="0" y="352" width="${W}" height="34" rx="6" fill="#334155"/>${Array.from({length:22},(_,i)=>`<rect x="${r1(((i*40-belt)%880+880)%880-40)}" y="358" width="22" height="22" rx="4" fill="#475569"/>`).join('')}<rect x="0" y="386" width="${W}" height="10" fill="#1e293b"/>`;
  if(cur&&drag!==cur){a+=`<g>${devDraw(cur.d[0],cur.x,cur.y,1)}</g>${pillI(cur.x,cur.y+44,cur.d[0],'#0f172a','#fff',15)}`;if(cur.arrive&&!busy&&misses>=2)a+=ringI(cur.x,cur.y,52)}
  if(drag){a+=`<g>${devDraw(drag.d[0],drag.x,drag.y,1)}</g>${pillI(drag.x,drag.y+44,drag.d[0],'#0f172a','#fff',15)}`}
  if(flyT){const k=clampN((t-flyT.t)/.5,0,1),b=BIN[flyT.k];a+=`<g opacity="${r1(1-k)}">${devDraw(flyT.d[0],lerpN(flyT.x,b.x+b.w/2,k),lerpN(flyT.y,b.y+90,k),1-k*.6)}</g>`}
  $('llay').innerHTML=a};
 const judge=(k,p)=>{const d=cur.d;if(d[1]===k){score[k]++;cnt();flyT={d,k,x:p.x,y:p.y,t};cur=null;busy=true;SFX.good();factLine('fb',(k==='in'?'Input! ':'Output! ')+d[2],d[3]).then(()=>wait(300)).then(()=>{$('fb').innerHTML='';nextItem()})}
  else{misses++;busy=true;SFX.bad();cur.x=380;cur.y=320;talk('Not quite.').then(()=>talk(d[4]||d[2])).then(()=>{busy=false})}};
 dragSvg(sv,{down:p=>{if(busy||!cur||!cur.arrive||Math.hypot(p.x-cur.x,p.y-cur.y)>70)return false;drag=cur;SFX.click();return true},move:p=>{if(drag){drag.x=p.x;drag.y=p.y}},
  up:p=>{if(!drag)return;drag=null;const k=inBin('in',p)?'in':inBin('out',p)?'out':null;if(k)judge(k,p);else{cur.x=380;cur.y=330;talk('Drop it inside the INPUT box or the OUTPUT box.')}}});
 window.__lab={step:()=>{if(busy||!cur||!cur.arrive)return;judge(cur.d[1],{x:200,y:150})},wrong:()=>{if(busy||!cur||!cur.arrive)return;judge(cur.d[1]==='in'?'out':'in',{x:200,y:150})}};
 frames(dt=>{t+=dt;if(cur&&!cur.arrive&&!drag){cur.x-=dt*320;belt+=dt*320;if(cur.x<=380){cur.x=380;cur.arrive=true;busy=false;talk(`The ${cur.d[0]}. Input or output?`)}}scene()});
 cnt();misBox('mis',0,1,'Each device rides on the belt. Drag it into INPUT if it sends data in, or OUTPUT if it gives information out.','كُلُّ جِهَازٍ يَأْتِي عَلَى الْحِزَامِ. اسْحَبْهُ إِلَى الْإِدْخَالِ إِنْ كَانَ يُرْسِلُ الْبَيَانَاتِ إِلَى الدَّاخِلِ، أَوْ إِلَى الْإِخْرَاجِ إِنْ كَانَ يُعْطِي الْمَعْلُومَاتِ.').then(nextItem)}
const arrowLine=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1);return `<line x1="${x1}" y1="${y1}" x2="${r1(x2-Math.cos(a)*12)}" y2="${r1(y2-Math.sin(a)*12)}" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 8"><animate attributeName="stroke-dashoffset" values="40;0" dur="1s" repeatCount="indefinite"/></line><path d="M${x2} ${y2} l${r1(-Math.cos(a-.6)*16)} ${r1(-Math.sin(a-.6)*16)} l${r1(Math.cos(a-.6)*16-Math.cos(a+.6)*16)} ${r1(Math.sin(a-.6)*16-Math.sin(a+.6)*16)}Z" fill="${c}"/>`};

/* ===== Lesson 2: the data factory (input, processing, output) ===== */
function ipo(id){const W=760,H=360;const sv=labShell(id,W,H,kbHTML('kb',{noNum:true}));let t=0,word='',pk=[],lever=0,leverDrag=false,proc=-1,showScr=false,printK=-1,micHold=-1,sound=-1;
 const L=[{k:'type',t:'Type the word CAT. Each letter you type is data going into the computer.',ar:'اكْتُبْ كَلِمَةَ CAT. كُلُّ حَرْفٍ تَكْتُبُهُ بَيَانَاتٌ تَدْخُلُ إِلَى الْكُمْبِيُوتَرِ.'},
  {k:'lever',t:'Pull the green lever down to send the data to the CPU for processing.',ar:'اسْحَبِ الذِّرَاعَ الْخَضْرَاءَ إِلَى الْأَسْفَلِ لِتُرْسِلَ الْبَيَانَاتِ إِلَى الْمُعَالِجِ لِيُعَالِجَهَا.'},
  {k:'screen',t:'Tap the screen to show the information.',ar:'اضْغَطْ عَلَى الشَّاشَةِ لِتَعْرِضَ الْمَعْلُومَاتِ.'},
  {k:'printer',t:'Now tap the printer to put the information on paper.',ar:'الْآنَ اضْغَطْ عَلَى الطَّابِعَةِ لِتَضَعَ الْمَعْلُومَاتِ عَلَى الْوَرَقِ.'},
  {k:'mic',t:'Press and hold the microphone button for two seconds to put sound in.',ar:'اضْغَطْ زِرَّ الْمِيكْرُوفُونِ وَاسْتَمِرَّ ضَاغِطًا ثَانِيَتَيْنِ لِتُدْخِلَ الصَّوْتَ.'}];
 const SEQ=['C','A','T'];
 const R=missionRunner(L,{end:m=>{kbLight('kb',[]);askBtns('fb','Information is the result we get after ___ the data.','الْمَعْلُومَاتُ هِيَ النَّتِيجَةُ الَّتِي نَحْصُلُ عَلَيْهَا بَعْدَ ___ الْبَيَانَاتِ.',[['processing','مُعَالَجَةِ'],['printing','طِبَاعَةِ'],['deleting','مَسْحِ'],['hiding','إِخْفَاءِ']],f=>endLab(id,m+(f?0:1),'You ran the data factory! 🏭','لَقَدْ شَغَّلْتَ مَصْنَعَ الْبَيَانَاتِ!'))},onShow:l=>{kbLight('kb',l.k==='type'?[SEQ[word.length]]:[])}});
 const IN=[110,170],CP=[380,170],SCR=[650,120],PRN=[605,290],MIC=[74,292],LEV=[250,250],SPK=[708,316];
 const scene=()=>{let a=labBG(W,H,{dark:true,floor:330,window:false,shelf:false,lamps:false});
  const st=(x,w,c,tx,s)=>`<rect x="${x-w/2}" y="24" width="${w}" height="300" rx="22" fill="#0f172a" opacity=".55" stroke="${c}" stroke-width="3"/>${pillI(x,30,tx,c,'#fff',16)}${pillI(x,64,s,c,'#ffffffcc',12)}`;
  a+=st(110,190,'#22c55e','1. INPUT','data')+st(380,220,'#a855f7','2. PROCESSING','the CPU works')+st(650,190,'#f97316','3. OUTPUT','information');
  a+=cableG('M180 150 L290 160','#22c55e',proc>=0)+cableG('M470 150 L572 130','#f97316',showScr)+cableG('M470 182 L580 262','#f97316',printK>=0)+cableG('M472 196 Q600 240 700 268','#f97316',sound>=0)+cableG('M160 286 Q230 250 292 196','#22c55e',micHold>=0);
  a+=keyboardG(36,112,148,{labels:true,on:R.k==='type'?[SEQ[word.length]]:[]});
  a+=micG(MIC[0],MIC[1]+30,.8,{on:micHold>=0&&sound<0})+`<circle cx="${MIC[0]+70}" cy="${MIC[1]+4}" r="22" fill="${micHold>=0?'#ef4444':'#dc2626'}" stroke="#fff" stroke-width="3"/>${pillI(MIC[0]+70,MIC[1]+40,'hold','#991b1b','#fff',11)}`;
  if(micHold>=0&&sound<0){const k=clampN((t-micHold)/2,0,1);a+=`<rect x="${MIC[0]+44}" y="${MIC[1]-32}" width="52" height="8" rx="4" fill="#334155"/><rect x="${MIC[0]+44}" y="${MIC[1]-32}" width="${r1(52*k)}" height="8" rx="4" fill="#22c55e"/>`}
  /* lever */
  a+=`<g><rect x="${LEV[0]-10}" y="${LEV[1]-40}" width="20" height="90" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="2"/><line x1="${LEV[0]}" y1="${LEV[1]}" x2="${r1(LEV[0])}" y2="${r1(LEV[1]-30+lever*60)}" stroke="#94a3b8" stroke-width="6"/><circle cx="${LEV[0]}" cy="${r1(LEV[1]-30+lever*60)}" r="16" fill="#22c55e" stroke="#14532d" stroke-width="3"/>${R.k==='lever'&&!R.busy?ringI(LEV[0],LEV[1]-30+lever*60,22):''}</g>`;
  /* CPU with gears */
  const pr=proc>=0?clampN((t-proc)/2.2,0,1):0,spin=proc>=0&&pr<1?t*300:0;
  a+=`<g transform="translate(${CP[0]},${CP[1]})"><circle r="${r1(70+(pr>0&&pr<1?Math.sin(t*12)*4:0))}" fill="url(#iGlowP)" opacity="${pr>0&&pr<1?1:.4}"/>${[[-62,-50,22],[62,-50,18],[-60,56,18],[62,52,22]].map(([x,y,r],i)=>`<g transform="translate(${x},${y}) rotate(${r1(i%2?-spin:spin)})">${Array.from({length:8},(_,j)=>`<rect x="-4" y="${-r-6}" width="8" height="10" rx="2" fill="#a78bfa" transform="rotate(${j*45})"/>`).join('')}<circle r="${r}" fill="#7c3aed" stroke="#4c1d95" stroke-width="3"/><circle r="${r*.35}" fill="#4c1d95"/></g>`).join('')}${cpuG(0,0,1.3,{glow:pr>0&&pr<1})}</g>`;
  /* packets */
  pk.forEach(p=>{a+=packetG(p.x,p.y,p.ch,p.c,.9)});
  /* outputs */
  a+=monitorG(SCR[0],SCR[1]+86,150,{scr:showScr?`<rect width="134" height="77" fill="#fff"/><text x="48" y="50" text-anchor="middle" font-size="30" font-weight="900" fill="#1d4ed8">CAT</text><g transform="translate(102,40)"><circle r="20" fill="#f59e0b"/><path d="M-18 -10 L-14 -28 L-4 -16Z M18 -10 L14 -28 L4 -16Z" fill="#f59e0b"/><circle cx="-7" cy="-4" r="3" fill="#1f2937"/><circle cx="7" cy="-4" r="3" fill="#1f2937"/><path d="M-4 6 q4 4 8 0" stroke="#1f2937" stroke-width="2" fill="none"/></g>`:'',on:true});
  a+=printerG(PRN[0],PRN[1]+26,.52,{out:printK>=0?clampN((t-printK)/1.5,0,1):0,page:`<text x="0" y="-14" text-anchor="middle" font-size="13" font-weight="900" fill="#1d4ed8">CAT</text>`});
  a+=speakerG(SPK[0],SPK[1],.5,{wave:sound>=0&&t-sound<3});
  if(R.k==='screen'&&!R.busy&&R.mm>=1)a+=ringI(SCR[0],SCR[1]+20,60);if(R.k==='printer'&&!R.busy&&R.mm>=1)a+=ringI(PRN[0],PRN[1],50);if(R.k==='mic'&&!R.busy)a+=ringI(MIC[0]+70,MIC[1]+4,30);
  if(sound>=0&&t-sound<3)a+=pillI(SPK[0]-20,SPK[1]-62,'Hello!','#c2410c','#fff',16);
  $('llay').innerHTML=a};
 const press=k=>{if(R.busy||R.k!=='type')return;const want=SEQ[word.length];if(k!==want)return R.bad('That is not the glowing letter. Look again.');SFX.click();word+=k;pk.push({ch:k,c:['#16a34a','#0ea5e9','#f59e0b'][word.length-1],x:110,y:140,tx:205+word.length*26,ty:120});kbLight('kb',word.length<3?[SEQ[word.length]]:[]);if(word.length===3)R.ok('C, A and T are the data.','C وَ A وَ T هِيَ الْبَيَانَاتُ.')};
 kbListen('kb',press);
 const pull=()=>{if(R.k!=='lever'||R.busy)return;lever=1;proc=t;R.busy=true;SFX.click();pk.forEach((p,j)=>{p.tx=CP[0]-30+j*30;p.ty=CP[1]+86});wait(2600).then(()=>{pk=[{ch:'✓',c:'#f97316',x:CP[0],y:CP[1],tx:CP[0]+80,ty:CP[1]-60}];return R.ok('The CPU processed the data. Now we have information!','عَالَجَ الْمُعَالِجُ الْبَيَانَاتِ. الْآنَ لَدَيْنَا مَعْلُومَاتٌ!')})};
 const tapScr=()=>{if(R.k!=='screen'||R.busy)return;pk.forEach(p=>{p.tx=SCR[0];p.ty=SCR[1]});R.busy=true;wait(700).then(()=>{pk=[];showScr=true;SFX.good();return R.ok('The screen shows the information: the word CAT.','الشَّاشَةُ تَعْرِضُ الْمَعْلُومَاتِ: كَلِمَةَ CAT.')})};
 const tapPrn=()=>{if(R.k!=='printer'||R.busy)return;printK=t;R.busy=true;SFX.click();wait(1700).then(()=>R.ok('The printer put the information on paper.','وَضَعَتِ الطَّابِعَةُ الْمَعْلُومَاتِ عَلَى الْوَرَقِ.'))};
 const micDone=()=>{sound=-1;micHold=-2;R.busy=true;pk=[{ch:'♪',c:'#22c55e',x:MIC[0],y:MIC[1],tx:CP[0],ty:CP[1]}];proc=t;wait(1800).then(()=>{pk=[];sound=t;return talk('Hello!')}).then(()=>R.ok('The microphone put sound in, the CPU processed it, and the speaker let it out.','أَدْخَلَ الْمِيكْرُوفُونُ الصَّوْتَ، وَعَالَجَهُ الْمُعَالِجُ، وَأَخْرَجَتْهُ السَّمَّاعَةُ.'))};
 dragSvg(sv,{down:p=>{if(R.busy)return false;if(R.k==='lever'&&Math.hypot(p.x-LEV[0],p.y-(LEV[1]-30+lever*60))<40){leverDrag=true;return true}if(R.k==='mic'&&Math.hypot(p.x-MIC[0]-70,p.y-MIC[1]-4)<40){micHold=t;return true}return false},
  move:p=>{if(leverDrag){lever=clampN((p.y-LEV[1]+30)/60,0,1);if(lever>.92){leverDrag=false;pull()}}},
  up:()=>{if(leverDrag){leverDrag=false;if(R.k==='lever'&&!R.busy){lever=0;R.bad('Pull the lever all the way down.')}}if(micHold>=0){if(t-micHold<2){micHold=-1;R.bad('Keep holding the button until the green bar is full.')}}},
  tap:p=>{if(Math.hypot(p.x-SCR[0],p.y-SCR[1]-20)<80)return tapScr();if(Math.hypot(p.x-PRN[0],p.y-PRN[1])<70)return tapPrn();if(!R.busy&&(R.k==='screen'||R.k==='printer'))talk(R.k==='screen'?'Tap the screen on the right.':'Tap the printer under the screen.')}});
 window.__lab={step:()=>{if(R.busy)return;const k=R.k;if(k==='type')press(SEQ[word.length]);else if(k==='lever')pull();else if(k==='screen')tapScr();else if(k==='printer')tapPrn();else if(k==='mic'){micHold=t-2.1}},wrong:()=>{if(R.busy)return;if(R.k==='type')press('Q');else R.bad('Try again.')}};
 frames(dt=>{t+=dt;pk.forEach(p=>{p.x+=(p.tx-p.x)*Math.min(1,dt*4);p.y+=(p.ty-p.y)*Math.min(1,dt*4)});if(micHold>=0&&t-micHold>=2&&R.k==='mic'&&!R.busy)micDone();scene()});R.start()}

/* ===== Lesson 2: devices that help people ===== */
function helpers(id){const W=760,H=420;const sv=labShell(id,W,H);let t=0,drag=null,done={};
 const PPL=[{k:'nour',x:110,nm:'Nour',girl:true,shirt:'#ec4899',hair:'#4a2c17',closed:true,need:'Nour is blind. She wants to read her friend\'s message.',nar:'نُورُ كَفِيفَةٌ. تُرِيدُ أَنْ تَقْرَأَ رِسَالَةَ صَدِيقَتِهَا.',dev:'braille',f:'The Braille terminal lets Nour read the message with her fingers.',far:'جِهَازُ بِرَايْل يَجْعَلُ نُورَ تَقْرَأُ الرِّسَالَةَ بِأَصَابِعِهَا.'},
  {k:'omar',x:250,nm:'Omar',shirt:'#22c55e',need:'Omar cannot speak. He wants to say good morning to his class.',nar:'عُمَرُ لَا يَسْتَطِيعُ الْكَلَامَ. يُرِيدُ أَنْ يَقُولَ صَبَاحَ الْخَيْرِ لِفَصْلِهِ.',dev:'synth',f:'The speech synthesizer turns Omar\'s words into a voice: Good morning!',far:'مُرَكِّبُ الْكَلَامِ يُحَوِّلُ كَلِمَاتِ عُمَرَ إِلَى صَوْتٍ: صَبَاحَ الْخَيْرِ!'},
  {k:'laila',x:390,nm:'Laila',girl:true,hijab:true,hair:'#7c3aed',shirt:'#f59e0b',need:'Laila wants to put her drawing from paper into the computer.',nar:'لَيْلَى تُرِيدُ أَنْ تُدْخِلَ رَسْمَتَهَا مِنَ الْوَرَقِ إِلَى الْكُمْبِيُوتَرِ.',dev:'scanner',f:'The scanner put Laila\'s drawing into the computer.',far:'أَدْخَلَ الْمَاسِحُ الضَّوْئِيُّ رَسْمَةَ لَيْلَى إِلَى الْكُمْبِيُوتَرِ.'},
  {k:'karim',x:530,nm:'Karim',shirt:'#3b82f6',hair:'#111827',need:'Karim wants to record his voice for a song.',nar:'كَرِيمٌ يُرِيدُ أَنْ يُسَجِّلَ صَوْتَهُ لِأُغْنِيَةٍ.',dev:'mic',f:'The microphone puts Karim\'s voice into the computer.',far:'الْمِيكْرُوفُونُ يُدْخِلُ صَوْتَ كَرِيمٍ إِلَى الْكُمْبِيُوتَرِ.'},
  {k:'hana',x:670,nm:'Hana',girl:true,shirt:'#14b8a6',hair:'#1f2937',need:'Hana wants to hear the song out loud.',nar:'هَنَا تُرِيدُ أَنْ تَسْمَعَ الْأُغْنِيَةَ بِصَوْتٍ عَالٍ.',dev:'speaker',f:'The speaker lets the song out, so Hana can hear it.',far:'السَّمَّاعَةُ تُخْرِجُ الْأُغْنِيَةَ، فَتَسْمَعُهَا هَنَا.'}];
 const DEV={braille:{nm:'Braille terminal',x:100,draw:(x,y,s)=>brailleG(x,y,.6*s)},synth:{nm:'speech synthesizer',x:250,draw:(x,y,s)=>synthG(x,y,.55*s)},scanner:{nm:'scanner',x:400,draw:(x,y,s)=>scannerG(x,y,.6*s,{})},mic:{nm:'microphone',x:540,draw:(x,y,s)=>micG(x,y,.6*s)},speaker:{nm:'speaker',x:670,draw:(x,y,s)=>speakerG(x,y,.55*s)}};
 const pos={};Object.keys(DEV).forEach(k=>pos[k]=[DEV[k].x,404]);
 const L=PPL.map(p=>({k:p.k,t:p.need+' Drag the right device to '+(p.girl?'her':'him')+'.',ar:p.nar+' اسْحَبِ الْجِهَازَ الْمُنَاسِبَ إِلَيْ'+(p.girl?'هَا':'هِ')+'.'}));
 const R=missionRunner(L,{end:m=>{askBtns('fb','Which device allows non-verbal people to speak?','أَيُّ جِهَازٍ يَسْمَحُ لِلَّذِينَ لَا يَتَكَلَّمُونَ بِالْكَلَامِ؟',[['the speech synthesizer','مُرَكِّبُ الْكَلَامِ'],['the speaker','السَّمَّاعَةُ'],['the microphone','الْمِيكْرُوفُونُ'],['the scanner','الْمَاسِحُ الضَّوْئِيُّ']],f=>endLab(id,m+(f?0:1),'You helped everyone! 🦾','لَقَدْ سَاعَدْتَ الْجَمِيعَ!'))}});
 const scene=()=>{let a=labBG(W,H,{dark:false,floor:300,window:true,wx:300,shelf:false});
  a+=`<rect x="0" y="352" width="${W}" height="68" fill="#e0e7ff"/><rect y="352" width="${W}" height="5" fill="#a5b4fc"/>`;
  PPL.forEach(p=>{const cur=R.k===p.k,dn=done[p.k];a+=kidG(p.x,300,.78,{girl:p.girl,hijab:p.hijab,shirt:p.shirt,hair:p.hair,closed:p.closed,face:dn?'happy':cur?'wow':'happy',arm:dn?120:0,armR:dn?120:0})+pillI(p.x,320,p.nm,'#1e293b','#fff',14);
   if(cur&&!dn)a+=`<circle cx="${p.x}" cy="170" r="66" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="10 6"/>`;
   if(dn){const d=PPL.find(z=>z.k===p.k).dev;a+=DEV[d].draw(p.x+30,300,.8);if(d==='synth'&&t-dn<4)a+=`<g transform="translate(${p.x},90)"><rect x="-64" y="-20" width="128" height="34" rx="14" fill="#fff" stroke="#0ea5e9" stroke-width="3"/><text y="3" text-anchor="middle" font-size="15" font-weight="900" fill="#0369a1">Good morning!</text></g>`;if(d==='speaker')a+=[0,1,2].map(i=>`<text x="${r1(p.x+40+i*16)}" y="${r1(200-((t*40+i*20)%60))}" font-size="20" fill="#7c3aed">♪</text>`).join('');if(d==='scanner')a+=`<rect x="${p.x-20}" y="${r1(266-((t*30)%20))}" width="40" height="3" fill="#22c55e"/>`;if(d==='braille')a+=`<circle cx="${p.x+30}" cy="282" r="${r1(6+Math.sin(t*6)*2)}" fill="#7c3aed" opacity=".6"/>`}});
  Object.keys(DEV).forEach(k=>{if(Object.values(done).length&&PPL.some(p=>done[p.k]&&p.dev===k))return;if(drag===k)return;const p=pos[k];a+=DEV[k].draw(p[0],p[1],1.25)+pillI(p[0],p[1]+10,DEV[k].nm,'#334155','#ffffffdd',12)});
  if(drag){const p=pos[drag];a+=DEV[drag].draw(p[0],p[1],1.2)}
  $('llay').innerHTML=a};
 const drop=k=>{const p=pos[k],cur=PPL.find(z=>z.k===R.k);const who=PPL.find(z=>!done[z.k]&&Math.abs(p[0]-z.x)<60&&p[1]<340);pos[k]=[DEV[k].x,404];
  if(!who)return;if(who!==cur)return R.bad('Help the child in the glowing circle first.');if(cur.dev!==k)return R.bad('That device does not help here. Read the mission again.');
  done[cur.k]=t;R.ok(cur.f,cur.far)};
 dragSvg(sv,{down:p=>{if(R.busy)return false;const k=Object.keys(DEV).find(k=>!PPL.some(z=>done[z.k]&&z.dev===k)&&Math.abs(pos[k][0]-p.x)<55&&Math.abs(pos[k][1]-20-p.y)<50);if(!k)return false;drag=k;SFX.click();pos[k]=[p.x,p.y+20];return true},
  move:p=>{if(drag)pos[drag]=[p.x,p.y+20]},up:()=>{if(drag){const k=drag;drag=null;drop(k)}}});
 window.__lab={step:()=>{if(R.busy)return;const c=PPL.find(z=>z.k===R.k);pos[c.dev]=[c.x,260];drop(c.dev)},wrong:()=>{if(R.busy)return;const c=PPL.find(z=>z.k===R.k);const k=Object.keys(DEV).find(d=>d!==c.dev&&!PPL.some(z=>done[z.k]&&z.dev===d));pos[k]=[c.x,260];drop(k)}};
 frames(dt=>{t+=dt;scene()});R.start()}

Object.assign(ACTS,{story,mouse,keys,build,iosort,ipo,helpers});
