const el={innerHTML:"",set onclick(f){}};global.document={getElementById:()=>el};global.window={};global.localStorage={getItem:()=>null,setItem(){}};
window.onerror=function(m){document.getElementById("app").innerHTML="<div class=card>خطأ: "+m+"</div>"};
const LV=[["الأفعال الأولى", [["manger", "يأكل", "Je mange une pomme."], ["boire", "يشرب", "Je bois de l'eau."], ["dormir", "ينام", "Je dors dans mon lit."], ["jouer", "يلعب", "Je joue avec mon ami."], ["aimer", "يحب", "J'aime mon village."], ["voir", "يرى", "Je vois une montagne."], ["parler", "يتكلم", "Je parle français."], ["marcher", "يمشي", "Je marche dans la forêt."], ["courir", "يركض", "Je cours vite."], ["regarder", "ينظر", "Je regarde le ciel."]]], ["البيت", [["maison", "بيت", "Ma maison est grande."], ["porte", "باب", "J'ouvre la porte."], ["fenêtre", "نافذة", "La fenêtre est petite."], ["lit", "سرير", "Je dors dans le lit."], ["table", "طاولة", "La table est en bois."], ["chaise", "كرسي", "Je suis sur la chaise."], ["cuisine", "مطبخ", "Je mange dans la cuisine."], ["jardin", "حديقة", "Le jardin est beau."], ["toit", "سقف", "Le toit est haut."], ["mur", "جدار", "Le mur est fort."]]], ["العائلة والناس", [["famille", "عائلة", "J'aime ma famille."], ["père", "أب", "Mon père construit une maison."], ["mère", "أم", "Ma mère lit un livre."], ["frère", "أخ", "Mon frère joue avec moi."], ["sœur", "أخت", "Ma sœur parle français."], ["ami", "صديق", "Mon ami est content."], ["enfant", "طفل", "L'enfant court dans le village."], ["professeur", "معلم", "Le professeur parle français."], ["voisin", "جار", "Mon voisin est gentil."], ["roi", "ملك", "Le roi habite dans un château."]]], ["المدرسة", [["école", "مدرسة", "Je vais à l'école."], ["livre", "كتاب", "Je lis un livre."], ["cahier", "دفتر", "J'écris dans mon cahier."], ["stylo", "قلم", "Je prends mon stylo."], ["classe", "صف دراسي", "La classe est grande."], ["leçon", "درس", "La leçon est facile."], ["mot", "كلمة", "Je trouve un nouveau mot."], ["question", "سؤال", "J'ai une question."], ["réponse", "إجابة", "La réponse est bonne."], ["devoir", "واجب", "Je fais mon devoir."]]], ["الطعام والشراب", [["pain", "خبز", "Le pain est chaud."], ["eau", "ماء", "L'eau est froide."], ["lait", "حليب", "Je bois du lait."], ["pomme", "تفاحة", "La pomme est bonne."], ["fromage", "جبن", "J'aime le fromage."], ["gâteau", "كعكة", "Le gâteau est pour mon ami."], ["soupe", "شوربة", "La soupe est chaude."], ["repas", "وجبة", "Le repas est prêt."], ["fruit", "فاكهة", "Je mange un fruit."], ["légume", "خضار", "Le légume est bon."]]], ["الصفات والمشاعر", [["grand", "كبير", "Le château est grand."], ["petit", "صغير", "La maison est petite."], ["beau", "جميل", "Le village est beau."], ["fort", "قوي", "Mon frère est fort."], ["rapide", "سريع", "Le train est rapide."], ["lent", "بطيء", "Je suis lent le matin."], ["content", "سعيد", "Je suis content."], ["triste", "حزين", "Il est triste."], ["fatigué", "متعب", "Je suis fatigué."], ["dangereux", "خطير", "La grotte est dangereuse."]]], ["أفعال المغامرة", [["construire", "يبني", "Je construis une maison."], ["chercher", "يبحث عن", "Je cherche un diamant."], ["trouver", "يجد", "Je trouve un trésor."], ["creuser", "يحفر", "Je creuse dans la montagne."], ["couper", "يقطع", "Je coupe un arbre."], ["porter", "يحمل", "Je porte un coffre."], ["ouvrir", "يفتح", "J'ouvre le coffre."], ["fermer", "يغلق", "Je ferme la porte."], ["aider", "يساعد", "J'aide mon ami."], ["protéger", "يحمي", "Je protège mon village."]]], ["الطبيعة", [["arbre", "شجرة", "L'arbre est grand."], ["montagne", "جبل", "La montagne est haute."], ["rivière", "نهر", "La rivière est belle."], ["grotte", "كهف", "La grotte est sombre."], ["forêt", "غابة", "La forêt est grande."], ["soleil", "شمس", "Le soleil est chaud."], ["lune", "قمر", "La lune est belle."], ["pluie", "مطر", "La pluie est froide."], ["vent", "رياح", "Le vent est fort."], ["ciel", "سماء", "Le ciel est beau."]]], ["الزمان والمكان", [["jour", "يوم نهار", "Le jour, je construis."], ["nuit", "ليل", "La nuit est dangereuse."], ["matin", "صباح", "Le matin, je mange du pain."], ["soir", "مساء", "Le soir, je dors."], ["aujourd'hui", "اليوم", "Aujourd'hui, je suis content."], ["demain", "غدًا", "Demain, je cherche un trésor."], ["ici", "هنا", "Je suis ici."], ["là", "هناك", "Le coffre est là."], ["village", "قرية", "Mon village est petit."], ["ville", "مدينة", "La ville est grande."]]], ["كلمات الربط", [["avec", "مع", "Je joue avec mon ami."], ["sans", "بدون", "Je pars sans mon livre."], ["mais", "لكن", "Je suis fatigué, mais content."], ["parce que", "لأن", "Je dors parce que je suis fatigué."], ["très", "جدًا", "Je suis très content."], ["beaucoup", "كثيرًا", "J'aime beaucoup mon village."], ["toujours", "دائمًا", "Je suis toujours content."], ["jamais", "أبدًا", "Je ne dors jamais le jour."], ["vouloir", "يريد", "Je veux construire un château."], ["pouvoir", "يستطيع", "Je peux courir vite."]]], ["الملابس", [["vêtement", "ملابس", "Je porte un vêtement chaud."], ["chemise", "قميص", "La chemise est propre."], ["pantalon", "بنطلون", "Le pantalon est long."], ["chaussure", "حذاء", "Ma chaussure est petite."], ["chapeau", "قبعة", "Le chapeau est beau."], ["manteau", "معطف", "Le manteau est chaud."], ["sac", "حقيبة", "Mon sac est lourd."], ["lunettes", "نظارات", "Je porte mes lunettes."], ["poche", "جيب", "Ma clé est dans ma poche."], ["gant", "قفاز", "Le gant est dans le sac."]]], ["الجسم", [["tête", "رأس", "J'ai mal à la tête."], ["main", "يد", "Je lève la main."], ["pied", "قدم", "J'ai mal au pied."], ["œil", "عين", "Je ferme l'œil."], ["bouche", "فم", "J'ouvre la bouche."], ["nez", "أنف", "Mon nez est froid."], ["oreille", "أذن", "J'écoute avec mon oreille."], ["bras", "ذراع", "Mon bras est fort."], ["jambe", "ساق", "Ma jambe est fatiguée."], ["cœur", "قلب", "J'ai un grand cœur."]]], ["في المدينة", [["rue", "شارع", "La rue est longue."], ["magasin", "متجر", "Je vais au magasin."], ["marché", "سوق", "Le marché est grand."], ["pont", "جسر", "Le pont est solide."], ["route", "طريق", "La route est longue."], ["parc", "حديقة عامة", "Le parc est beau."], ["hôpital", "مستشفى", "L'hôpital est près d'ici."], ["gare", "محطة قطار", "La gare est grande."], ["bibliothèque", "مكتبة", "Je lis à la bibliothèque."], ["musée", "متحف", "Le musée est ouvert."]]], ["أفعال يومية", [["lire", "يقرأ", "Je lis un livre."], ["écrire", "يكتب", "J'écris une histoire."], ["écouter", "يستمع", "J'écoute le professeur."], ["apprendre", "يتعلم", "J'apprends le français."], ["travailler", "يعمل", "Mon père travaille."], ["acheter", "يشتري", "J'achète du pain."], ["vendre", "يبيع", "Je vends des pommes."], ["donner", "يعطي", "Je donne un cadeau."], ["prendre", "يأخذ", "Je prends mon sac."], ["venir", "يأتي", "Mon ami vient demain."]]], ["أفعال الحركة", [["aller", "يذهب", "Je vais à l'école."], ["partir", "يغادر", "Je pars le matin."], ["arriver", "يصل", "J'arrive au village."], ["entrer", "يدخل", "J'entre dans la maison."], ["sortir", "يخرج", "Je sors de la grotte."], ["monter", "يصعد", "Je monte la montagne."], ["descendre", "ينزل", "Je descends de la montagne."], ["rester", "يبقى", "Je reste ici."], ["tomber", "يسقط", "Je tombe dans l'eau."], ["revenir", "يعود", "Je reviens demain."]]], ["صفات جديدة", [["gentil", "لطيف", "Mon ami est gentil."], ["courageux", "شجاع", "Le roi est courageux."], ["drôle", "مضحك", "Mon frère est drôle."], ["intelligent", "ذكي", "Ma sœur est intelligente."], ["difficile", "صعب", "Le devoir est difficile."], ["facile", "سهل", "La leçon est facile."], ["nouveau", "جديد", "J'ai un nouveau livre."], ["vieux", "قديم", "Le château est vieux."], ["propre", "نظيف", "Ma maison est propre."], ["prêt", "جاهز", "Je suis prêt."]]], ["الطقس والوقت", [["chaud", "حار", "Le soleil est chaud."], ["froid", "بارد", "L'eau est froide."], ["neige", "ثلج", "La neige est blanche."], ["orage", "عاصفة", "L'orage est dangereux."], ["semaine", "أسبوع", "La semaine est longue."], ["mois", "شهر", "Ce mois est beau."], ["année", "سنة", "Cette année, j'apprends le français."], ["heure", "ساعة", "Quelle heure est-il ?"], ["hiver", "شتاء", "En hiver, il fait froid."], ["été", "صيف", "En été, il fait chaud."]]], ["أدوات وأشياء", [["clé", "مفتاح", "Je trouve une clé."], ["coffre", "صندوق", "J'ouvre le coffre."], ["épée", "سيف", "Le roi porte une épée."], ["outil", "أداة", "Je prends un outil."], ["carte", "خريطة", "Je regarde la carte."], ["lampe", "مصباح", "La lampe est dans la grotte."], ["feu", "نار", "Le feu est chaud."], ["bateau", "قارب", "Le bateau est sur la rivière."], ["voiture", "سيارة", "La voiture est rapide."], ["cadeau", "هدية", "Je donne un cadeau."]]], ["أسئلة وتعابير", [["pourquoi", "لماذا", "Pourquoi tu es triste ?"], ["comment", "كيف", "Comment tu vas ?"], ["quand", "متى", "Quand tu viens ?"], ["où", "أين", "Où est ma clé ?"], ["qui", "من", "Qui est ton ami ?"], ["quoi", "ماذا", "Tu fais quoi ?"], ["merci", "شكرًا", "Merci pour ton aide."], ["bonjour", "مرحبًا", "Bonjour, mon ami !"], ["s'il te plaît", "من فضلك", "Aide-moi, s'il te plaît."], ["au revoir", "مع السلامة", "Au revoir, à demain !"]]], ["أفعال متقدمة", [["savoir", "يعرف", "Je sais la réponse."], ["penser", "يفكر", "Je pense à mon village."], ["comprendre", "يفهم", "Je comprends la leçon."], ["demander", "يسأل", "Je demande de l'aide."], ["répondre", "يجيب", "Je réponds à la question."], ["choisir", "يختار", "Je choisis un livre."], ["gagner", "يربح", "Je veux gagner."], ["perdre", "يخسر", "Je ne veux pas perdre."], ["commencer", "يبدأ", "Je commence le devoir."], ["finir", "ينهي", "Je finis mon repas."]]]];
const IT=[["🪵", "خشب", 5], ["🧱", "حجر", 8], ["🌳", "شجرة", 8], ["🏠", "بيت", 30], ["🌾", "مزرعة", 15], ["🌉", "جسر", 20], ["⛲", "نافورة", 30], ["🗼", "برج", 60], ["🏫", "مدرسة", 80], ["🏰", "قلعة", 120], ["🛖", "كوخ", 15], ["🌻", "حديقة", 10], ["🏪", "متجر", 50], ["🏥", "مستشفى", 90], ["🚉", "محطة", 100], ["🎡", "ملاهي", 130], ["⛺", "خيمة", 12], ["⚓", "ميناء", 70], ["🏛️", "متحف", 110], ["🚀", "صاروخ", 250]];
const S=[
["Je construis une maison",["Je","construis","une","maison"],"أبني بيتًا"],
["J'aime mon ami",["J'aime","mon","ami"],"أحب صديقي"],
["Le village est grand",["Le","village","est","grand"],"القرية كبيرة"],
["Je cherche un diamant",["Je","cherche","un","diamant"],"أبحث عن ألماسة"],
["La nuit est dangereuse",["La","nuit","est","dangereuse"],"الليل خطير"],
["Je suis content aujourd'hui",["Je","suis","content","aujourd'hui"],"أنا سعيد اليوم"],
["Mon ami et moi jouons",["Mon","ami","et","moi","jouons"],"صديقي وأنا نلعب"]
];
const P=[
{a:"Bonjour ! Je m'appelle ...",ar:"ابدأ بالتعريف بنفسك",o:["Bonjour ! Je m'appelle Steve.","Bonjour ! Je suis Alex.","Salut ! Je m'appelle Creeper."]},
{a:"Je construis ...",ar:"ماذا تبني؟",o:["Je construis une grande maison.","Je construis un petit château.","Je construis un beau village."]},
{a:"Dans mon village, il y a ...",ar:"ماذا يوجد في قريتك؟",o:["Dans mon village, il y a ma famille.","Dans mon village, il y a mes amis.","Dans mon village, il y a une école."]},
{a:"La nuit ...",ar:"ماذا يحدث في الليل؟",o:["La nuit, je dors dans mon lit.","La nuit, je cherche un trésor.","La nuit, la grotte est dangereuse."]},
{a:"Je suis ...",ar:"كيف تشعر؟",o:["Je suis content.","Je suis triste.","Je suis très content !"]}
];


let prog=0,gems=0,vil=[],sel=0,st={};
try{prog=parseInt(localStorage.getItem('c2_p')||'0')||0;gems=parseInt(localStorage.getItem('c2_g')||'0')||0;vil=JSON.parse(localStorage.getItem('c2_v')||'[]')}catch(e){}
if(!Array.isArray(vil)||vil.length<48)vil=Array(48).fill('');
function save(){try{localStorage.setItem('c2_p',prog);localStorage.setItem('c2_g',gems);localStorage.setItem('c2_v',JSON.stringify(vil))}catch(e){}}
const A=document.getElementById('app');
const sh=a=>[...a].sort(()=>Math.random()-.5);
function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function hud(){return `<div class="top"><span>💎 ${st.xp||0}</span><span>${'❤️'.repeat(Math.max(st.hearts||0,0))}</span></div>`}
function gbar(){return `<div class="top"><span>💎 ${gems}</span><span>🌍 عالمك</span></div>`}
function home(){
const un=IT.slice(0,Math.min(prog,IT.length));if(sel>=un.length)sel=0;
A.innerHTML=gbar()+`<button class="go" style="font-size:22px" onclick="levels()">💎 اربح جواهر (تعلّم الفرنسية)</button>
<div class="card"><div class="small" style="text-align:center">${un.length?'اختر قطعة ثم اضغط على مربع لتبني. كل مستوى تنهيه يفتح قطعة جديدة!':'أنهِ المستوى الأول لتفتح أول قطعة بناء 🪵'}</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">${un.map((x,k)=>`<button style="margin:0;padding:6px;font-size:14px;${k==sel?'background:#2e7d32':''}" onclick="sel=${k};home()">${x[0]}<br>${x[1]}<br>💎${x[2]}</button>`).join('')}
<button style="margin:0;padding:6px;font-size:14px;${sel==-1?'background:#c0392b':''}" onclick="sel=-1;home()">❌<br>هدم</button></div>
<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:2px;margin-top:10px;direction:ltr;background:#6aa84f;padding:4px">${vil.map((c,k)=>`<button style="margin:0;padding:0;height:40px;font-size:22px;background:${c?'#8b5a2b':'#7bc15a'};border:1px solid #373737;box-shadow:none" onclick="pl(${k})">${c}</button>`).join('')}</div>
<div class="msg" id="m"></div><button onclick="grow()">➕ وسّع الأرض (💎 50)</button></div>`}
function pl(k){
if(sel==-1){vil[k]='';save();return home()}
const it=IT[sel];if(!it||sel>=prog){return}
if(gems<it[2]){home();document.getElementById('m').textContent='💎 جواهرك لا تكفي، اضغط «اربح جواهر»';return}
gems-=it[2];vil[k]=it[0];save();home()}
function grow(){if(gems<50){document.getElementById('m').textContent='💎 تحتاج 50 جوهرة للتوسيع';return}gems-=50;vil=vil.concat(Array(32).fill(''));save();home()}
function levels(){
let b=LV.map((l,i)=>{const open=i<=prog;return `<button class="${i<prog?'ok':''}" ${open?'':'disabled style="opacity:.5"'} onclick="learn(${i})">${i<prog?'✅':open?'⛏️':'🔒'} المستوى ${i+1}: ${l[0]} ${IT[i][0]}</button>`}).join('');
const bonus=prog>=10?`<button class="go" onclick="l2()">🔨 مكافأة: ترتيب الجمل</button><button class="go" onclick="l3()">📜 مكافأة: اكتب فقرتك</button>`:'<div class="small">أنهِ 10 مستويات لتفتح مرحلتي الجمل والفقرة 🎁</div>';
A.innerHTML=gbar()+`<div class="card"><h2>📚 المستويات (${prog}/20)</h2><p class="small" style="text-align:center">كل مستوى = 10 كلمات. عند إنهائه تفتح قطعة بناء + 50 💎</p>${b}${bonus}<button onclick="home()">🏠 عودة إلى عالمي</button></div>`}
function learn(i){st={xp:0,hearts:5,lv:i,i:0};const l=LV[i];
A.innerHTML=`<div class="card"><h2>المستوى ${i+1}: ${l[0]}</h2><div class="small" style="text-align:center">اضغط على الكلمة لسماعها. تفتح بعد النجاح: ${IT[i][0]} ${IT[i][1]}</div>
${l[1].map(w=>`<button class="opt" onclick="say('${w[0].replace(/'/g,"\\'")}')">🔊 <b>${w[0]}</b> = ${w[1]}<br><span class="small">${w[2]}</span></button>`).join('')}
<button class="go" onclick="startQ()">ابدأ الاختبار ⚔️</button><button onclick="levels()">رجوع</button></div>`}
function startQ(){st.q=sh(LV[st.lv][1]);st.i=0;st.hearts=5;st.xp=0;q1()}
function q1(){
if(st.hearts<=0)return end(false);
if(st.i>=st.q.length)return end(true);
const w=st.q[st.i];const all=LV.flatMap(l=>l[1]);
const wrong=sh(all.filter(x=>x[1]!=w[1])).slice(0,3);const opts=sh([w,...wrong]);
A.innerHTML=hud()+`<div class="card"><div class="small">كلمة ${st.i+1} من ${st.q.length}</div><div class="big" id="bw">${w[0]} 🔊</div><div class="ex">${w[2]}</div><div class="msg" id="m">ما معنى الكلمة؟</div>
${opts.map((o,k)=>`<button id="b${k}" onclick="a1(${k},${o[0]==w[0]})">${o[1]}</button>`).join('')}</div>`;
document.getElementById('bw').onclick=()=>say(w[0]);say(w[0])}
function a1(k,ok){const b=document.getElementById('b'+k);
if(ok){b.className='ok';st.xp+=10;gems+=10;save();document.getElementById('m').textContent='✅ أحسنت! +10 💎';st.i++;setTimeout(q1,900)}
else{b.className='bad';st.hearts--;document.getElementById('m').textContent='❌ حاول مرة أخرى';if(st.hearts<=0)setTimeout(q1,700)}}
function end(win){
let extra='';
if(win&&prog==st.lv){prog=st.lv+1;gems+=50;extra=`<h2>🎁 فتحت: ${IT[st.lv][0]} ${IT[st.lv][1]} (+50 💎)</h2>`}
save();const nx=st.lv+1;
A.innerHTML=hud()+`<div class="card"><h1>${win?'🎉 أنهيت المستوى '+(st.lv+1):'💀 انتهت القلوب'}</h1><p style="text-align:center">💎 ${st.xp}</p>${extra}
${win&&nx<20?`<button class="go" onclick="learn(${nx})">المستوى التالي ➡️</button>`:''}
${win&&nx>=20?'<h2>🏆 أتقنت 200 كلمة!</h2>':''}
${win?'<button class="go" onclick="home()">🏗️ اذهب لتبني</button>':`<button class="go" onclick="learn(${st.lv})">🔁 راجع وحاول مجددًا</button>`}
<button onclick="levels()">📚 المستويات</button></div>`}
function l2(){st.xp=0;st.lvl=2;st.i=0;st.hearts=5;st.q=sh(S).slice(0,6);st.cur=[];st.xp=0;q2()}
function q2(){
if(st.i>=st.q.length||st.hearts<=0)return bend(st.hearts>0);
const s=st.q[st.i];st.cur=[];st.pool=sh(s[1].map((t,i)=>({t,i})));draw2()}
function draw2(){const s=st.q[st.i];
A.innerHTML=hud()+`<div class="card"><div class="small">جملة ${st.i+1} من ${st.q.length}</div><h2>${s[2]}</h2><div class="msg">رتّب الكلمات لتكوين الجملة بالفرنسية</div>
<div class="slot">${st.cur.map((o,k)=>`<button class="tile" onclick="rm(${k})">${o.t}</button>`).join('')}</div>
<div class="tiles">${st.pool.map((o,k)=>`<button class="tile" onclick="pk(${k})">${o.t}</button>`).join('')}</div>
<div class="msg" id="m"></div><button class="go" onclick="ck2()">✔️ تحقق</button></div>`}
function pk(k){st.cur.push(st.pool.splice(k,1)[0]);draw2()}
function rm(k){st.pool.push(st.cur.splice(k,1)[0]);draw2()}
function ck2(){const s=st.q[st.i];const ans=st.cur.map(o=>o.t).join(' ');const m=document.getElementById('m');
if(ans==s[0]){st.xp+=20;say(s[0]);m.textContent='✅ ممتاز! +20 💎';st.i++;setTimeout(q2,1300)}
else{st.hearts--;m.textContent='❌ ليست صحيحة بعد، أعد الترتيب';if(st.hearts<=0)setTimeout(q2,800)}}
function l3(){st.xp=st.xp||0;st.hearts=st.hearts||5;st.lvl=3;st.i=0;st.pick=[];q3()}
function q3(){
if(st.i>=P.length)return final();
const p=P[st.i];
A.innerHTML=hud()+`<div class="card"><div class="small">جملة ${st.i+1} من ${P.length}</div><h2>${p.ar}</h2><div class="ex">${p.a}</div>
<div class="msg">اختر الجملة التي تعجبك:</div>${p.o.map((o,k)=>`<button class="opt" onclick="c3(${k})">${o}</button>`).join('')}</div>`}
function c3(k){const s=P[st.i].o[k];st.pick.push(s);say(s);st.xp+=15;st.i++;setTimeout(q3,500)}
function final(){const t=st.pick.join(' ');
A.innerHTML=hud()+`<div class="card"><h2>📜 فقرتك الأولى!</h2><div class="ex" style="font-size:20px">${t}</div><button onclick="say('${t.replace(/'/g,"\\'")}')">🔊 استمع</button></div>
<div class="card"><h2>✍️ الآن اكتبها بنفسك</h2><div class="small">انسخ الفقرة بالأعلى، ثم غيّر فيها كلمتين أو أكثر لتصبح عن قريتك أنت. هدفك: 5 جمل على الأقل.</div>
<textarea id="t" placeholder="Écris ici..."></textarea><div class="msg" id="m"></div><button class="go" onclick="chk()">✔️ تحقق من فقرتي</button></div>
<button onclick="home()">🏠 الرئيسية</button>`}
function chk(){const v=document.getElementById('t').value.trim();
const n=(v.match(/[.!?]/g)||[]).length;const known=W.filter(w=>v.toLowerCase().includes(w[0])).length;
const m=document.getElementById('m');
if(n>=5&&known>=3){m.textContent='🏆 رائع! كتبت '+n+' جمل واستخدمت '+known+' كلمات متعلَّمة.';st.xp+=50}
else m.textContent='جمل: '+n+'/5 — كلمات متعلَّمة: '+known+'/3. أكمل!'}

function bend(w){A.innerHTML=hud()+`<div class="card"><h1>${w?'🎉 ممتاز!':'💀 انتهت القلوب'}</h1><button class="go" onclick="${w?'l3()':'l2()'}">${w?'اكتب فقرتك ➡️':'🔁 حاول مجددًا'}</button><button onclick="home()">🏠 الرئيسية</button></div>`}

home();

levels();learn(0);startQ();st.q=LV[0][1];st.i=10;q1();console.log(prog,gems);home();sel=0;pl(3);grow();l2();l3();c3(0);console.log('done')
