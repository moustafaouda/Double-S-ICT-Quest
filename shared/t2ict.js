/* ---------- Term 2 lab kit (worlds 3 and 4): labs built from data in LABS ----------
   every lab: English + Arabic lines, glow ring after 2 misses, one book-style question at the end, stars by mistakes.
   test hook: window.__lab = {step, wrong} plays the lab one move at a time. */
const LABS={};
const LW=760,LH=420;
const T2W=(s,n=30)=>{const w=String(s).split(' ');const out=[];let cur='';w.forEach(x=>{if((cur+' '+x).trim().length>n){out.push(cur.trim());cur=x}else cur+=' '+x});if(cur.trim())out.push(cur.trim());return out};
const txtI=(x,y,t,fs=16,c='#0f172a',o={})=>{const L=Array.isArray(t)?t:T2W(t,o.wrap||30);const lh=fs*1.2,y0=y-(L.length-1)*lh/2;return L.map((l,i)=>`<text x="${r1(x)}" y="${r1(y0+i*lh+fs*.35)}" text-anchor="${o.a||'middle'}" font-size="${fs}" font-weight="${o.w||800}" fill="${c}" pointer-events="none">${l}</text>`).join('')};
const arI=(x,y,t,fs=14,c="#7b3fc4")=>S.showAr!==false&&t?`<text x="${r1(x)}" y="${r1(y+fs*.35)}" text-anchor="middle" direction="rtl" font-size="${fs}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`:'';
const cardI=(x,y,w,h,t,c='#334155',o={})=>`<g transform="translate(${r1(x)},${r1(y)}) scale(${o.s||1})">${o.glow?`<rect x="${-w/2-8}" y="${-h/2-8}" width="${w+16}" height="${h+16}" rx="20" fill="#facc15" opacity=".55"/>`:''}<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="14" fill="${o.fill||'#fff'}" stroke="${c}" stroke-width="3"/>${o.icon?`<g transform="translate(${-w/2+26},0)">${o.icon}</g>`:''}${txtI(o.icon?14:0,0,t,o.fs||16,o.tc||'#0f172a',{wrap:o.wrap||Math.round(w/9)})}</g>`;
const t2bg=(o={})=>`<defs><linearGradient id="t2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.c1||'#e0f2fe'}"/><stop offset="1" stop-color="${o.c2||'#f0fdf4'}"/></linearGradient></defs><rect width="${LW}" height="${LH}" fill="url(#t2sky)"/>${[[60,60],[700,90],[120,360],[650,370]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${18+i*4}" fill="#fff" opacity=".5"/>`).join('')}`;
const t2end=(id,C,miss)=>{const a=C.ask;if(!a)return endLab(id,miss,C.end[0],C.end[1]);askBtns('fb',a[0],a[1],a[2],f=>endLab(id,miss+(f?0:1),C.end[0],C.end[1]))};

const card2=(x,y,w,h,en,ar,c,o={})=>!(ar&&S.showAr!==false)?cardI(x,y,w,h,en,c,o):`<g transform="translate(${r1(x)},${r1(y)})">${o.glow?`<rect x="${-w/2-8}" y="${-h/2-8}" width="${w+16}" height="${h+16}" rx="20" fill="#facc15" opacity=".55"/>`:''}<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="14" fill="${o.fill||'#fff'}" stroke="${c}" stroke-width="3"/>${txtI(0,-h*.2,[en.length>46?en.slice(0,44)+'…':en],Math.min(15,o.fs||15),'#0f172a')}${arI(0,h*.24,ar,Math.min(13,h*.26))}</g>`;
/* 1. sort: drag each card into the right box */
function sortL(id){const C=LABS[id];const sv=labShell(id,LW,LH);let t=0,drag=null,cur=null;const items=shuffle(C.items.map(z=>({z})));const q=items.slice();const nb=C.bins.length;
 const bw=(LW-40-(nb-1)*16)/nb;const BX=k=>20+k*(bw+16);
 const R=missionRunner([{k:'s',t:C.t,ar:C.ar}],{onShow:()=>next(),end:m=>t2end(id,C,m)});
 const next=()=>{const d=q.shift();cur=d?{d,x:LW/2,y:350}:null;if(!cur)R.ok(C.done?C.done[0]:'Every card is in the right box!',C.done?C.done[1]:'كُلُّ بِطَاقَةٍ فِي صُنْدُوقِهَا الصَّحِيحِ!')};
 const binAt=p=>{for(let k=0;k<nb;k++)if(p.x>BX(k)-8&&p.x<BX(k)+bw+8&&p.y>30&&p.y<290)return k;return -1};
 const scene=()=>{let a=C.bg?C.bg(t):t2bg();
  C.bins.forEach((b,k)=>{const x=BX(k),cx=x+bw/2,g=cur&&drag&&binAt(cur)===k;a+=`<rect x="${x}" y="34" width="${bw}" height="252" rx="20" fill="#fff" stroke="${b.c}" stroke-width="${g?8:4}"/><rect x="${x}" y="34" width="${bw}" height="58" rx="20" fill="${b.c}"/>${b.ar&&S.showAr!==false?txtI(cx,54,b.t,nb>2?14:17,'#fff',{wrap:nb>2?20:28})+arI(cx,80,b.ar,12,'#fff'):txtI(cx,63,b.t,nb>2?15:18,'#fff',{wrap:nb>2?18:28})}${b.icon?`<g transform="translate(${cx},120)">${b.icon}</g>`:''}`;
   items.filter(z=>z.done&&z.z[2]===b.k).forEach((z,i)=>{a+=`<g transform="translate(${cx},${(b.icon?162:112)+i*30})"><rect x="${-bw/2+10}" y="-13" width="${bw-20}" height="26" rx="9" fill="${b.c}" opacity=".15"/>${txtI(0,0,[z.z[0].length>bw/6.6?z.z[0].slice(0,Math.floor(bw/6.6)-2)+'…':z.z[0]],12,'#0f172a')}</g>`})});
  if(cur){if(R.mm>=2&&!drag){const k=C.bins.findIndex(b=>b.k===cur.d.z[2]);a+=ringI(BX(k)+bw/2,170,Math.min(110,bw/2))}a+=S.showAr!==false?`<g transform="translate(${r1(cur.x)},${r1(cur.y)}) scale(${drag?1.05:1})"><rect x="-185" y="-42" width="370" height="84" rx="14" fill="#fff" stroke="#334155" stroke-width="3"/>${txtI(0,-13,cur.d.z[0],cur.d.z[0].length>36?14:18,'#0f172a',{wrap:40})}${arI(0,22,cur.d.z[1],15)}</g>`:cardI(cur.x,cur.y,330,64,cur.d.z[0],'#334155',{s:drag?1.05:1,fs:cur.d.z[0].length>34?15:19,wrap:34})}
  a+=pillI(LW/2,16,`${items.filter(z=>z.done).length} of ${items.length} sorted`,'#0e7490','#fff',14);$('llay').innerHTML=a};
 const judge=k=>{if(!cur)return;const d=cur.d;if(C.bins[k].k===d.z[2]){d.done=1;SFX.good();cur=null;R.busy=true;factLine('fb',d.z[3],d.z[4]).then(()=>wait(250)).then(()=>{$('fb').innerHTML='';R.busy=false;next()})}else{cur.x=LW/2;cur.y=350;try{actMissed.push(d.z[0])}catch(e){}R.bad(C.hint||'Read the card again and think. Try another box.')}};
 dragSvg(sv,{down:p=>{if(R.busy||!cur)return false;if(Math.abs(p.x-cur.x)<170&&Math.abs(p.y-cur.y)<46){drag=1;SFX.click();return true}return false},move:p=>{if(drag){cur.x=p.x;cur.y=p.y}},up:()=>{if(!drag)return;drag=null;const k=binAt(cur);if(k>=0)judge(k);else{cur.x=LW/2;cur.y=350}}});
 window.__lab={step:()=>{if(R.busy){if(window.__ask)window.__ask();return}if(cur)judge(C.bins.findIndex(b=>b.k===cur.d.z[2]));else if(window.__ask)window.__ask()},wrong:()=>{if(R.busy||!cur)return;judge(C.bins.findIndex(b=>b.k!==cur.d.z[2]))}};
 frames(dt=>{t+=dt;scene()});R.start()}

/* 2. pick: a drawn situation, then choose the right answer */
function pickL(id){const C=LABS[id];labShell(id,LW,LH,'<div id="opts"></div>');let t=0,miss=0,i=0,busy=true;const M=C.missions;
 const show=()=>{const m=M[i];t=0;busy=true;$('fb').innerHTML='';misBox('mis',i,M.length,m.t||C.t,m.ar||C.ar).then(()=>{busy=false;askBtns('opts',m.q,m.qar,m.o,f=>{if(!f)miss++;busy=true;m.done=1;factLine('fb',m.f,m.far).then(()=>wait(300)).then(()=>{$('opts').innerHTML='';$('fb').innerHTML='';i++;if(i>=M.length){t2end(id,C,miss)}else show()})})})};
 window.__lab={step:()=>{if(window.__ask)window.__ask()},wrong:()=>{if(window.__ask)window.__ask(1)}};
 frames(dt=>{t+=dt;const m=M[Math.min(i,M.length-1)];$('llay').innerHTML=(C.bg?C.bg(t):t2bg())+m.art(t,m.done)});show()}

/* 3. order: tap the cards in the right order; they stack into numbered slots */
function orderL(id){const C=LABS[id];const sv=labShell(id,LW,LH);let t=0,pos=0,mm=0,miss=0,busy=true,shake=-1,won=0;const S=C.steps,n=S.length;
 const order=shuffle(S.map((s,k)=>k));const sh=Math.min(54,320/n),cw=330;
 const slotY=k=>54+k*(sh+6)+sh/2,cardXY=j=>[555,54+j*(sh+6)+sh/2];
 const scene=()=>{let a=C.bg?C.bg(t):t2bg();a+=pillI(190,24,C.left||'My steps','#1e3a8a','#fff',15)+pillI(555,24,C.right||'Tap the next step','#7c3aed','#fff',15);
  S.forEach((s,k)=>{const y=slotY(k);a+=k<pos?card2(190,y,cw,sh,`${k+1}. ${s[0]}`,s[1],C.c||'#16a34a',{fill:'#ecfdf5',fs:n>6?13:15,wrap:40}):`<rect x="${190-cw/2}" y="${y-sh/2}" width="${cw}" height="${sh}" rx="14" fill="#ffffffaa" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 6"/>${txtI(190-cw/2+18,y,[String(k+1)+'.'],16,'#64748b',{a:'start'})}`});
  order.forEach((k,j)=>{if(k<pos)return;const [x,y]=cardXY(j);const dx=j===shake?Math.sin(t*60)*5:0;a+=card2(x+dx,y,cw,sh,s2(k),S[k][1],'#334155',{glow:mm>=2&&k===pos,fs:n>6?13:15,wrap:40})});
  if(won&&C.run)a+=C.run(t-won);$('llay').innerHTML=a};
 const s2=k=>S[k][0];
 const tapIdx=p=>{for(let j=0;j<n;j++){const [x,y]=cardXY(j);if(order[j]>=pos&&Math.abs(p.x-x)<cw/2&&Math.abs(p.y-y)<sh/2+2)return j}return -1};
 const pick=j=>{if(busy||j<0)return;const k=order[j];if(k===pos){SFX.good();pos++;mm=0;busy=true;const f=S[k][2]?factLine('fb',S[k][2],S[k][3]):talk(S[k][0]);f.then(()=>{busy=false;if(pos>=n){busy=true;won=t||.01;(C.run?wait(2600):Promise.resolve()).then(()=>R2())}})}else{miss++;mm++;shake=j;setTimeout(()=>shake=-1,450);SFX.bad();try{actMissed.push(S[k][0])}catch(e){}busy=true;talk(C.hint||'Not yet. Which step comes next?').then(()=>busy=false)}};
 const R2=()=>{$('fb').innerHTML='';t2end(id,C,miss)};
 dragSvg(sv,{tap:p=>pick(tapIdx(p))});
 window.__lab={step:()=>{if(window.__ask&&document.querySelector('#fb .opt')){window.__ask();return}if(busy)return;pick(order.indexOf(pos))},wrong:()=>{if(busy)return;const j=order.findIndex(k=>k>pos);if(j>=0)pick(j)}};
 frames(dt=>{t+=dt;scene()});misBox('mis',0,1,C.t,C.ar).then(()=>busy=false)}

/* 4. spot: tap every mistake in the picture */
function spotL(id){const C=LABS[id];const sv=labShell(id,LW,LH);let t=0,miss=0,mm=0,busy=true;const found=[];const P=C.spots;
 const scene=()=>{let a=(C.bg?C.bg(t):t2bg())+C.art(t,found);P.forEach((s,k)=>{if(found.includes(k))a+=`<g transform="translate(${s.x},${s.y})"><circle r="${s.r}" fill="#16a34a22" stroke="#16a34a" stroke-width="4"/><circle cx="${s.r*.7}" cy="${-s.r*.7}" r="13" fill="#16a34a"/><path d="M${s.r*.7-6} ${-s.r*.7} l4 5 l8 -9" stroke="#fff" stroke-width="3" fill="none"/></g>`});
  if(mm>=2){const k=P.findIndex((s,k)=>!found.includes(k));if(k>=0)a+=ringI(P[k].x,P[k].y,P[k].r+6)}
  a+=pillI(LW/2,LH-16,`${found.length} of ${P.length} found`,C.c||'#be123c','#fff',14);$('llay').innerHTML=a};
 const tap=p=>{if(busy)return;const k=P.findIndex((s,k)=>!found.includes(k)&&Math.hypot(p.x-s.x,p.y-s.y)<s.r+14);if(k>=0){found.push(k);mm=0;SFX.good();busy=true;factLine('fb',P[k].en,P[k].ar).then(()=>{busy=false;if(found.length>=P.length){busy=true;wait(300).then(()=>{$('fb').innerHTML='';t2end(id,C,miss)})}})}else if(!P.some((s,k)=>found.includes(k)&&Math.hypot(p.x-s.x,p.y-s.y)<s.r+14)){miss++;mm++;SFX.bad();busy=true;talk(C.hint||'That part is fine. Look for another problem.').then(()=>busy=false)}};
 dragSvg(sv,{tap:p=>tap(p)});
 window.__lab={step:()=>{if(window.__ask&&document.querySelector('#fb .opt')){window.__ask();return}if(busy)return;const k=P.findIndex((s,k)=>!found.includes(k));if(k>=0)tap({x:P[k].x,y:P[k].y})},wrong:()=>{if(busy)return;tap({x:5,y:5})}};
 frames(dt=>{t+=dt;scene()});misBox('mis',0,1,C.t,C.ar).then(()=>busy=false)}

/* 5. slot: drag each piece into its place (one piece at a time) */
function slotL(id){const C=LABS[id];const sv=labShell(id,LW,LH);let t=0,drag=null,cur=null,miss=0,mm=0,busy=true;const placed=[];const q=(C.keep?C.pieces.slice():shuffle(C.pieces.slice()));const TR=C.tray||[LW/2,LH-40];
 const next=()=>{const d=q.shift();cur=d?{d,x:TR[0],y:TR[1]}:null;if(!cur){busy=true;C._t0=t;(C.run?wait(C.runMs||2600):Promise.resolve()).then(()=>{$('fb').innerHTML='';t2end(id,C,miss)})}else if(d.say){busy=true;misBox('mis',placed.length,C.pieces.length,d.say,d.sar).then(()=>busy=false)}};
 const at=(p,k)=>{const s=C.slots[k];return p.x>s.x-12&&p.x<s.x+s.w+12&&p.y>s.y-12&&p.y<s.y+s.h+12};
 const scene=()=>{let a=(C.bg?C.bg(t,placed):t2bg());Object.keys(C.slots).forEach(k=>{const s=C.slots[k];if(!placed.some(d=>d.slot===k))a+=`<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="10" fill="#ffffffcc" stroke="${drag&&at(cur,k)?'#f59e0b':'#94a3b8'}" stroke-width="${drag&&at(cur,k)?5:2.5}" stroke-dasharray="8 6"/>${s.lbl?txtI(s.x+s.w/2,s.y+s.h/2,s.lbl,13,'#64748b'):''}`});
  placed.forEach(d=>{const s=C.slots[d.slot];a+=d.show?d.show(s,t):cardI(s.x+s.w/2,s.y+s.h/2,s.w,s.h,d.en,d.c||'#16a34a',{fill:'#f0fdf4',fs:d.fs||15,wrap:Math.round(s.w/8)})});
  if(C.run&&!cur&&placed.length===C.pieces.length)a+=C.run(t-(C._t0||0));
  if(cur){if(mm>=2&&!drag){const s=C.slots[cur.d.slot];a+=ringI(s.x+s.w/2,s.y+s.h/2,Math.max(s.w,s.h)/2+8)}a+=cur.d.pic?`<g transform="translate(${r1(cur.x)},${r1(cur.y)}) scale(${drag?1.08:1})">${cur.d.pic}</g>`:(cur.d.ar&&S.showAr!==false?`<g transform="translate(${r1(cur.x)},${r1(cur.y)}) scale(${drag?1.05:1})"><rect x="${-(cur.d.w||300)/2}" y="-34" width="${cur.d.w||300}" height="68" rx="14" fill="#fff" stroke="#334155" stroke-width="3"/>${txtI(0,-12,[cur.d.en],cur.d.fs||15,'#0f172a')}${arI(0,16,cur.d.ar,13)}</g>`:cardI(cur.x,cur.y,cur.d.w||260,cur.d.h||48,cur.d.en,'#334155',{s:drag?1.05:1,fs:cur.d.fs||16,wrap:30}))}
  $('llay').innerHTML=a};
 const judge=k=>{const d=cur.d;if(k===d.slot){placed.push(d);SFX.good();cur=null;mm=0;busy=true;factLine('fb',d.f,d.far).then(()=>wait(200)).then(()=>{busy=false;next()})}else{miss++;mm++;cur.x=TR[0];cur.y=TR[1];SFX.bad();try{actMissed.push(d.en)}catch(e){}busy=true;talk(d.no||C.hint||'Not there. Try another place.').then(()=>busy=false)}};
 dragSvg(sv,{down:p=>{if(busy||!cur)return false;if(Math.abs(p.x-cur.x)<(cur.d.w||260)/2+10&&Math.abs(p.y-cur.y)<(cur.d.ar?34:(cur.d.h||48)/2)+14){drag=1;SFX.click();return true}return false},move:p=>{if(drag){cur.x=p.x;cur.y=p.y}},up:()=>{if(!drag)return;drag=null;const k=Object.keys(C.slots).find(k=>at(cur,k));if(k)judge(k);else{cur.x=TR[0];cur.y=TR[1]}}});
 window.__lab={step:()=>{if(window.__ask&&document.querySelector('#fb .opt')){window.__ask();return}if(busy||!cur)return;judge(cur.d.slot)},wrong:()=>{if(busy||!cur)return;const k=Object.keys(C.slots).find(k=>k!==cur.d.slot);if(k)judge(k)}};
 frames(dt=>{t+=dt;scene()});misBox('mis',0,1,C.t,C.ar).then(()=>{busy=false;next()})}

/* 6. maze: build a program of arrow commands, then run it */
const MZ={U:[0,-1,'⬆','up','فَوْقُ'],D:[0,1,'⬇','down','تَحْتُ'],L:[-1,0,'⬅','left','يَسَارٌ'],R:[1,0,'➡','right','يَمِينٌ']};
function mazeL(id){const C=LABS[id];labShell(id,LW,LH,`<div class="row" style="margin-top:8px;flex-wrap:wrap;gap:8px" id="mzb">${['U','L','R','D'].map(k=>`<button class="btn w" data-m="${k}" style="font-size:26px;min-width:84px">${MZ[k][2]}<span style="display:block;font-size:14px">${MZ[k][3]}</span></button>`).join('')}<button class="btn y" id="mzdel">⌫ Undo</button><button class="btn g big" id="mzrun">▶ Run</button></div>`);
 let t=0,mi=0,prog=[],run=null,miss=0,mm=0,busy=true;const cs=46;
 const M=()=>C.mazes[mi],cell=(c,r)=>{const m=M();return m.grid[r]&&m.grid[r][c]};const ox=()=>40,oy=()=>(LH-M().grid.length*cs)/2+10;
 const find=ch=>{const m=M();for(let r=0;r<m.grid.length;r++){const c=m.grid[r].indexOf(ch);if(c>=0)return [c,r]}};
 let bot=null;const reset=()=>{const s=find('S');bot={c:s[0],r:s[1],x:s[0],y:s[1]}};
 const solve=()=>{const s=find('S'),g=find('G');const seen={},Q=[[s[0],s[1],[]]];seen[s]=1;while(Q.length){const [c,r,p]=Q.shift();if(c===g[0]&&r===g[1])return p;for(const k of ['R','D','L','U']){const [dx,dy]=MZ[k];const nc=c+dx,nr=r+dy;if(!seen[[nc,nr]]&&cell(nc,nr)&&cell(nc,nr)!=='#'){seen[[nc,nr]]=1;Q.push([nc,nr,p.concat(k)])}}}return []};
 const scene=()=>{const m=M();if(!m)return;let a=t2bg({c1:'#ede9fe',c2:'#e0f2fe'});const X=ox(),Y=oy();
  m.grid.forEach((row,r)=>[...row].forEach((ch,c)=>{const x=X+c*cs,y=Y+r*cs;a+=ch==='#'?`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#475569"/><rect x="${x+3}" y="${y+3}" width="${cs-6}" height="${cs-6}" fill="#64748b" rx="4"/>`:`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#f8fafc" stroke="#e2e8f0"/>`;if(ch==='G')a+=`<g transform="translate(${x+cs/2},${y+cs/2})"><circle r="17" fill="#facc15"/><path d="M0 -11 L3 -3 L11 -3 L5 2 L7 10 L0 5 L-7 10 L-5 2 L-11 -3 L-3 -3Z" fill="#b45309"/></g>`}));
  if(mm>=2&&!run){const sol=solve();if(sol[prog.length])a+=pillI(X+m.grid[0].length*cs/2,Y-18,`Hint: next ${MZ[sol[prog.length]][3]}`,'#b45309','#fff7ed',14)}
  a+=bitG(X+bot.x*cs+cs/2,Y+bot.y*cs+cs*.86,.27,{pose:run?'point':'wave',t});
  const px=500;a+=`<rect x="${px-10}" y="40" width="250" height="${LH-70}" rx="18" fill="#fff" stroke="#7c3aed" stroke-width="3"/>${txtI(px+115,62,'My program',17,'#7c3aed')}`;
  prog.forEach((k,i)=>{const x=px+12+(i%4)*56,y=86+Math.floor(i/4)*52;a+=`<rect x="${x}" y="${y}" width="48" height="44" rx="10" fill="${run&&run.i===i?'#fde68a':'#ede9fe'}" stroke="#7c3aed" stroke-width="2"/>${txtI(x+24,y+22,[MZ[k][2]],24,'#4c1d95')}`});
  a+=pillI(px+115,LH-46,`Maze ${mi+1} of ${C.mazes.length}`,'#0e7490','#fff',14);$('llay').innerHTML=a};
 const step=()=>{if(!run)return;const k=prog[run.i];const [dx,dy]=MZ[k];const nc=bot.c+dx,nr=bot.r+dy;const ok=cell(nc,nr)&&cell(nc,nr)!=='#';
  if(!ok){run=null;miss++;mm++;SFX.bad();busy=true;talk(C.bump||'Bump! The robot hit a wall. Fix your program and run it again.','').then(()=>{reset();busy=false});return}
  bot.c=nc;bot.r=nr;SFX.click();run.i++;later(()=>{if(run.i<prog.length)step();else{run=null;const g=find('G');if(bot.c===g[0]&&bot.r===g[1]){SFX.good();busy=true;mm=0;factLine('fb',C.ok?C.ok[0]:'The robot reached the star! Your program works.',C.ok?C.ok[1]:'وَصَلَ الرُّوبُوتُ إِلَى النَّجْمَةِ! بَرْنَامَجُكَ يَعْمَلُ.').then(()=>wait(400)).then(()=>{$('fb').innerHTML='';if(mi+1>=C.mazes.length){prog=[];t2end(id,C,miss)}else{mi++;prog=[];reset();misBox('mis',mi,C.mazes.length,C.t,C.ar).then(()=>busy=false)}})}else{miss++;mm++;SFX.bad();busy=true;talk('The program stopped before the star. Add more steps.').then(()=>{reset();busy=false})}}},420)};
 const go=()=>{if(busy||run||!prog.length)return;reset();busy=true;run={i:0};setTimeout(()=>{busy=false},0);step()};
 document.querySelectorAll('#mzb [data-m]').forEach(b=>b.onclick=()=>{if(busy||run)return;if(prog.length<16){prog.push(b.dataset.m);SFX.click();speak(MZ[b.dataset.m][3])}});
 $('mzdel').onclick=()=>{if(busy||run)return;prog.pop();SFX.click()};$('mzrun').onclick=()=>{SFX.click();go()};
 window.__lab={step:()=>{if(window.__ask&&document.querySelector('#fb .opt')){window.__ask();return}if(busy||run)return;reset();prog=solve();go()},wrong:()=>{if(busy||run)return;prog=['U','U','U','U','U','U'];go()}};
 reset();frames(dt=>{t+=dt;if(bot){bot.x+=(bot.c-bot.x)*Math.min(1,dt*12);bot.y+=(bot.r-bot.y)*Math.min(1,dt*12)}scene()});misBox('mis',0,C.mazes.length,C.t,C.ar).then(()=>busy=false)}

Object.assign(ACTS,{sortL,pickL,orderL,spotL,slotL,mazeL});
