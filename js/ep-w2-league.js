/* World 2, chapter 4 (room 2.4): Two Parties and a Split Province. Congress (1885, Bombay), the Muslim League (1906, Dhaka), Bengal split in 1905 and joined again in 1911.
   Sort toy: six fact cards into Congress (3) or Muslim League (3). Years: 1911 - 1905 = 6 (worked); 1906 - 1885 = 21 and 1911 - 1906 = 5 (fade).
   Case: strip 4 ("Keep them safe in my old map chest,", margin two round badges) is found in the 1905 bundle. Hinge clue: Mithu's nibble is jagged, the strips are torn straight. */
(function(){
PL.word({id:'political-party',w:'political party',say:'puh-LIT-ih-kul PAR-tee',room:'2.4',mean:'A group of people who share ideas about how a country should be run, and work together to be heard.',ex:'Congress began in 1885 as a political party.',root:'Political comes from the Greek word polis, which means a city. Party comes from an old word for a part or a side.',ur:'سیاسی جماعت',formal:'A political party is an organised group of people who share ideas about how a country should be governed and who work together to have those ideas heard.'});
PL.word({id:'partition',w:'partition',say:'par-TISH-un',room:'2.4',mean:'Dividing a land into parts. Always say which land: here, Bengal in 1905.',ex:'In 1905 the British made a partition of Bengal.',root:'From the Latin word partitio, which means a dividing into parts.',ur:'تقسیم',formal:'A partition is the dividing of a land or a country into two or more parts, each with its own government.'});

NEXT.concept({id:'league-founded',name:'Two parties: Congress and the Muslim League',world:'w2',room:'2.4',
  sum:'The Indian National Congress, founded in 1885 in Bombay, was the first big all-India political party. In 1906 Muslim leaders founded the All-India Muslim League in Dhaka, so that Muslims had their own voice.',
  dinner:'If a small group in a big club feels nobody hears their ideas, what could they do?',
  home:'Think of a club or team you know. If a few members felt unheard, what could they do about it?'});
NEXT.concept({id:'league-bengal',name:'Bengal split, then joined again',world:'w2',room:'2.4',
  sum:'In 1905 the British split the province of Bengal in two, a partition. Many Muslims in the east welcomed it; many Hindus and Congress protested strongly. In 1911 Bengal was joined again, 6 years later. Historians discuss why it was split.',
  dinner:'The British said Bengal was too big to run well. Many Indians thought there was another reason. Why can one event have two stories?',
  home:'Draw a big shape, cut it in two with a line, then rub the line out. Count the years from 1905 to 1911.'});

NEXT.misc({id:'league-birthday',c:'league-founded',kid:'A political party is a group of people who share ideas about how a country should be run. It is not a celebration with cake.',parent:'A child may know only the other meaning of the word party.',talk:'Ask: what are two different meanings of the word party?'});
NEXT.misc({id:'league-sport',c:'league-founded',kid:'The Muslim League is a group of people, not a sports competition. A league can mean a group joined together for the same aim.',parent:'A child may know league only from sport.',talk:'Ask: where else have you heard the word league? What do the people in a league share?'});
NEXT.misc({id:'league-sameyear',c:'league-founded',kid:'Congress began in 1885 and the Muslim League in 1906. They did not begin in the same year.',parent:'A child may blur two dates that are both in the late 1800s and early 1900s.',talk:'Ask: which date is earlier, 1885 or 1906? How many years apart?'});
NEXT.misc({id:'league-leaguefirst',c:'league-founded',kid:'Congress came first, in 1885. The Muslim League began later, in 1906.',parent:'A child may think the party in the chapter title or the one they met last came first.',talk:'Ask: if you put the two parties on a timeline, which one goes on the left?'});
NEXT.misc({id:'league-congressonly',c:'league-founded',kid:'People of many faiths joined Congress. Many Muslims still felt it did not speak enough for them.',parent:'A child may think a party belongs to one group only, or may not know that people of many faiths joined Congress.',talk:'Ask: can a group say it speaks for everyone and still leave some people feeling unheard?'});
NEXT.misc({id:'league-forever',c:'league-bengal',kid:'Bengal was split in 1905 and joined again in 1911. It did not stay split for ever.',parent:'A child may think a big change in a story is always permanent.',talk:'Ask: how many years was Bengal split? What changed in 1911?'});
NEXT.misc({id:'league-bigsmall',c:'league-bengal',kid:'1911 − 1905 = 6. Do not take the smaller digit from the bigger one. Count up from 1905: 1906, 1907, 1908, 1909, 1910, 1911.',parent:'A child may take the smaller digit away from the bigger one in each place and get 14.',talk:'Ask: how can you count up from 1905 to 1911 to check the answer?'});

NEXT.episode({
  id:'w2-league',title:'Two Parties and a Split Province',world:'w2',room:'2.4',age:'10+',
  scene:'station',concepts:['league-founded','league-bengal'],words:['political-party','partition'],
  hook:[
    {who:'narrator',say:'Qandeelpur Junction, in the monsoon rain. A big clock hangs over the platform and a snack stall sizzles. On a bench, Mithu nibbles Bibi Gul’s train ticket into jagged little holes.'},
    {who:'danyal',face:'cheer',say:'A face that cannot smile, and two hands that point... the station clock! Riddle solved. Now, pakoras!'},
    {who:'zoya',face:'think',say:'I am holding a strip next to the ticket. Mithu’s nibble is jagged, but the strips are torn straight. Hmm. I am not letting go of my suspect yet.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'The great-uncle was a station master in Bengal, a big province (a part of a country with its own government). In 1905 he writes that Bengal is cut in two. Some are glad, many protest. In 1906 he writes of two parties.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1609!'},
    {who:'zoya',face:'smug',say:'1906, Mithu. And look, a strip slid out of this letter! Strip four: "Keep them safe in my old map chest," with two round badges in the margin. Into the tin it goes.'},
    {who:'mithu',face:'cheer',say:'Mithu keeps things safe!'},
    {who:'danyal',face:'worry',say:'Mithu, no! And wait: two parties? With cake?'},
    {who:'gul',face:'smug',say:'Not that kind of party, Danyal. The new one was started by Muslim leaders. Why would Muslims start a party of their own?'}
  ],
  predict:{q:'Why did some Muslims start their own party in 1906?',c:'league-founded',truth:'voice',opts:[
    {k:'voice',label:'So their voice was heard',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M22 36 L50 28 L50 72 L22 64 Z" fill="#4a90d9"/><rect x="14" y="38" width="12" height="24" rx="4" fill="#17395c"/><path d="M62 38 Q74 50 62 62 M70 30 Q90 50 70 70" stroke="#e2574c" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'},
    {k:'cake',label:'To have a big celebration',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="24" y="48" width="52" height="30" rx="6" fill="#f2b6c6"/><rect x="24" y="48" width="52" height="10" rx="5" fill="#ffffff"/><rect x="47" y="30" width="6" height="18" fill="#4a90d9"/><path d="M50 18 C44 26 56 26 50 18 Z" fill="#f2b63c"/></svg>',m:'league-birthday'},
    {k:'sport',label:'To win a cricket competition',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="40" y="14" width="16" height="50" rx="6" fill="#d9a35f" transform="rotate(25 48 40)"/><rect x="45" y="60" width="8" height="26" rx="4" fill="#8c4a2c" transform="rotate(25 48 40)"/><circle cx="70" cy="74" r="10" fill="#e2574c"/></svg>',m:'league-sport'}]},
  toyTip:'Tap a fact card, then tap Congress or Muslim League. A wrong box gives you a clue.',
  toy:{type:'sort',prompt:'Six fact cards from the great-uncle’s letters. Which party does each fact belong to?',
    bins:[{id:'cong',label:'Congress (1885)'},{id:'ml',label:'Muslim League (1906)'}],
    items:[
      {t:'Started in Bombay',bin:'cong',hint:'Congress began in 1885, in Bombay.'},
      {t:'The first all-India party',bin:'cong',hint:'Congress began in 1885. The League began in 1906, later.',m:'league-leaguefirst'},
      {t:'Protested the Bengal split',bin:'cong',hint:'Bengal was split in 1905. Congress was already there, and it protested.'},
      {t:'Started in Dhaka',bin:'ml',hint:'Dhaka is where the League was founded, in 1906.'},
      {t:'Wanted Muslims’ own voice',bin:'ml',hint:'In 1906 Muslim leaders wanted their own voice.'},
      {t:'Backed the Bengal split',bin:'ml',hint:'The League began in 1906, while Bengal was split. Many Muslims in the east welcomed the split, and the League founders in Dhaka supported it. Congress protested it.'}],
    need:6},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='voice'?'You said so their voice was heard. Yes! Look at the cards: the League began in Dhaka, to give Muslims a voice of their own.':(E.pred==='cake'?'You said a big celebration. Careful: this kind of party is not a birthday. The cards say the League began so Muslims had a voice of their own.':'You said winning a cricket competition. Careful: the League is not a sports competition. The cards say it began so Muslims had a voice of their own.');}},
    {who:'gul',face:'think',say:'A {{political-party|political party}} is a group of people who share ideas about how a country should be run, and who work together to be heard.'},
    {who:'gul',face:'happy',say:'The Indian National Congress began in 1885 in Bombay, today’s Mumbai. It said it spoke for all Indians, and people of many faiths joined it. It was the first big all-India party.'},
    {who:'narrator',say:'At the station’s chalk timetable board, Bibi Gul draws Bengal as one big shape. Then she writes 1905 and draws a chalk line down the middle.'},
    {who:'gul',face:'think',say:'That is a {{partition}}: dividing a land. Here the land is Bengal. The British made an eastern part where most people were Muslims, with Dhaka as its capital.'},
    {who:'gul',face:'think',say:'Many Muslims there welcomed it. Many Hindus, and Congress, protested strongly. Many Muslims also felt that Congress did not speak enough for them.'},
    {who:'gul',face:'happy',say:'In 1906 Muslim leaders met the {{viceroy}} at Simla, a hill town, and asked for their own voice. That December, in Dhaka, they founded the All-India Muslim League.'},
    {who:'danyal',face:'wow',say:'League? Like a cricket league?'},
    {who:'gul',face:'smug',say:'Not here, Danyal. A league can also mean a group joined together for one aim. This one wanted Muslims to be heard.'},
    {who:'narrator',say:'Bibi Gul rubs out the chalk line with her sleeve. In 1911, the British joined Bengal again. Many Muslims in the east were disappointed.'},
    {who:'gul',face:'cheer',say:'So in 1906 Muslims started their own party, the Muslim League, so their voice was heard.'}
  ],
  why:[
    {q:'But WHY did the British split Bengal?',a:'The British said Bengal was too big to run well. Many Indians believed it was also meant to divide people who were protesting together. Historians discuss both views.'},
    {q:'But WHY did they join Bengal again?',a:'After strong protests, the British decided to join Bengal again in 1911.'},
    {q:'But WHY a separate party?',a:'Many Muslims felt Congress did not speak enough for them. Others stayed in Congress. The League gave Muslim leaders a voice of their own.'}
  ],
  worked:{intro:'Let us count the years the way the station clock counts the hours: one at a time.',q:'How many years was Bengal split, from 1905 to 1911?',
    steps:['Write the later year first: 1911','Take away the earlier year: 1911 − 1905','Count up from 1905: 1906, 1907, 1908, 1909, 1910, 1911','6 years'],a:'6 years'},
  fade:[
    {q:'Now you help. How many years from Congress (1885) to the Muslim League (1906)?',
      steps:['Write the later year first: 1906','Take away the earlier year: 1906 − 1885','Count up from 1885: 20 years to 1905, then 1 more','21 years'],blank:2,
      ask:{type:'num',c:'league-founded',q:'Count up from 1885 to 1906. How many years is that?',a:21,unit:'years',min:0,max:40,step:1,hint:'1885 to 1905 is 20.',why:'1906 − 1885 = 21. Count up 20 years to 1905, then 1 more.'}},
    {q:'On your own. How many years from the League (1906) to Bengal joined again (1911)?',
      steps:['Write the later year first: 1911','Take away the earlier year: 1911 − 1906','Count up from 1906: 1907, 1908, 1909, 1910, 1911','5 years'],
      ask:{type:'num',c:'league-bengal',q:'How many years from 1906 to 1911?',a:5,unit:'years',min:0,max:20,step:1,hint:'Count up from 1906.',why:'1911 − 1906 = 5. Count up: 1907, 1908, 1909, 1910, 1911.'}}
  ],
  turn:[
    {type:'teach',c:'league-founded',q:'Mithu squawks: "A political party is a big birthday celebration!" What do you tell him?',opts:[{t:'Yes, with cake, balloons and a big feast',m:'league-birthday'},'No: a group sharing ideas to be heard',{t:'No, it is a cricket competition',m:'league-sport'}],a:1,why:'A political party is a group of people who share ideas about how a country should be run, and work together to be heard.',hint:'Remember why Muslim leaders met in Dhaka in 1906.'},
    {type:'num',c:'league-bengal',q:'How many years was Bengal split?',a:6,unit:'years',min:0,max:20,step:1,wrong:{'14':'league-bigsmall'},why:'1911 − 1905 = 6. Count up: 1906, 1907, 1908, 1909, 1910, 1911.',hint:'Count up from 1905 to 1911.'},
    {c:'league-founded',q:'Which party came first?',opts:['Congress, in 1885',{t:'The Muslim League',m:'league-leaguefirst'},{t:'Both in the same year',m:'league-sameyear'}],a:0,why:'Congress began in 1885. The Muslim League began later, in 1906.',hint:'Look at the sort bins’ years.'},
    {c:'league-bengal',q:'What happened to Bengal in 1911?',opts:['It was joined again',{t:'It stayed split for ever',m:'league-forever'},'It was sold'],a:0,why:'After strong protests, the British joined Bengal again in 1911.',hint:'Think of the chalk line Bibi Gul rubbed out.'},
    {type:'fill',c:'league-founded',q:'The Muslim League was founded in 1906 in ___.',bank:['Dhaka','Bombay','Lahore'],a:'Dhaka',why:'The Muslim League was founded in Dhaka in December 1906. Congress began in Bombay.',hint:'Bombay is where Congress began.'},
    {c:'league-founded',q:'Who could join Congress?',opts:['People of any faith',{t:'Only Hindus could join it',m:'league-congressonly'},'Only the British'],a:0,why:'People of many faiths joined Congress. Many Muslims still felt it did not speak enough for them.',hint:'Remember what Bibi Gul said about Congress and its members.'},
    {c:'league-founded',transfer:true,q:'In a big club, a small group feels nobody hears their ideas, so they start their own club. Which story is like this?',opts:['The Muslim League, 1906',{t:'A big birthday celebration',m:'league-birthday'},{t:'A cricket competition',m:'league-sport'}],a:0,why:'Many Muslims felt Congress did not speak enough for them, so they started a party with a voice of their own.',hint:'Think of who wanted their voice heard.'}
  ],
  more:[
    {c:'league-founded',q:'Why did Muslim leaders start the All-India Muslim League in 1906?',opts:[{t:'To start a new sports competition',m:'league-sport'},'So Muslims had a voice of their own',{t:'To hold a big party with cake',m:'league-birthday'}],a:1,why:'Many Muslims felt Congress did not speak enough for them, so Muslim leaders started a party of their own.'},
    {c:'league-founded',q:'People who share ideas about how a country should be run join together. What have they made?',opts:['A political party',{t:'A birthday party',m:'league-birthday'},{t:'A cricket league',m:'league-sport'}],a:0,why:'A political party is a group that shares ideas about running a country and works to be heard.'},
    {type:'num',c:'league-bengal',q:'Congress began in 1885. Bengal was split in 1905. How many years after Congress began was the split?',a:20,unit:'years',min:0,max:60,step:1,why:'1905 − 1885 = 20. The split came 20 years after Congress began.'},
    {c:'league-bengal',q:'It is 1920. A traveller buys a new map that shows Bengal. How should Bengal look on it?',opts:['Joined together again, as one province',{t:'Still split in two, as it was in 1905',m:'league-forever'},'Rubbed out, as Bengal was not there'],a:0,why:'The British split Bengal in 1905 but joined it again in 1911. So a map from 1920 should show it as one.'}
  ],
  recall:[
    {c:'syed-education',q:'Sir Syed started a college at Aligarh. Where is Aligarh?',opts:['In today’s India',{t:'In today’s Pakistan',m:'syed-aligarhpak'},'In England'],a:0,why:'Aligarh is a city in today’s India.',hint:'Which country is Aligarh in today?'},
    {c:'syed-bridge',q:'How did people react to Sir Syed’s new ideas?',opts:['Some agreed, some did not',{t:'Everyone agreed with him',m:'syed-everyoneagreed'},'Nobody listened to him at all'],a:0,why:'Many people admired him, but some people at the time disagreed.',hint:'Remember the two views Bibi Gul gave.'},
    {c:'war57-crown',q:'In history, what does "the Crown" mean?',opts:['The British government',{t:'A gold hat',m:'war57-hat'},'The Mughal emperor’s palace'],a:0,why:'From 1858 the British government, the Crown, ruled India through a Viceroy.',hint:'Think of who took over from the Company.'},
    {c:'company-trade',q:'What did the Company want at first?',opts:['To buy and sell goods',{t:'To rule the land from day one',m:'company-ruler1600'},'To dig for gold'],a:0,why:'The Company came in the early 1600s to trade. It began to rule only bit by bit, much later.',hint:'Think of the shop in the story’s first chapter.'}
  ],
  gadget:{id:'party-badge',name:'Party Badge',line:'Pin it on to show which ideas you stand for. Danyal pinned it on a pakora.'},
  next:{beats:[
    {who:'narrator',scene:'lanternHouse',say:'Back at Lantern House, Bibi Gul lays four torn strips in a row on the map table. They still make no sense.'},
    {who:'zoya',face:'think',say:'Keep them safe in my old map chest... Which map chest? Whose?'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Master Barkat says come to his library when the winter fog comes. He has a letter about a poet\'s dream.'},
    {who:'danyal',face:'wow',say:'A poet who dreams? I dream about jalebis.'}
  ],teaser:'The poet\'s dream and a name'}
});
})();
