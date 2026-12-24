/* World 4, chapter 6 (room 4.6): Three Papers, One Question. Delhi Proposals (March 1927), Nehru Report (August 1928), Jinnah's Fourteen Points (March 1929). Simon Commission: seven British members, no Indians, came in 1928.
   Highlight toy: two notices retold in simple words; find 3 differences (separate votes, one third of the centre seats, strong provinces).
   Brain-buster: 24 chairs, a third = 8, a quarter = 6, 8 - 6 = 2. Red letter N of POINTS, so far LISTEN (Zoya's slip). */
(function(){
PL.word({id:'minority',w:'minority',say:'my-NOR-ih-tee',room:'4.6',mean:'A smaller group among a bigger one.',ex:'In most of British India, Muslims were a minority.',root:'From the Latin word minor, which means smaller.',formal:'A minority is a group that is smaller in number than the rest of the population it lives among.'});

NEXT.concept({id:'points-papers',name:'Three plans for India',world:'w4',room:'4.6',
  sum:'The Delhi Proposals (1927), the Nehru Report (1928) and Jinnah’s Fourteen Points (1929) gave different plans for India. They did not agree on separate votes, centre seats or how strong the provinces should be.',
  dinner:'Two people want the same thing but plan it differently. How could they find out where they differ?',
  home:'Ask two people at home to plan the same outing. Lay the plans side by side and find three differences.'});
NEXT.concept({id:'points-minority',name:'Keeping a smaller group’s voice safe',world:'w4',room:'4.6',
  sum:'A minority is a smaller group among a bigger one. A big question for India was how to keep its voice safe. The three papers gave three answers.',
  dinner:'When most people in a group want one thing, how can the others still be heard?',
  home:'Think of a time when you wanted something different from most of your group. What helped you to be heard?'});

NEXT.misc({id:'points-same',c:'points-papers',kid:'Two shopping lists can both say fruit and still differ. One has apples, one has mangoes. The three papers differed too.',parent:'A child may think papers about one question must give one answer.',talk:'Ask: can two plans for the same day be different?'});
NEXT.misc({id:'points-order',c:'points-papers',kid:'The Delhi Proposals came first, in 1927. The Nehru Report followed in 1928, and the Fourteen Points in 1929.',parent:'A child may think the most famous paper came first.',talk:'Ask: which is the smallest year, 1927, 1928 or 1929?'});
NEXT.misc({id:'points-people',c:'points-papers',kid:'It is easy to think fourteen people wrote the Fourteen Points. The number counts the points. Jinnah gave them.',parent:'A child may read the number in a title as a number of people.',talk:'Ask: if a list is called Ten Rules, what are there ten of?'});
NEXT.misc({id:'points-simon',c:'points-papers',kid:'Many people first think Indians sat on the Simon Commission. All seven of its members were British.',parent:'A child may assume that a group looking at India’s future had Indians in it.',talk:'Ask: how would you feel if others planned your birthday without asking you?'});
NEXT.misc({id:'points-small',c:'points-minority',kid:'A smaller group is made of people too, and what they need still matters. A fair plan listens to them.',parent:'A child may think the bigger number settles everything.',talk:'Ask: if most of us want one game, what about the one who cannot play it?'});
NEXT.misc({id:'points-quarter',c:'points-minority',kid:'Cut one roti into three equal pieces, and one the same size into four. The thirds are bigger. A third is more than a quarter.',parent:'A child may think a quarter is bigger because four is bigger than three.',talk:'Ask: would you share a cake with three people or with four? Which slice is bigger?'});

NEXT.episode({
  id:'w4-papers',title:'Three Papers, One Question',world:'w4',room:'4.6',age:'10+',
  scene:'longTable',guest:'feroze',concepts:['points-papers','points-minority'],words:['minority'],
  hook:[
    {who:'narrator',say:'Sunday at the long table. Mr Feroze opens envelope six, headed FOURTEEN POINTS. Out slide three folded papers, dated 1927, 1928 and 1929.'},
    {who:'mithu',face:'smug',say:'Mithu has one point. More seeds!'},
    {who:'feroze',face:'happy',holds:{feroze:'ink-roller'},say:'Stop press! In 1928 a British group, the Simon Commission, came to look at how India should be governed. It had seven members, and not one was Indian.'},
    {who:'danyal',face:'wow',say:'They planned a feast for Indians and did not invite any?'},
    {who:'gul',face:'think',say:'Many Indians told it to go back. In those years, Indian leaders also wrote plans of their own.'},
    {who:'gul',face:'happy',say:'The plans often speak of the centre. That means the main council for all India. A province is one large part of the country.'},
    {who:'zoya',face:'think',say:'All three papers answer the same question. But do they give the same answer?'}
  ],
  predict:{q:'Two plans, one year apart. Will they agree?',c:'points-papers',truth:'differ',opts:[
    {k:'differ',label:'On some things, not others',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="14" y="22" width="32" height="56" rx="4" fill="#ffffff" stroke="#17395c" stroke-width="4"/><rect x="54" y="22" width="32" height="56" rx="4" fill="#ffffff" stroke="#17395c" stroke-width="4"/><path d="M20 38 H40 M60 38 H80" stroke="#4a90d9" stroke-width="5"/><path d="M20 58 H40" stroke="#4a90d9" stroke-width="5"/><path d="M60 58 H80" stroke="#e2574c" stroke-width="5"/></svg>'},
    {k:'same',label:'Yes, on everything',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M30 40 H70 M30 60 H70" stroke="#17395c" stroke-width="9" stroke-linecap="round"/></svg>',m:'points-same'},
    {k:'none',label:'No, not on one thing',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#e2574c" stroke-width="9" stroke-linecap="round"/></svg>'}]},
  toyTip:'Read notice one, then notice two. Tap a part of notice two that asks for something different.',
  toy:{type:'highlight',prompt:'Notice two is not the same as notice one. Tap the three parts that ask for something different.',
    text:'NOTICE ONE. The Nehru Report, 1928. Indians should govern India. Everyone should vote in one shared box. Muslims should have about one quarter of the centre seats. Sindh can be its own province. The centre should be strong. NOTICE TWO. The Fourteen Points, 1929. This paper is also about how Indians should govern India. [[Muslims should keep their own separate votes]]. Muslims should have [[one third of the centre seats]]. Sindh must be its own province. [[The provinces should be strong]].',
    need:3,
    decoys:[
      {t:'Sindh must be its own province',hint:'Good eye: notice one had rules about money for Sindh. Now find a bigger difference.'},
      {t:'Everyone should vote in one shared box',hint:'That is notice one. Now look at notice two.'},
      {t:'The centre should be strong',hint:'That is notice one. Now look at notice two.'},
      {t:'how Indians should govern India',hint:'Both notices are about that. Look for a clearer difference.'}
    ],
    notes:['Notice one wanted one shared box.','Notice one said about one quarter. One third is more.','Notice one wanted a strong centre.'],
    miss:'Compare it with notice one.'},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='differ'?'You said they would agree on some things, not others. Just so! You found three real differences.':(E.pred==='same'?'You said they would agree on everything. The notices show three real differences, though both speak of Sindh.':'You said they would agree on nothing. Look again: both want Indians to have power, and both speak of Sindh.');}},
    {who:'gul',face:'think',say:'The differences were the votes, the centre seats and the provinces. These notices are retold in simple words, with only a few points from each paper.'},
    {who:'gul',face:'think',say:'A {{minority}} is a smaller group among a bigger one. In most of British India, Muslims were a minority. How could their voice be kept safe?'},
    {who:'feroze',face:'think',say:'The first paper, the Delhi Proposals of 1927: Muslim leaders, with Jinnah, offered to give up separate votes for other protections. One was a third of the centre seats.'},
    {who:'gul',face:'think',say:'The Nehru Report came from a group led by Motilal Nehru. It said: one shared vote, so people choose together.'},
    {who:'gul',face:'think',say:'Jinnah’s Fourteen Points said: keep clear safeguards, or protections, so Muslims are sure to be heard.'},
    {who:'narrator',say:'On the card, the N in POINTS is printed in red. Zoya lays out her letters: L, I, S, T, E, N.'},
    {who:'zoya',face:'cheer',say:'LISTEN! The show was called LISTEN. Case closed!'}
  ],
  why:[
    {q:'But WHY ask for a third and not a quarter?',a:'A third is more seats. With more seats, a smaller group has a stronger voice when the council decides.'},
    {q:'But WHY did it matter who sat on the Simon Commission?',a:'People want a say in their own future. No Indian had a seat in the group that came to study it.'},
    {q:'But WHY strong provinces?',a:'In some provinces most people were Muslims. A strong province could give them more say there.'}
  ],
  turn:[
    {type:'teach',c:'points-papers',q:'Mithu read a note on the shop wall: "All three papers asked for the same thing." Is the note right?',opts:[
      {t:'Yes: they all gave one and the same plan',m:'points-same'},
      'No: they gave three different answers',
      {t:'No: the Fourteen Points came before both',m:'points-order'}],a:1,
      why:'The three papers answered the same question in different ways. The Fourteen Points came last.',hint:'Think of the three differences you tapped.'},
    {type:'order',c:'points-papers',q:'Put the three papers in order, earliest first.',items:['Delhi Proposals','Nehru Report','Fourteen Points'],why:'1927, then 1928, then 1929.',hint:'The first was made in Delhi by Muslim leaders.'},
    {c:'points-minority',q:'What is a minority?',opts:[
      {t:'A group too small to matter at all',m:'points-small'},
      'The group that has the most people',
      'A smaller group among a bigger one'],a:2,
      why:'A minority is a smaller group among a bigger one, and its voice matters too.',hint:'Minor means smaller.'},
    {c:'points-papers',q:'What upset many Indians about the Simon Commission?',opts:[
      'Not one of its members was Indian',
      {t:'Its Indian members would not speak',m:'points-simon'},
      'It had written the Fourteen Points'],a:0,
      why:'All seven members were British, though the group came to look at how India should be governed.',hint:'Remember what Danyal said about the feast.'},
    {c:'points-papers',q:'Who gave the Fourteen Points?',opts:[
      {t:'A team of fourteen',m:'points-people'},
      'Muhammad Ali Jinnah',
      'Motilal Nehru'],a:1,
      why:'Jinnah gave the Fourteen Points in March 1929. The number counts the points.',hint:'He also helped with the Delhi Proposals.'},
    {type:'num',c:'points-minority',hard:true,q:'A pretend council has 24 chairs. How many more chairs is a third than a quarter?',a:2,unit:'chairs',min:0,max:12,step:1,
      why:'A third of 24 is 8 and a quarter is 6. 8 − 6 = 2.',hint:'Share the 24 chairs into 3 equal groups, then into 4.'},
    {c:'points-minority',transfer:true,q:'In a class of 30, three children cannot eat nuts. How should the class plan a picnic?',opts:[
      {t:'Bring nuts, since 27 children can eat them',m:'points-small'},
      'Ask the three, and pack food safe for them',
      'Call off the picnic, so that nobody can go'],a:1,
      why:'The three are a minority. Asking them and planning for their need keeps them safe and included.',hint:'Who could be left out, or come to harm?'}
  ],
  more:[
    {c:'points-papers',q:'A museum label says: The Fourteen Points, 1929. What did this paper say about votes?',opts:[
      {t:'One shared vote, as in the Nehru Report',m:'points-same'},
      'Fourteen votes for each person in India',
      'Muslims should keep their separate votes'],a:2,
      why:'The Nehru Report wanted one shared vote. The Fourteen Points wanted Muslims to keep separate votes.'},
    {c:'points-papers',q:'A pen friend asks who sat on the Simon Commission. What do you write?',opts:[
      'Seven British members and no Indians',
      {t:'Seven Indians chosen by their parties',m:'points-simon'},
      {t:'British and Indian members together',m:'points-simon'}],a:0,
      why:'The Simon Commission had seven British members and no Indians.'},
    {c:'points-minority',q:'One council plan gives a group a quarter of the seats, another a third. Which gives more?',opts:[
      {t:'A quarter, as four is more than three',m:'points-quarter'},
      'A third, as each of three parts is bigger',
      'Neither, as both shares are the same size'],a:1,
      why:'Cut the seats into three parts and each part is bigger than if you cut them into four.'},
    {c:'points-minority',q:'A school club has a few members who live far away. How can it treat them fairly?',opts:[
      {t:'Skip them, as they are only a few',m:'points-small'},
      'Ask what they need before choosing',
      {t:'Let the biggest group pick it all',m:'points-small'}],a:1,
      why:'A smaller group’s voice matters. Asking them first helps to keep it safe.'}
  ],
  recall:[
    {c:'khil-end',q:'Why did the Khilafat Movement lose its aim in 1924?',opts:[
      {t:'Britain closed the job of caliph',m:'khil-british'},
      'Turkey itself ended the caliph’s job',
      'India chose a new caliph of its own'],a:1,
      why:'Turkey’s own leaders ended the job of caliph, so there was nothing left to protect.',hint:'Which country did the news come from?'},
    {c:'khil-why',q:'In 1918, where did the caliph rule as a king?',opts:[
      {t:'In India, over all its people',m:'khil-ruler'},
      'In Turkey, where he was sultan',
      'In Britain, beside its own king'],a:1,
      why:'The caliph was the sultan of Turkey. Many Muslims in India looked to him, but he did not rule India.',hint:'Think of the stamp drawn on envelope five.'},
    {c:'pact-together',q:'A label says: "After the Lucknow Pact of 1916, Congress and the League never disagreed again." Is it right?',opts:[
      {t:'Yes, as a pact lasts for ever',m:'pact-forever'},
      'No, they later differed again',
      'No, they never made any pact'],a:1,
      why:'The pact showed that a deal could be done, but the two parties did not agree for ever.',hint:'Did a deal in one year settle every later question?'}
  ],
  gadget:{id:'three-way-folder',name:'Three-Way Folder',line:'A folder with three pockets. Danyal keeps a biscuit in each one.'},
  next:{to:'w4-london',beats:[
    {who:'feroze',face:'smug',say:'LISTEN is a fine word. But I count three envelopes still closed, Detective Zoya.'},
    {who:'zoya',face:'worry',say:'Let me check that. Oh. Three. The case is open again.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Take envelope seven home. The fog is too thick for a journey, and this one goes all the way to London.'},
    {who:'danyal',face:'cheer',say:'London! Do I need a ticket? And a sandwich?'}
  ],teaser:'Round Tables in London'}
});
})();
