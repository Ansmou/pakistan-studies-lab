/* World 3, chapter 7 (room 3.7): Fair Day. Folklore, fairs (melas) and festivals. Stage 1 finale: the case of the washed-out postcards is solved.
   Sort toy: eight cards into Old story (3), Fair (2), Festival (3). Names from the Fixed facts only; dates and details of the fairs are left out (check).
   Case: card 7 is this mela drawn from the top of the big wheel. Sherbaz walks in and hides nothing: he guided travellers, drew a card at each stop, posted them as a puzzle. */
(function(){
PL.word({id:'folklore',w:'folklore',say:'FOKE-lor',room:'3.7',mean:'Old stories, songs and sayings that people pass on by telling and singing them aloud, for hundreds of years.',ex:'Heer Ranjha is a piece of Punjabi folklore.',root:'Folk means people, and lore means things people know and teach. So folklore is what the people know.',ur:'لوک ادب',formal:'Folklore is the traditional stories, songs, sayings and customs of a people, passed on by word of mouth from one generation to the next.'});
PL.word({id:'festival',w:'festival',say:'FES-tih-vul',room:'3.7',mean:'A special time of the year when many people celebrate together.',ex:'Families visit each other and share sweets at a festival.',root:'From the Latin word festivus, which means joyful, like a feast day.',ur:'تہوار',formal:'A festival is a special day or time, often once a year, that a community celebrates together with customs such as visiting, food, music or games.'});

NEXT.concept({id:'mela-folk',name:'Folklore: old stories told aloud',world:'w3',room:'3.7',
  sum:'Folklore is old stories, songs and sayings passed on aloud for hundreds of years. Tellers tell them a little differently each time. Heer Ranjha comes from Punjab, Sohni Mahiwal is told in both Punjab and Sindh, Sassi Punnun comes from Sindh and Balochistan, and Umar Marvi from Sindh and the Thar. They are stories, not news.',
  dinner:'Which old story or song does someone in your family know by heart? Who told it to them?',
  home:'Ask an older person for a story or a song they heard when they were small. Tell it to someone else this week.'});
NEXT.concept({id:'mela-fairs',name:'Fairs and festivals',world:'w3',room:'3.7',
  sum:'A fair (mela) is a gathering with stalls, crafts, animals, music and rides, such as the Sibi Mela in Balochistan or the Lok Mela in Islamabad. Fairs happen in villages and towns too. A festival is a special time people celebrate: Eid, Independence Day on 14 August, the Shandur Polo Festival in the mountains. People in Pakistan celebrate other festivals too, such as Christmas, Holi and Nowruz (a spring new year).',
  dinner:'What is the difference between a fair and a festival? Can a fair be part of a festival?',
  home:'Draw a fair with three stalls. Then write down one festival your family celebrates and one thing you do on that day.'});

NEXT.misc({id:'mela-news',c:'mela-folk',kid:'Folk tales are old stories told for hundreds of years. They are not news reports about what happened yesterday.',parent:'A child may take a story that is told as if it really happened for a true report.',talk:'Ask: how can a story be very old and still not be news? What does a teller change each time?'});
NEXT.misc({id:'mela-same',c:'mela-fairs',kid:'A fair and a festival are different. A fair is a gathering with stalls, crafts and rides. A festival is a special time people celebrate. A fair can happen at festival time, but the words do not mean the same.',parent:'A child may hear both words at the same event and treat them as two names for one thing.',talk:'Ask: what do you find at a fair? What makes a day a festival?'});
NEXT.misc({id:'mela-cityonly',c:'mela-fairs',kid:'Fairs happen in villages and towns as well as in big cities.',parent:'A child may think anything big and lively belongs to a big city.',talk:'Ask: have you been to a fair in a small town or village? What was on sale?'});
NEXT.misc({id:'mela-booksonly',c:'mela-folk',kid:'Folklore was told and sung aloud for hundreds of years. Books came later.',parent:'A child may think a story is only real if it is written down.',talk:'Ask: which stories or songs do you know that nobody ever wrote down for you?'});

NEXT.episode({
  id:'w3-mela',title:'Fair Day',world:'w3',room:'3.7',age:'8+',
  scene:'mela',concepts:['mela-folk','mela-fairs'],words:['folklore','festival'],
  hook:[
    {who:'narrator',say:'The Qandeelpur spring mela, in the evening. Fairy lights blink over the stalls. A dhol drummer drums, a painted truck is parked by the swings, and the big wheel turns slowly against the sky.'},
    {who:'danyal',face:'cheer',say:'One, two, three, four jalebis! One for me, one for me, one for me, and one for Mithu.'},
    {who:'mithu',face:'cheer',say:'Mithu has no stamps! Mithu has jalebi!'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'My grandfather’s mela! I said I would stay home, but I could not resist. I have not smelled hot jalebis in years.'},
    {who:'narrator',say:'On a little stage, a storyteller starts an old love story from Punjab. Two young people loved each other long ago, and their road was full of trouble. Everyone hushes.'},
    {who:'danyal',face:'worry',say:'Did that happen this morning? Is it on the news?'},
    {who:'zoya',face:'smug',holds:{zoya:'riddle'},say:'Card seven, at last. It shows THIS mela, drawn from high up: the big wheel and the red-striped stall. Drawn from the top of the wheel. By someone with binoculars.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Stories, stalls, and a big wheel, all in one evening. Are a story, a fair and a festival all the same thing?'}
  ],
  predict:{q:'Is a festival the same as a fair?',c:'mela-fairs',truth:'diff',opts:[
    {k:'diff',label:'No, they are different',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M14 74 L14 46 L34 30 L54 46 L54 74 Z" fill="#e2574c"/><circle cx="76" cy="38" r="12" fill="#f2b63c"/><path d="M76 20 L76 14 M94 38 L100 38 M58 38 L52 38" stroke="#f2b63c" stroke-width="4" stroke-linecap="round"/><rect x="62" y="56" width="26" height="18" rx="4" fill="#4a90d9"/></svg>'},
    {k:'same',label:'Yes, two words for one thing',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="36" cy="50" r="18" fill="#4a90d9"/><circle cx="64" cy="50" r="18" fill="#4a90d9"/><rect x="30" y="46" width="40" height="8" rx="4" fill="#17395c"/></svg>',m:'mela-same'},
    {k:'food',label:'A festival is a kind of food',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="50" cy="54" r="26" fill="#f2b63c"/><path d="M38 54 Q50 40 62 54 Q50 68 38 54" fill="none" stroke="#e2574c" stroke-width="5"/></svg>'}]},
  toyTip:'Tap a card, then tap the box where it belongs: an old story, a fair or a festival. A wrong box gives you a clue.',
  toy:{type:'sort',prompt:'Eight names from the mela notice board. Is each one an old story, a fair or a festival?',
    bins:[{id:'tale',label:'Old story (folk tale)'},{id:'fair',label:'Fair (mela)'},{id:'fest',label:'Festival (special time)'}],
    items:[
      {t:'Heer Ranjha',bin:'tale',hint:'A love story from Punjab, told for hundreds of years.'},
      {t:'Sassi Punnun',bin:'tale',hint:'An old story told in Sindh and Balochistan, for hundreds of years.'},
      {t:'Umar Marvi',bin:'tale',hint:'An old story from Sindh and the Thar, told aloud for hundreds of years.'},
      {t:'Sibi Mela',bin:'fair',hint:'A mela in Balochistan, with stalls, crafts and animals.'},
      {t:'Lok Mela, Islamabad',bin:'fair',hint:'A fair with stalls, crafts and music from every province.'},
      {t:'Eid ul-Fitr',bin:'fest',hint:'A special day to celebrate: families visit each other, wear new clothes and share sweets.'},
      {t:'Independence Day, 14 August',bin:'fest',hint:'A special day to celebrate, once a year.'},
      {t:'Shandur Polo Festival',bin:'fest',hint:'A special time to celebrate, up in the mountains. It says festival in its name.'}],
    need:8},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='diff'?'You said they are different. Yes! Three old stories, two fairs and three festivals: three different boxes.':(E.pred==='same'?'You said two words for one thing. Careful: look at the boxes. Fairs and festivals went in different ones.':'You said a festival is a kind of food. Careful: sweets are eaten at festivals, but a festival is a special time, not a food.');}},
    {who:'gul',face:'think',say:'Heer Ranjha, Sassi Punnun and Umar Marvi are old stories. They are not news. They were told and sung aloud for hundreds of years, and each teller tells them a little differently.'},
    {who:'danyal',face:'wow',say:'So the storyteller on the stage was not reading a news report. Phew. I was worried about those two.'},
    {who:'gul',face:'happy',say:'A fair, or mela, is a gathering with stalls, crafts, animals, music and rides. The Sibi Mela is in Balochistan. The Lok Mela in Islamabad brings crafts and music from every province.'},
    {who:'zoya',face:'think',say:'And fairs are not only in big cities. Our own mela is in a small town.'},
    {who:'gul',face:'happy',say:'A festival is a special time people celebrate. Families visit each other at Eid, and have new clothes and sweets. Pakistan also celebrates 14 August, the day of {{independence}}.'},
    {who:'gul',face:'smug',say:'The Shandur Polo Festival happens in the mountains. People in Pakistan celebrate other festivals too, such as Christmas, Holi and Nowruz, a spring new year.'},
    {who:'narrator',say:'Zoya takes card seven and presses it on Master Barkat’s painted map, right on the spot for Qandeelpur. The last card is here.'},
    {who:'sherbaz',face:'happy',holds:{sherbaz:'binoculars'},say:'Khush amdeed to the mela, everyone! I came in on the evening bus. Yes, that is a soft pencil behind my ear.'},
    {who:'zoya',face:'smug',holds:{zoya:'riddle'},say:'Evidence, in order. One: binoculars doodles in every corner. Two: soft pencil, like a guide who sketches clouds. Three: a dried apricot petal under the string.'},
    {who:'zoya',face:'smug',say:'Four: a postmark that said ZA. Danyal said PIZZA. Bibi Gul said HUNZA. Five: faint pencil at the bottom of card six, saying baz. Six: this view, from the top of the big wheel.'},
    {who:'sherbaz',face:'cheer',say:'Guilty! And proud of my detectives. Last spring I guided travellers all over Pakistan. I drew a card at each stop, and one here at the mela.'},
    {who:'sherbaz',face:'happy',say:'This spring I posted them to you as a puzzle. Then a storm soaked my mail bag. I never told a lie, you know. A good guide never spoils a surprise.'},
    {who:'gul',face:'smug',say:'And the rain did the washing. Sherbaz, you are not in trouble. You are just a little damp. Now, our two new words.'},
    {who:'gul',face:'happy',say:'{{folklore|Folklore}} is old stories, songs and sayings passed on aloud. A {{festival}} is a special time people celebrate together. Different words, different things.'},
    {who:'zoya',face:'smug',say:'Pakistan has old love stories, big fairs and happy festivals that people share together.'},
    {who:'gul',face:'happy',say:'Master Barkat, we met the land for your grandfather: its mountains, rivers and people.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Thank you. He would have loved every card. And every jalebi.'}
  ],
  why:[
    {q:'But WHY do old stories last so long?',a:'People love them, so they tell them again and sing them in their own languages. Each family and each teller keeps them alive. That is one reason each language keeps its own stories, like the books in Master Barkat’s library.'},
    {q:'But WHY do people have fairs?',a:'To meet friends, buy and sell crafts and animals, hear music and try the rides. A fair is a place where a whole town or village comes together.'},
    {q:'But WHY celebrate together?',a:'Sharing makes a happy day happier. Every group has its own special days, and families and neighbours share sweets, visits and music.'}
  ],
  turn:[
    {type:'teach',c:'mela-folk',q:'Mithu squawks: "Folk tales are true news from yesterday!" What do you tell him?',opts:[{t:'Yes, true news from yesterday',m:'mela-news'},'No, old stories told aloud',{t:'No, they are only written in books',m:'mela-booksonly'}],a:1,why:'Folk tales are old stories told and sung aloud for hundreds of years. They are not news.',hint:'Look at the three bins in the toy.'},
    {c:'mela-fairs',q:'What is a fair (mela)?',opts:['Stalls, crafts, music and rides',{t:'Just another word for a festival',m:'mela-same'},'An old love story'],a:0,why:'A fair has stalls, crafts, animals, music and rides. A festival is a special time people celebrate.',hint:'A fair has stalls; a festival is a special day.'},
    {c:'mela-fairs',q:'Where do fairs happen in Pakistan?',opts:['In many places',{t:'Only in the very biggest cities',m:'mela-cityonly'},'Nowhere any more'],a:0,why:'Fairs happen in big cities, towns and villages. Our own mela is in a small town.',hint:'Think of where you are standing right now.'},
    {c:'mela-folk',q:'How was folklore passed on for hundreds of years?',opts:['Told and sung aloud',{t:'Only written in thick books',m:'mela-booksonly'},'By text message'],a:0,why:'Folklore was told and sung aloud long before most people had books.',hint:'Think of the storyteller on the little stage.'},
    {type:'fill',c:'mela-fairs',q:'Eid and Independence Day are each a ___.',bank:['festival',{t:'fair',m:'mela-same'},'folk tale'],a:'festival',why:'Eid and 14 August are special times people celebrate. That is a festival.',hint:'A festival is a special day to celebrate.'},
    {c:'mela-folk',transfer:true,q:'At a family wedding, a grandmother sings a song her own grandmother sang. That song is part of...',opts:['Folklore',{t:'The news',m:'mela-news'},'A megacity'],a:0,why:'A song passed on aloud from grandmother to grandchild is folklore.',hint:'Think how the song travelled from one person to the next.'}
  ],
  more:[
    {c:'mela-folk',q:'Two grandfathers tell the same old tale, but some parts are different. What does this show?',opts:[{t:'One of them must be reading the news',m:'mela-news'},'Folk tales change a little when retold',{t:'A tale only counts if it is in a book',m:'mela-booksonly'}],a:1,why:'Folklore is passed on aloud, and each teller tells it a little differently.'},
    {c:'mela-folk',q:'Which of these is folklore?',opts:[{t:'A report of what happened yesterday',m:'mela-news'},{t:'A story that is found only in new books',m:'mela-booksonly'},'An old song passed on by singing it'],a:2,why:'Folklore is old stories, songs and sayings passed on aloud.'},
    {c:'mela-fairs',q:'Which of these is a festival, not a fair?',opts:['Nowruz, a spring new year',{t:'Rows of stalls selling crafts',m:'mela-same'},{t:'A ground full of rides and stalls',m:'mela-same'}],a:0,why:'A festival is a special time people celebrate. A fair is a gathering with stalls and rides.'},
    {c:'mela-fairs',q:'A small village wants to hold a mela with stalls and music. Can it?',opts:[{t:'No, only big cities can hold fairs',m:'mela-cityonly'},'Yes, villages can hold fairs too',{t:'No, a mela is only another word for Eid',m:'mela-same'}],a:1,why:'Fairs happen in villages and towns as well as in big cities.'}
  ],
  recall:[
    {c:'lang-many',q:'Do all families in Pakistan speak one language at home?',opts:['No, many different ones',{t:'Yes, everyone speaks only Urdu',m:'lang-oneonly'},'Yes, everyone speaks only English'],a:0,why:'Families in Pakistan speak many languages and dialects at home. Urdu links them all.',hint:'Think of the three languages Danyal heard at the station.'},
    {c:'lang-urdu',q:'Why is Urdu important for Pakistan?',opts:['It links people everywhere',{t:'It is every family’s home language',m:'lang-urdufirst'},'It is a kind of song'],a:0,why:'Urdu is the national language that links people from every province, though not every family speaks it at home.',hint:'Think of the tea seller whom everybody understood.'},
    {c:'admin-provinces',q:'Which city is the capital of Khyber Pakhtunkhwa?',opts:['Peshawar',{t:'Quetta',m:'admin-swap'},'Islamabad'],a:0,why:'Peshawar is the capital of Khyber Pakhtunkhwa. Quetta is the capital of Balochistan, and Islamabad is the capital of the whole country.',hint:'Each province has its own capital city.'}
  ],
  gadget:{id:'mela-ticket',name:'Mela Ticket',line:'A ticket for the big wheel: ADMIT ONE DETECTIVE (AND ONE PARAKEET).'},
  next:{beats:[
    {who:'sherbaz',face:'happy',holds:{sherbaz:'binoculars'},say:'Next time I will write the names in waterproof ink. And I will bring dried apricots for everyone.'},
    {who:'danyal',face:'cheer',say:'Seven places, seven cards, one fair. Best case ever. Can we eat now?'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'New label for the map table: SEVEN POSTCARDS. WASHED BY RAIN. FOUND BY DETECTIVES.'},
    {who:'mithu',face:'cheer',say:'And one parakeet!'}
  ],to:'w4-reformers',teaser:'Coming next: Three Teachers'}
});
})();
