/* World 4, chapter 4 (room 4.4): The Lucknow Handshake. December 1916: Congress and the League agreed a pact and asked the British together.
   Sort toy: six cards, two each into "Congress agreed", "League agreed", "Both asked". No sums. Case: envelope 4, TWO HANDS, red letter T. */
(function(){
PL.word({id:'pact',w:'pact',say:'PAKT',room:'4.4',mean:'A deal between two sides, in which each side gives something and gets something.',ex:'At Lucknow, two parties made a pact.',root:'From the Latin word pactum, which means something agreed.',formal:'A pact is a formal agreement between two or more groups or countries.'});

NEXT.concept({id:'pact-give',name:'A pact: give something, get something',world:'w4',room:'4.4',
  sum:'In a pact each side gives something and gets something. At Lucknow, Congress agreed to separate votes and a third of the centre seats for Muslims. The League agreed to a smaller share of seats in Bengal and Punjab than the Muslim share of the people there.',
  dinner:'When two people want different things, what could each of them give?',
  home:'Two people, one snack or one toy: make a small pact. Say what each gives and what each gets.'});
NEXT.concept({id:'pact-together',name:'1916: two parties ask together',world:'w4',room:'4.4',
  sum:'In December 1916, at Lucknow, Congress and the Muslim League agreed, and together asked the British for more elected members and a bigger say for Indians.',
  dinner:'Why might two groups be heard better when they ask together?',
  home:'Ask for something small as a team of two. Agree first on the words you will both say.'});

NEXT.misc({id:'pact-winner',c:'pact-give',kid:'A pact is a deal. Each side gives something and gets something, so neither side takes everything.',parent:'A child may picture any meeting of two sides as a match with one winner.',talk:'Ask: if one side got all it wanted and gave nothing, would the other side agree?'});
NEXT.misc({id:'pact-packed',c:'pact-give',kid:'Pact and packed sound alike. A packed lunch sits in a bag, but a pact is a deal between two sides.',parent:'A child may not know the word pact and reach for one that sounds the same.',talk:'Ask: can you say a sentence with packed, and another with pact?'});
NEXT.misc({id:'pact-british',c:'pact-give',kid:'It is easy to think the British wrote it, as they ruled India. But Congress and the League agreed it between themselves.',parent:'A child may think the rulers decide every agreement.',talk:'Ask: who was giving something up in this deal, and to whom?'});
NEXT.misc({id:'pact-free',c:'pact-together',kid:'Many people first think that asking meant getting at once. In 1916 India was still ruled by the British.',parent:'A child may jump from the first big step to the end of the story.',talk:'Ask: when you ask for something, do you always get it that day?'});
NEXT.misc({id:'pact-forever',c:'pact-together',kid:'Two friends share a kite today and quarrel next month. An agreement can end: these two parties later differed again.',parent:'A child may think that people who make a deal stay friends from then on.',talk:'Ask: have you ever agreed with someone and then disagreed later?'});
NEXT.misc({id:'pact-where',c:'pact-together',kid:'Lucknow is a city in today’s India. Pakistan did not exist in 1916.',parent:'A child may place every city in the story inside Pakistan.',talk:'Ask: can you find Lucknow on a map? Which country is around it?'});

NEXT.episode({
  id:'w4-lucknow',title:'The Lucknow Handshake',world:'w4',room:'4.4',age:'8+',
  scene:'longTable',concepts:['pact-give','pact-together'],words:['pact'],
  hook:[
    {who:'narrator',say:'Mithu marches to the top end of the long table and taps it with his beak. “Seeds!” he orders.'},
    {who:'narrator',say:'Danyal and Zoya both grab the last jalebi, a sweet orange twist. After a quarrel, they split it down the middle.'},
    {who:'narrator',say:'Envelope four says TWO HANDS. The card shows one hand shaking another.'},
    {who:'gul',face:'think',say:'In December 1916 two parties, groups with ideas about running a country, met in one city: Lucknow. They were Congress and the Muslim League.'},
    {who:'gul',face:'happy',say:'They talked about seats, which are places on a council. The centre means the main council for all India.'},
    {who:'danyal',face:'wow',say:'They wanted to make a pact? Is that like a packed lunch?'},
    {who:'mithu',face:'cheer',say:'1961!'},
    {who:'gul',face:'smug',say:'1916, Mithu. The League wanted separate votes. Many in Congress did not. What would each side have to give?'}
  ],
  predict:{q:'Two parties want different things. How can they make a deal?',c:'pact-give',truth:'both',opts:[
    {k:'both',label:'Each side gives a little',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M12 56 L40 44 L56 54" stroke="#4a90d9" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M88 56 L62 44 L46 56" stroke="#3f9a6a" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'win',label:'The louder side takes it all',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M18 40 L46 28 V72 L18 60 Z" fill="#e2574c"/><path d="M58 36 Q70 50 58 64 M68 26 Q88 50 68 74" stroke="#c25b00" stroke-width="6" fill="none" stroke-linecap="round"/></svg>',m:'pact-winner'},
    {k:'brit',label:'The British write it for them',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="24" y="18" width="44" height="62" rx="4" fill="#ffffff" stroke="#c9b98a" stroke-width="3"/><path d="M32 34 H60 M32 46 H60 M32 58 H50" stroke="#8d8776" stroke-width="4"/><path d="M82 30 L60 76" stroke="#17395c" stroke-width="7" stroke-linecap="round"/></svg>',m:'pact-british'}]},
  toyTip:'Tap a card, then tap the box where it belongs. A wrong box gives you a clue.',
  toy:{type:'sort',prompt:'Lucknow, 1916. Who said yes to what?',
    bins:[{id:'cong',label:'Congress agreed to this'},{id:'ml',label:'League agreed to this'},{id:'both',label:'Both asked the British'}],
    items:[
      {t:'Separate votes for Muslims',bin:'cong',hint:'The League wanted separate votes. So Congress was the side that had to say yes to them.'},
      {t:'Fewer seats in Bengal',bin:'ml',hint:'In Bengal most people were Muslims. So fewer seats there was something the League gave.'},
      {t:'More elected members',bin:'both',hint:'This was not a gift from one party to the other. Both asked the British for it.'},
      {t:'A third of centre seats',bin:'cong',hint:'Congress agreed that Muslims could have one third of the elected seats at the centre.'},
      {t:'Fewer seats in Punjab',bin:'ml',hint:'In Punjab most people were Muslims. So fewer seats there was something the League gave.'},
      {t:'A bigger say for Indians',bin:'both',hint:'Congress and the League stood side by side to ask the British for this.'}],
    need:6},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='both'?'You said each side gives a little. Yes! Look at your boxes: Congress gave, the League gave, and then they asked together.':(E.pred==='win'?'You said the louder side takes it all. Look at your boxes: Congress gave something, and the League gave something too.':'You said the British write it. Look at your boxes: the two parties agreed it, and then asked the British for more.');}},
    {who:'gul',face:'happy',say:'A deal like this is called a {{pact}}. Each side gives something and gets something.'},
    {who:'gul',face:'think',say:'Congress said yes to separate votes for Muslims, and to one third of the elected seats at the centre.'},
    {who:'gul',face:'think',say:'In Bengal and Punjab most people were Muslims. There the League agreed to a smaller share of seats than their numbers.'},
    {who:'gul',face:'happy',say:'Then both asked the British for more elected members and a bigger say for Indians.'},
    {who:'narrator',say:'Bibi Gul lays a printed name card on the table: MUHAMMAD ALI JINNAH. In 1916 he belonged to both parties, and he helped them to agree.'},
    {who:'gul',face:'think',say:'Lucknow is in today’s India. The agreement did not last for ever, but it showed that agreeing could be done.'},
    {who:'zoya',face:'smug',say:'Like our jalebi. Half each. A very small pact! And the red letter on this card is T.'},
    {who:'danyal',face:'wow',say:'L, I, S, T. LIST! It is a shopping list!'},
    {who:'zoya',face:'think',say:'I will write that down as a theory.'},
    {who:'gul',face:'cheer',say:'So in 1916 two parties each gave a little, and asked for more together.'}
  ],
  why:[
    {q:'But WHY would the League give up seats where Muslims were many?',a:'To gain safe seats in places where Muslims were few. It gave in one place and got something in another.'},
    {q:'But WHY did Congress say yes to separate votes?',a:'It helped the two parties to agree, so that both could ask the British together. Two voices asking for one thing can be harder to ignore.'},
    {q:'But WHY do people disagree about the pact?',a:'Some call it a rare moment of agreement. Others say it made separate votes harder to change later. You can see why each might say so.'}
  ],
  turn:[
    {type:'teach',c:'pact-give',q:'Mithu squawks: "In a pact, the strong side wins everything!" What do you tell him?',opts:[{t:'Yes, the bigger side keeps the whole lot',m:'pact-winner'},'No, each side gives a bit and gets a bit',{t:'No, the British pick which side will win',m:'pact-british'}],a:1,why:'In a pact each side gives something and gets something. Congress and the League both did.',hint:'Think of the jalebi split down the middle.'},
    {c:'pact-give',q:'What is a pact?',opts:['A deal where both give and get',{t:'Things that are packed in a bag',m:'pact-packed'},{t:'A game with just one winner',m:'pact-winner'}],a:0,why:'A pact is a deal in which each side gives something and gets something.',hint:'It has two hands in it.'},
    {c:'pact-together',q:'Where is Lucknow?',opts:[{t:'In today’s Pakistan',m:'pact-where'},'In today’s India','In today’s Turkey'],a:1,why:'Lucknow is a city in today’s India.',hint:'Remember what Bibi Gul said after the name card.'},
    {type:'fill',c:'pact-together',q:'In 1916 Congress and the ___ made a pact at Lucknow.',bank:['Muslim League','East India Company','Viceroy'],a:'Muslim League',why:'Congress and the Muslim League agreed at Lucknow in December 1916.',hint:'It was the other party in the story.'},
    {c:'pact-together',q:'What is true about the years after 1916?',opts:[{t:'The two parties agreed ever after',m:'pact-forever'},{t:'India was free from that year on',m:'pact-free'},'The agreement did not last for ever'],a:2,why:'The pact did not last for ever, and India was still ruled by the British.',hint:'Think of what Bibi Gul said about how long it lasted.'},
    {c:'pact-give',transfer:true,q:'Two cousins share one bicycle, and both want it all day. Which plan is a pact?',opts:['One rides mornings, the other evenings',{t:'The taller cousin keeps it all week long',m:'pact-winner'},{t:'They pack it in a big bag and leave it',m:'pact-packed'}],a:0,why:'Each cousin gives up part of the day and gets part of the day.',hint:'In which plan do both give and both get?'}
  ],
  more:[
    {c:'pact-give',q:'A drama club and a music club both want the school hall all week. Which plan is a pact?',opts:[{t:'The louder club takes each and every day',m:'pact-winner'},'Each gives up some days and gets some days',{t:'Both clubs pack their bags and go home',m:'pact-packed'}],a:1,why:'In a pact each side gives something and gets something.'},
    {c:'pact-give',q:'Two stalls agree: one stops selling tea, the other stops selling snacks. What happened?',opts:[{t:'One stall won all that the other had',m:'pact-winner'},{t:'A British officer wrote their deal',m:'pact-british'},'Each gave something and got something'],a:2,why:'Each stall gave up one thing and got the other thing to itself. That is a pact.'},
    {c:'pact-together',q:'A museum label says: Lucknow, 1916. What did Congress and the League ask the British for?',opts:['A bigger say for Indians in the councils',{t:'To write an agreement for the two of them',m:'pact-british'},'Fewer elected members than there were before'],a:0,why:'Both parties asked for more elected members and a bigger say for Indians.'},
    {c:'pact-together',q:'A pen friend writes three lines about the year 1916. Which line is right?',opts:[{t:'India became free that very year',m:'pact-free'},{t:'Lucknow lies in what is now Pakistan',m:'pact-where'},'Two parties asked the British together'],a:2,why:'In 1916 Congress and the League agreed at Lucknow and asked the British together.'}
  ],
  recall:[
    {c:'vote-separate',q:'A town has separate electorates. Who picks its Muslim members?',opts:['The Muslim voters of the town',{t:'All the voters, voting twice each',m:'vote-twice'},'The Viceroy, all on his own'],a:0,why:'With separate electorates, Muslim voters chose their own members.',hint:'Think of the two ballot boxes.'},
    {c:'vote-1909',q:'It is 1909. A poor farmer with no land would like to vote for a council. What is most likely?',opts:[{t:'He votes, like every other grown-up',m:'vote-everyone'},'He cannot, as few people have a vote','He asks the East India Company for a vote'],a:1,why:'Few people could vote in 1909, mostly men with land or money.',hint:'Who had the vote: many or few?'},
    {c:'league-founded',q:'In 1900, a Muslim and a Hindu both wish to join Congress. What happens?',opts:[{t:'Just the Hindu is let in to join',m:'league-congressonly'},'Neither of them is let in to join','Both of them may join the party'],a:2,why:'People of many faiths joined Congress. Many Muslims still felt it did not speak enough for them.',hint:'Congress said it spoke for all Indians.'}
  ],
  gadget:{id:'handshake-seal',name:'Handshake Seal',line:'A stamp of two shaking hands. Danyal stamped his lunch with it.'},
  next:{beats:[
    {who:'narrator',say:'Thump, thump, goes the machine downstairs. Then it stops, and Mr Feroze calls up the stairs.'},
    {who:'feroze',face:'wow',say:'Stop press! The tea is ready, and envelope five has a foreign stamp drawn on it!'},
    {who:'zoya',face:'think',say:'Two parties agreed in 1916. That is a good place to end a story. So why are there five more envelopes?'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'Because news from far away can change things at home. Come down and see.'}
  ],to:'w4-khilafat',teaser:'News from Turkey'}
});
})();
