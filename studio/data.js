/* ---------- World 4 (Term 2): My Digital Project (ministry book, Unit 4) ---------- */
const W4={id:4,title:'My Digital Project',ar:'مَشْرُوعِي الرَّقْمِيُّ',em:'🎨',lessons:[
 {t:'Final challenge',ar:'التَّحَدِّي النِّهَائِيُّ',acts:[['boss','boss','Boss battle: the Bug Monster','👾']]},
 {t:'📝 Book exercises',ar:'تَدْرِيبَاتُ الْكِتَابِ',acts:[['ex','exams','Book exercises and exam questions','📝']]}],
 free:[['flash','flash','Word cards','🃏']]};
const W4X={};W4.roundsBy={};W4.rounds=[];
W4.bg='web';W4.games=[];W4.grandTitle='The Grand Challenge';
W4.boss={name:'Bug Monster',ar:'وَحْشُ الْأَخْطَاءِ',acc:'وَحْشَ الْأَخْطَاءِ',em:'🐛',col:'#16a34a',eye:'#facc15',snd:'zap',qs:[]};
W4.breaks=[
 ['b4-eyes','Rest your eyes! Look at something far away and count to 20.','أَرِحْ عَيْنَيْكَ! انْظُرْ إِلَى شَيْءٍ بَعِيدٍ، وَعُدَّ إِلَى عِشْرِينَ.','👀'],
 ['b4-stretch','Stretch up high like a tall tower, then touch your toes 5 times.','تَمَدَّدْ إِلَى أَعْلَى مِثْلَ بُرْجٍ طَوِيلٍ، ثُمَّ الْمِسْ أَصَابِعَ قَدَمَيْكَ خَمْسَ مَرَّاتٍ.','🙆'],
 ['b4-walk','Walk around the room and wave to someone in your family.','امْشِ فِي الْغُرْفَةِ، وَلَوِّحْ بِيَدِكَ لِأَحَدِ أَفْرَادِ أُسْرَتِكَ.','👋'],
 ['b4-jump','Jump 10 times and count in English.','اقْفِزْ عَشْرَ مَرَّاتٍ، وَعُدَّ بِالْإِنْجِلِيزِيَّةِ.','🦘']];
const VOCAB={},WORDS=[],ACTAR={},LEARN={},HOT={},QB={},EXAMQ=[],WRQ={};
const BK=n=>`My ICT book, Unit 4 Lesson ${n-6} exercises`;
