/* World 4 "The Long Table", chapter 2 (room 4.2): More Than One Reason. 1857 had several kinds of reason; a spark is not the whole reason.
   Highlight toy (sentence mode): an invented letter with four reasons (land and power, money, faith and customs, army life).
   Case: envelope 2, A RISING, red letter I (letters so far L, I). */
(function(){
PL.word({id:'rumour',w:'rumour',say:'ROO-mer',room:'4.2',mean:'A story that spreads before anyone knows if it is true.',ex:'There was a rumour that the school would close, but nobody had checked.',root:'From the Latin word rumor, which means noise or common talk.',formal:'A rumour is a story or report passed from person to person whose truth has not been checked.'});

NEXT.concept({id:'cause-kinds',name:'1857: different kinds of reason',world:'w4',room:'4.2',
  sum:'In 1857 people had different kinds of reason: land and power, money, faith and customs, and army life. These worries had grown for years. Historians still discuss which mattered most.',
  dinner:'Why might a farmer and a soldier be unhappy for different reasons at the same time?',
  home:'Think of a time a group was unhappy. Sort their reasons into two or three kinds.'});
NEXT.concept({id:'cause-spark',name:'A spark is not the whole reason',world:'w4',room:'4.2',
  sum:'A spark is the last small thing that sets off a big event. In 1857 it was a rumour about greased packets, but it was not the whole reason.',
  dinner:'A bucket is nearly full and one drop makes it spill. Did the drop fill the bucket?',
  home:'Fill a cup almost to the top, then add drops until it spills. Which drop was the spark, and what filled the cup?'});

NEXT.misc({id:'cause-armyonly',c:'cause-kinds',kid:'Farmers, rulers and families had worries too, not just soldiers. Land, taxes and faith troubled many people.',parent:'A child may think a rising is only about an army.',talk:'Ask: can you name one worry a farmer might have had?'});
NEXT.misc({id:'cause-overnight',c:'cause-kinds',kid:'A pot of milk warms slowly, then boils over in a moment. The worries of 1857 had been growing for years.',parent:'A child may think trouble starts on the day it shows.',talk:'Ask: what happens to milk on the stove before it boils over?'});
NEXT.misc({id:'cause-agreed',c:'cause-kinds',kid:'It is easy to think historians all agree. Some say wide unhappiness with foreign rule mattered most. Others say army matters did.',parent:'A child may think history has one settled answer for why something happened.',talk:'Ask: why might two people who study the same event weigh reasons differently?'});
NEXT.misc({id:'cause-sparkall',c:'cause-spark',kid:'One drop can make a full bucket spill. The bucket was already nearly full, and the rumour was like that last drop.',parent:'A child may take the last event as the only cause.',talk:'Ask: did the last drop fill the whole bucket?'});
NEXT.misc({id:'cause-rumourtrue',c:'cause-spark',kid:'A rumour is a story that spreads before anyone knows if it is true. Check it before calling it a fact.',parent:'A child may think that if many people say something, it must be true.',talk:'Ask: how could you check a story you heard at school?'});
NEXT.misc({id:'cause-oneletter',c:'cause-spark',kid:'You are not alone if one letter feels like proof. It is one person’s voice. Historians compare many pieces of evidence.',parent:'A child may take one written thing as the whole truth.',talk:'Ask: if two people wrote about the same day, might their letters differ?'});

NEXT.episode({
  id:'w4-causes',title:'More Than One Reason',world:'w4',room:'4.2',age:'10+',
  scene:'library',concepts:['cause-kinds','cause-spark'],words:['rumour'],
  hook:[
    {who:'narrator',say:'Next day, Master Barkat’s library. The window is white with fog, and the tea is steaming.'},
    {who:'danyal',face:'cheer',say:'The riddle! Small thing, then something tall. A spark! Like the one that lights Bibi Gul’s stove.'},
    {who:'zoya',face:'happy',say:'A spark it is. And envelope two says A RISING: many people standing up against those who rule them.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1587!'},
    {who:'zoya',face:'smug',say:'1857, Mithu. Last time we learned there were many reasons. But what KINDS?'},
    {who:'narrator',say:'Master Barkat holds a letter so close that his nose is an inch from the paper.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'I have a letter here, written for the museum to show what people said in 1857. It is invented, so read it like a detective.'},
    {who:'danyal',face:'wow',say:'Is a rising like bread rising? Because I could eat a whole loaf.'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'Not bread, Danyal. Chalo, look closer. Can we find four kinds of reason in one letter?'}
  ],
  predict:{q:'Why did the rising of 1857 happen?',c:'cause-spark',truth:'many',opts:[
    {k:'many',label:'Years of worries, then a spark',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M20 74 L80 62 M20 62 L80 74" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><path d="M50 18 C62 34 62 48 50 54 C38 48 40 36 50 18 Z" fill="#f2b63c"/></svg>'},
    {k:'one',label:'One rumour and nothing more',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M20 30 H80 V64 H48 L32 78 V64 H20 Z" fill="#8ec5e8"/><circle cx="36" cy="47" r="5" fill="#17395c"/><circle cx="50" cy="47" r="5" fill="#17395c"/><circle cx="64" cy="47" r="5" fill="#17395c"/></svg>',m:'cause-sparkall'},
    {k:'soldiers',label:'Only soldiers were unhappy',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M26 56 C26 32 74 32 74 56 Z" fill="#c25b00"/><rect x="18" y="56" width="64" height="10" rx="5" fill="#8a3f00"/></svg>',m:'cause-armyonly'}]},
  toyTip:'Read the invented letter. Tap each sentence that gives a reason people were unhappy. There are four.',
  toy:{type:'highlight',prompt:'Tap each sentence that gives a reason why people were unhappy.',unit:'sentence',need:4,
    text:'Dear brother, all is not well in Lucknow. [[The Company has taken the kingdom and sent our king away.]] The mango trees are heavy with fruit. [[Our farmers cannot pay the high taxes.]] My neighbour has bought a noisy goat. [[Many people fear for their faith and their customs.]] [[Indian soldiers are paid less than the British ones.]] Our cousin has grown taller than the door.',
    notes:['Land and power.','Money.','Faith and customs.','Army life.'],
    decoys:[
      {t:'The mango trees are heavy with fruit.',hint:'Lovely mangoes! Nobody is cross about a good crop.'},
      {t:'My neighbour has bought a noisy goat.',hint:'A noisy goat is a worry for the neighbours, not for the whole land.'},
      {t:'Our cousin has grown taller than the door.',hint:'Tall cousin, low door. That is a problem for his head only.'}],
    miss:'That line opens the letter. Look for a sentence that says what is wrong.',
    done:'Four reasons found, and each is a different kind.'},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='many'?'You said years of worries, then a spark. Yes! The letter shows four worries, and they did not all start in one day.':(E.pred==='one'?'You said one rumour and nothing more. Look at the letter: it has four worries in it, and no rumour at all.':'You said only soldiers were unhappy. Look at the letter: farmers, a lost king and many other people are in it too.');}},
    {who:'zoya',face:'think',say:'A cause is a reason something happens. The letter has four kinds: land and power, money, faith and customs, and army life.'},
    {who:'gul',face:'think',say:'In 1856 the Company took over Awadh, a kingdom with Lucknow as its capital. Taxes were high, and many worried about their faith and customs.'},
    {who:'barkat',face:'think',holds:{barkat:'magnifier'},say:'Indian soldiers were paid less than British ones. They were rarely promoted, which means moved up to a higher job.'},
    {who:'gul',face:'think',say:'These worries had grown for years. Then came the spark, the last small thing: a {{rumour}}, a story that spreads before anyone knows if it is true.'},
    {who:'gul',face:'think',say:'Soldiers heard that new paper packets for their guns were greased with animal fat. Fat from cows troubled Hindu soldiers. Fat from pigs troubled Muslim soldiers.'},
    {who:'zoya',face:'think',say:'Historians still discuss how much of the rumour was true. But a spark needs dry wood, and years of worry were the dry wood.'},
    {who:'gul',face:'happy',say:'Some say wide unhappiness with foreign rule mattered most. Others say it was mainly army matters. Historians still discuss that too.'},
    {who:'zoya',face:'happy',say:'You may know one name for 1857, the {{war-of-independence|War of Independence}}. Other people use other names.'},
    {who:'narrator',say:'In A RISING, the first I is printed in red. Zoya adds it to her notebook: L, then I.'},
    {who:'mithu',face:'worry',say:'Mithu has a reason to be cross: no seeds!'},
    {who:'gul',face:'cheer',say:'Big events have many causes. The spark is only the last one.'}
  ],
  why:[
    {q:'But WHY is a spark not the whole reason?',a:'A spark on wet stone does nothing. It can start a fire only where dry wood is waiting. The years of worries were the dry wood.'},
    {q:'But WHY trust one letter only a little?',a:'It is one voice. Historians compare many pieces of {{evidence}} before they say what happened.'}
  ],
  turn:[
    {type:'teach',c:'cause-spark',q:'Mithu squawks: "One rumour made it all happen!" What do you tell him?',opts:[{t:'Yes, that rumour was the whole of the reason',m:'cause-sparkall'},'Worries grew for years; the rumour was a spark',{t:'No, only the soldiers had any worry at all',m:'cause-armyonly'}],a:1,why:'People had worries about land, money, faith and army life. The rumour was the spark, not the whole reason.',hint:'How many different worries were in the letter?'},
    {c:'cause-kinds',q:'High taxes: which kind of reason is that?',opts:['A money reason',{t:'An army reason',m:'cause-armyonly'},'A faith and customs reason'],a:0,why:'Taxes are money that people must pay to those who rule.',hint:'What do you hand over when you pay a tax?'},
    {type:'fill',c:'cause-spark',uses:['rumour'],q:'A story that spreads before anyone knows if it is true is a ___.',bank:['rumour',{t:'fact',m:'cause-rumourtrue'},'law'],a:'rumour',why:'A rumour spreads before anyone has checked it.',hint:'Think of what the soldiers heard.'},
    {c:'cause-kinds',q:'When did the worries behind the rising begin?',opts:['Over many years before 1857',{t:'All in a few days of 1857',m:'cause-overnight'},'After the Crown took over'],a:0,why:'Land, taxes and other worries had grown for years. The spark came at the end.',hint:'Did the Company take land in one day?'},
    {c:'cause-kinds',q:'Do historians agree which reason mattered most?',opts:[{t:'Yes, they all agree on one',m:'cause-agreed'},'No, they still discuss it',{t:'Yes: army matters, and no other',m:'cause-armyonly'}],a:1,why:'Some point to wide unhappiness with foreign rule, others mainly to army matters.',hint:'Remember the two views Bibi Gul gave.'},
    {c:'cause-spark',transfer:true,q:'A school band breaks up after one lost drumstick, but the players had been cross for months. What was the lost drumstick?',opts:[{t:'The whole reason that it broke up',m:'cause-sparkall'},{t:'A rumour that was proven to be true',m:'cause-rumourtrue'},'The spark, not the whole reason'],a:2,why:'Months of crossness built up. The drumstick was only the last small thing.',hint:'Would the band have split over a drumstick if everyone had been happy?'}
  ],
  more:[
    {c:'cause-spark',q:'A museum has one old letter about a flood. What should it do next?',opts:[{t:'Call that one letter the full proof',m:'cause-oneletter'},'Compare it with other evidence',{t:'Trust every rumour about the flood',m:'cause-rumourtrue'}],a:1,why:'One letter is one voice. Historians compare many pieces of evidence.'},
    {c:'cause-spark',q:'A pen friend hears that her sweet shop is closing. Nobody has checked. What has she heard?',opts:[{t:'A fact that is now fully proven',m:'cause-rumourtrue'},{t:'The one whole cause of the closing',m:'cause-sparkall'},'A rumour, until someone checks'],a:2,why:'A story that spreads before anyone checks it is a rumour.'},
    {c:'cause-kinds',q:'An old newspaper says a town was upset about lost land and high prices. What does this show?',opts:['People can have several kinds of reason',{t:'Only soldiers can ever be unhappy',m:'cause-armyonly'},{t:'All the trouble must be one day old',m:'cause-overnight'}],a:0,why:'Lost land and high prices are two different kinds of reason.'},
    {c:'cause-kinds',q:'A museum card lists reasons for the rising of 1857. Which one is about land and power?',opts:[{t:'Indian soldiers were paid less than others',m:'cause-armyonly'},'The Company took over the kingdom of Awadh','Many people feared for their old customs'],a:1,why:'When the Company took a kingdom, its ruler lost land and power. Soldiers’ pay is army life, and customs are another kind.'}
  ],
  recall:[
    {c:'reform-why',q:'What did Shah Waliullah and the two other reformers want?',opts:[{t:'To start a new religion of their own',m:'reform-newfaith'},'To help their community grow strong',{t:'To be crowned as new emperors',m:'reform-kings'}],a:1,why:'They asked for learning, good living and unity so that their community could grow strong.',hint:'Think of their shared worry after the empire grew weak.'},
    {c:'reform-three',q:'You want to see where Shah Waliullah, Syed Ahmad Barelvi and Haji Shariatullah worked. What must you plan?',opts:['Trips to three places, far from each other',{t:'One trip to Delhi, as all three worked there',m:'reform-oneplace'},{t:'One trip, to the school they ran as a team',m:'reform-team'}],a:0,why:'They worked in Delhi, the north-west and Bengal, each in his own way.',hint:'One of them worked in Bengal, far to the east. Did the others?'},
    {c:'company-rule',q:'How long did the Company take to gain its lands in India?',opts:[{t:'One day, after a single battle',m:'company-oneday'},{t:'It never ruled any land at all',m:'company-onlytrade'},'Many years, taking land bit by bit'],a:2,why:'It won at Plassey in 1757 and then took more lands, step by step, until the 1850s.',hint:'Think of the years 1757, 1843 and 1849.'}
  ],
  gadget:{id:'cause-cards',name:'Cause Cards',line:'Four cards for four kinds of reason. Mithu added a fifth: NO SEEDS.'},
  next:{beats:[
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Go and see the print shop. Rustam mended everything in it with whatever paper was in his hand.'},
    {who:'zoya',face:'think',say:'Two letters so far, L and I. After 1857 the Crown ruled. So when did Indians get a vote?'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'A few of them, and slowly. Chalo. Envelope three belongs in a room that smells of ink.'},
    {who:'danyal',face:'wow',say:'Can you eat ink? I am asking for Mithu.'}
  ],to:'w4-ballot',teaser:'Two Ballot Boxes'}
});
})();
