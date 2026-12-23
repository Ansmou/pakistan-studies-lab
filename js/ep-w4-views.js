/* World 4, chapter 8 (room 4.8): Two Views of Two Years. 1937 elections (Congress governed most provinces), resignations late 1939, Day of Deliverance 22 December 1939.
   Sort toy: eight cards, 2 "both", 3 League, 3 Congress. Years the story quotes: 1937 - 1906 = 31 (turn), 1939 - 1885 = 54 (more).
   Both views get the same weight and length; the chapter never says which was right. */
(function(){
PL.word({id:'deliverance',w:'deliverance',say:'dih-LIV-er-uns',room:'4.8',mean:'Being set free from something hard or unwanted.',ex:'In 1939 Jinnah asked Muslims to mark a Day of Deliverance.',root:'From an old French word, delivrer, which means to set free.',formal:'Deliverance is being rescued or set free from danger, hardship or something unwanted.'});

NEXT.concept({id:'views-1937',name:'1937 to 1939: Congress governments',world:'w4',room:'4.8',
  sum:'After the 1937 elections Congress governed most provinces. Its governments resigned late in 1939, because the Viceroy took India into the war without asking them.',
  dinner:'If someone signs your group up for something big without asking, what might the group do?',
  home:'Put these on a line: 1937, elections. 1939, the governments resign. How many years between them?'});
NEXT.concept({id:'views-both',name:'Two views, and the facts both accept',world:'w4',room:'4.8',
  sum:'The League said Muslims were treated unfairly. Congress said it governed for everyone. A view is not the same as a fact that both sides accept.',
  dinner:'Think of a game two people watched. What would they agree on, and what might they tell differently?',
  home:'Ask two people to describe the same meal. Write what both say, then what only one says.'});

NEXT.misc({id:'views-leaguewon',c:'views-1937',kid:'Congress won clearly in most provinces in 1937. The League did not do well that time.',parent:'A child may think the League, which appears so often in the story, also won.',talk:'Ask: which party governed most provinces after 1937?'});
NEXT.misc({id:'views-thrownout',c:'views-1937',kid:'The Congress governments resigned, which means they chose to leave. They objected to joining a war without being asked.',parent:'A child may think a government that stops must have been pushed out.',talk:'Ask: what is the difference between leaving a game and being sent off?'});
NEXT.misc({id:'views-parcel',c:'views-1937',kid:'Deliverance sounds like delivery. Here it means being set free from something hard, not sending parcels.',parent:'A child may match a new word to a familiar one that sounds alike.',talk:'Ask: what did some people feel set free from in 1939?'});
NEXT.misc({id:'views-lying',c:'views-both',kid:'Two friends see one kite from two roofs. One sees its red side, one its blue side. Different stories need not mean a fib.',parent:'A child may think that if two accounts differ, one person must be lying.',talk:'Ask: can two honest people remember one day differently?'});
NEXT.misc({id:'views-isfact',c:'views-both',kid:'A view is what one side thinks or feels. A fact is something that can be checked, and that both sides accept.',parent:'A child may treat whatever one person says firmly as a fact.',talk:'Ask: is "it rained" the same kind of sentence as "it was a horrid day"?'});
NEXT.misc({id:'views-allsame',c:'views-both',kid:'Many people first think a whole group feels one way. Some Muslims did not agree with the Day of Deliverance.',parent:'A child may think everyone in a group thinks the same.',talk:'Ask: does everyone in your family like the same food?'});

NEXT.episode({
  id:'w4-views',title:'Two Views of Two Years',world:'w4',room:'4.8',age:'10+',
  scene:'press',guest:'feroze',concepts:['views-1937','views-both'],words:['deliverance'],
  hook:[
    {who:'narrator',scene:'press',say:'Next morning at the print shop, the fog is thinner. Two rollers print one picture, in red and in blue, and the two never quite match.'},
    {who:'feroze',face:'cheer',holds:{feroze:'ink-roller'},say:'Stop press! Two colours, one picture, and not quite the same. I am very proud of that.'},
    {who:'gul',face:'think',say:'Envelope eight has two cards, back to back. The heading says NINETEEN THIRTY-NINE.'},
    {who:'zoya',face:'think',say:'Let me check. In 1937 the provinces voted. Congress won most of them, and the League did not do well.'},
    {who:'gul',face:'think',say:'Two years later the Congress governments stopped. Then Muhammad Ali Jinnah, of the League, asked Muslims to mark a Day of {{deliverance}}, of being set free.'},
    {who:'danyal',face:'wow',say:'Delivery? Is it parcels? I will take two.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'No parcels, Danyal. People told these two years in two ways.'},
    {who:'zoya',face:'think',say:'Were those two years fair? Who says what?'}
  ],
  predict:{q:'Two groups tell the same two years differently. What should a detective do?',c:'views-both',truth:'both',opts:[
    {k:'lie',label:'Find out who is lying',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="44" cy="44" r="22" fill="none" stroke="#17395c" stroke-width="7"/><path d="M60 60 L82 82" stroke="#17395c" stroke-width="9" stroke-linecap="round"/></svg>',m:'views-lying'},
    {k:'both',label:'Listen to both, then check',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="10" y="26" width="36" height="28" rx="10" fill="#4a90d9"/><rect x="54" y="26" width="36" height="28" rx="10" fill="#e2574c"/><path d="M32 72 L45 84 L70 64" stroke="#3d8450" stroke-width="7" fill="none" stroke-linecap="round"/></svg>'},
    {k:'loud',label:'Believe the louder one',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M20 40 L46 28 L46 72 L20 60 Z" fill="#17395c"/><path d="M56 36 Q68 50 56 64 M66 26 Q88 50 66 74" stroke="#e2574c" stroke-width="6" fill="none" stroke-linecap="round"/></svg>'}]},
  toyTip:'Tap a card, then tap the box for who says it. Two cards are facts that both sides accept.',
  toy:{type:'sort',prompt:'Who says it? Some cards are facts that both sides accept.',
    bins:[{id:'both',label:'Both sides say this'},{id:'ml',label:'The League said this'},{id:'cong',label:'Congress said this'}],
    items:[
      {t:'Muslims were left out',bin:'ml',hint:'This says something was unfair to Muslims. Which side complained about the Congress governments?',m:'views-isfact'},
      {t:'We govern for everyone',bin:'cong',hint:'"We govern" is said by the side that was running most provinces after 1937.',m:'views-isfact'},
      {t:'Elections were held in 1937',bin:'both',hint:'This is a year anyone can check. Would either side say it did not happen?'},
      {t:'The school plan was unfair',bin:'ml',hint:'"Unfair" is a complaint. The League complained about a school plan.',m:'views-isfact'},
      {t:'We helped poor farmers',bin:'cong',hint:'This is a side speaking up for its own work. Congress ran those governments.',m:'views-isfact'},
      {t:'Governments quit in 1939',bin:'both',hint:'The Congress governments resigned late in 1939. Both sides accept that.'},
      {t:'The song was not for us',bin:'ml',hint:'Some Muslims felt a song sung at meetings was not for them. The League said so.',m:'views-isfact'},
      {t:'Muslims joined us too',bin:'cong',hint:'"Us" is the side saying that people of different faiths were with it: Congress.',m:'views-isfact'}],
    need:8},
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='both'?'You said listen to both, then check. That is how the cards sorted: some facts were shared, and the rest belonged to one side.':(E.pred==='lie'?'You said find who is lying. Look at the cards: two honest sides can notice different things. First find what both accept.':'You said believe the louder one. A loud voice does not check anything. First find what both sides accept, then listen to each.');}},
    {who:'gul',face:'think',say:'Both accept this. After the 1937 elections Congress governed most provinces. Its governments resigned late in 1939.'},
    {who:'gul',face:'think',say:'They resigned because the {{viceroy}} took India into the Second World War without asking them.'},
    {who:'zoya',face:'think',say:'The League said Muslims were treated unfairly. It said they were left out, and that a school plan and a song at meetings felt wrong.'},
    {who:'zoya',face:'think',say:'Congress said it governed for everyone. It said it had helped poor farmers, and that Muslims had joined it and worked with it too.'},
    {who:'gul',face:'think',say:'Jinnah called the Day of {{deliverance}} on 22 December 1939. Some Muslims did not agree with it. Historians still discuss how fair those years were.'},
    {who:'narrator',say:'Mr Feroze dusts the old radio. He stops: one screw at the back is newer than the others.'},
    {who:'zoya',face:'smug',say:'The red letter on this card is N. I am writing it down and not saying one more word.'},
    {who:'gul',face:'cheer',say:'The same two years can be told in two ways. Ask what both sides accept, then listen to each.'}
  ],
  why:[
    {q:'But WHY did the League feel Muslims were left out?',a:'Congress ran the governments in most provinces. The League said Muslims were not treated fairly by them. Congress did not agree.'},
    {q:'But WHY did the Congress governments resign?',a:'The Viceroy took India into the war without asking them. Congress objected, and its governments left office.'},
    {q:'But WHY would two honest people tell it differently?',a:'They stood in different places. Each saw some things close up, cared about different things, and remembered those best.'}
  ],
  turn:[
    {type:'teach',c:'views-both',q:'Mithu asks: "Two people tell it differently. Is one of them fibbing?" What do you tell him?',opts:[{t:'Yes: if two stories differ, one is a lie',m:'views-lying'},{t:'No: each story is simply a proven fact',m:'views-isfact'},'Not always: they may see different sides'],a:2,why:'Two honest people can notice different things. Find what both accept, then listen to each view.',hint:'Think of one kite seen from two roofs.'},
    {c:'views-both',q:'Which of these is a fact that both sides accept?',opts:[{t:'The Congress governments were unfair',m:'views-isfact'},'Congress governments resigned in 1939',{t:'The Congress governments helped all',m:'views-isfact'}],a:1,why:'The resigning can be checked, and both sides accept it. Fair or unfair is what a side thought.',hint:'Which one has a year you can check?'},
    {c:'views-1937',q:'Who governed most provinces after the 1937 elections?',opts:['Congress did',{t:'The League did',m:'views-leaguewon'},'The Viceroy did'],a:0,why:'Congress won clearly in most provinces. The League did not do well in 1937.',hint:'Think of whose governments resigned in 1939.'},
    {c:'views-1937',q:'How did the Congress governments come to an end in 1939?',opts:[{t:'The British threw them all out',m:'views-thrownout'},{t:'The League voted them all out',m:'views-leaguewon'},'They resigned over the war'],a:2,why:'They resigned because the Viceroy took India into the war without asking them.',hint:'Did they leave, or were they pushed?'},
    {type:'fill',c:'views-1937',q:'Being set free from something hard is called ___.',bank:['deliverance',{t:'parcel delivery',m:'views-parcel'},'a pact'],a:'deliverance',why:'Deliverance means being set free. It has nothing to do with parcels.',hint:'Think of the name of the Day in 1939.'},
    {type:'num',c:'views-1937',q:'The League began in 1906. How many years later were the elections of 1937?',a:31,unit:'years',min:0,max:100,step:1,why:'1937 − 1906 = 31 years.',hint:'Count on in tens from 1906, then add the years that are left.'},
    {c:'views-both',transfer:true,q:'Two teams describe the same match in different ways. What is a fair thing to do?',opts:[{t:'Decide that one team is telling lies',m:'views-lying'},'Hear both, then check the score sheet',{t:'Take the winners’ story as plain fact',m:'views-isfact'}],a:1,why:'Each team saw the match from its own side. The score sheet is something both can check.',hint:'Is there something both teams would accept?'}
  ],
  more:[
    {c:'views-1937',q:'A museum label is about the elections of 1937. How did the Muslim League do?',opts:[{t:'It won most of the provinces',m:'views-leaguewon'},'It did not do very well','It had not yet been started'],a:1,why:'The League did not do well in 1937. Congress won clearly in most provinces.'},
    {type:'num',c:'views-1937',q:'Congress began in 1885. Its governments in the provinces resigned in 1939. How many years after it began was that?',a:54,unit:'years',min:0,max:150,step:1,why:'1939 − 1885 = 54 years.'},
    {c:'views-both',q:'A school club reads about the Day of Deliverance. Did all Muslims agree with it?',opts:['No: some did not agree',{t:'Yes: all thought the same',m:'views-allsame'},{t:'Yes: not one disagreed',m:'views-allsame'}],a:0,why:'Some Muslims did not agree with the Day. A large group of people rarely thinks just one way.'},
    {c:'views-both',q:'A pen friend writes, "Our school dinners are the best." What kind of sentence is it?',opts:[{t:'A fact, because she wrote it down',m:'views-isfact'},{t:'A lie, if you happen to disagree',m:'views-lying'},'A view, which others may not share'],a:2,why:'It says what she thinks. Someone else may think differently without either of them fibbing.'}
  ],
  recall:[
    {c:'london-act',q:'After the law of 1935, was India independent?',opts:['No: the Viceroy kept great power',{t:'Yes: British rule ended that year',m:'london-free1935'},{t:'Yes: all sides had agreed on it',m:'london-agreed'}],a:0,why:'The provinces got elected governments, but the Viceroy kept great power. Independence had not come.',hint:'Who still had great power?'},
    {c:'london-chairs',q:'How many Round Table Conferences were held in London?',opts:[{t:'Just one long meeting',m:'london-one'},'Three, one after another','Six, with two in each year'],a:1,why:'There were three conferences, from 1930 to 1932.',hint:'The first began in 1930 and the last ended in 1932.'},
    {c:'points-papers',q:'Jinnah’s plan of 1929 is called the Fourteen Points. Why fourteen?',opts:['It was the fourteenth plan for India',{t:'Fourteen people wrote it together',m:'points-people'},'It was a list of fourteen requests'],a:2,why:'The number counts the points in the plan. Jinnah put them forward in 1929.',hint:'Look at the word that comes after the number.'},
    {c:'khil-end',q:'The Khilafat Movement has faded. A man sighs, "It was all for nothing." What is a fair reply?',opts:['No: people learned to act together',{t:'Yes: nothing at all came out of it',m:'khil-nothing'},{t:'No: the caliph now rules in Delhi',m:'khil-ruler'}],a:0,why:'Its aim was gone, but many people had learned to work together and to be heard.',hint:'Think of what people had practised.'}
  ],
  gadget:{id:'calendar-page-1939',name:'Calendar Page 1939',line:'A page from December 1939. Danyal checked the back for a parcel.'},
  next:{beats:[
    {who:'feroze',face:'think',holds:{feroze:'ink-roller'},say:'One envelope left. Grandfather printed it in 1946, and then he locked the box. I always wondered why.'},
    {who:'zoya',face:'think',say:'Eight letters: L, I, S, T, E, N, I, N. One more. Nobody say it. Nobody even think it.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Our show opens on 23 March. Tomorrow we lay all nine cards on the long table.'},
    {who:'danyal',face:'worry',say:'Mithu is staring at the radio again.'}
  ],to:'w4-talks',teaser:'The Last Long Table'}
});
})();
