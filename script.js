// ==================== DATA ====================
const VOCAB = [
  // A1
  {de:'Hallo',uz:'Salom',type:'undov',level:'A1',ex:'Hallo! Wie geht es dir?'},
  {de:'Tschüss',uz:'Xayr',type:'undov',level:'A1',ex:'Tschüss! Bis morgen!'},
  {de:'danke',uz:'Rahmat',type:'undov',level:'A1',ex:'Vielen Dank!'},
  {de:'bitte',uz:'Iltimos / Marhamat',type:'undov',level:'A1',ex:'Bitte, kommen Sie herein.'},
  {de:'ja',uz:'Ha',type:'undov',level:'A1',ex:'Ja, natürlich!'},
  {de:'nein',uz:"Yo'q",type:'undov',level:'A1',ex:'Nein, danke.'},
  {de:'das Haus',uz:'Uy',type:'ot',level:'A1',ex:'Das Haus ist groß.'},
  {de:'die Schule',uz:'Maktab',type:'ot',level:'A1',ex:'Ich gehe zur Schule.'},
  {de:'der Mann',uz:'Erkak / Er',type:'ot',level:'A1',ex:'Der Mann ist nett.'},
  {de:'die Frau',uz:"Ayol / Xotin",type:'ot',level:'A1',ex:'Die Frau arbeitet hier.'},
  {de:'das Kind',uz:'Bola',type:'ot',level:'A1',ex:'Das Kind spielt.'},
  {de:'groß',uz:'Katta',type:'sifat',level:'A1',ex:'Das Haus ist sehr groß.'},
  {de:'klein',uz:'Kichik',type:'sifat',level:'A1',ex:'Die Katze ist klein.'},
  {de:'gut',uz:'Yaxshi',type:'sifat',level:'A1',ex:'Das ist sehr gut!'},
  {de:'schlecht',uz:'Yomon',type:'sifat',level:'A1',ex:'Das Wetter ist schlecht.'},
  {de:'lernen',uz:"O'rganmoq",type:"fe'l",level:'A1',ex:'Ich lerne Deutsch.'},
  {de:'essen',uz:'Yemoq',type:"fe'l",level:'A1',ex:'Ich esse Brot.'},
  {de:'trinken',uz:'Ichmoq',type:"fe'l",level:'A1',ex:'Sie trinkt Wasser.'},
  {de:'schlafen',uz:'Uxlamoq',type:"fe'l",level:'A1',ex:'Er schläft schon.'},
  {de:'gehen',uz:'Bormoq / Yurmoq',type:"fe'l",level:'A1',ex:'Wir gehen in die Schule.'},
  {de:'das Wasser',uz:'Suv',type:'ot',level:'A1',ex:'Ich trinke Wasser.'},
  {de:'das Brot',uz:'Non',type:'ot',level:'A1',ex:'Das Brot ist frisch.'},
  {de:'die Katze',uz:'Mushuk',type:'ot',level:'A1',ex:'Die Katze schläft.'},
  {de:'der Hund',uz:'It',type:'ot',level:'A1',ex:'Der Hund bellt.'},
  {de:'die Stadt',uz:'Shahar',type:'ot',level:'A1',ex:'Berlin ist eine große Stadt.'},
  // A2
  {de:'arbeiten',uz:'Ishlamoq',type:"fe'l",level:'A2',ex:'Er arbeitet im Büro.'},
  {de:'verstehen',uz:'Tushunmoq',type:"fe'l",level:'A2',ex:'Ich verstehe das nicht.'},
  {de:'kaufen',uz:'Sotib olmoq',type:"fe'l",level:'A2',ex:'Ich kaufe Brot.'},
  {de:'der Bahnhof',uz:"Temir yo'l bekati",type:'ot',level:'A2',ex:'Der Bahnhof ist nah.'},
  {de:'das Büro',uz:'Ofis',type:'ot',level:'A2',ex:'Das Büro ist offen.'},
  {de:'die Arbeit',uz:'Ish',type:'ot',level:'A2',ex:'Die Arbeit macht Spaß.'},
  {de:'müde',uz:'Charchagan',type:'sifat',level:'A2',ex:'Ich bin sehr müde.'},
  {de:'schnell',uz:'Tez',type:'sifat',level:'A2',ex:'Das Auto fährt schnell.'},
  {de:'langsam',uz:'Sekin',type:'sifat',level:'A2',ex:'Bitte sprechen Sie langsam!'},
  {de:'interessant',uz:'Qiziqarli',type:'sifat',level:'A2',ex:'Das Buch ist sehr interessant.'},
  {de:'der Freund',uz:"Do'st (erkak)",type:'ot',level:'A2',ex:'Mein Freund heißt Max.'},
  {de:'die Freundin',uz:"Do'st (ayol)",type:'ot',level:'A2',ex:'Meine Freundin kommt morgen.'},
  {de:'sprechen',uz:"Gapirmoq",type:"fe'l",level:'A2',ex:'Ich spreche Deutsch.'},
  {de:'schreiben',uz:'Yozmoq',type:"fe'l",level:'A2',ex:'Er schreibt einen Brief.'},
  {de:'lesen',uz:"O'qimoq",type:"fe'l",level:'A2',ex:'Sie liest ein Buch.'},
  {de:'der Supermarkt',uz:'Supermarket',type:'ot',level:'A2',ex:'Ich gehe in den Supermarkt.'},
  {de:'die Straße',uz:"Ko'cha",type:'ot',level:'A2',ex:'Die Straße ist lang.'},
  {de:'immer',uz:'Doim',type:'ravish',level:'A2',ex:'Er ist immer pünktlich.'},
  {de:'oft',uz:'Tez-tez',type:'ravish',level:'A2',ex:'Ich esse oft Pizza.'},
  {de:'manchmal',uz:"Ba'zida",type:'ravish',level:'A2',ex:'Manchmal regnet es.'},
  // B1
  {de:'obwohl',uz:"Garchi... bo'lsa ham",type:"bog'lovchi",level:'B1',ex:'Obwohl es kalt ist, gehe ich.'},
  {de:'deswegen',uz:'Shuning uchun',type:"bog'lovchi",level:'B1',ex:'Es regnet, deswegen bleibe ich.'},
  {de:'dennoch',uz:'Shunga qaramay',type:'ravish',level:'B1',ex:'Es ist schwer, dennoch versuche ich.'},
  {de:'die Möglichkeit',uz:'Imkoniyat',type:'ot',level:'B1',ex:'Das ist eine gute Möglichkeit.'},
  {de:'die Erfahrung',uz:'Tajriba',type:'ot',level:'B1',ex:'Ich habe viel Erfahrung.'},
  {de:'vorschlagen',uz:'Taklif qilmoq',type:"fe'l",level:'B1',ex:'Ich schlage vor, dass wir gehen.'},
  {de:'sich erinnern',uz:'Eslamoq',type:"fe'l",level:'B1',ex:'Ich erinnere mich gut.'},
  {de:'überlegen',uz:"O'ylamoq, mulohaza qilmoq",type:"fe'l",level:'B1',ex:'Ich muss das überlegen.'},
  {de:'wahrscheinlich',uz:'Ehtimol',type:'ravish',level:'B1',ex:'Er kommt wahrscheinlich morgen.'},
  {de:'bereits',uz:'Allaqachon',type:'ravish',level:'B1',ex:'Ich habe das bereits gemacht.'},
  // B2
  {de:'das Unternehmen',uz:'Korxona',type:'ot',level:'B2',ex:'Das Unternehmen wächst schnell.'},
  {de:'die Herausforderung',uz:'Muammo / Qiyinchilik',type:'ot',level:'B2',ex:'Das ist eine große Herausforderung.'},
  {de:'gewährleisten',uz:"Ta'minlamoq, kafolatlash",type:"fe'l",level:'B2',ex:'Wir müssen die Qualität gewährleisten.'},
  {de:'berücksichtigen',uz:"Hisobga olmoq",type:"fe'l",level:'B2',ex:'Bitte berücksichtigen Sie das.'},
  {de:'im Hinblick auf',uz:"...nuqtai nazaridan",type:"ibora",level:'B2',ex:'Im Hinblick auf die Kosten ist das besser.'},
];

const GRAMMAR_Q = [
  {q:'Ich ___ Student.',h:"'sein' fe'li",opts:['bin','bist','ist','sind'],a:0,l:'A1',exp:"'ich' bilan 'sein' → bin"},
  {q:'___ ist das?',h:'Kim bu?',opts:['Was','Wie','Wer','Wo'],a:2,l:'A1',exp:"'Wer' — odamlar haqida so'raladi"},
  {q:'Das Buch ___ interessant.',h:"'sein' fe'li",opts:['bin','bist','ist','sind'],a:2,l:'A1',exp:"'das Buch' = es → ist"},
  {q:'Ich ___ jeden Tag Deutsch.',h:"'lernen' fe'li",opts:['lernt','lerne','lernen','lernst'],a:1,l:'A1',exp:"'ich' → -e qo'shimcha: lerne"},
  {q:'___ heißen Sie?',h:"Ism so'rash",opts:['Was','Wie','Wer','Wo'],a:1,l:'A1',exp:"'Wie heißen Sie?' — ismingiz nima?"},
  {q:'Ich komme ___ Uzbekistan.',h:"Qayerdan?",opts:['nach','aus','von','zu'],a:1,l:'A1',exp:"'aus' — mamlakatlar uchun: aus Uzbekistan"},
  {q:'Er ___ im Büro.',h:"'arbeiten' fe'li",opts:['arbeite','arbeitest','arbeitet','arbeiten'],a:2,l:'A2',exp:"'er/sie/es' → -t: arbeitet"},
  {q:'Wir ___ nach Berlin gefahren.',h:'Perfekt zamon',opts:['haben','sein','werden','sind'],a:3,l:'A2',exp:"Harakatlanish fe'llari 'sein' bilan Perfekt"},
  {q:'Ich habe ___ Hunger.',h:'Inkor shakli',opts:['kein','keine','keinen','keinem'],a:2,l:'A2',exp:"'Hunger' erkak ot, Akkusativ → keinen"},
  {q:'Sie wohnt ___ der Schule.',h:"'neben' prepozizyasi",opts:['in','an','bei','neben'],a:3,l:'A2',exp:"'neben' — yonida, Dativ bilan"},
  {q:'___ du gestern ins Kino gegangen?',h:"Perfekt so'roq",opts:['Hast','Bist','Haben','Sein'],a:1,l:'A2',exp:"'gehen' → 'sein' bilan: Bist du... gegangen?"},
  {q:'Das Auto ___ sehr teuer.',h:"'sein' fe'li",opts:['ist','sind','bin','bist'],a:0,l:'A1',exp:"'das Auto' = es → ist"},
  {q:'Obwohl es regnet, ___ ich spazieren.',h:'Subordinate clause',opts:['gehe','gehen','geht','gehst'],a:0,l:'B1',exp:"'ich' + hauptverb am Ende: gehe"},
  {q:'Ich wünschte, er ___ hier.',h:'Konjunktiv II',opts:['ist','sei','wäre','sein'],a:2,l:'B1',exp:"Konjunktiv II: 'wäre' — hayoliy holat"},
  {q:'Das Projekt ___ bearbeitet.',h:'Passiv zamon',opts:['hat','wurde','ist','wird'],a:1,l:'B2',exp:"Passiv Präteritum: wurde + Partizip II"},
  {q:'___ schönes Wetter haben wir!',h:'Hayrat bildirish',opts:['Welche','Welcher','Was für ein','Welches'],a:2,l:'B1',exp:"'Was für ein' — hayrat, 'das Wetter' uchun"},
  {q:'Er behauptet, er ___ die Wahrheit gesagt.',h:'Konjunktiv I',opts:['hat','habe','hatte','hätte'],a:1,l:'B2',exp:"Konjunktiv I: 'habe' — bilvosita nutq"},
  {q:'Ich habe das Buch ___.',h:'Partizip II',opts:['lese','liest','gelesen','lesend'],a:2,l:'A2',exp:"Perfekt: habe + gelesen (lesen → gelesen)"},
  {q:'Er fährt ___ Fahrrad.',h:"'fahren' + vosita",opts:['mit dem','auf dem','mit den','an das'],a:0,l:'A2',exp:"'mit dem Fahrrad' — velosiped bilan"},
  {q:'Wenn ich Zeit ___, käme ich.',h:'Konjunktiv II shart',opts:['hätte','habe','hat','haben'],a:0,l:'B2',exp:"Konjunktiv II: hätte → hayoliy shart"},
];

const LESSONS = [
  {id:'greet',emoji:'👋',name:'Salomlashish',words:['Hallo','Tschüss','danke','bitte','ja','nein'],prog:0},
  {id:'home',emoji:'🏠',name:'Uy va buyumlar',words:['das Haus','die Schule','das Wasser','das Brot','die Stadt'],prog:0},
  {id:'animals',emoji:'🐾',name:'Hayvonlar',words:['die Katze','der Hund'],prog:0},
  {id:'people',emoji:'👨‍👩‍👧',name:'Odamlar',words:['der Mann','die Frau','das Kind','der Freund','die Freundin'],prog:0},
  {id:'adjectives',emoji:'🎨',name:'Sifatlar',words:['groß','klein','gut','schlecht','müde','schnell','langsam','interessant'],prog:0},
  {id:'verbs1',emoji:'⚡',name:"Fe'llar — harakat",words:['lernen','essen','trinken','schlafen','gehen','arbeiten','sprechen','schreiben','lesen','kaufen'],prog:0},
  {id:'workplace',emoji:'💼',name:"Ish joyi",words:['arbeiten','das Büro','die Arbeit','der Bahnhof','der Supermarkt','die Straße'],prog:0},
  {id:'adverbs',emoji:'🕐',name:'Ravishlar',words:['immer','oft','manchmal','bereits','wahrscheinlich'],prog:0},
  {id:'b1conn',emoji:'🔗',name:"B1 Bog'lovchilar",words:['obwohl','deswegen','dennoch'],prog:0},
  {id:'b1vocab',emoji:'📈',name:"B1 Lug'at",words:['die Möglichkeit','die Erfahrung','vorschlagen','sich erinnern','überlegen'],prog:0},
  {id:'b2vocab',emoji:'🏢',name:'B2 Biznes',words:['das Unternehmen','die Herausforderung','gewährleisten','berücksichtigen','im Hinblick auf'],prog:0},
  {id:'numbers',emoji:'🔢',name:'Sonlar (1-10)',words:['eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn'],prog:0},
];

const NUMBERS_VOCAB = [
  {de:'eins',uz:'1 — bir',type:'son',level:'A1',ex:'Ich habe eins.'},
  {de:'zwei',uz:'2 — ikki',type:'son',level:'A1',ex:'Zwei Äpfel.'},
  {de:'drei',uz:'3 — uch',type:'son',level:'A1',ex:'Drei Kinder.'},
  {de:'vier',uz:"4 — to'rt",type:'son',level:'A1',ex:'Vier Jahreszeiten.'},
  {de:'fünf',uz:'5 — besh',type:'son',level:'A1',ex:'Fünf Finger.'},
  {de:'sechs',uz:'6 — olti',type:'son',level:'A1',ex:'Sechs Stunden.'},
  {de:'sieben',uz:'7 — yetti',type:'son',level:'A1',ex:'Sieben Tage.'},
  {de:'acht',uz:'8 — sakkiz',type:'son',level:'A1',ex:'Acht Uhr.'},
  {de:'neun',uz:"9 — to'qqiz",type:'son',level:'A1',ex:'Neun Monate.'},
  {de:'zehn',uz:"10 — o'n",type:'son',level:'A1',ex:'Zehn Euro.'},
];

const ALL_VOCAB = [...VOCAB, ...NUMBERS_VOCAB];

const ALPHABET = [
  {l:'A',s:'[a]',desc:'A harfi — "a" kabi talaffuz qilinadi',words:[{de:'Auto',uz:'Mashina'},{de:'Apfel',uz:'Olma'},{de:'Arbeit',uz:'Ish'}]},
  {l:'B',s:'[be]',desc:'B harfi — "be" kabi',words:[{de:'Buch',uz:'Kitob'},{de:'Brot',uz:'Non'},{de:'Blume',uz:'Gul'}]},
  {l:'C',s:'[tse]',desc:'C harfi — k yoki ts ovozi',words:[{de:'Computer',uz:'Kompyuter'},{de:'Café',uz:'Kafe'}]},
  {l:'D',s:'[de]',desc:'D harfi — "de" kabi',words:[{de:'Deutsch',uz:'Nemis'},{de:'Danke',uz:'Rahmat'},{de:'Dorf',uz:'Qishloq'}]},
  {l:'E',s:'[e]',desc:'E harfi — "e" kabi',words:[{de:'Essen',uz:'Ovqat'},{de:'Eltern',uz:'Ota-ona'},{de:'Erdbeere',uz:'Qulupnay'}]},
  {l:'F',s:'[ef]',desc:'F harfi — "f" ovozi',words:[{de:'Frau',uz:'Ayol'},{de:'Freund',uz:"Do'st"},{de:'Fisch',uz:'Baliq'}]},
  {l:'G',s:'[ge]',desc:'G harfi — "ge" kabi',words:[{de:'Guten Tag',uz:'Xayrli kun'},{de:'Geld',uz:'Pul'},{de:'Groß',uz:'Katta'}]},
  {l:'H',s:'[ha]',desc:'H harfi — "h" ovozi (sokin)',words:[{de:'Hallo',uz:'Salom'},{de:'Haus',uz:'Uy'},{de:'Hund',uz:'It'}]},
  {l:'I',s:'[i]',desc:'I harfi — "i" kabi',words:[{de:'Ich',uz:'Men'},{de:'Insel',uz:'Orol'},{de:'Igel',uz:'Kirpi'}]},
  {l:'J',s:'[yot]',desc:'J harfi — "y" ovozi kabi',words:[{de:'Jahr',uz:'Yil'},{de:'Ja',uz:'Ha'},{de:'Jugend',uz:'Yoshlik'}]},
  {l:'K',s:'[ka]',desc:'K harfi — "k" ovozi',words:[{de:'Kind',uz:'Bola'},{de:'Katze',uz:'Mushuk'},{de:'Kalt',uz:'Sovuq'}]},
  {l:'L',s:'[el]',desc:'L harfi — "l" ovozi',words:[{de:'Lernen',uz:"O'rganmoq"},{de:'Land',uz:'Mamlakat'},{de:'Licht',uz:"Yorug'lik"}]},
  {l:'M',s:'[em]',desc:'M harfi — "m" ovozi',words:[{de:'Mann',uz:'Erkak'},{de:'Milch',uz:'Sut'},{de:'Morgen',uz:'Ertalab'}]},
  {l:'N',s:'[en]',desc:'N harfi — "n" ovozi',words:[{de:'Nein',uz:"Yo'q"},{de:'Name',uz:'Ism'},{de:'Nacht',uz:'Kecha'}]},
  {l:'O',s:'[o]',desc:'O harfi — "o" kabi',words:[{de:'Ober',uz:'Ofitsiant'},{de:'Ort',uz:'Joy'},{de:'Ohr',uz:'Quloq'}]},
  {l:'P',s:'[pe]',desc:'P harfi — "p" ovozi',words:[{de:'Park',uz:'Park'},{de:'Post',uz:'Pochta'},{de:'Platz',uz:'Maydon'}]},
  {l:'Q',s:'[ku]',desc:'Q harfi — doim kv bilan',words:[{de:'Qualität',uz:'Sifat'},{de:'Quelle',uz:'Manba'}]},
  {l:'R',s:'[er]',desc:"R harfi — tomog'dan (uvular r)",words:[{de:'Rot',uz:'Qizil'},{de:'Regen',uz:"Yomg'ir"},{de:'Reise',uz:'Sayohat'}]},
  {l:'S',s:'[es]',desc:'S harfi — z yoki s ovozi',words:[{de:'Schule',uz:'Maktab'},{de:'Sommer',uz:'Yoz'},{de:'Stadt',uz:'Shahar'}]},
  {l:'T',s:'[te]',desc:'T harfi — "t" ovozi',words:[{de:'Tag',uz:'Kun'},{de:'Tisch',uz:'Stol'},{de:'Tür',uz:'Eshik'}]},
  {l:'U',s:'[u]',desc:'U harfi — "u" kabi',words:[{de:'Uhr',uz:'Soat'},{de:'Und',uz:'Va'},{de:'Urlaub',uz:"Ta'til"}]},
  {l:'V',s:'[fau]',desc:'V harfi — f ovozi kabi',words:[{de:'Vater',uz:'Ota'},{de:'Viel',uz:"Ko'p"},{de:'Vogel',uz:'Qush'}]},
  {l:'W',s:'[ve]',desc:'W harfi — v ovozi kabi',words:[{de:'Wasser',uz:'Suv'},{de:'Welt',uz:'Dunyo'},{de:'Winter',uz:'Qish'}]},
  {l:'X',s:'[iks]',desc:'X harfi — ks ovozi',words:[{de:'Xylophon',uz:'Ksilofon'}]},
  {l:'Y',s:'[ypsilon]',desc:'Y harfi — ü yoki y',words:[{de:'Yoga',uz:'Yoga'},{de:'Yacht',uz:'Yaxta'}]},
  {l:'Z',s:'[tset]',desc:'Z harfi — ts ovozi',words:[{de:'Zeit',uz:'Vaqt'},{de:'Zahl',uz:'Raqam'},{de:'Zug',uz:'Poezd'}]},
];

const UMLAUTS = [
  {l:'Ä',s:'[ɛ]',desc:"A umlaut — e ga yaqin ovoz",words:[{de:'Äpfel',uz:"Olma (ko'pligi)"},{de:'Ärger',uz:"G'azab"},{de:'Ärzte',uz:'Shifokorlar'}]},
  {l:'Ö',s:'[ø]',desc:'O umlaut — eu bilan aytiladi',words:[{de:'Öl',uz:'Moy'},{de:'Öffnen',uz:'Ochmoq'},{de:'Österreich',uz:'Avstriya'}]},
  {l:'Ü',s:'[y]',desc:'U umlaut — u+i aralash',words:[{de:'Über',uz:'Ustida'},{de:'Tür',uz:'Eshik'},{de:'Müde',uz:'Charchagan'}]},
  {l:'ß',s:'[ss]',desc:'Eszett — ikki ss kabi',words:[{de:'Straße',uz:"Ko'cha"},{de:'Groß',uz:'Katta'},{de:'Weiß',uz:'Oq'}]},
];

const SCRAMBLE_WORDS = [
  {de:'Hund',uz:'it'},{de:'Katze',uz:'mushuk'},{de:'Buch',uz:'kitob'},
  {de:'Haus',uz:'uy'},{de:'Schule',uz:'maktab'},{de:'Wasser',uz:'suv'},
  {de:'Brot',uz:'non'},{de:'Stadt',uz:'shahar'},{de:'Kind',uz:'bola'},
  {de:'Frau',uz:'ayol'},{de:'Mann',uz:'erkak'},{de:'Auto',uz:'mashina'},
  {de:'Tisch',uz:'stol'},{de:'Licht',uz:"yorug'lik"},{de:'Zeit',uz:'vaqt'},
];

const FILL_DATA = [
  {s:'Ich ___ jeden Morgen Kaffee.',b:'trinke',l:'A1',h:'trinken — ichmoq (ich)'},
  {s:'Das Wetter ___ heute schön.',b:'ist',l:'A1',h:'sein (es/das)'},
  {s:'Wir ___ morgen nach Berlin.',b:'fahren',l:'A2',h:'fahren — bormoq'},
  {s:'Er hat das Buch ___ gelesen.',b:'schon',l:'A2',h:'allaqachon'},
  {s:'Obwohl es regnet, ___ ich spazieren.',b:'gehe',l:'B1',h:'gehen → gehe (ich)'},
  {s:'Sie ___ gestern sehr müde gewesen.',b:'war',l:'A2',h:"sein Präteritum (sie sing.)"},
  {s:'Ich ___ gerne mehr schlafen.',b:'würde',l:'B1',h:'Konjunktiv II'},
  {s:'Das Buch ___ von Goethe geschrieben.',b:'wurde',l:'B2',h:'Passiv Präteritum'},
  {s:'___ lernst du Deutsch?',b:'Warum',l:'A1',h:'Nima uchun?'},
  {s:'Ich ___ seit drei Jahren Deutsch.',b:'lerne',l:'A2',h:'lernen → lerne (ich)'},
  {s:'Könnten Sie mir ___ helfen?',b:'bitte',l:'A2',h:'iltimos'},
  {s:'Er ___ immer pünktlich.',b:'ist',l:'A1',h:"sein (er)"},
];

const MATCH_PAIRS = [
  {de:'Hund',uz:'It'},{de:'Katze',uz:'Mushuk'},{de:'Buch',uz:'Kitob'},
  {de:'Haus',uz:'Uy'},{de:'Wasser',uz:'Suv'},{de:'Brot',uz:'Non'},
  {de:'Auto',uz:'Mashina'},{de:'Schule',uz:'Maktab'},
];

const ACHIEVEMENTS = [
  {id:'first_flash',icon:'🃏',name:'Birinchi karta',desc:"1 ta flashcard o'rganding",req:d=>d.totalWords>=1},
  {id:'ten_words',icon:'📚',name:"10 ta so'z",desc:"10 ta so'z o'rganding",req:d=>d.totalWords>=10},
  {id:'fifty_words',icon:'🌟',name:"50 ta so'z",desc:"50 ta so'z o'rganding",req:d=>d.totalWords>=50},
  {id:'first_quiz',icon:'📝',name:'Birinchi test',desc:'1 ta grammatika savolini javob berdingiz',req:d=>d.gramAnswered>=1},
  {id:'perfect_quiz',icon:'🏆',name:'Mukammal test',desc:'Grammatikada 100% ball',req:d=>d.gramPct>=100},
  {id:'streak3',icon:'🔥',name:'3 kunlik streak',desc:"3 kun ketma-ket o'rganding",req:d=>d.streak>=3},
  {id:'streak7',icon:'⚡',name:'Haftalik streak',desc:"7 kun ketma-ket o'rganding",req:d=>d.streak>=7},
  {id:'first_game',icon:'🎮',name:"Birinchi o'yin",desc:"Birinchi o'yinni o'ynading",req:d=>d.gameScore>=1},
  {id:'game100',icon:'🎯',name:'100 ball',desc:"O'yinda 100 ball to'pladingiz",req:d=>d.gameScore>=100},
  {id:'all_lessons',icon:'🎓',name:'Barcha darslar',desc:'Barcha darslarni tugatdingiz',req:d=>d.lessonsCompleted>=LESSONS.length},
];

// ==================== STATE ====================
let S = {
  name:"O'quvchi", xp:0, streak:0, lastDate:'', totalWords:0, todayWords:0,
  gramCorrect:0, gramAnswered:0, gramPct:0,
  gameScore:0, lessonsCompleted:0,
  weekActivity:[0,0,0,0,0,0,0],
  levelProg:{A1:0,A2:0,B1:0,B2:0},
  settings:{showLevel:true,showEx:true,goal:10},
  achievements:[],
  flashKnown:0, flashUnknown:0,
};

function loadS() {
  try { const d=localStorage.getItem('dw2'); if(d) S={...S,...JSON.parse(d)}; } catch(e) {}
}
function saveS() {
  try { localStorage.setItem('dw2',JSON.stringify(S)); } catch(e) {}
}
function addXP(n) {
  S.xp+=n; checkStreak(); saveS(); updateSidebar();
}
function checkStreak() {
  const t=new Date().toDateString();
  if(S.lastDate!==t){
    if(S.lastDate===new Date(Date.now()-86400000).toDateString()||!S.lastDate) S.streak++;
    else if(S.lastDate!==t) S.streak=1;
    S.lastDate=t; saveS();
  }
}

// ==================== NAV ====================
function nav(id, el) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  el.classList.add('active');
  if(id==='dashboard') refreshDashboard();
  if(id==='grammar' && gramQ===0) loadQ();
  if(id==='games') { initMatch(); initFill(); initScramble(); }
  if(id==='dictionary') renderDict();
  if(id==='alphabet') renderAlpha();
  if(id==='settings') loadSettings();
}

function updateSidebar() {
  const lvls=['A1','A2','B1','B2','C1'];
  const xpPerLvl=500;
  const lvlIdx=Math.min(Math.floor(S.xp/xpPerLvl),4);
  const lvlXP=S.xp%xpPerLvl;
  document.getElementById('lvlLabel').textContent=lvls[lvlIdx]+' daraja';
  document.getElementById('xpVal').textContent=S.xp+' XP';
  document.getElementById('xpFill').style.width=(lvlXP/xpPerLvl*100)+'%';
  document.getElementById('streakNum').textContent=S.streak;
}

// ==================== TOAST ====================
function toast(msg, type='info') {
  const el=document.createElement('div');
  el.className='toast '+type;
  el.textContent=msg;
  document.body.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .3s'; setTimeout(()=>el.remove(),350); },2200);
}

// ==================== DASHBOARD ====================
function refreshDashboard() {
  document.getElementById('welcomeTitle').textContent='Salom, '+S.name+'! 👋';
  document.getElementById('wName').textContent=S.name;
  document.getElementById('wStreak').textContent=S.streak;
  document.getElementById('wXP').textContent=S.xp;
  document.getElementById('wWords').textContent=S.totalWords;
  document.getElementById('wGram').textContent=S.gramPct;
  document.getElementById('dWords').textContent=S.totalWords;
  document.getElementById('dGram').textContent=S.gramPct+'%';
  document.getElementById('dGame').textContent=S.gameScore;
  const lvls=['A1','A2','B1','B2','C1'];
  document.getElementById('dLevel').textContent=lvls[Math.min(Math.floor(S.xp/500),4)];
  document.getElementById('dToday').textContent=S.todayWords;
  ['A1','A2','B1','B2'].forEach(l=>{
    const total=VOCAB.filter(v=>v.level===l).length;
    const pct=total>0?Math.min(100,Math.round((S.levelProg[l]||0)/total*100)):0;
    const key=l.toLowerCase();
    document.getElementById('p'+key).textContent=pct+'%';
    document.getElementById('fp'+key).style.width=pct+'%';
  });
  renderWeekChart();
  renderAchievements();
}

function renderWeekChart() {
  const days=['Du','Se','Ch','Pa','Ju','Sh','Ya'];
  const todayIdx=(new Date().getDay()+6)%7;
  const chart=document.getElementById('weekChart');
  chart.innerHTML='';
  const mx=Math.max(...S.weekActivity,1);
  S.weekActivity.forEach((v,i)=>{
    const div=document.createElement('div');
    div.className='bar-wrap';
    const h=Math.round(v/mx*95);
    div.innerHTML=`<div class="bar-col${i===todayIdx?' today':''}" style="height:${h}%"></div><div class="bar-day">${days[i]}</div>`;
    chart.appendChild(div);
  });
}

function renderAchievements() {
  const grid=document.getElementById('achGrid');
  grid.innerHTML='';
  ACHIEVEMENTS.forEach(ach=>{
    const unlocked=ach.req(S);
    if(unlocked&&!S.achievements.includes(ach.id)){ S.achievements.push(ach.id); saveS(); }
    const div=document.createElement('div');
    div.className='ach-card '+(unlocked?'unlocked':'locked');
    div.innerHTML=`<div class="ach-icon">${ach.icon}</div><div><div class="ach-name">${ach.name}</div><div class="ach-desc">${ach.desc}</div></div>`;
    grid.appendChild(div);
  });
}

// ==================== LESSONS ====================
let activeLessonId=null;

function renderLessons() {
  const grid=document.getElementById('lessonGrid');
  grid.innerHTML='';
  LESSONS.forEach(ls=>{
    const words=ls.words.map(w=>ALL_VOCAB.find(v=>v.de===w)).filter(Boolean);
    const prog=Math.min(100,Math.round((S.levelProg['ls_'+ls.id]||0)/Math.max(words.length,1)*100));
    const done=prog>=100;
    const div=document.createElement('div');
    div.className='lesson-card'+(done?' done':'');
    div.innerHTML=`<div class="lesson-emoji">${ls.emoji}</div><div class="lesson-name">${ls.name}</div><div class="lesson-count">${words.length} ta so'z</div><div class="lesson-prog"><div class="lesson-fill" style="width:${prog}%"></div></div>`;
    div.onclick=()=>openLesson(ls.id);
    grid.appendChild(div);
  });
}

function openLesson(id) {
  activeLessonId=id;
  const ls=LESSONS.find(l=>l.id===id);
  const words=ls.words.map(w=>ALL_VOCAB.find(v=>v.de===w)).filter(Boolean);
  document.getElementById('modalTitle').textContent=ls.emoji+' '+ls.name;
  const list=document.getElementById('modalVocab');
  list.innerHTML=words.map(w=>`<div class="vocab-item"><div><span class="vocab-de">${w.de}</span></div><div class="vocab-right"><div class="vocab-uz">${w.uz}</div><div class="vocab-type">${w.type} · ${w.level}</div></div></div>`).join('');
  document.getElementById('lessonModal').style.display='flex';
}

function closeLessonModal() {
  document.getElementById('lessonModal').style.display='none';
}

function learnLesson() {
  const ls=LESSONS.find(l=>l.id===activeLessonId);
  const words=ls.words.map(w=>ALL_VOCAB.find(v=>v.de===w)).filter(Boolean);
  S.levelProg['ls_'+ls.id]=words.length;
  words.forEach(w=>{ if(w.level&&S.levelProg[w.level]!==undefined) S.levelProg[w.level]=(S.levelProg[w.level]||0)+1; });
  S.totalWords+=Math.floor(words.length*0.5);
  S.todayWords+=Math.floor(words.length*0.5);
  const day=(new Date().getDay()+6)%7;
  S.weekActivity[day]=(S.weekActivity[day]||0)+words.length;
  addXP(words.length*5);
  toast("✓ Dars o'rganildi! +"+(words.length*5)+' XP','success');
  closeLessonModal();
  renderLessons();
  saveS();
}

function practiceLesson() {
  closeLessonModal();
  const ls=LESSONS.find(l=>l.id===activeLessonId);
  const words=ls.words.map(w=>ALL_VOCAB.find(v=>v.de===w)).filter(Boolean);
  filteredCards=[...words]; curFlash=0; flashKnown=0; flashUnknown=0;
  nav('flashcards', document.querySelector('.nav-item:nth-child(3)'));
  updateFlashCard();
}

// ==================== FLASHCARDS ====================
let filteredCards=[...ALL_VOCAB], curFlash=0, flashKnown=0, flashUnknown=0, isFlipped=false;

function flvl(level, btn) {
  document.querySelectorAll('.lvl-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  filteredCards=level==='all'?[...ALL_VOCAB]:ALL_VOCAB.filter(c=>c.level===level);
  curFlash=0; flashKnown=0; flashUnknown=0;
  updateFlashCard();
}

function updateFlashCard() {
  if(!filteredCards.length) return;
  const c=filteredCards[curFlash];
  isFlipped=false;
  document.getElementById('fCard').classList.remove('flipped');
  document.getElementById('fLvl').textContent=c.level;
  document.getElementById('fLvl2').textContent=c.level;
  document.getElementById('fWord').textContent=c.de;
  document.getElementById('fPos').textContent=c.type;
  document.getElementById('fTransl').textContent=c.uz;
  document.getElementById('fEx').textContent=S.settings.showEx?c.ex:'—';
  const tot=filteredCards.length;
  const pct=Math.round(curFlash/tot*100);
  document.getElementById('fpFill').style.width=pct+'%';
  document.getElementById('fCtr').textContent=(curFlash+1)+' / '+tot;
  document.getElementById('fTotal').textContent=tot;
  document.getElementById('fKnown').textContent=flashKnown;
  document.getElementById('fUnknown').textContent=flashUnknown;
}

function flipFlash() {
  isFlipped=!isFlipped;
  document.getElementById('fCard').classList.toggle('flipped',isFlipped);
}

function markFlash(known) {
  const c=filteredCards[curFlash];
  if(known){
    flashKnown++; S.totalWords++; S.todayWords++;
    if(c.level) S.levelProg[c.level]=(S.levelProg[c.level]||0)+1;
    const day=(new Date().getDay()+6)%7;
    S.weekActivity[day]=(S.weekActivity[day]||0)+1;
    addXP(3);
  } else { flashUnknown++; }
  curFlash=(curFlash+1)%filteredCards.length;
  updateFlashCard();
  saveS();
}

function shuffleFlash() {
  filteredCards.sort(()=>Math.random()-.5);
  curFlash=0; updateFlashCard();
  toast('Kartalar aralashtirildi 🔀','info');
}

// ==================== GRAMMAR ====================
let gramQ=0, gramCorrect=0, gramAnswered=0, gramHist=[];

function loadQ() {
  if(gramQ>=GRAMMAR_Q.length){ showGramResult(); return; }
  const q=GRAMMAR_Q[gramQ];
  const tags={'A1':'tag-a1','A2':'tag-a2','B1':'tag-b1','B2':'tag-b2'};
  document.getElementById('qLvl').textContent=q.l;
  document.getElementById('qLvl').className='tag '+(tags[q.l]||'tag-a1');
  document.getElementById('qNum').textContent=(gramQ+1)+' / '+GRAMMAR_Q.length;
  document.getElementById('qPF').style.width=((gramQ+1)/GRAMMAR_Q.length*100)+'%';
  document.getElementById('qQ').textContent=q.q;
  document.getElementById('qH').textContent=q.h;
  document.getElementById('qFB').className='feedback';
  document.getElementById('qNext').className='next-btn';
  const opts=document.getElementById('qOpts');
  opts.innerHTML='';
  q.opts.forEach((o,i)=>{
    const btn=document.createElement('button');
    btn.className='option'; btn.textContent=o;
    btn.onclick=()=>checkGram(i,q);
    opts.appendChild(btn);
  });
}

function checkGram(idx, q) {
  document.querySelectorAll('.option').forEach(o=>o.classList.add('dis'));
  const btns=document.querySelectorAll('.option');
  const correct=idx===q.a;
  btns[idx].classList.add(correct?'cor':'wrg');
  if(!correct) btns[q.a].classList.add('cor');
  const fb=document.getElementById('qFB');
  fb.textContent=(correct?"✓ To'g'ri! ":"✗ Noto'g'ri. ")+q.exp;
  fb.className='feedback '+(correct?'cor':'wrg');
  gramAnswered++; if(correct) gramCorrect++;
  S.gramAnswered++; if(correct) S.gramCorrect++;
  S.gramPct=S.gramAnswered>0?Math.round(S.gramCorrect/S.gramAnswered*100):0;
  if(correct) addXP(5);
  document.getElementById('gCor').textContent=gramCorrect;
  document.getElementById('gDen').textContent='/ '+gramAnswered;
  document.getElementById('gPct').textContent=Math.round(gramCorrect/gramAnswered*100)+'%';
  gramHist.push({q:q.q,c:correct});
  updateGramHist();
  document.getElementById('qNext').className='next-btn show';
  saveS();
}

function updateGramHist() {
  const list=document.getElementById('qHist');
  list.innerHTML=gramHist.slice(-7).reverse().map(h=>`<div class="hist-item"><div class="hist-dot ${h.c?'c':'w'}"></div><div class="hist-q">${h.q}</div></div>`).join('');
}

function nextQ() { gramQ++; loadQ(); }

function showGramResult() {
  const pct=gramAnswered>0?Math.round(gramCorrect/gramAnswered*100):0;
  const emoji=pct>=90?'🏆':pct>=70?'👍':'📚';
  document.getElementById('quizBox').innerHTML=`
    <div style="text-align:center;padding:40px 0">
      <div style="font-size:64px;margin-bottom:16px">${emoji}</div>
      <div style="font-family:'Syne',sans-serif;font-size:56px;font-weight:800;color:var(--gold)">${pct}%</div>
      <div style="font-size:16px;color:var(--text2);margin:8px 0 24px">${gramCorrect} / ${GRAMMAR_Q.length} to'g'ri javob</div>
      <div style="font-size:14px;color:var(--text3);margin-bottom:28px">${pct>=90?"Ajoyib! Siz grammatikani yaxshi bilasiz!":pct>=70?"Yaxshi natija! Mashq davom eting.":"Ba'zi mavzular ustida ko'proq ishlang."}</div>
      <button onclick="restartGram()" class="btn btn-gold" style="font-size:15px;padding:12px 32px">🔄 Qayta boshlash</button>
    </div>`;
}

function restartGram() {
  gramQ=0; gramCorrect=0; gramAnswered=0; gramHist=[];
  document.getElementById('gCor').textContent='0';
  document.getElementById('gDen').textContent='/ 0';
  document.getElementById('gPct').textContent='0%';
  document.getElementById('qHist').innerHTML='';
  document.getElementById('quizBox').innerHTML=`
    <div class="quiz-top"><span class="tag tag-a1" id="qLvl">A1</span><span class="quiz-num" id="qNum">1 / ${GRAMMAR_Q.length}</span></div>
    <div class="q-progress"><div class="q-prog-fill" id="qPF" style="width:5%"></div></div>
    <div class="q-question" id="qQ"></div>
    <div class="q-hint" id="qH"></div>
    <div class="options" id="qOpts"></div>
    <div class="feedback" id="qFB"></div>
    <button class="next-btn" id="qNext" onclick="nextQ()">Keyingi →</button>`;
  loadQ();
}

// ==================== MATCH GAME ====================
let mSel=[], mMatched=0, mScore=0, mTries=0;

function initMatch() {
  mSel=[]; mMatched=0; mScore=0; mTries=0;
  document.getElementById('mScore').textContent='0';
  document.getElementById('mPairs').textContent='0/8';
  document.getElementById('mTries').textContent='0';
  const grid=document.getElementById('matchGrid');
  grid.innerHTML='';
  const items=[];
  MATCH_PAIRS.forEach((p,i)=>{
    items.push({id:i,text:p.de,pair:i,lang:'de'});
    items.push({id:i+8,text:p.uz,pair:i,lang:'uz'});
  });
  items.sort(()=>Math.random()-.5);
  items.forEach(item=>{
    const el=document.createElement('div');
    el.className='mc'; el.textContent=item.text;
    el.dataset.pair=item.pair; el.dataset.id=item.id;
    el.onclick=()=>selectMC(el);
    grid.appendChild(el);
  });
}

function selectMC(el) {
  if(el.classList.contains('mat')||el.classList.contains('sel')) return;
  el.classList.add('sel'); mSel.push(el);
  if(mSel.length===2){
    mTries++;
    document.getElementById('mTries').textContent=mTries;
    const [a,b]=mSel;
    if(a.dataset.pair===b.dataset.pair&&a.dataset.id!==b.dataset.id){
      a.classList.remove('sel'); b.classList.remove('sel');
      a.classList.add('mat'); b.classList.add('mat');
      mMatched++; mScore+=50;
      document.getElementById('mScore').textContent=mScore;
      document.getElementById('mPairs').textContent=mMatched+'/8';
      if(mMatched===8){ S.gameScore=Math.max(S.gameScore,mScore); addXP(20); toast('🎉 Barcha juftlar topildi! +20 XP','success'); saveS(); }
    } else {
      a.classList.add('wrng'); b.classList.add('wrng');
      setTimeout(()=>{ a.classList.remove('sel','wrng'); b.classList.remove('sel','wrng'); },650);
    }
    mSel=[];
  }
}

// ==================== FILL GAME ====================
let fiIdx=0, fiScore=0;
const shuffledFill=[...FILL_DATA].sort(()=>Math.random()-.5);

function initFill() { fiIdx=0; fiScore=0; shuffledFill.sort(()=>Math.random()-.5); loadFill(); }

function loadFill() {
  const d=shuffledFill[fiIdx%shuffledFill.length];
  document.getElementById('fiLvl').textContent=d.l;
  document.getElementById('fiNum').textContent=(fiIdx+1)+'/'+FILL_DATA.length;
  document.getElementById('fiScore').textContent=fiScore;
  const parts=d.s.split('___');
  document.getElementById('fiSent').innerHTML=(parts[0]||'')+'<span class="fill-blank">___</span>'+(parts[1]||'');
  document.getElementById('fiInp').value='';
  document.getElementById('fiInp').className='fill-inp';
  document.getElementById('fiFB').className='fill-fb';
  document.getElementById('fiNextBtn').style.display='none';
}

function checkFill() {
  const val=document.getElementById('fiInp').value.trim().toLowerCase();
  const d=shuffledFill[fiIdx%shuffledFill.length];
  const correct=val===d.b.toLowerCase();
  document.getElementById('fiInp').className='fill-inp '+(correct?'c':'w');
  const fb=document.getElementById('fiFB');
  if(correct){
    fiScore+=10; document.getElementById('fiScore').textContent=fiScore;
    fb.textContent="✓ To'g'ri! "+d.h; fb.className='fill-fb show c'; addXP(5);
  } else {
    fb.innerHTML="✗ Noto'g'ri. To'g'ri javob: <strong>"+d.b+'</strong> — '+d.h;
    fb.className='fill-fb show w';
  }
  document.getElementById('fiNextBtn').style.display='block';
  S.gameScore=Math.max(S.gameScore,fiScore); saveS();
}

function nextFill() { fiIdx++; loadFill(); }

// ==================== SCRAMBLE GAME ====================
let scIdx=0, scScore=0, scCurrent=null, scChosen=[];
const scShuffled=[...SCRAMBLE_WORDS];

function initScramble() {
  scIdx=0; scScore=0;
  scShuffled.sort(()=>Math.random()-.5);
  loadScramble();
}

function loadScramble() {
  scCurrent=scShuffled[scIdx%scShuffled.length];
  scChosen=[];
  document.getElementById('scScore').textContent=scScore;
  document.getElementById('scNum').textContent=(scIdx+1)+'/'+SCRAMBLE_WORDS.length;
  document.getElementById('scHint').textContent=scCurrent.uz+" → nemischa?";
  document.getElementById('scFB').className='fill-fb';
  document.getElementById('scNextBtn').style.display='none';
  renderScramble();
}

function renderScramble() {
  const letters=scCurrent.de.toUpperCase().split('').sort(()=>Math.random()-.5);
  const letEl=document.getElementById('scLetters');
  const ansEl=document.getElementById('scAnswer');
  letEl.innerHTML=''; ansEl.innerHTML='';
  letters.forEach((l,i)=>{
    const el=document.createElement('div');
    el.className='scram-letter'+(scChosen.includes(i)?' used':'');
    el.textContent=l; el.dataset.idx=i; el.dataset.char=l;
    el.onclick=()=>pickLetter(i,l,el);
    letEl.appendChild(el);
  });
  scChosen.forEach((idx,pos)=>{
    const char=letters[idx];
    const el=document.createElement('div');
    el.className='scram-slot'; el.textContent=char; el.dataset.pos=pos;
    el.onclick=()=>removeLetter(pos);
    ansEl.appendChild(el);
  });
  letEl.dataset.letters=JSON.stringify(letters);
}

function pickLetter(idx, char, el) {
  if(el.classList.contains('used')) return;
  scChosen.push(idx); renderScramble();
}

function removeLetter(pos) {
  scChosen.splice(pos,1); renderScramble();
}

function clearScramble() { scChosen=[]; renderScramble(); }

function checkScramble() {
  const letters=JSON.parse(document.getElementById('scLetters').dataset.letters||'[]');
  const answer=scChosen.map(i=>letters[i]).join('');
  const correct=answer.toUpperCase()===scCurrent.de.toUpperCase();
  const fb=document.getElementById('scFB');
  if(correct){
    scScore+=15; document.getElementById('scScore').textContent=scScore;
    fb.textContent="✓ To'g'ri! "+scCurrent.de+' = '+scCurrent.uz;
    fb.className='fill-fb show c'; addXP(8);
  } else {
    fb.innerHTML="✗ Noto'g'ri. To'g'ri: <strong>"+scCurrent.de+'</strong>';
    fb.className='fill-fb show w';
  }
  document.getElementById('scNextBtn').style.display='block';
  S.gameScore=Math.max(S.gameScore,scScore); saveS();
}

function hintScramble() {
  const letters=JSON.parse(document.getElementById('scLetters').dataset.letters||'[]');
  const target=scCurrent.de.toUpperCase();
  const already=scChosen.length;
  if(already>=target.length) return;
  const nextChar=target[already];
  const available=letters.map((l,i)=>({l,i})).filter(x=>!scChosen.includes(x.i)&&x.l===nextChar);
  if(available.length>0){ scChosen.push(available[0].i); renderScramble(); }
}

function nextScramble() { scIdx++; loadScramble(); }

function switchGame(game, btn) {
  document.querySelectorAll('.gtab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('gMatch').style.display=game==='match'?'block':'none';
  document.getElementById('gFill').style.display=game==='fill'?'block':'none';
  document.getElementById('gScramble').style.display=game==='scramble'?'block':'none';
}

// ==================== DICTIONARY ====================
let dictFilter='all', dictSearchVal='';

function renderDict() {
  let data=ALL_VOCAB;
  if(dictSearchVal) data=data.filter(v=>v.de.toLowerCase().includes(dictSearchVal.toLowerCase())||v.uz.toLowerCase().includes(dictSearchVal.toLowerCase()));
  if(dictFilter!=='all'){
    if(['A1','A2','B1','B2'].includes(dictFilter)) data=data.filter(v=>v.level===dictFilter);
    else data=data.filter(v=>v.type===dictFilter);
  }
  const tbody=document.getElementById('dictBody');
  const noRes=document.getElementById('noResults');
  if(!data.length){ tbody.innerHTML=''; noRes.style.display='block'; return; }
  noRes.style.display='none';
  const tagCls={'A1':'tag-a1','A2':'tag-a2','B1':'tag-b1','B2':'tag-b2'};
  tbody.innerHTML=data.map(w=>`<tr><td><span class="dict-de">${w.de}</span></td><td><span class="dict-uz">${w.uz}</span></td><td><span style="font-size:12px;color:var(--text3)">${w.type}</span></td><td><span class="tag ${tagCls[w.level]||''}">${w.level}</span></td><td><span class="dict-ex">${w.ex||''}</span></td></tr>`).join('');
}

function searchDict() { dictSearchVal=document.getElementById('dictSearch').value; renderDict(); }

function dfilt(f, btn) {
  dictFilter=f;
  document.querySelectorAll('.df-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderDict();
}

// ==================== ALPHABET ====================
function renderAlpha() {
  const grid=document.getElementById('alphaGrid');
  grid.innerHTML='';
  ALPHABET.forEach(a=>{
    const el=document.createElement('div');
    el.className='alpha-card';
    el.innerHTML=`<div class="alpha-letter">${a.l}</div><div class="alpha-sound">${a.s}</div>`;
    el.onclick=()=>showAlphaDetail(a,el);
    grid.appendChild(el);
  });
  const ug=document.getElementById('umlautGrid');
  ug.innerHTML='';
  UMLAUTS.forEach(u=>{
    const el=document.createElement('div');
    el.className='card-sm';
    el.innerHTML=`<div style="font-family:'Syne',sans-serif;font-size:36px;font-weight:700;color:var(--gold);margin-bottom:8px">${u.l}</div><div style="font-size:13px;color:var(--text3);margin-bottom:4px">${u.s}</div><div style="font-size:13px;color:var(--text2)">${u.desc}</div>`;
    ug.appendChild(el);
  });
}

function showAlphaDetail(a, btn) {
  document.querySelectorAll('.alpha-card').forEach(c=>c.classList.remove('sel'));
  btn.classList.add('sel');
  const det=document.getElementById('alphaDetail');
  det.innerHTML=`<div style="overflow:hidden"><div class="alpha-big">${a.l}</div><div class="alpha-info"><h3>${a.l} harfi — ${a.s}</h3><p style="font-size:14px;color:var(--text2);margin-top:6px">${a.desc}</p></div></div><div class="alpha-examples">${a.words.map(w=>`<div class="alpha-ex-item"><span class="alpha-ex-de">${w.de}</span><span class="alpha-ex-uz">${w.uz}</span></div>`).join('')}</div>`;
  det.className='alpha-detail show';
  det.scrollIntoView({behavior:'smooth',block:'nearest'});
}

// ==================== SETTINGS ====================
function loadSettings() {
  document.getElementById('nameInput').value=S.name;
  document.getElementById('goalSelect').value=S.settings.goal;
  document.getElementById('togLevel').className='toggle '+(S.settings.showLevel?'on':'');
  document.getElementById('togEx').className='toggle '+(S.settings.showEx?'on':'');
}

function saveName() { S.name=document.getElementById('nameInput').value||"O'quvchi"; saveS(); }
function saveGoal() { S.settings.goal=parseInt(document.getElementById('goalSelect').value); saveS(); }

function toggleSetting(key, el) {
  S.settings[key]=!S.settings[key];
  el.classList.toggle('on',S.settings[key]);
  saveS();
}

function resetAll() {
  if(confirm("Haqiqatan ham barcha progressni o'chirmoqchimisiz?")){
    localStorage.removeItem('dw2');
    S={name:"O'quvchi",xp:0,streak:0,lastDate:'',totalWords:0,todayWords:0,gramCorrect:0,gramAnswered:0,gramPct:0,gameScore:0,lessonsCompleted:0,weekActivity:[0,0,0,0,0,0,0],levelProg:{A1:0,A2:0,B1:0,B2:0},settings:{showLevel:true,showEx:true,goal:10},achievements:[],flashKnown:0,flashUnknown:0};
    updateSidebar();
    toast("✓ Progress o'chirildi",'info');
  }
}

// ==================== INIT ====================
loadS();
checkStreak();
updateSidebar();
renderLessons();
updateFlashCard();
refreshDashboard();
