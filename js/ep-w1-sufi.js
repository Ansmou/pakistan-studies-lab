/* Chapter 4 of World 1 "Bricks and Gardens": Lamps for Everyone. Sort toy (which province is each Sufi's shrine in). Case clue 4: the warm lantern. */
(function(){
PL.word({id:'sufi',w:'Sufi',say:'SOO-fee',room:'1.4',mean:'A Muslim teacher who taught love of God and kindness to everyone.',ex:'The Sufi shared food with every neighbour who came.',root:'Some people think it comes from an Arabic word for wool, the plain cloth early teachers wore.',ur:'صوفی',formal:'Sufism is a tradition within Islam that stresses love of God and a simple life; its teachers are called Sufis.'});
PL.word({id:'shrine',w:'shrine',say:'SHRYN',room:'1.4',mean:'A building over the resting place of a respected person, which people visit.',ex:'Neighbours walk to the shrine in the old town.',root:'From an old Latin word for a box or case where precious things were kept.',ur:'مزار',formal:'A shrine is a respected place, often built over a tomb, that visitors travel to.'});

NEXT.concept({id:'sufi-kindness',name:'Sufis taught kindness to all',world:'w1',room:'1.4',sum:'Sufis were Muslim teachers who taught love of God and kindness to all. They shared food, called langar, with anyone who came. Many historians say they helped Islam spread slowly in Punjab and Sindh.',dinner:'Who shares food with everyone who comes to the door, and why does that make people trust them?',home:'Share a snack with someone new at the table. Talk about why sharing food is a kind idea.'});
NEXT.concept({id:'sufi-songs',name:'Sufi poets sang in local languages',world:'w1',room:'1.4',sum:'Sufi poets sang and wrote in people\'s own languages, such as Punjabi and Sindhi. Their shrines in Punjab and Sindh, in places like Lahore, Sehwan and Bhit Shah, are still visited today.',dinner:'Which language do you understand best? Why does that matter for a song or a story?',home:'Ask someone at home to say a short poem in a language you do not speak much. How much did you understand?'});

NEXT.misc({id:'sufi-arabic',c:'sufi-songs',kid:'Lots of people think the Sufis spoke only Arabic. In Punjab and Sindh the poets sang in Punjabi and Sindhi, so people could follow.',parent:'Children often think a faith has just one language.',talk:'Ask: why would a poet sing in the language the neighbours speak?'});
NEXT.misc({id:'sufi-paid',c:'sufi-kindness',kid:'Lots of people think people listened because they were paid. People came for the kindness, the shared food and the songs.',parent:'Children often think people only do things for a reward.',talk:'Ask: why do people go back to a kind friend who gives them nothing?'});
NEXT.misc({id:'sufi-fast',c:'sufi-kindness',kid:'Lots of people think everyone changed faith in a day. Many historians say it was slow, over hundreds of years.',parent:'Children often picture big changes happening overnight.',talk:'Ask: can a whole town change what it believes in one day? Why not?'});
NEXT.misc({id:'sufi-muslimsonly',c:'sufi-kindness',kid:'Lots of people think langar was only for Muslims. It was open to anyone who came.',parent:'Children sometimes assume shared meals belong to one group.',talk:'Ask: who could come to a meal that is open to everyone?'});
NEXT.misc({id:'sufi-shrineshop',c:'sufi-songs',kid:'Lots of people think a shrine is a shop or a market. A shrine is a building over the resting place of a respected person, and people visit it.',parent:'Children may not know the word and guess a busy place.',talk:'Ask: what is a place people visit to remember someone?'});
NEXT.misc({id:'sufi-province',c:'sufi-songs',kid:'Lots of people mix up the provinces. Lahore, Pakpattan and Kasur are in Punjab. Sehwan, Bhit Shah and Daraza are in Sindh.',parent:'Children often mix up places they have not visited.',talk:'Ask: can you find Punjab and Sindh on a map of Pakistan?'});
NEXT.misc({id:'sufi-forgotten',c:'sufi-songs',kid:'Lots of people think nobody visits the shrines now. Many people still visit them today, and the poems are still sung.',parent:'Children often think old places have been forgotten.',talk:'Ask: what old places do people in your family still visit?'});

NEXT.episode({
  id:'w1-sufi',title:'Lamps for Everyone',world:'w1',room:'1.4',age:'8+',scene:'lanternHouse',sky:'dusk',concepts:['sufi-kindness','sufi-songs'],words:['sufi','shrine'],
  hook:[
    {who:'narrator',say:'Dusk at Lantern House. Small clay lamps glow in the courtyard, and the whole lane has come. Neighbours sit on mats and share Bibi Gul\'s big pot of daal.'},
    {who:'danyal',face:'cheer',say:'Daal for everybody! I will taste it very carefully. For safety. Twice.'},
    {who:'zoya',face:'smug',say:'Clue four! Bibi Gul, your lantern is beside the old map chest again, and the floor there is warm. The suspect likes warm places. Billo loves warm spots!'},
    {who:'gul',face:'worry',holds:{gul:'lantern'},say:'My lantern is in the wrong room again. I will label it: "THIS LANTERN LIVES IN THE COURTYARD."'},
    {who:'mithu',face:'happy',say:'Mithu knows! Daal is yellow! Mithu sits by the pretty light.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Now the story I promised. Long ago in Punjab and Sindh, special teachers lit lamps like these. Crowds came to sit near them. Many people stayed to listen.'},
    {who:'danyal',face:'think',say:'Why would so many people stop and listen? Was it the daal?'}
  ],
  predict:{q:'Why did so many people listen to these teachers?',c:'sufi-kindness',truth:'kind',opts:[
    {k:'kind',label:'Kindness and local songs',icon:'<svg viewBox="0 0 100 100"><path d="M50 80 C20 58 20 32 38 30 C46 29 50 36 50 36 C50 36 54 29 62 30 C80 32 80 58 50 80 Z" fill="#e2574c"/></svg>'},
    {k:'arabic',label:'They spoke only in Arabic',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="22" width="72" height="48" rx="12" fill="#e8d6a8"/><path d="M30 70 L26 86 L46 70 Z" fill="#e8d6a8"/><circle cx="36" cy="46" r="5" fill="#6b4a2b"/><circle cx="50" cy="46" r="5" fill="#6b4a2b"/><circle cx="64" cy="46" r="5" fill="#6b4a2b"/></svg>',m:'sufi-arabic'},
    {k:'gold',label:'They paid people with gold',icon:'<svg viewBox="0 0 100 100"><circle cx="38" cy="58" r="20" fill="#f2c84b" stroke="#c9a022" stroke-width="3"/><circle cx="62" cy="46" r="20" fill="#f7d65f" stroke="#c9a022" stroke-width="3"/><circle cx="62" cy="46" r="9" fill="none" stroke="#a8841c" stroke-width="3"/></svg>',m:'sufi-paid'}]},
  toyTip:'Tap a name card, then tap Punjab or Sindh. A wrong box gives you a clue.',
  toy:{type:'sort',prompt:'Six name cards from the map table. Each kind teacher has a shrine, a place people visit. Which province, or big region, is it in?',
    bins:[{id:'pun',label:'Punjab'},{id:'sin',label:'Sindh'}],
    items:[
      {t:'Data Ganj Bakhsh, Lahore',bin:'pun',hint:'Lahore is the big city of Punjab.',m:'sufi-province'},
      {t:'Lal Shahbaz Qalandar, Sehwan',bin:'sin',hint:'Sehwan is beside the Indus in Sindh.',m:'sufi-province'},
      {t:'Baba Farid, Pakpattan',bin:'pun',hint:'Pakpattan is a city in Punjab.',m:'sufi-province'},
      {t:'Shah Abdul Latif, Bhit Shah',bin:'sin',hint:'Bhit Shah is a small town in Sindh.',m:'sufi-province'},
      {t:'Bulleh Shah, Kasur',bin:'pun',hint:'Kasur is a Punjab city, not far from Lahore.',m:'sufi-province'},
      {t:'Sachal Sarmast, Daraza',bin:'sin',hint:'Daraza is a village in Sindh, near Khairpur.',m:'sufi-province'}],
    need:6},
  reveal:[
    {who:'gul',face:'happy',say:function(E){
      if(E.pred==='kind')return 'You said kindness and local songs. Yes! Look at the name cards: these teachers are remembered in many towns of Punjab and Sindh.';
      if(E.pred==='arabic')return 'You said they spoke only in Arabic. Careful: the poets sang in Punjabi and Sindhi, so people could follow the songs.';
      return 'You said they paid people with gold. Careful: people came for kindness, shared food and songs.';
    }},
    {who:'gul',face:'smug',say:'These teachers are called {{sufi|Sufis}}. They were Muslim teachers who taught love of God and kindness to all.'},
    {who:'gul',face:'happy',say:'At their meeting places they shared food, called langar, with anyone who came. Just like our daal tonight.'},
    {who:'zoya',face:'smug',say:'My name cards sorted into three in Punjab and three in Sindh. So Sufis taught in both provinces.'},
    {who:'gul',face:'happy',say:'Many people visit a {{shrine}} today. A shrine is a building over the resting place of a respected person. Food is often shared there too.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Their poems are still sung, in Punjabi and Sindhi. Bulleh Shah wrote in Punjabi. Shah Abdul Latif wrote in Sindhi.'},
    {who:'danyal',face:'wow',say:'So that is why so many people listened! Kind teachers, shared food, and songs in their own language. Daal helps too.'},
    {who:'zoya',face:'happy',say:'So: Sufis shared food and sang in people\'s own languages, and many people listened.'}
  ],
  why:[
    {q:'But WHY sing in Punjabi or Sindhi?',a:'People understand their own language best. A song in the language you speak is easy to follow and easy to remember.'},
    {q:'But WHY share food with everyone?',a:'Sufis taught kindness to all, whoever you are. A hungry visitor was welcome to eat.'},
    {q:'Did everyone change their faith at once?',a:'No. Many historians say Islam spread slowly in Punjab and Sindh, over hundreds of years. Sindh changed slowly after {{trade}} and 712 too.'}
  ],
  turn:[
    {type:'teach',c:'sufi-songs',q:'Mithu squawks: "Sufis spoke only Arabic, and people listened because they were paid!" What do you tell him?',opts:['No: kindness and local songs',{t:'Yes, they spoke only Arabic',m:'sufi-arabic'},{t:'Yes, people were paid to listen',m:'sufi-paid'}],a:0,why:'The poets sang in Punjabi and Sindhi. People came for kindness, shared food and songs.',hint:'Which languages did the poets sing in?'},
    {c:'sufi-kindness',q:'Who could eat at the langar, the shared meal?',opts:['Anyone at all who came',{t:'Only Muslim visitors',m:'sufi-muslimsonly'},'Only rich visitors'],a:0,why:'Langar was open to anyone who came. Sufis taught kindness to all.',hint:'Think of who sat down to eat Bibi Gul\'s daal.'},
    {c:'sufi-songs',uses:['shrine'],q:'What is a shrine?',opts:['A tomb people visit',{t:'A shop or a busy market',m:'sufi-shrineshop'},'A small clay lamp'],a:0,why:'A shrine is a building over the resting place of a respected person, and people visit it.',hint:'Think of the places on the name cards, where people still go.'},
    {c:'sufi-kindness',q:'Which sentence is true?',opts:['Shrines are still visited today',{t:'Everyone changed faith in one day',m:'sufi-fast'},{t:'Nobody visits shrines any more',m:'sufi-forgotten'}],a:0,why:'Many people still visit the shrines today. And many historians say the change was slow, over hundreds of years.',hint:'Think of the shrines and poems Bibi Gul named.'},
    {type:'fill',c:'sufi-songs',q:'Shah Abdul Latif\'s shrine is at Bhit Shah, in ___.',bank:['Sindh',{t:'Punjab',m:'sufi-province'},'Lahore'],a:'Sindh',why:'Shah Abdul Latif\'s shrine at Bhit Shah is in Sindh.',hint:'Look at which box the toy kept for Shah Abdul Latif.'},
    {c:'sufi-kindness',transfer:true,q:'A street kitchen gives free food to anyone hungry. Which Sufi idea is it like?',opts:['Sharing food with everyone',{t:'Paying people to come in',m:'sufi-paid'},{t:'Speaking only in Arabic',m:'sufi-arabic'}],a:0,why:'Sufis shared food with anyone who came. A kitchen that feeds anyone hungry does the same.',hint:'Think of who sat down to eat Bibi Gul\'s daal.'}
  ],
  more:[
    {c:'sufi-kindness',q:'A hungry stranger of another faith reaches a Sufi meeting place at meal time. What would happen?',opts:[{t:'Only Muslims could eat there',m:'sufi-muslimsonly'},'They would be welcome to eat',{t:'They would be paid to stay',m:'sufi-paid'}],a:1,why:'Langar was shared with anyone who came. Sufis taught kindness to all.'},
    {c:'sufi-kindness',q:'Many historians say Sufis helped Islam spread in Punjab and Sindh. Which words fit how it spread?',opts:[{t:'All at once, in a single day',m:'sufi-fast'},{t:'Quickly, as people were paid',m:'sufi-paid'},'Slowly, over hundreds of years'],a:2,why:'Many historians say the change was slow. It took hundreds of years.'},
    {c:'sufi-songs',q:'A poet wants farmers in a Punjab village to follow every word of a new song. What is the best plan?',opts:['Sing it in Punjabi',{t:'Sing it only in Arabic',m:'sufi-arabic'},'Sing it with no words'],a:0,why:'People understand their own language best. Sufi poets in Punjab sang in Punjabi.'},
    {c:'sufi-songs',q:'Your cousin visits a Sufi shrine in Sehwan and hears a poem sung there today. What does this show?',opts:[{t:'Sehwan is a city in Punjab',m:'sufi-province'},'People still visit and sing there',{t:'A shrine is a kind of market',m:'sufi-shrineshop'}],a:1,why:'Many people still visit the shrines, and the poems are still sung. Sehwan is in Sindh.'}
  ],
  recall:[
    {c:'sindh-traders',q:'How do historians think Islam first reached Sindh?',opts:['With traders on dhows',{t:'With an army in 712',m:'sindh-armyfirst'},{t:'Over the northern mountains',m:'sindh-north'}],a:0,why:'Historians think Muslim traders sailed to Sindh\'s coast by dhow before 712, so Islam likely came by sea first.'},
    {c:'seal-mystery',q:'A guide says: "We know exactly why the Indus cities emptied." Is that right?',opts:['No: historians still disagree',{t:'Yes: everyone agrees it was a flood',m:'seal-onesure'},{t:'No: historians just made it up',m:'seal-makeup'}],a:0,why:'Nobody knows for sure. Historians suggest several reasons and they disagree.'},
    {c:'sindh-712',q:'After 712, did everyone in Sindh change at once?',opts:['No: change was slow',{t:'Yes, in a single year',m:'sindh-allatonce'},'No: nothing ever changed'],a:0,why:'After 712 people in Sindh changed slowly, over hundreds of years.'}
  ],
  gadget:{id:'clay-chiragh',name:'Clay Chiragh',line:'A small clay lamp, lit for everyone. Mithu sits as close as he is allowed.'},
  next:{beats:[
    {who:'gul',face:'happy',say:'Tomorrow we take the bus to Lahore, to a garden made for a ruler of many lands.'},
    {who:'zoya',face:'smug',say:'Riddle: left is right and right is left, yet nothing is wrong. What am I?'},
    {who:'mithu',face:'think',say:'Mithu knows! A samosa!'}
  ],teaser:'The emperor\'s mirror garden'}
});
})();
