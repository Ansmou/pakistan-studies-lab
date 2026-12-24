/* World 4 "The Long Table", chapter 1 (room 4.1): Three Teachers. As the Mughal Empire weakened, some Muslim teachers said learning and unity would make people strong.
   Sort toy: nine cards into Shah Waliullah, Syed Ahmad Barelvi, Haji Shariatullah (3 each). Sum: 1762 - 1703 = 59.
   Case: The Missing Index Card. Envelope 1, LEARNING, red letter L. */
(function(){
PL.word({id:'reformer',w:'reformer',say:'rih-FOR-mer',room:'4.1',mean:'Someone who tries to put things right by changing how people live or learn.',ex:'A reformer might open a new class so that more people can learn.',root:'From the Latin word reformare, which means to shape again.',formal:'A reformer is a person who works to improve a society or its ways, often by teaching, writing or leading people.'});

NEXT.concept({id:'reform-why',name:'Why some teachers wanted change',world:'w4',room:'4.1',
  sum:'As the Mughal Empire weakened after 1707, some Muslim teachers asked how their community could grow strong again. They called for learning, good living and unity.',
  dinner:'When a group feels weak, what could help it: a new crown, or people learning and helping each other?',
  home:'Think of a team or club that is struggling. Name one thing its members could learn and one way they could work together.'});
NEXT.concept({id:'reform-three',name:'Three teachers, three places',world:'w4',room:'4.1',
  sum:'Shah Waliullah taught in Delhi. Syed Ahmad Barelvi led his followers to the north-west. Haji Shariatullah worked in Bengal. Each worked in his own place and way.',
  dinner:'Why might three people with the same worry choose three different ways to help?',
  home:'Write three places on three scraps of paper: Delhi, the north-west, Bengal. Put the right teacher on each one.'});

NEXT.misc({id:'reform-newfaith',c:'reform-why',kid:'It is easy to think a reformer starts a new religion. These teachers asked people to understand and follow their own faith better.',parent:'A child may hear the word reform in a faith story and think it means making a new religion.',talk:'Ask: if you tidy your room, do you get a new room?'});
NEXT.misc({id:'reform-kings',c:'reform-why',kid:'These three were teachers and leaders, not emperors. A person can change things without wearing a crown.',parent:'A child may think only a king or emperor can change anything.',talk:'Ask: name someone with no crown who has helped your street or school.'});
NEXT.misc({id:'reform-scholars',c:'reform-why',kid:'One friend keeps a recipe secret. Another teaches the whole street. The second one helps more people, and the teachers wanted learning to reach many.',parent:'A child may think old learning was only ever for a few experts.',talk:'Ask: why put a book into a language that more people can read?'});
NEXT.misc({id:'reform-oneplace',c:'reform-three',kid:'Picture three gardeners in three towns, each with a dry flower bed. The three teachers worked in Delhi, the north-west and Bengal.',parent:'A child may assume people in one story lived in one city.',talk:'Ask: which teacher was furthest to the east?'});
NEXT.misc({id:'reform-team',c:'reform-three',kid:'Each of the three led in his own way and his own place, and not all at the same time. They were not one team.',parent:'A child may think three people named together must have worked together.',talk:'Ask: can two people care about one problem without ever working side by side?'});
NEXT.misc({id:'reform-swap',c:'reform-three',kid:'You are not alone if the names get mixed up. Delhi goes with Shah Waliullah, the north-west with Syed Ahmad Barelvi, Bengal with Haji Shariatullah.',parent:'Three new names are a lot to hold, so a child may swap the places.',talk:'Ask: which of the three worked in Bengal?'});

NEXT.episode({
  id:'w4-reformers',title:'Three Teachers',world:'w4',room:'4.1',age:'10+',
  serial:'The Case of the Missing Index Card',
  opener:'A box of nine sealed cards arrives from an old print shop. The list that explains them is lost. What was the show called?',
  scene:'lanternHouse',guest:'feroze',concepts:['reform-why','reform-three'],words:['reformer'],
  hook:[
    {who:'narrator',say:'A new winter. Thick fog fills the courtyard of Lantern House. Out of it walks a very big wooden box, on two thin legs.'},
    {who:'narrator',say:'Behind the box is Mr Feroze Daruwala, a printer, with ink on his nose and his glasses pushed up on his forehead.'},
    {who:'feroze',face:'wow',holds:{feroze:'ink-roller'},say:'Stop press! That is what printers shout when there is big news. Has anyone seen my glasses?'},
    {who:'danyal',face:'cheer',say:'On your forehead! And is there anything to eat in that box?'},
    {who:'feroze',face:'happy',say:'Your museum needs a show for 23 March. My grandfather, the printer Rustam Daruwala, packed one in 1946. It never opened.'},
    {who:'narrator',say:'Inside lie nine sealed envelopes. The slot for the index card, a card that lists what is in a box, is empty. The box says: OPEN ONE AT A TIME. R.D., 1946.'},
    {who:'danyal',face:'think',say:'A pencil note in the lid says, "Radio STILL buzzing!" Is there a bee in the radio?'},
    {who:'zoya',face:'think',say:'Let me check that. Suspects for the missing card: the wind, a bee, and Mr Feroze’s own pocket.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Envelope one says LEARNING, with three name cards. After 1707 the Mughal {{empire}} grew weak. Three teachers, one worry. What did each one do about it?'}
  ],
  predict:{q:'The empire is weak. What did these three teachers think people needed?',c:'reform-why',truth:'learn',opts:[
    {k:'learn',label:'Learning and unity',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M50 32 C40 24 26 24 16 28 V74 C26 70 40 70 50 78 C60 70 74 70 84 74 V28 C74 24 60 24 50 32 Z" fill="#4a90d9"/><path d="M50 32 V78" stroke="#17395c" stroke-width="4"/></svg>'},
    {k:'newking',label:'A new emperor’s crown',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M22 72 L22 36 L38 54 L50 28 L62 54 L78 36 L78 72 Z" fill="#f2b63c" stroke="#c98a14" stroke-width="3"/></svg>',m:'reform-kings'},
    {k:'newfaith',label:'A brand new religion',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M50 18 L58 42 L82 50 L58 58 L50 82 L42 58 L18 50 L42 42 Z" fill="#8a6fc0"/></svg>',m:'reform-newfaith'}]},
  toyTip:'Tap a card, then tap a teacher. A wrong box gives you a clue about the place.',
  toy:{type:'sort',prompt:'Which teacher does each card belong to?',
    bins:[{id:'sw',label:'Shah Waliullah'},{id:'sab',label:'Syed Ahmad Barelvi'},{id:'hs',label:'Haji Shariatullah'}],
    items:[
      {t:'Taught in Delhi',bin:'sw',hint:'Delhi was the emperor’s city. Shah Waliullah taught there.',m:'reform-swap'},
      {t:'Worked in Bengal',bin:'hs',hint:'Bengal is far to the east. Haji Shariatullah worked there.',m:'reform-swap'},
      {t:'Born in Rae Bareli',bin:'sab',hint:'Rae Bareli is in today’s India. Listen: Bareli, then Barelvi.',m:'reform-swap'},
      {t:'Put the Quran into Persian',bin:'sw',hint:'This was done in Delhi by Shah Waliullah, so more readers could understand.'},
      {t:'Stood up for poor farmers',bin:'hs',hint:'These farmers lived in Bengal, where Haji Shariatullah worked.'},
      {t:'Went to the north-west',bin:'sab',hint:'The north-west is far from Bengal. Syed Ahmad Barelvi led his followers there.',m:'reform-swap'},
      {t:'Asked rival groups to unite',bin:'sw',hint:'In Delhi, Shah Waliullah asked divided Muslims to join together.'},
      {t:'Taught duties called farz',bin:'hs',hint:'Haji Shariatullah’s Bengal movement was named after farz, a duty in Islam.'},
      {t:'Died at Balakot, 1831',bin:'sab',hint:'Balakot is in the north-west. Syed Ahmad Barelvi died there.'}],
    need:9},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='learn'?'You said learning and unity. Yes! Look at your three boxes: these were teachers, and they asked people to learn and join together.':(E.pred==='newking'?'You said a new emperor’s crown. Look at your three boxes: these were teachers, not emperors. They asked for learning and unity.':'You said a brand new religion. Look at your three boxes: these teachers kept their faith. They asked for learning and unity.');}},
    {who:'gul',face:'think',say:'Each one was a {{reformer}}: someone who tries to put things right by changing how people live or learn. Their shared worry was how their community could grow strong again.'},
    {who:'zoya',face:'think',say:'In Delhi, Shah Waliullah lived from 1703 to 1762. He put the Quran, the holy book of Islam, into Persian. He asked divided Muslims to unite.'},
    {who:'gul',face:'happy',say:'Syed Ahmad Barelvi was born in 1786 in Rae Bareli, in today’s India. He led his followers to the north-west. They fought the Sikh kingdom that ruled there, and he died in battle at Balakot in 1831.'},
    {who:'gul',face:'think',say:'Many remember Syed Ahmad Barelvi as a brave reformer.'},
    {who:'zoya',face:'think',say:'Others, then and now, did not agree with his movement. And he is not Sir Syed of Aligarh, who came later.'},
    {who:'gul',face:'happy',say:'In Bengal, Haji Shariatullah, who lived from 1781 to 1840, started the Faraizi Movement, named after farz, a duty in Islam. He stood up for poor farmers.'},
    {who:'gul',face:'think',say:'They believed that learning, good living and staying together could make people strong again.'},
    {who:'narrator',say:'Zoya turns the LEARNING card to the lamp. One letter is printed in red: L. She writes it in her notebook.'},
    {who:'mithu',face:'cheer',say:'L for lunch!'},
    {who:'gul',face:'cheer',say:'Three teachers in three places, each in his own way, wanted people to learn, live well and stay together.'}
  ],
  why:[
    {q:'But WHY put the Quran into Persian?',a:'More readers in India knew Persian than Arabic, the language of the Quran. So more of them could read its meaning.'},
    {q:'But WHY were there three ways and not one?',a:'They lived in different places, not all at the same time, and saw different troubles. So each chose his own way to help.'}
  ],
  turn:[
    {type:'teach',c:'reform-why',q:'Mithu asks: "Why did these teachers want people to learn more?" What do you tell him?',opts:[{t:'So a few scholars could keep it',m:'reform-scholars'},'So people could grow strong again',{t:'So a new religion could begin',m:'reform-newfaith'}],a:1,why:'The teachers wanted people to understand, live well and unite, so that their community could grow strong.',hint:'Think of their shared worry: the empire had grown weak.'},
    {c:'reform-why',uses:['reformer'],q:'What is a reformer?',opts:['A person who tries to put things right',{t:'A person who starts a new religion',m:'reform-newfaith'},{t:'A person who rules as the emperor',m:'reform-kings'}],a:0,why:'A reformer tries to put things right by changing how people live or learn.',hint:'Remember what all three teachers were trying to do.'},
    {type:'fill',c:'reform-three',q:'Haji Shariatullah worked in ___.',bank:['Bengal',{t:'Delhi',m:'reform-swap'},'Lahore'],a:'Bengal',why:'Haji Shariatullah worked in Bengal, far to the east. Shah Waliullah taught in Delhi.',hint:'He worked far to the east, with poor farmers.'},
    {c:'reform-three',q:'Did the three teachers work side by side?',opts:[{t:'Yes, they worked as one close team',m:'reform-team'},{t:'Yes, all three taught in one city',m:'reform-oneplace'},'No, each had his own place and way'],a:2,why:'They worked in Delhi, the north-west and Bengal, and not all at the same time.',hint:'Look at the places on your sorted cards.'},
    {type:'num',c:'reform-three',q:'Shah Waliullah lived from 1703 to 1762. How many years is that?',a:59,unit:'years',min:0,max:150,step:1,why:'1762 − 1703 = 59. From 1703 to 1753 is 50, and 9 more reaches 1762.',hint:'Count up from 1703 in tens, then in ones.'},
    {c:'reform-why',transfer:true,q:'A village library is losing its readers. Who is acting like a reformer?',opts:[{t:'A man who saves its books for a few experts',m:'reform-scholars'},'A woman who starts reading evenings for all',{t:'A boy who makes himself king of the library',m:'reform-kings'}],a:1,why:'A reformer tries to put things right by changing how people live or learn. Reading evenings help people learn together.',hint:'Who is helping more people to learn?'}
  ],
  more:[
    {c:'reform-why',q:'A pen friend asks what reformers like Shah Waliullah wanted when the Mughal Empire grew weak. What do you reply?',opts:[{t:'To put a new emperor on the throne',m:'reform-kings'},{t:'To keep learning for a few scholars',m:'reform-scholars'},'To help people learn, live well and unite'],a:2,why:'These teachers asked for learning, good living and unity.'},
    {c:'reform-why',q:'A museum label calls a teacher a reformer. What did he most likely try to do?',opts:['Make people’s lives and learning better',{t:'Start a brand new religion of his own',m:'reform-newfaith'},{t:'Win a crown and then rule as emperor',m:'reform-kings'}],a:0,why:'A reformer tries to put things right by changing how people live or learn.'},
    {c:'reform-three',q:'A school club makes a poster about Shah Waliullah, Syed Ahmad Barelvi and Haji Shariatullah. Which line is true?',opts:[{t:'Haji Shariatullah taught in old Delhi',m:'reform-swap'},'Shah Waliullah taught in Delhi',{t:'All three teachers taught in one town',m:'reform-oneplace'}],a:1,why:'Shah Waliullah taught in Delhi. Haji Shariatullah worked in Bengal.'},
    {type:'fill',c:'reform-three',q:'A museum label says: Syed Ahmad Barelvi led his followers to ___.',bank:[{t:'Bengal',m:'reform-swap'},'the north-west',{t:'Delhi',m:'reform-swap'}],a:'the north-west',why:'Syed Ahmad Barelvi was born in Rae Bareli. Later he led his followers to the north-west.'}
  ],
  recall:[
    {c:'decline-steps',q:'Which picture is most like the way the Mughal Empire ended?',opts:[{t:'A lamp switched off in one second',m:'decline-sudden'},'A candle slowly burning down',{t:'A tree that kept on growing taller',m:'decline-grew'}],a:1,why:'The empire got smaller step by step after 1707, and ended in 1857.',hint:'Did it go all at once, or little by little?'},
    {c:'sufi-songs',q:'Why could village people follow the songs of the Sufi poets?',opts:['The poets sang in local languages',{t:'The poets sang only in Arabic',m:'sufi-arabic'},'The villagers were paid to listen'],a:0,why:'Sufi poets sang in languages such as Punjabi and Sindhi.',hint:'Which language do you understand best?'},
    {c:'mela-folk',q:'A tale was told aloud for years before anyone wrote it down. Is it folklore?',opts:[{t:'No, it must be in a book first',m:'mela-booksonly'},{t:'No, it is a news report',m:'mela-news'},'Yes, folklore is told aloud'],a:2,why:'Folklore is old stories, songs and sayings passed on aloud. Writing them down came later.',hint:'Think of a tale a grandparent tells aloud from memory.'}
  ],
  gadget:{id:'reed-pen',name:'Reed Pen',line:'A pen cut from a reed. Danyal thought it was a very thin carrot.'},
  next:{beats:[
    {who:'feroze',face:'happy',holds:{feroze:'ink-roller'},say:'Stop press! I must run, the machine is hungry for paper. Open the next envelope with my old friend Master Barkat. He knew my grandfather.'},
    {who:'danyal',face:'worry',say:'One envelope at a time? That is like one samosa at a time!'},
    {who:'zoya',face:'smug',holds:{zoya:'riddle'},say:'Riddle: I start very small, then I set off something tall. What am I? Think about it on the bus.'},
    {who:'mithu',face:'cheer',say:'Mithu is not a suspect!'}
  ],to:'w4-causes',teaser:'More Than One Reason'}
});
})();
