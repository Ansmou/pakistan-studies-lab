/* World 3 "Peaks, Rivers and People", chapter 6 (room 3.6): Many Tongues, One Song. People in Pakistan speak many languages (no count: books differ);
   Urdu is the national language that links people from every province; English is also used; a dialect is a local way of speaking a language.
   Case clue 6: faint pencil "...baz" at the bottom of card 6 (Master Barkat off the list). Card 6 is only "Khush amdeed" (Urdu, welcome).
   Sort toy "Word Wheel": 8 languages into Punjab / Sindh / KP and Balochistan / All over Pakistan.
   Numbers the toy produces: 2 in Punjab (Punjabi, Saraiki), 1 in Sindh (Sindhi), 4 in KP and Balochistan (Pashto, Hindko, Balochi, Brahui), 1 for all (Urdu). The sort kit allows 4 bins at most, so KP and Balochistan share one box (said on screen). */
(function(){
PL.word({id:'national-language',w:'national language',say:'NASH-un-ul LANG-gwij',room:'3.6',mean:'A language a country picks to link all its people. In Pakistan it is Urdu.',ex:'Urdu is the national language, so a family from Peshawar and a family from Karachi can talk to each other in it.',root:'National comes from the Latin word natio, which means a people born in one land. Language comes from the Latin word lingua, which means tongue.',ur:'قومی زبان',formal:'A national language is a language that a country uses to unite its people across regions. Pakistan’s national language is Urdu, and English is also an official language.'});
PL.word({id:'dialect',w:'dialect',say:'DY-uh-lekt',room:'3.6',mean:'A local way of speaking a language, with its own words and sounds.',ex:'Two cousins in the same language may say a few words differently. Each way is a dialect.',root:'From the Greek word dialektos, which means a way of speaking.',ur:'بولی',formal:'A dialect is a form of a language spoken in one area or by one group, with its own words, sounds or grammar. It is a proper way of speaking, not a mistake.'});

NEXT.concept({id:'lang-many',name:'Many languages and dialects',world:'w3',room:'3.6',
  sum:'People in Pakistan speak many languages and dialects, such as Punjabi, Saraiki, Sindhi, Pashto, Hindko, Balochi and Brahui, and in the far north Shina, Balti, Burushaski and Wakhi. Books count them in different ways, so there is no one number. Each language keeps its own songs, poems and stories.',
  dinner:'Name three languages spoken in Pakistan. Why might two books give different counts?',
  home:'Ask someone at home to teach you one word in a language you do not speak. Write it down and ask where that language is spoken.'});
NEXT.concept({id:'lang-urdu',name:'Urdu, the national language',world:'w3',room:'3.6',
  sum:'Urdu is the national language of Pakistan. It links people from every province, so they can talk, read the same news and fill in the same forms. English is also used, in offices and colleges. Urdu is the home language of some families, and other families speak another language at home.',
  dinner:'Why is it useful to have one language that people from every province understand? Why keep home languages too?',
  home:'Collect a few words that mean the same in two languages you hear, such as water, bread or welcome, and say them aloud together.'});

NEXT.misc({id:'lang-oneonly',c:'lang-many',kid:'People in Pakistan speak Punjabi, Sindhi, Pashto, Balochi and many more, not only Urdu. Urdu is the national language.',parent:'Urdu is the language of the news and of many films, so a child may think it is the only one.',talk:'Ask: which language do you hear at home, and which one on the news?'});
NEXT.misc({id:'lang-urdufirst',c:'lang-urdu',kid:'Urdu is the home language of some families. Many other families speak another language at home and learn Urdu as well.',parent:'A child who speaks Urdu at home may think every home does.',talk:'Ask: which language do your grandparents speak with their friends?'});
NEXT.misc({id:'lang-swap',c:'lang-many',kid:'Sindhi is mostly spoken in Sindh. Pashto is mostly spoken in Khyber Pakhtunkhwa and Balochi in Balochistan.',parent:'Many language names and four provinces are easy to mix up.',talk:'Ask: which languages go with Punjab? Which go with Balochistan?'});
NEXT.misc({id:'lang-dialectwrong',c:'lang-many',kid:'A dialect is a local way of speaking a language. It is a proper way of talking, not a mistake.',parent:'People sometimes say "that is only a dialect" as if it were lesser, so a child may pick that up.',talk:'Ask: do you say any words differently from a cousin? Is either of you wrong?'});
NEXT.misc({id:'lang-oneper',c:'lang-many',kid:'Most provinces have several languages. For example, Punjabi and Saraiki are both spoken in Punjab, and Pashto and Hindko in Khyber Pakhtunkhwa.',parent:'A tidy map of one language per province is easy to remember but too simple.',talk:'Ask: can two languages be spoken in the same place?'});

NEXT.episode({
  id:'w3-tongues',title:'Many Tongues, One Song',world:'w3',room:'3.6',age:'8+',
  scene:'library',concepts:['lang-many','lang-urdu'],words:['national-language','dialect'],
  hook:[
    {who:'narrator',say:'Master Barkat’s library on a spring afternoon. The window is open and a breeze turns the pages. SQUEAK! The trunk’s hinge complains as the lid moves.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Hmm, let me look closer. These shelves hold books in Urdu, Punjabi, Sindhi, Pashto, Balochi, Saraiki, Brahui, Hindko and more.'},
    {who:'zoya',face:'think',say:'Card six shows a family waving at a painted door. Only two words survive: "Khush amdeed". It is Urdu for "welcome".'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Hmm, there is faint pencil at the bottom of the card: "...baz". That is not my name, so I am off your list.'},
    {who:'danyal',face:'cheer',say:'Bazaar! Snacks!'},
    {who:'zoya',face:'smug',say:'Sherbaz. But a detective needs the sender to show up.'},
    {who:'mithu',face:'cheer',say:'Mithu speaks Parakeet!'},
    {who:'gul',face:'think',say:'This card has no place, only a word. Where in Pakistan would people understand it?'}
  ],
  predict:{q:'Do all families in Pakistan speak the same language at home?',c:'lang-many',truth:'many',opts:[
    {k:'many',label:'No, many different ones',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="10" y="14" width="36" height="24" rx="8" fill="#4a90d9"/><rect x="54" y="26" width="36" height="24" rx="8" fill="#2f9e6b"/><rect x="14" y="54" width="36" height="24" rx="8" fill="#e2574c"/><rect x="56" y="68" width="34" height="22" rx="8" fill="#f2b63c"/></svg>'},
    {k:'urdu',label:'Yes, every family speaks only Urdu',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="14" y="30" width="72" height="40" rx="10" fill="#2f9e6b"/><circle cx="30" cy="50" r="5" fill="#fff"/><circle cx="50" cy="50" r="5" fill="#fff"/><circle cx="70" cy="50" r="5" fill="#fff"/></svg>',m:'lang-oneonly'},
    {k:'english',label:'Yes, they all speak English',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="14" y="30" width="72" height="40" rx="10" fill="#4a90d9"/><circle cx="30" cy="50" r="5" fill="#fff"/><circle cx="50" cy="50" r="5" fill="#fff"/><circle cx="70" cy="50" r="5" fill="#fff"/></svg>'}]},
  toyTip:'Tap a language, then tap the place where it is mostly spoken. A wrong box gives you a clue.',
  toy:{type:'sort',prompt:'Where is each language mostly spoken? Many are spoken in more than one place. KP is short for Khyber Pakhtunkhwa. Only four boxes fit, so KP and Balochistan share one.',
    bins:[{id:'punjab',label:'Punjab'},{id:'sindh',label:'Sindh'},{id:'west',label:'KP and Balochistan'},{id:'all',label:'All over Pakistan'}],
    items:[
      {t:'Punjabi',bin:'punjab',hint:'Punjabi is mostly spoken in Punjab.'},
      {t:'Saraiki',bin:'punjab',hint:'Mostly in south Punjab, and in nearby areas too.'},
      {t:'Sindhi',bin:'sindh',hint:'Sindhi is named after the province of Sindh, where it is mostly spoken.'},
      {t:'Pashto',bin:'west',hint:'Mostly in Khyber Pakhtunkhwa (KP), and also in parts of Balochistan.'},
      {t:'Hindko',bin:'west',hint:'Hindko is mostly spoken in parts of Khyber Pakhtunkhwa (KP).'},
      {t:'Balochi',bin:'west',hint:'Balochi shares its name with Balochistan, where it is mostly spoken.',m:'lang-swap'},
      {t:'Brahui',bin:'west',hint:'Brahui is mostly spoken in Balochistan.'},
      {t:'Urdu',bin:'all',hint:'Urdu is the national language. People understand it in every province.',m:'lang-urdufirst'}],
    need:8},
  reveal:[
    {who:'barkat',face:'happy',say:function(E){return E.pred==='many'?'You said many different ones. Yes! The toy needed bins for different places, and still Urdu did not fit in just one place.':(E.pred==='urdu'?'You said every family speaks only Urdu. Look at the toy again: Punjabi, Sindhi, Pashto and Balochi each have a home place of their own.':'You said they all speak English. English is used in offices and colleges, but the toy shows families speaking Punjabi, Sindhi, Pashto, Balochi and more at home.');}},
    {who:'barkat',face:'think',say:'People in Pakistan speak many languages. Books count them in different ways, so we will not give a number.'},
    {who:'barkat',face:'happy',say:'Home languages include Punjabi, Saraiki, Sindhi, Pashto, Hindko, Balochi and Brahui. In the far north people also speak Shina, Balti, Burushaski and Wakhi.'},
    {who:'gul',face:'think',say:'The toy had room for only four boxes, so KP and Balochistan shared one. Each of the two has its own languages, songs and stories.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Each language keeps its own songs, poems and stories. Long ago, {{sufi|Sufi}} poets sang in the languages that ordinary people spoke.'},
    {who:'mithu',face:'cheer',say:'Mithu will teach Parakeet to everybody!'},
    {who:'barkat',face:'smug',say:'Then it needs a song, Mithu. Every language keeps one. You may write it on the wheel.'},
    {who:'barkat',face:'think',say:'Now look at Urdu in its own bin. Urdu is the {{national-language|national language}}: the language a country picks to link all its people.'},
    {who:'barkat',face:'happy',say:'Many people in every province understand Urdu, so it links them. English is also used, in offices and colleges.'},
    {who:'narrator',say:'Master Barkat pins card six in the MIDDLE of his big painted map. Ribbons run from it to every part. "Khush amdeed" is Urdu, and people understand it all over Pakistan.'},
    {who:'zoya',face:'think',say:'One more word bothers me. What is a dialect?'},
    {who:'barkat',face:'happy',say:'A {{dialect}} is a local way of speaking a language, with its own words and sounds. It is a proper way of talking, not a mistake.'},
    {who:'gul',face:'think',say:'People sometimes disagree about whether a way of speaking is a language or a dialect. We will pick neither.'},
    {who:'barkat',face:'think',say:'The government and local groups help many of these languages with books, radio, TV and schools.'},
    {who:'danyal',face:'cheer',say:'So my cousin who says "roti" a little differently is not wrong? Good. I was about to argue about lunch.'},
    {who:'gul',face:'smug',say:'People in Pakistan speak many languages, and Urdu helps everyone talk to each other.'}
  ],
  why:[
    {q:'But WHY have one national language?',a:'People from different places can then talk to each other, read the same news and fill in the same forms.'},
    {q:'But WHY keep home languages?',a:'They hold songs, stories and family talk. If a language is lost, its stories can be lost too.'},
    {q:'But WHY do people disagree about language or dialect?',a:'People use different rules to decide, and speakers feel differently. Both views are heard, and the toy does not pick one.'}
  ],
  turn:[
    {type:'teach',c:'lang-many',q:'Mithu squawks: "Pakistan has many languages!" Zoya says everyone speaks only Urdu. Who is right?',opts:[{t:'Zoya: Urdu is the only one spoken',m:'lang-oneonly'},'Mithu: people speak many languages',{t:'Neither: each province has only one',m:'lang-oneper'}],a:1,why:'Many languages are spoken in Pakistan. Urdu is the national language that links people from every province.',hint:'Look at the bins in the toy.'},
    {type:'fill',c:'lang-many',q:'Sindhi is mostly spoken in ___.',bank:['Sindh',{t:'Balochistan',m:'lang-swap'},'Khyber Pakhtunkhwa'],a:'Sindh',why:'Sindhi is mostly spoken in Sindh, the province it is named after.',hint:'Look at the Sindh bin in the toy.'},
    {c:'lang-urdu',uses:['national-language'],q:'What does Urdu do as the national language?',opts:['It links people across provinces',{t:'It is every family’s home language',m:'lang-urdufirst'},'It is only used for poems'],a:0,why:'Urdu is the national language that links people from every province. Many families speak another language at home.',hint:'Urdu went in its own bin.'},
    {c:'lang-many',q:'How many languages does each province have?',opts:['Often several',{t:'Exactly one each',m:'lang-oneper'},'Not a single one'],a:0,why:'Many provinces have several languages. In the toy, Punjab got two languages, Punjabi and Saraiki.',hint:'Count the languages in the Punjab bin in the toy.'},
    {c:'lang-many',uses:['dialect'],q:'What is a dialect?',opts:['A local way of speaking',{t:'A wrong or broken way of talking',m:'lang-dialectwrong'},'A kind of local map'],a:0,why:'A dialect is a local way of speaking a language. It is a proper way of talking, not a mistake.',hint:'Think of Danyal’s cousin saying a word a little differently.'},
    {c:'lang-many',transfer:true,q:'Your cousin in another city says some words differently from you, in the same language. What is that?',opts:['A dialect',{t:'Talking wrongly',m:'lang-dialectwrong'},'A new country'],a:0,why:'The same language, spoken a little differently in another place, is a dialect.',hint:'Think of a local way of speaking.'}
  ],
  more:[
    {c:'lang-many',q:'Two children in Khyber Pakhtunkhwa speak different languages at home. Can that be true?',opts:[{t:'No, each province has only one',m:'lang-oneper'},'Yes, such as Pashto and Hindko',{t:'No, everyone speaks only Urdu',m:'lang-oneonly'}],a:1,why:'Most provinces have several languages. Pashto and Hindko are both spoken in this one.'},
    {c:'lang-many',q:'Which language is matched with the place where it is mostly spoken?',opts:['Balochi, mostly in Balochistan',{t:'Sindhi, mostly in Balochistan',m:'lang-swap'},{t:'Pashto, mostly in Sindh',m:'lang-swap'}],a:0,why:'Balochi is mostly spoken in Balochistan. Sindhi is mostly spoken in Sindh.'},
    {c:'lang-urdu',q:'A child speaks Balochi at home and learns Urdu as well. Is that usual?',opts:[{t:'No, every family speaks Urdu at home',m:'lang-urdufirst'},'No, a person can only learn one of them','Yes, many speak something else at home'],a:2,why:'Urdu is the home language of some families. Many others speak another language at home.'},
    {c:'lang-urdu',q:'How does a national language help people who live far apart?',opts:['It lets them share the same news',{t:'It is the first language of them all',m:'lang-urdufirst'},'It means they must all live nearby'],a:0,why:'People from every province can talk, read the same news and fill in the same forms.'}
  ],
  recall:[
    {c:'admin-provinces',q:'What is the capital of Balochistan?',opts:['Quetta',{t:'Peshawar',m:'admin-swap'},'Lahore'],a:0,why:'Quetta is the capital of Balochistan. Peshawar is the capital of Khyber Pakhtunkhwa.',hint:'Think of the City Badge cards.'},
    {c:'admin-islamabad',q:'Which city is Pakistan’s capital today?',opts:['Islamabad',{t:'Karachi',m:'admin-karachi'},'Quetta'],a:0,why:'Islamabad is the capital of the whole country. Karachi was the first capital.',hint:'It is the white city below green hills.'},
    {c:'clim-zones',q:'Why is Karachi often milder than the desert?',opts:['Cool breezes come off the sea',{t:'Seaside places are the hottest',m:'clim-seahot'},'It is very high in the hills'],a:0,why:'Karachi is by the sea, and sea breezes cool it. Places near the sea are not always the hottest.',hint:'Think of the four kinds of climate.'}
  ],
  gadget:{id:'word-wheel',name:'Word Wheel',line:'A paper wheel of language names. Mithu wrote PARAKEET on it in green.'},
  next:{beats:[
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'My grandfather loved the Qandeelpur spring mela. It is this Saturday. Go, and tell me everything.'},
    {who:'danyal',face:'cheer',say:'A mela! Jalebis, swings and a big wheel!'},
    {who:'zoya',face:'smug',holds:{zoya:'riddle'},say:'Card seven is still a mystery. I think its sender will be there.'},
    {who:'mithu',face:'cheer',say:'Mithu will keep the postcards safe!'},
    {who:'gul',face:'happy',say:'In a waterproof box, Mithu. Thank you.'}
  ],teaser:'Fair Day',to:'w3-mela'}
});
})();
