/* World 2 "Letters on the Long Road", chapter 1 (room 2.1): From Shop to Throne. The East India Company came to trade (1600) and, bit by bit, began to rule (Plassey 1757, Sindh 1843, the Punjab 1849).
   Sort toy: 8 cards, 4 for "Trading company" and 4 for "Ruler". Case: strip 1 in the envelope on top of the trunk (sailing ship). Hinge clue: the lid cuts Danyal's samosa in two. */
(function(){
PL.word({id:'east-india-company',w:'East India Company',say:'EEST IN-dee-uh KUM-puh-nee',room:'2.1',mean:'A British trading business. In 1600 it got permission to trade in the East, and bit by bit it came to rule much of India.',ex:'The East India Company bought cotton cloth in Bengal and sent it to Britain.',root:'Company comes from old words meaning with bread: friends who share a meal. East India was an old British name for the eastern lands they traded with.',ur:'ایسٹ انڈیا کمپنی',formal:'The East India Company was an English, later British, trading business, given a royal charter in 1600, that gradually took on political and military power in India until 1858.'});

NEXT.concept({id:'company-trade',name:'The Company came to trade',world:'w2',room:'2.1',
  sum:'In 1600 an English (later British) trading business, the East India Company, got permission to trade in the East. It came to buy and sell goods such as spices and cotton cloth, and later tea, and it set up trading posts by the sea.',
  dinner:'If a business sails to a faraway land, what does it want at first? What could it want later?',
  home:'Play shop with a friend: one buys, one sells. Then talk about what would change if the shopkeeper started making the rules for the street.'});
NEXT.concept({id:'company-rule',name:'Bit by bit it began to rule',world:'w2',room:'2.1',
  sum:'The Company did not take over in a day. After it won at Plassey in 1757 it began to control Bengal, and from 1765 it collected all the taxes there. It kept its own army and ran courts. It took more lands, Sindh in 1843 and the Punjab in 1849.',
  dinner:'Did the Company rule from the first day? How can you tell from the years 1600, 1757, 1843 and 1849?',
  home:'Lay four cards in a row: 1600, 1757, 1843, 1849. Say what the Company did at each one.'});

NEXT.misc({id:'company-country',c:'company-trade',kid:'The Company was a business, not a country and not the British government. In 1600 the queen of England gave it permission to trade.',parent:'A child may think anything with a flag and ships must be a country.',talk:'Ask: what is the difference between a shop and a country? Who owns each one?'});
NEXT.misc({id:'company-ruler1600',c:'company-trade',kid:'In 1600 the Company got permission to trade, and its ships soon came to buy and sell goods. It began to rule only after Plassey in 1757.',parent:'A child may read history backwards, from the ruler it became to the trader it was at first.',talk:'Ask: how many years passed between 1600 and 1757?'});
NEXT.misc({id:'company-oneday',c:'company-rule',kid:'The Company did not take over in one day or one battle. It took more and more land, bit by bit, from 1757 to the 1850s.',parent:'Children like one big moment. This change was slow, with many steps.',talk:'Ask: name two steps, one early and one later, in how the Company began to rule.'});
NEXT.misc({id:'company-onlytrade',c:'company-rule',kid:'Trade was not the only thing the Company did. It collected taxes, kept an army and ran courts, which is what a ruler does.',parent:'A child may think a trading business can only ever trade.',talk:'Ask: if a shop collected taxes and made laws, would it still be only a shop?'});
NEXT.misc({id:'company-army',c:'company-rule',kid:'The Company had its own soldiers, paid by the Company. That was one way it grew from a business into a ruler.',parent:'A child may think a business has no soldiers, so the idea of a Company army feels odd.',talk:'Ask: why would a ruler need an army, and a shop usually not?'});
NEXT.misc({id:'company-year',c:'company-rule',kid:'Plassey was in 1757, not 1575. The digits 7, 5 and 7 are in a different order.',parent:'Children often swap digits in years. Mithu does it all the time.',talk:'Ask: is 1575 before or after 1600? Could the Company have won at Plassey before it got permission?'});

NEXT.episode({
  id:'w2-company',title:'From Shop to Throne',world:'w2',room:'2.1',age:'8+',
  scene:'lanternHouse',guest:'barkat',concepts:['company-trade','company-rule'],words:['east-india-company'],
  serial:'The Case of the Torn Letters',
  opener:'Master Barkat\'s old letters arrive torn! Seven pieces from seven times long ago. Who tore them, and what do they say?',
  hook:[
    {who:'narrator',say:'One week later. Monsoon rain, the heavy summer rain, drums on the roof of Lantern House. A rickshaw splashes up the lane with a green tin trunk tied on the back.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Gul! Here is my grandfather’s trunk. It was locked for fifty years, and I found the key this summer. Hmm, let me look closer. The old lock still shines!'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Squeeeak! That hinge needs a label: SQUEAKS. And look, Master Barkat, every bundle has a year on it, from 1757 to 1947. What lovely labels!'},
    {who:'mithu',face:'cheer',say:'Mithu keeps trunk safe!'},
    {who:'narrator',say:'Mithu lands on the trunk. Danyal shoos him off and rests his samosa on the edge instead. SNAP! The lid drops and cuts the samosa neatly in two. Danyal decides two halves are better than one.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'An envelope lay on top: For whoever opens this trunk. Inside is only one torn strip. It says: "To whoever opens this trunk:" A tiny sailing ship is drawn in the margin.'},
    {who:'zoya',face:'smug',say:'Torn! Someone tore this strip. I will keep it in my riddle tin. Suspect number one: a parakeet who wanted to keep the trunk safe.'},
    {who:'mithu',face:'worry',say:'Mithu has no teeth! Mithu only reads labels. Mithu knows! 1575!'},
    {who:'zoya',face:'think',say:'1757, Mithu. That is Plassey, in Bengal, where a British trading business called the Company won. Look, the 1757 bundle is from a cloth seller who sold cloth to the Company. What did the Company come for, at the very start?'}
  ],
  predict:{q:'When the Company first came, what did it want?',c:'company-trade',truth:'trade',opts:[
    {k:'trade',label:'To buy and sell goods',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="14" y="40" width="44" height="32" rx="6" fill="#e2574c"/><circle cx="68" cy="52" r="16" fill="#f2c84b" stroke="#c9a022" stroke-width="3"/></svg>'},
    {k:'rule',label:'To rule India from day one',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M22 70 L22 38 L38 54 L50 30 L62 54 L78 38 L78 70 Z" fill="#f2b63c" stroke="#c98a14" stroke-width="3"/></svg>',m:'company-ruler1600'},
    {k:'visit',label:'Just to visit and look around',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><ellipse cx="50" cy="50" rx="32" ry="19" fill="#ffffff" stroke="#6b5a3a" stroke-width="4"/><circle cx="50" cy="50" r="10" fill="#2f6b9a"/></svg>'}]},
  toyTip:'Tap a card from the old bundles, then tap the box where it belongs. A wrong box gives you a clue.',
  toy:{type:'sort',prompt:'Cards from the old bundles show things the Company, a British trading business, did. Is it acting as a trader or as a ruler?',
    bins:[{id:'trade',label:'Trading company'},{id:'rule',label:'Ruler'}],
    items:[
      {t:'Buys cotton cloth',bin:'trade',hint:'Buying goods to sell again is what a trader does.'},
      {t:'Collects taxes in Bengal',bin:'rule',hint:'Taxes are money a ruler collects from the people of a land. A shop does not do that.',m:'company-onlytrade'},
      {t:'Ships tea and spices home',bin:'trade',hint:'Carrying goods across the sea to sell is trading.'},
      {t:'Keeps its own army',bin:'rule',hint:'These are soldiers paid by the Company. A shop does not need an army to sell tea.',m:'company-army'},
      {t:'Rents a warehouse by a port',bin:'trade',hint:'A warehouse is a big store for goods, and a port is where ships stop. That is a trader’s tool.'},
      {t:'Makes laws and runs courts',bin:'rule',hint:'Making the rules and judging cases is what a ruler does.'},
      {t:'Sells goods in Britain',bin:'trade',hint:'Selling goods is trading.'},
      {t:'Takes over Sindh, 1843',bin:'rule',hint:'Taking over a land is what a ruler does, not a shop.'}],
    need:8},
  reveal:[
    {who:'gul',face:'happy',say:function(E){
      if(E.pred==='trade')return 'You said it came to buy and sell goods. Yes! Cloth, tea and spices went in the trader box. Four cards in each box, so it did two kinds of work.';
      if(E.pred==='rule')return 'You said it came to rule from day one. Look at the toy again: the oldest jobs, buying cloth and shipping spices, are in the trader box.';
      return 'You said it came just to visit. Not quite: it came to do business, to buy and sell goods. Look at the trader box in the toy.';
    }},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Hmm, let me look closer at the 1757 letter. The cloth seller writes that the Company’s men still bought his cloth. But now they also collected taxes, which is odd for traders.'},
    {who:'gul',face:'think',say:'In 1600 this business got permission to trade in the East, and it built trading posts, small bases by the sea. Then the Mughal {{empire}} grew weak and local rulers quarrelled. In 1757 the Company won at Plassey and began to control Bengal.'},
    {who:'gul',face:'happy',say:'It collected taxes, first in a small part of Bengal and from 1765 in all of it. It kept an army and ran courts. Then it took more lands, bit by bit: Sindh in 1843 and the Punjab in 1849. It took many years, from 1757 to the 1850s.'},
    {who:'zoya',face:'smug',say:'Remember the shrinking map? While the empire shrank, the Company grew.'},
    {who:'gul',face:'happy',say:'This business has a name: the {{east-india-company|East India Company}}. It came to {{trade}} in spices and cloth, and later tea, and it ended up ruling much of India.'},
    {who:'danyal',face:'wow',say:'So a shop did not wake up one morning as a ruler. It grew into one, step by step!'},
    {who:'gul',face:'cheer',say:'Yes! The East India Company came to trade, and bit by bit it ended up ruling.'}
  ],
  why:[
    {q:'But WHY would traders want to rule?',a:'Ruling meant taxes, and safer, cheaper trade for the Company. And after the Mughal Empire weakened, local rulers quarrelled, so the Company could take sides and win land. Historians weigh these reasons differently.'},
    {q:'But WHY is the Company not the British government?',a:'It was a business, owned by merchants. In 1600 the queen of England gave it permission to trade. Later, Britain’s parliament, the group that makes Britain’s laws, watched over it more and more.'},
    {q:'But did it all happen in one day?',a:'No. It won at Plassey in 1757, then took more and more land, step by step, until the 1850s.'}
  ],
  turn:[
    {type:'teach',c:'company-rule',q:'Mithu squawks: "Did the Company rule India from the first day, or did it trade first? Mithu cannot decide!" Help him.',opts:[{t:'It ruled from the very first day',m:'company-ruler1600'},'It traded first, then began to rule',{t:'It only ever traded and never ruled',m:'company-onlytrade'}],a:1,why:'In the early 1600s the Company came to trade. It began to rule only after 1757, and it did not stop trading when it began to rule.',hint:'Look at the ruler bin in the toy. Which jobs came first?'},
    {c:'company-trade',uses:['east-india-company'],q:'What was the East India Company at first?',opts:['A business that came to trade',{t:'A country, like Britain',m:'company-country'},'The Mughal emperor’s army'],a:0,why:'It was a business that came to buy and sell goods. It was not a country. In 1600 the queen of England gave it permission to trade.',hint:'Think of what the first cards in the trader box were about.'},
    {c:'company-rule',q:'How did the Company become a ruler?',opts:['Bit by bit, over many years',{t:'In one single day, at Plassey',m:'company-oneday'},{t:'It never became a ruler at all',m:'company-onlytrade'}],a:0,why:'It won at Plassey in 1757 and then took more lands, step by step, until the 1850s. It did become a ruler.',hint:'Think of the years: 1757, 1843, 1849. One day, or many steps?'},
    {type:'fill',c:'company-rule',q:'The Company won at Plassey in ___.',bank:['1757',{t:'1575',m:'company-year'},'1600'],a:'1757',why:'Plassey was in 1757. In 1600 the Company only got permission to trade.',hint:'Plassey: 1, 7, 5, 7.'},
    {type:'order',c:'company-rule',q:'Put these in order, earliest first.',items:['1600: permission to trade','1757: wins at Plassey','1843: takes Sindh','1849: takes the Punjab'],why:'The years run 1600, 1757, 1843, 1849. The Company grew step by step.',hint:'Look at the four years. The smallest number comes first.'},
    {c:'company-rule',q:'What did the Company have as a ruler?',opts:['Its own army, courts and tax collectors',{t:'No soldiers of its own, only clerks',m:'company-army'},{t:'Shops and a warehouse by a port',m:'company-onlytrade'}],a:0,why:'As a ruler the Company kept its own army and ran courts, as well as collecting taxes.',hint:'Look at the cards in the ruler bin in the toy.'},
    {c:'company-rule',transfer:true,q:'Over many months, a lemonade stall starts collecting money from each house and making the street’s rules. What happened?',opts:['A seller slowly became a ruler',{t:'It is still only a lemonade stall',m:'company-onlytrade'},{t:'The stall changed in one day',m:'company-oneday'}],a:0,why:'Collecting money and making rules is what a ruler does. The stall changed slowly, like the Company: bit by bit.',hint:'Does a stall that makes rules and collects money still only sell?'}
  ],
  more:[
    {c:'company-trade',q:'It is 1610. A Company man steps off a ship at a port in the East. What is he most likely there to do?',opts:[{t:'Rule the land and collect its taxes',m:'company-ruler1600'},'Buy and sell goods, such as cloth','Sit as a judge in his own court'],a:1,why:'At first the Company came to trade. It began to rule only much later.'},
    {c:'company-trade',q:'Some merchants own a group that buys tea far away and sells it at home. What kind of group is it?',opts:[{t:'A country',m:'company-country'},'An army','A business'],a:2,why:'A group of merchants that buys and sells is a business. The East India Company was one.'},
    {c:'company-rule',q:'Which of these shows that the Company had become more than a trader?',opts:['It ran courts and collected taxes','It bought cloth from local sellers',{t:'It won all its land in one day',m:'company-oneday'}],a:0,why:'Running courts and collecting taxes is what a ruler does.'},
    {type:'num',c:'company-rule',q:'The Company won at Plassey in 1757. It took Sindh in 1843. How many years after Plassey was that?',a:86,unit:'years',min:0,max:300,step:1,why:'1843 − 1757 = 86. The Company took more land bit by bit, over many years.'}
  ],
  recall:[
    {c:'decline-steps',q:'Did the Mughal Empire end in one day?',opts:['No, it shrank slowly, bit by bit',{t:'Yes, it vanished in a single day',m:'decline-sudden'},{t:'No, it kept growing until 1857',m:'decline-grew'}],a:0,why:'After 1707 the Mughal Empire shrank step by step and ended in 1857.',hint:'Think of the gold tiles turning grey.'},
    {c:'mughal-empire',q:'Did one emperor rule the Mughal Empire the whole time?',opts:['No, many emperors in turn',{t:'Yes, only one emperor ruled it',m:'mughal-oneruler'},'No, it never had an emperor'],a:0,why:'The Mughal Empire had many emperors, one after another, from 1526 to 1857.',hint:'Think of the many emperors, from Babur onward.'},
    {c:'sindh-traders',q:'What is trade?',opts:['Buying and selling goods',{t:'Giving goods away for free',m:'sindh-tradefree'},'Taking land with an army'],a:0,why:'Trade is buying and selling goods, like the dhow traders did in Sindh.',hint:'Think of the dhow traders and their cargo.'}
  ],
  gadget:{id:'company-ledger',name:'Company Ledger',line:'A fat account book: cloth in, tea out. Danyal added one samosa.'},
  next:{beats:[
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'I must catch the evening bus, and the trunk comes home with me. But I will leave you the bundle marked 1857.'},
    {who:'zoya',face:'smug',say:'Thank you. And I will keep one parakeet away from it. Suspect number one.'},
    {who:'mithu',face:'worry',say:'Mithu has no teeth!'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'1857 was a year that changed who ruled. Tomorrow, when the lamps are lit, we will read it.'}
  ],teaser:'The summer of 1857'}
});
})();
