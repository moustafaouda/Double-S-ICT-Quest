/* ---------- Double S ICT Quest hub: worlds map ---------- */
const WORLDS1=[
 {id:1,url:'lab/',em:'🤖',ch:'World 1 · Theme 1',title:"Bit's Lab: my computer world",ar:'مَعْمَلُ بِتْ: عَالَمُ الْكُمْبِيُوتَرِ',color:'#1d4ed8',img:'img/cover_lab.webp',ready:true},
 {id:2,url:'city/',em:'🛡️',ch:'World 2 · Theme 2',title:'Safe Online City',ar:'مَدِينَةُ الْإِنْتَرْنِتِ الْآمِنَةُ',color:'#0e7490',img:'img/cover_city.webp',ready:true}];
const WORLDS2=[
 {id:3,url:'town/',em:'🌍',ch:'World 3 · Unit 3',title:'The Digital Citizen',ar:'الْمُوَاطِنُ الرَّقْمِيُّ',color:'#7c3aed',img:'img/cover_city.webp',ready:true},
 {id:4,url:'studio/',em:'🎨',ch:'World 4 · Unit 4',title:'My Digital Project',ar:'مَشْرُوعِي الرَّقْمِيُّ',color:'#16a34a',img:'img/cover_lab.webp',ready:true}];
let TERM=null;try{TERM=sessionStorage.getItem('ictTerm')}catch(e){}
let WORLDS=TERM==='2'?WORLDS2:WORLDS1;
function setTerm(t){TERM=t;WORLDS=t==='2'?WORLDS2:WORLDS1;try{if(t)sessionStorage.setItem('ictTerm',t);else sessionStorage.removeItem('ictTerm')}catch(e){};go('map');if(t)speak(t==='2'?'Let us go to Term 2!':'Let us go to Term 1!')}
const termStars=L=>L.reduce((a,w)=>a+worldStars(w.id),0);
function termScreen(){const card=(t,em,title,ar,sub,col,L)=>`<button class="world" style="background:linear-gradient(90deg,${col}f2,${col}b0);border:0;cursor:pointer;width:100%;text-align:left;font-family:inherit;min-height:170px" onclick="hush();SFX.click();setTerm('${t}')"><div class="em bounce">${em}</div><div><div style="font-size:18px;opacity:.9">${sub}</div><h2 style="color:#fff">${title}</h2><span dir="rtl" style="color:#fff;display:block;font-weight:600">${ar}</span><div style="margin-top:6px;font-weight:800">⭐ ${termStars(L)} stars</div></div></button>`;
 return sayMe(`Hi ${NM()}! Which term do you want to study? ${AR('أَيَّ فَصْلٍ دِرَاسِيٍّ تُرِيدُ أَنْ تَدْرُسَ؟')}`,'wave')
 +`<div class="worlds">${card('1','📘','Term 1','الْفَصْلُ الدِّرَاسِيُّ الْأَوَّلُ','Worlds 1 and 2','#1d4ed8',WORLDS1)}${card('2','📗','Term 2','الْفَصْلُ الدِّرَاسِيُّ الثَّانِي','Worlds 3 and 4','#16a34a',WORLDS2)}</div>`}
function worldBadges(id){const p=wprog(id),g=((P().grand||{})[id])||{};const won=Object.keys(g).length;return `${p.boss?'🏆':''}${won>=5?'👑':''}`}
function mapScreen(){if(!TERM)return termScreen();const last=WORLDS.find(w=>w.id===S.lastWorld&&w.ready);
 return sayMe(`Hi ${NM()}! Pick a world to explore. ${AR('اخْتَرْ عَالَمًا لِتَسْتَكْشِفَهُ!')}`,'wave')
 +(last?`<div class="center" style="margin:-4px 0 16px"><a class="btn big y" href="${last.url}" style="text-decoration:none;display:inline-block" onclick="hush();SFX.click()">▶ Continue: ${last.em} ${last.title}</a></div>`:'')
 +`<div class="center" style="margin:-4px 0 14px"><button class="btn sm w" onclick="hush();SFX.click();setTerm(null)">🔄 ${TERM==='2'?'Term 2':'Term 1'}: change term ${AR(TERM==='2'?'الْفَصْلُ الدِّرَاسِيُّ الثَّانِي: غَيِّرِ الْفَصْلَ':'الْفَصْلُ الدِّرَاسِيُّ الْأَوَّلُ: غَيِّرِ الْفَصْلَ')}</button></div>`
 +`<div class="card" style="margin-bottom:16px;display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div style="font-size:54px">🏅</div><div style="flex:1"><h2>Your trophy shelf</h2>${AR('رَفُّ جَوَائِزِكَ')}</div><div class="center"><div class="pts" style="color:#f5a500">⭐ ${allStars()}</div><div style="font-weight:800">stars in all worlds</div></div></div>`
 +`<div class="worlds">${WORLDS.map(w=>{const body=`<div class="em ${w.ready?'bounce':''}">${w.em}</div><div><div style="font-size:18px;opacity:.9">${w.ch}</div><h2 style="color:#fff">${w.title}</h2><span class="${w.ready?'ar':''}" dir="rtl" style="color:#fff;display:block;font-weight:600">${w.ar}</span><div style="margin-top:6px;font-weight:800">${w.ready?'⭐ '+worldStars(w.id)+' stars '+worldBadges(w.id):'🔒 Coming soon'}</div></div>`;
   const bg=`background:linear-gradient(90deg,${w.color}f2 0%,${w.color}b0 45%,${w.color}10 100%),url(${w.img}) center/cover;min-height:190px`;return w.ready?`<a class="world" href="${w.url}" style="${bg};text-decoration:none" onclick="hush();SFX.click()">${body}</a>`:`<div class="world lock" style="${bg}">${body}</div>`}).join('')}</div>`}
