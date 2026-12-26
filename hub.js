/* ---------- Double S ICT Quest hub: worlds map ---------- */
const WORLDS=[
 {id:1,url:'lab/',em:'🤖',ch:'World 1 · Theme 1',title:"Bit's Lab: my computer world",ar:'مَعْمَلُ بِتْ: عَالَمُ الْكُمْبِيُوتَرِ',color:'#1d4ed8',img:'img/cover_lab.webp',ready:true},
 {id:2,url:'city/',em:'🛡️',ch:'World 2 · Theme 2',title:'Safe Online City',ar:'مَدِينَةُ الْإِنْتَرْنِتِ الْآمِنَةُ',color:'#0e7490',img:'img/cover_city.webp',ready:true}];
function worldBadges(id){const p=wprog(id),g=((P().grand||{})[id])||{};const won=Object.keys(g).length;return `${p.boss?'🏆':''}${won>=5?'👑':''}`}
function mapScreen(){const last=WORLDS.find(w=>w.id===S.lastWorld&&w.ready);
 return sayMe(`Hi ${NM()}! Pick a world to explore. ${AR('اخْتَرْ عَالَمًا لِتَسْتَكْشِفَهُ!')}`,'wave')
 +(last?`<div class="center" style="margin:-4px 0 16px"><a class="btn big y" href="${last.url}" style="text-decoration:none;display:inline-block" onclick="hush();SFX.click()">▶ Continue: ${last.em} ${last.title}</a></div>`:'')
 +`<div class="card" style="margin-bottom:16px;display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div style="font-size:54px">🏅</div><div style="flex:1"><h2>Your trophy shelf</h2>${AR('رَفُّ جَوَائِزِكَ')}</div><div class="center"><div class="pts" style="color:#f5a500">⭐ ${allStars()}</div><div style="font-weight:800">stars in all worlds</div></div></div>`
 +`<div class="worlds">${WORLDS.map(w=>{const body=`<div class="em ${w.ready?'bounce':''}">${w.em}</div><div><div style="font-size:18px;opacity:.9">${w.ch}</div><h2 style="color:#fff">${w.title}</h2><span class="${w.ready?'ar':''}" dir="rtl" style="color:#fff;display:block;font-weight:600">${w.ar}</span><div style="margin-top:6px;font-weight:800">${w.ready?'⭐ '+worldStars(w.id)+' stars '+worldBadges(w.id):'🔒 Coming soon'}</div></div>`;
   const bg=`background:linear-gradient(90deg,${w.color}f2 0%,${w.color}b0 45%,${w.color}10 100%),url(${w.img}) center/cover;min-height:190px`;return w.ready?`<a class="world" href="${w.url}" style="${bg};text-decoration:none" onclick="hush();SFX.click()">${body}</a>`:`<div class="world lock" style="${bg}">${body}</div>`}).join('')}</div>`}
