/* World 1 "Bricks and Gardens", chapter 2: Seals Nobody Can Read (w1-seals). Sort toy: do we know it, or is it still a mystery? */
(function(){
PL.word({id:'seal',w:'seal',say:'SEEL',room:'1.2',mean:'A small carved stamp. Pressed into soft clay, it leaves a picture and signs.',ex:'The trader pressed his seal into the clay to mark his goods.',root:'From a Latin word meaning a small picture or sign. (The sea animal has the same spelling, but comes from a different old word.)',ur:'مہر',formal:'A seal is an engraved object used to press a mark or design into clay or wax.'});
PL.word({id:'evidence',w:'evidence',say:'EV-ih-dens',room:'1.2',mean:'Things you can see or hold that show what really happened.',ex:'The brick drains are evidence that the Indus people planned their cities.',root:'From a Latin word meaning "clear to see".',ur:'ثبوت',formal:'Evidence is information, such as objects or records, used to show that something is true.'});

NEXT.concept({id:'seal-evidence',name:'Evidence from things left behind',world:'w1',room:'1.2',sum:'We learn about the past from things people left behind, called evidence: bricks, drains, seals, beads and pots.',dinner:'What could a future archaeologist learn about us from the things in our kitchen?',home:'Pick three things in your room. What would they tell a future detective about you?'});
NEXT.concept({id:'seal-mystery',name:'Still a mystery',world:'w1',room:'1.2',sum:'Some things are still a mystery: nobody can read the Indus writing yet, and historians disagree about why the cities emptied.',dinner:'Is "nobody knows yet" a good answer? Why can a mystery still be exciting?',home:'Look at an old photo or object at home. What can you tell from it, and what stays a mystery?'});

NEXT.misc({id:'seal-animal',c:'seal-evidence',kid:'Lots of people think a seal is the sea animal. An Indus seal is a small carved stamp that leaves a picture when you press it into clay.',parent:'Children often know only one meaning of the word "seal".',talk:'Ask: what else can the word "seal" mean? (A stamp, closing an envelope.)'});
NEXT.misc({id:'seal-readable',c:'seal-mystery',kid:'Lots of people think experts can read the Indus writing. Nobody has read it yet.',parent:'Children often assume every old kind of writing has been read.',talk:'Ask: what would you need to read a writing that nobody knows?'});
NEXT.misc({id:'seal-books',c:'seal-evidence',kid:'Lots of people think we only learn about the past from books. For the Indus cities we use things people left, like bricks, drains and seals.',parent:'Children often think the past is only known through written books.',talk:'Ask: what could we learn about a house just by looking at it?'});
NEXT.misc({id:'seal-nothing',c:'seal-evidence',kid:'Lots of people think "a mystery" means we know nothing at all. We know a lot about the Indus cities, and only a few big questions are still open.',parent:'Children often treat "not everything is known" as "nothing is known".',talk:'Ask: name one thing we know about the Indus cities, and one thing nobody knows.'});
NEXT.misc({id:'seal-makeup',c:'seal-mystery',kid:'Lots of people think historians just make things up. They use evidence, and they say clearly when they are not sure.',parent:'Children often hear "we are not sure" as "it is invented".',talk:'Ask: how can you tell a guess from a fact that has evidence?'});
NEXT.misc({id:'seal-unicornreal',c:'seal-mystery',kid:'Lots of people think the unicorn seal proves unicorns were real. It is a carving of a one-horned animal, and some people think it is a bull seen from the side.',parent:'Children often take a picture or carving as proof that the thing was real.',talk:'Ask: if I draw a dragon, does that prove dragons are real?'});
NEXT.misc({id:'seal-onesure',c:'seal-mystery',kid:'Lots of people think everyone agrees why the Indus cities emptied. Nobody knows for sure, and historians suggest several reasons.',parent:'Children often expect history to have one settled answer.',talk:'Ask: why might two people look at the same evidence and disagree?'});

NEXT.episode({
  id:'w1-seals',title:'Seals Nobody Can Read',world:'w1',room:'1.2',age:'8+',scene:'ruins',guest:'areeba',
  concepts:['seal-evidence','seal-mystery'],words:['seal','evidence'],
  hook:[
    {who:'narrator',say:'The finds tent at Mohenjo-daro, next morning. Eight label cards lie on a long table. Beside them sits one small carved stone stamp.'},
    {who:'areeba',face:'happy',holds:{areeba:'brush'},say:'This little stamp is an Indus seal. It is more than 4,000 years old. Look: an animal with one horn, and some signs above it.'},
    {who:'mithu',face:'think',say:'Seal? Where is its flipper?'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Not that kind of seal, Mithu. No flippers, no fish. I shall write a label: STAMP, NOT SWIMMER.'},
    {who:'zoya',face:'smug',holds:{zoya:'riddle'},say:'Detective notes. Suspect for our missing seal: Billo, the ginger cat from our lane. His tail curls like a hook.'},
    {who:'danyal',face:'think',say:'Billo loves samosa crumbs. Is that evidence, Zoya?'},
    {who:'zoya',face:'think',say:'Not yet. Evidence means real clues that show what happened. A good detective collects some first.'},
    {who:'areeba',face:'happy',say:'Archaeologists work the same way. We look at what people left behind. But some of my cards still puzzle me.'},
    {who:'danyal',face:'think',say:'Which things do we really know about the Indus people? And which are still a puzzle?'}
  ],
  predict:{q:'Can anyone read the writing on a unicorn seal?',c:'seal-mystery',truth:'no',opts:[
    {k:'no',label:'Nobody can read it yet',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#d9b98a"/><text x="50" y="66" font-size="48" text-anchor="middle" fill="#6b4a2b">?</text></svg>'},
    {k:'yes',label:'Yes, experts read it all',icon:'<svg viewBox="0 0 100 100"><path d="M12 24 H46 V80 H12 Z M54 24 H88 V80 H54 Z" fill="#fff8e6" stroke="#6b4a2b" stroke-width="4"/><path d="M20 38 H38 M20 50 H38 M20 62 H38 M62 38 H80 M62 50 H80 M62 62 H80" stroke="#6b4a2b" stroke-width="4"/></svg>',m:'seal-readable'},
    {k:'dict',label:'Only if we dig up their dictionary',icon:'<svg viewBox="0 0 100 100"><rect x="22" y="12" width="56" height="76" rx="6" fill="#7a4a2a"/><rect x="30" y="20" width="40" height="22" rx="3" fill="#f3e4bb"/><text x="50" y="38" font-size="18" text-anchor="middle" fill="#7a4a2a">A-Z</text></svg>'}]},
  toyTip:'Tap a card, then tap the box it belongs in.',
  toy:{type:'sort',prompt:'Do we know it, or is it still a mystery? Tap a card, then a box.',
    bins:[{id:'know',label:'We know (from finds)'},{id:'myst',label:'Still a mystery'}],
    items:[
      {t:'They made same-size bricks',bin:'know',hint:'Archaeologists measured many bricks, and they matched.'},
      {t:'What their writing says',bin:'myst',hint:'Nobody can read the signs yet.',m:'seal-readable'},
      {t:'They had covered drains',bin:'know',hint:'We can still see the drains and their brick lids at the ruins.'},
      {t:'What they called themselves',bin:'myst',hint:'Nobody knows the name they used for themselves.'},
      {t:'They carved animals on seals',bin:'know',hint:'We hold the seals in our hands, and we can see the animals.'},
      {t:'Who ruled the cities',bin:'myst',hint:'Nobody is sure who was in charge.'},
      {t:'They sent goods to far lands',bin:'know',hint:'Indus seals were found far away, in today\'s Iraq.'},
      {t:'Why the cities emptied',bin:'myst',hint:'Historians suggest several reasons, and they still disagree.',m:'seal-onesure'}
    ],need:8},
  reveal:[
    {who:'areeba',face:'happy',holds:{areeba:'brush'},say:function(E){return E.pred==='no'?'You said nobody can read it yet. Right! Experts have tried hard, but the Indus writing is still unread.':(E.pred==='yes'?'You said experts can read it. A fair guess! But nobody has read the Indus writing yet.':'You said we would need their dictionary. Clever! No find shows the signs next to a language we can read, so the writing is still unread.');}},
    {who:'areeba',face:'think',say:'What we know about them comes from {{evidence}}: things people left behind, which show us what they did.'},
    {who:'danyal',face:'cheer',say:'So a samosa crumb on my shirt is evidence that I ate a samosa?'},
    {who:'areeba',face:'cheer',say:'Exactly, very good evidence. A {{seal}} is evidence too: a small carved stamp. Pressed into soft clay, it leaves a picture and signs.'},
    {who:'gul',face:'think',say:'Four cards we can explain, and four still a mystery. But a mystery does not mean we know nothing. Bricks, drains and seals tell us a great deal.'},
    {who:'gul',face:'think',say:'Why the cities emptied is still open. Historians suggest floods, a river changing course, drier weather, worn-out land or less trade. They disagree.'},
    {who:'areeba',face:'happy',say:'Nobody knows yet. Maybe one day you will read it.'},
    {who:'zoya',face:'smug',say:'So we learn about the Indus people from things they left, but nobody can read their writing yet.'}
  ],
  why:[
    {q:'But WHY can we not read the writing?',a:'The signs are short, and no find shows them next to a language we can already read.'},
    {q:'Was the unicorn real?',a:'The seal shows a one-horned animal, drawn from the side. Some people think it is a bull seen from the side. Nobody knows for sure.'},
    {q:'What were seals for?',a:'Many people think they were used to stamp goods, a bit like a name stamp on a parcel.'}
  ],
  turn:[
    {type:'teach',c:'seal-evidence',q:'Mithu squawks: "No books, so we know NOTHING about them!" What do you tell him?',opts:['We learn from things they left',{t:'Right: only books can tell us',m:'seal-books'},{t:'Right: so we know nothing at all',m:'seal-nothing'}],a:0,why:'Bricks, drains and seals are evidence. We can learn a lot from things people left, even with no books.',hint:'Think about the eight cards on the table.'},
    {c:'seal-evidence',q:'What is an Indus seal?',opts:['A carved stamp',{t:'A sea animal',m:'seal-animal'},{t:'A page from a book',m:'seal-books'}],a:0,why:'An Indus seal is a small carved stamp. Pressed into clay, it leaves a picture and signs.',hint:'Remember what Mithu asked about flippers.'},
    {c:'seal-mystery',q:'Why did the Indus cities empty?',opts:['Historians still disagree',{t:'Everyone agrees: a flood',m:'seal-onesure'},{t:'Historians just guess wildly',m:'seal-makeup'}],a:0,why:'Nobody knows for sure. Historians suggest several reasons and give their evidence, but they disagree.',hint:'Did Bibi Gul name one reason, or several?'},
    {type:'fill',c:'seal-evidence',q:'Things left behind that tell us about the past are ___.',bank:['evidence',{t:'stories',m:'seal-makeup'},'treasure'],a:'evidence',why:'Evidence is something you can see or hold that shows what happened. Bricks and seals are evidence.',hint:'Evidence is something you can hold or see.',uses:['evidence']},
    {c:'seal-mystery',q:'The seal shows a one-horned animal. What can we say?',opts:['Some think it is a bull',{t:'It proves unicorns were real',m:'seal-unicornreal'},{t:'Experts have read what it says',m:'seal-readable'}],a:0,why:'It is a carving of a one-horned animal, seen from the side. Some think it is a bull. A carving does not prove an animal was real.',hint:'Think about what Dr Areeba said about the animal.'},
    {c:'seal-evidence',transfer:true,q:'You find an old bus ticket inside a library book. What is it?',opts:['Evidence of a trip',{t:'Proof that nothing happened',m:'seal-nothing'},{t:'Just a made-up bedtime story',m:'seal-makeup'}],a:0,why:'A ticket is a real thing someone left behind. It is evidence that someone took a trip.',hint:'Is a ticket something you can hold and look at?'}
  ],
  more:[
    {c:'seal-evidence',q:'You want to know what children ate at a very old school. What would be good evidence?',opts:['Old lunch tins found at the school',{t:'Nothing, unless a book tells you',m:'seal-books'},'A guess based on your own lunch'],a:0,why:'Lunch tins are things people left behind. They can show us what people did.'},
    {c:'seal-evidence',q:'Diggers in an old Indus house find a lump of dry clay with a picture pressed into it. What most likely made the picture?',opts:[{t:'A flipper of a seal from the sea',m:'seal-animal'},'A page torn out of an old book','A small carved stamp, called a seal'],a:2,why:'An Indus seal is a small carved stamp. Pressed into soft clay, it leaves a picture and signs. The clay is evidence too.'},
    {c:'seal-mystery',q:'What makes the Indus writing so hard to read?',opts:[{t:'Experts can, but they keep it secret',m:'seal-readable'},'No find pairs it with a known language',{t:'The signs were made up by historians',m:'seal-makeup'}],a:1,why:'The signs are short, and no find shows them next to a language we can already read.'},
    {c:'seal-mystery',q:'A museum card says an old Indus city emptied “perhaps” because of floods. Why does it say “perhaps”?',opts:['Nobody knows the reason for sure',{t:'Everyone agrees it was the floods',m:'seal-onesure'},{t:'The writer is just making it up',m:'seal-makeup'}],a:0,why:'Historians suggest several reasons and disagree. Good writers say when they are not sure.'}
  ],
  recall:[
    {c:'indus-planned',q:'A photo shows a straight brick street with a covered drain beside it. What does it tell us?',opts:['Planners built the city',{t:'Nobody planned old towns',m:'indus-messy'},'A flood came last week'],a:0,why:'Straight streets and covered drains show that the Indus builders planned their cities.',hint:'Think about the pretend town in the rain.'},
    {c:'indus-river',q:'A brick wall is labelled Mohenjo-daro. Which country is it in today?',opts:['Pakistan',{t:'Egypt, beside the Nile',m:'indus-egypt'},'Greece, beside the sea'],a:0,why:'Mohenjo-daro is in Sindh, in today\'s Pakistan.',hint:'Mohenjo-daro is in Sindh. Find Sindh on a map.'},
    {c:'indus-river',q:'Dr Areeba carefully digs up an old brick. What is her job called?',opts:['An archaeologist',{t:'A dinosaur hunter',m:'indus-dino'},'A bricklayer'],a:0,why:'Archaeologists dig up things that people left behind, like old bricks.',hint:'Think of who digs up things that people left.'}
  ],
  gadget:{id:'clay-stamp-pad',name:'Clay Stamp Pad',line:'Press, lift, and a picture appears. Mithu pressed his foot in it.'},
  next:{beats:[
    {who:'narrator',scene:'lanternHouse',say:'Back at Lantern House that night, Zoya finds the seal\'s paper label under the map table. One corner is nibbled.'},
    {who:'mithu',face:'smug',say:'Mithu has no teeth! Mithu knows! 1979!'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'Not 1979, Mithu. Hmm. And look: someone has moved the model dhow onto the old map chest.'},
    {who:'danyal',face:'wow',say:'A boat? Who sailed to Sindh, long ago?'}
  ],teaser:'A boat to Debal'}
});
})();
