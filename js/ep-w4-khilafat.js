/* World 4, chapter 5 (room 4.5): News from Turkey. The First World War ends with Turkey on the losing side (1918), the Khilafat Committee (1919), Congress joins with peaceful non-cooperation (1920), non-cooperation stops (February 1922), Turkey ends the job of caliph (March 1924).
   Order toy: five linked events, no years on the cards. Years in the reveal. 1924 - 1919 = 5 (num). Red letter E (card HOPE), so far LISTE.
   Faith is told as history. The 1922 event is not named or described. */
(function(){
PL.word({id:'caliph',w:'caliph',say:'KAY-lif',room:'4.5',mean:'A leader whom many Muslims in the world looked to. In 1918 this was the sultan, the king, of Turkey.',ex:'Many Muslims in India worried about what would happen to the caliph.',root:'From the Arabic word khalifa, which means one who comes after.',formal:'The caliph was a leader regarded by many Muslims as a successor in the leadership of their community.'});
PL.word({id:'non-cooperation',w:'non-cooperation',say:'non koh-op-uh-RAY-shun',room:'4.5',mean:'Refusing, peacefully, to take part. People handed back titles and stayed away from British courts and schools.',ex:'In 1920 Congress joined, and non-cooperation began.',root:'Non is Latin for not. Cooperate comes from Latin words that mean to work together.',formal:'Non-cooperation is the peaceful refusal to take part in the work of a government as a form of protest.'});

NEXT.concept({id:'khil-why',name:'Why the Khilafat Movement began',world:'w4',room:'4.5',
  sum:'After the First World War, Turkey was on the losing side. Many Muslims in India worried about the caliph, a leader they looked to, and started the Khilafat Movement in 1919.',
  dinner:'Why might something that happens far away matter a great deal to people here?',
  home:'Think of some news from another country that people you know talked about. Why did it matter to them?'});
NEXT.concept({id:'khil-end',name:'How the Khilafat Movement faded',world:'w4',room:'4.5',
  sum:'Congress joined with peaceful non-cooperation, which stopped in 1922. In 1924 Turkey itself ended the job of caliph, and the movement faded. People had learned to work together and to be heard.',
  dinner:'If the thing you were working for is gone, is the work you did wasted?',
  home:'Lay out five small events from your morning in order. Say how each one led to the next.'});

NEXT.misc({id:'khil-ruler',c:'khil-why',kid:'A common idea is that the caliph ruled India. He did not: in 1918 the caliph was the sultan of Turkey.',parent:'A child may think a leader people care about must be the ruler of their own land.',talk:'Ask: can you look up to someone who does not rule your country?'});
NEXT.misc({id:'khil-alone',c:'khil-why',kid:'Muslims started the movement, and then others joined. Mohandas Gandhi came in during 1919, and Congress in 1920.',parent:'A child may think a cause that began with one group stayed with that group.',talk:'Ask: why might people join a cause that started with their neighbours?'});
NEXT.misc({id:'khil-fight',c:'khil-why',kid:'Picture a child who will not join a game and sits quietly. No pushing, no hitting. Non-cooperation was a peaceful way of saying no.',parent:'A child may think any protest means fighting.',talk:'Ask: how can a person say no without hurting anyone?'});
NEXT.misc({id:'khil-british',c:'khil-end',kid:'It is easy to think the British ended the job of caliph. It was Turkey’s own new leaders, in 1924.',parent:'A child may assume that whoever ruled India made every big decision.',talk:'Ask: which country was the caliph’s job in? Who was deciding things there?'});
NEXT.misc({id:'khil-onereason',c:'khil-end',kid:'More than one thing mattered. Gandhi stopped non-cooperation in 1922, and Turkey ended the job of caliph in 1924.',parent:'A child may want one cause for one result.',talk:'Ask: can two different things weaken the same plan?'});
NEXT.misc({id:'khil-nothing',c:'khil-end',kid:'A team can lose a match and still learn to play together. The movement lost its aim, but many people had learned to work together.',parent:'A child may think that if an aim is lost, the whole effort was useless.',talk:'Ask: what can you learn from a plan that did not reach its aim?'});

NEXT.episode({
  id:'w4-khilafat',title:'News from Turkey',world:'w4',room:'4.5',age:'12+',ready:false,
  scene:'press',guest:'feroze',concepts:['khil-why','khil-end'],words:['caliph','non-cooperation'],
  hook:[
    {who:'narrator',say:'Evening in the print shop. Tea steams on a stack of paper, and the old radio reads out a cricket score.'},
    {who:'mithu',face:'think',say:'No buzz!'},
    {who:'danyal',face:'cheer',say:'No biscuits either, Mithu. We all have problems.'},
    {who:'feroze',face:'wow',holds:{feroze:'ink-roller'},say:'Stop press! Envelope five says HOPE, with a Turkish stamp drawn on it. Now, where are my glasses?'},
    {who:'zoya',face:'smug',say:'On your forehead, Mr Feroze. Both pairs.'},
    {who:'gul',face:'think',say:'Far from here, in Turkey, lived the caliph, a leader many Muslims looked to. News about him came by telegraph, a machine that sent messages along a wire.'},
    {who:'danyal',face:'wow',say:'Could it send a samosa along the wire?'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'Only words. Yet those words led to a movement, many people acting together for one aim. Later it went quiet.'},
    {who:'zoya',face:'think',say:'So how could news from Turkey fill the streets of India? And why did it all go quiet?'}
  ],
  predict:{q:'The Khilafat Movement faded after 1924. Why, do you think?',c:'khil-end',truth:'gone',opts:[
    {k:'gone',label:'Its aim was gone',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="50" cy="50" r="30" fill="none" stroke="#4a90d9" stroke-width="6" stroke-dasharray="10 9"/><circle cx="50" cy="50" r="7" fill="#c9d3ea"/></svg>'},
    {k:'brit',label:'The British ended the caliph’s job',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="26" y="20" width="48" height="62" rx="5" fill="#ffffff" stroke="#17395c" stroke-width="4"/><path d="M36 36 H64 M36 48 H64" stroke="#17395c" stroke-width="4"/><circle cx="58" cy="67" r="9" fill="#e2574c"/></svg>',m:'khil-british'},
    {k:'fight',label:'It lost a great battle',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M30 18 V84" stroke="#8c4a2c" stroke-width="7" stroke-linecap="round"/><path d="M34 22 H74 L62 36 L74 50 H34 Z" fill="#f2b63c"/></svg>',m:'khil-fight'}]},
  toyTip:'Put the five events in order, from first to last. Non-cooperation means refusing, peacefully, to take part.',
  toy:{type:'order',prompt:'Each event leads to the next. Put them in order.',
    items:[
      'The First World War ends. Turkey is on the losing side.',
      'Worried Muslims in India form a Khilafat Committee.',
      'Congress joins in: peaceful non-cooperation begins.',
      'Gandhi stops non-cooperation after some violence.',
      'Turkey itself ends the job of caliph.'
    ],
    hints:[
      'Something must happen to worry people first.',
      'People form a committee because they are worried.',
      'Others can only join a movement that has begun.',
      'You can only stop what has started.',
      'This took away the movement’s aim, so what is left to ask for?'
    ]},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='gone'?'You said its aim was gone. The last link in your chain shows just that. Yet there is more than one link to think about.':(E.pred==='brit'?'You said the British ended the caliph’s job. Look at the last card: Turkey did that itself. Then the aim was gone.':'You said it lost a great battle. There is no battle in your chain. Turkey ended the job itself, so the aim was gone.');}},
    {who:'gul',face:'think',say:'A {{caliph}} was a leader many Muslims in the world looked to. In 1918 that was Turkey’s sultan, its king. Turkey lost the war, and many Muslims in India feared for him.'},
    {who:'gul',face:'think',say:'In 1919 they formed a committee. This was the Khilafat Movement. The brothers Mohammad Ali and Shaukat Ali were among its leaders.'},
    {who:'gul',face:'happy',say:'Mohandas Gandhi joined them in 1919, and Congress in 1920. {{non-cooperation|Non-cooperation}} means refusing, peacefully, to take part: handing back titles and staying away from British courts and schools.'},
    {who:'gul',face:'think',say:'In February 1922 a protest turned violent, and Gandhi stopped non-cooperation. In March 1924 Turkey ended the job of caliph.'},
    {who:'zoya',face:'think',say:'So why did it fade? Some say Gandhi’s stop broke it. Others say Turkey’s decision ended its aim. Both are in the chain.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Yet something stayed. Many people had learned to work together and to be heard.'},
    {who:'narrator',say:'On the card, one letter is printed in red: E. Zoya adds it to her list: L, I, S, T, E.'},
    {who:'danyal',face:'worry',say:'So it is not a shopping list? I had already added mangoes.'}
  ],
  why:[
    {q:'But WHY did Congress join?',a:'Many of its leaders hoped that Hindus and Muslims would stand together and be heard.'},
    {q:'But WHY did Turkey end the job itself?',a:'Turkey’s new leaders wanted a different kind of country.'},
    {q:'But WHY did it matter in India later?',a:'Many people felt that, after the movement faded, Congress and the League trusted each other less.'}
  ],
  turn:[
    {type:'teach',c:'khil-end',q:'Mithu says: "Turkey ended the job of caliph." Danyal thinks the British did it. Who is right?',opts:[
      {t:'Danyal: the British ended it after the war',m:'khil-british'},
      'Mithu: Turkey’s own leaders ended it in 1924',
      {t:'Neither: the caliph went on to rule India',m:'khil-ruler'}],a:1,
      why:'Turkey’s own new leaders ended the job of caliph in March 1924. Mithu is right.',hint:'Think of the last link in the chain. Which country acted?'},
    {type:'fill',c:'khil-why',q:'Refusing, peacefully, to take part is called ___.',bank:['non-cooperation','fighting','voting'],a:'non-cooperation',why:'Non-cooperation is a peaceful refusal, such as handing back a title.',hint:'It begins with the word for not.'},
    {c:'khil-why',q:'Who took part in the movement?',opts:[
      {t:'Muslims alone, with nobody else at all',m:'khil-alone'},
      {t:'Soldiers who were sent off to fight',m:'khil-fight'},
      'Many Muslims, and Congress joined them'],a:2,
      why:'Muslim leaders began it. Mohandas Gandhi joined in 1919, and Congress in 1920.',hint:'Think of the third link in the chain.'},
    {c:'khil-end',q:'What did the movement leave behind?',opts:[
      'People had learned to act together',
      {t:'Nothing at all came out of it',m:'khil-nothing'},
      {t:'A new caliph who lived in India',m:'khil-ruler'}],a:0,
      why:'The aim was lost, yet many people had learned to work together and to be heard.',hint:'Remember what Bibi Gul said had stayed.'},
    {c:'khil-end',q:'Which answer best explains why the movement faded?',opts:[
      {t:'Gandhi’s stop, and nothing else at all',m:'khil-onereason'},
      'Gandhi’s stop, and also Turkey’s choice',
      {t:'Turkey’s choice, and nothing else at all',m:'khil-onereason'}],a:1,
      why:'Some people point to Gandhi’s stop in 1922, others to Turkey’s decision in 1924. More than one thing mattered.',hint:'Two links in the chain hurt the movement.'},
    {type:'num',c:'khil-end',q:'The committee was formed in 1919. Turkey ended the job in 1924. How many years apart?',a:5,unit:'years',min:0,max:20,step:1,why:'1924 − 1919 = 5 years.',hint:'Count up from 1919 to 1924.'},
    {c:'khil-end',transfer:true,q:'Friends collect money for a far-away zoo. Then the zoo closes for good. What now?',opts:[
      {t:'It was all a waste, and they learned nothing',m:'khil-nothing'},
      'The aim is gone, so the collecting may fade',
      'The aim is the same as if the zoo were open'],a:1,
      why:'With no zoo to help, the aim is gone. The friends may still have learned to work as a team.',hint:'What were they collecting for?'}
  ],
  more:[
    {c:'khil-why',q:'A museum label is headed "Khilafat Movement, 1919". What worried its members?',opts:[
      'What would happen to Turkey’s caliph',
      {t:'How to win a battle against Turkey',m:'khil-fight'},
      {t:'Who would follow the caliph of India',m:'khil-ruler'}],a:0,
      why:'Turkey had lost the war, and many Muslims in India feared for the caliph there.'},
    {c:'khil-why',q:'It is 1920, and a family in India joins in with non-cooperation. What might they do?',opts:[
      {t:'Get ready to fight the British',m:'khil-fight'},
      'Stay away from British courts',
      {t:'Ask India’s caliph for new laws',m:'khil-ruler'}],a:1,
      why:'Non-cooperation meant refusing peacefully to take part, so people stayed away from British courts and schools.'},
    {c:'khil-end',q:'You sort old newspapers by year. Which headline belongs in the pile for 1924?',opts:[
      'Gandhi stops non-cooperation',
      {t:'Britain ends the job of caliph',m:'khil-british'},
      'Turkey ends the job of caliph'],a:2,
      why:'Turkey’s own new leaders ended the job of caliph in March 1924. Gandhi had stopped non-cooperation two years before.'},
    {c:'khil-end',q:'Congress joined the Khilafat Movement in 1920. What did many of its leaders hope for?',opts:[
      {t:'That the caliph would come to rule India',m:'khil-ruler'},
      'That Hindus and Muslims would stand together',
      {t:'That India would win a great battle at sea',m:'khil-fight'}],a:1,
      why:'Many Congress leaders hoped that people of both faiths would stand together and be heard.'}
  ],
  recall:[
    {c:'pact-together',q:'Why was it useful for Congress and the League to agree at Lucknow in 1916?',opts:[
      {t:'India became free as soon as they agreed',m:'pact-free'},
      'They could ask for more side by side',
      'They could join up and become one party'],a:1,
      why:'Both parties asked together for more elected members and a bigger say for Indians. India was still under British rule.',hint:'Think of two voices asking for one thing.'},
    {c:'pact-give',q:'Congress and the League made a pact at Lucknow in 1916. Which sentence about it is true?',opts:[
      {t:'Congress got all that it wanted',m:'pact-winner'},
      {t:'The League got all that it wanted',m:'pact-winner'},
      'Both sides gave up something'],a:2,
      why:'In a pact each side gives something and gets something.',hint:'Think of the two shaking hands.'},
    {c:'vote-separate',q:'It is 1909. A League leader and a Congress leader talk about separate electorates. What might you hear?',opts:[
      {t:'Both praise them for the same reasons',m:'vote-allagreed'},
      'One hopes for a voice, one fears a split',
      'Both say they have not heard of them'],a:1,
      why:'The League said a smaller group needed its own voice. Many in Congress felt it pulled people apart.',hint:'Remember the two name cards.'}
  ],
  gadget:{id:'telegraph-key',name:'Telegraph Key',line:'Tap, tap, tap: news from far away. Mithu sends only one message: SEEDS.'},
  next:{to:'w4-papers',beats:[
    {who:'mithu',face:'think',say:'No buzz! Mithu hears no buzz!'},
    {who:'danyal',face:'happy',say:'Yes, Mithu, lovely. Who wants the last pakora?'},
    {who:'feroze',face:'think',holds:{feroze:'ink-roller'},say:'Envelope six is thick. There are three folded papers inside. Bring it to the long table on Sunday, we shall need the space.'},
    {who:'zoya',face:'smug',say:'One more letter, and I think I will have the answer.'}
  ],teaser:'Three Papers, One Question'}
});
})();
