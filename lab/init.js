/* assemble World 1 in booklet order: Boot Camp, lessons 1 to 6, the final challenge, the booklet questions */
{const L=W1.lessons,at=k=>L.findIndex(l=>l.chip===k);
 if(W1X.l1)L.splice(at(2),0,W1X.l1);
 let p=at(2)+1;['l3','l4','l5','l6'].forEach(k=>{if(W1X[k])L.splice(p++,0,W1X[k])});
 W1.boss.qs=['q1','q2','q3','q4','q5','q6'].filter(k=>QB[k]);}
initWorld(W1);
