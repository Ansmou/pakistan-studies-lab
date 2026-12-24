/* World 4, chapter 3 (room 4.3): Two Ballot Boxes. In 1909 a law let some more Indians be elected, with separate electorates for Muslims.
   Canvas toy: a pretend town of 12 voters (9 gold circles, 3 green squares) in 4 streets of 3. One box per street: seats gold 4, green 0.
   Two boxes (each voter picks someone from their own group): gold 3, green 1. 1909 - 1906 = 3. Brain-buster: 15 gold voters / 5 = 3 members.
   Case: envelope 3, SEATS, red letter S. */
(function(){
PL.word({id:'separate-electorates',w:'separate electorates',say:'SEP-uh-rut ih-LEK-tuh-ruts',room:'4.3',mean:'A way of voting where one group, here Muslim voters, chooses its own members.',ex:'The law of 1909 brought separate electorates for Muslim voters.',root:'Electorate comes from the Latin word elector, which means a person who chooses.',formal:'Separate electorates are a voting system in which voters from a particular community elect their own representatives.'});

NEXT.concept({id:'vote-1909',name:'The 1909 law: some more elected members',world:'w4',room:'4.3',
  sum:'In 1909 a law, often called the Morley-Minto Reforms, let some more Indians be elected to councils. Few people could vote, and the councils could not decide everything.',
  dinner:'If you may speak in a meeting but someone else decides, how much power do you have?',
  home:'Hold a family vote on supper, but let one grown-up keep the final say. Then talk about how it felt.'});
NEXT.concept({id:'vote-separate',name:'Separate electorates',world:'w4',room:'4.3',
  sum:'With separate electorates, Muslim voters chose their own members. The Muslim League felt a smaller group needed its own voice. Many in Congress feared it would pull people apart.',
  dinner:'When a small group is always outvoted, what would be fair? Would everyone agree?',
  home:'Take 9 coins and 3 buttons. Sort them into 4 cups of 3, then into 2 cups by kind. Who can win in each?'});

NEXT.misc({id:'vote-everyone',c:'vote-1909',kid:'A common idea is that every grown-up could vote in 1909. In fact few people could, mostly men with land or money.',parent:'A child may picture voting as it often is today.',talk:'Ask: who do you think was left out, and how might they have felt?'});
NEXT.misc({id:'vote-selfrule',c:'vote-1909',kid:'The British still ruled India after 1909. The new councils could talk about laws, but could not decide everything.',parent:'A child may hear the word elected and think that Indians now ran the country.',talk:'Ask: what is the difference between having a say and having the last word?'});
NEXT.misc({id:'vote-oneman',c:'vote-1909',kid:'Picture a cake named after two cooks. Morley-Minto is also two names: John Morley in London and Lord Minto, the Viceroy.',parent:'A child may read a joined name as one person’s name.',talk:'Ask: can you think of another thing named after two people?'});
NEXT.misc({id:'vote-twice',c:'vote-separate',kid:'You are not alone if you think it means two votes each. It means that a group votes apart and chooses its own members. (After 1909 many Muslim voters could vote for the shared seats too. The 1916 pact ended that.)',parent:'A child may think two boxes mean each person puts a vote in both.',talk:'Ask: in the pretend town, did any voter get more than one vote?'});
NEXT.misc({id:'vote-secret',c:'vote-separate',kid:'A secret vote hides what you chose. Separate electorates are about something else: which group chooses which members.',parent:'A child may mix up separate with secret or private.',talk:'Ask: what is the difference between voting behind a curtain and voting in your own group?'});
NEXT.misc({id:'vote-allagreed',c:'vote-separate',kid:'One shopkeeper likes a new road. Her neighbour fears it. In 1909 people also disagreed, about separate votes.',parent:'A child may think a law passes because people all like it.',talk:'Ask: why might one person like a rule that another person dislikes?'});

NEXT.episode({
  id:'w4-ballot',title:'Two Ballot Boxes',world:'w4',room:'4.3',age:'10+',
  scene:'press',guest:'feroze',concepts:['vote-1909','vote-separate'],words:['separate-electorates'],
  hook:[
    {who:'narrator',say:'The print shop, a day later. The big machine goes thump, thump. Everything here has inky thumbprints, even the tea cups.'},
    {who:'feroze',face:'think',holds:{feroze:'ink-roller'},say:'Metal letters are mirror images, so I read backwards all day. Ah, good morning, Master Barkat!'},
    {who:'danyal',face:'happy',say:'I am Danyal. And your glasses are on your forehead, Mr Feroze.'},
    {who:'narrator',say:'On a shelf sits an old wooden radio. Mr Feroze pats it: “Grandfather said it buzzed like a bee until 1946.”'},
    {who:'narrator',say:'Envelope three says SEATS. A seat is a place for one chosen member. Inside are a card and two tiny ballot boxes, which are boxes for voting papers.'},
    {who:'gul',face:'think',say:'In 1906 Muslim leaders asked the {{viceroy}} for a voice of their own. In 1909 an answer came.'},
    {who:'zoya',face:'think',say:'The same people, the same votes. Does it matter how many boxes there are?'}
  ],
  predict:{q:'The same 12 people vote. Does using two boxes change who wins seats?',c:'vote-separate',truth:'yes',opts:[
    {k:'yes',label:'Yes, the seats can change',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="12" y="50" width="32" height="34" rx="4" fill="#8c6a4a"/><rect x="56" y="50" width="32" height="34" rx="4" fill="#8c6a4a"/><circle cx="28" cy="30" r="12" fill="#f2b63c"/><rect x="61" y="19" width="22" height="22" fill="#3f9a6a"/></svg>'},
    {k:'no',label:'No, votes are just votes',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="24" y="44" width="52" height="40" rx="5" fill="#8c6a4a"/><rect x="36" y="50" width="28" height="5" fill="#3a2a1a"/><path d="M36 22 H64 M36 32 H64" stroke="#17395c" stroke-width="6" stroke-linecap="round"/></svg>'},
    {k:'twice',label:'Yes, people vote twice',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><text x="50" y="64" font-size="40" font-weight="bold" text-anchor="middle" fill="#c25b00">x2</text></svg>',m:'vote-twice'}]},
  toyTip:'Press Count the votes and watch the four seats. Then switch Two boxes on and off to compare.',
  toy:function(api){
    var S=api.state,CX=[65,195,325,455],GREEN=[1,2,0,-1],D=[],i,j,gi=0,ni=0,tg,togOn=false,sync=false;
    /* 12 voters: street i, place j. Streets A, B and C hold one green voter each; street D is all gold. */
    for(i=0;i<4;i++)for(j=0;j<3;j++){
      var g=GREEN[i]===j;
      D.push({g:g,x1:CX[i]-34+j*34,x2:g?421+34*ni++:51+36*gi++});
    }
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function blank(){S.run=false;S.t=0;S.two=false;S.m=0;S.cnt=0;S.seats=[0,0,0,0];S.shared=false;S.done=false;}
    function rest(two){S.run=false;S.two=two;S.cnt=4;S.seats=two?[1,1,1,2]:[1,1,1,1];}
    /* keep the Two boxes button lit or unlit to match the picture */
    function setToggle(on){
      if(togOn===on||!tg||!tg.onclick)return;
      sync=true;tg.onclick();sync=false;
    }
    blank();
    api.button('Count the votes ▶',function(){
      setToggle(false);blank();S.run=true;snd('whoosh');
    },'go big');
    tg=api.toggle('Two boxes',function(on){
      togOn=on;
      if(!sync){rest(on);snd('swish');}
    });
    api.button('Start again',function(){setToggle(false);blank();});
    function seat(k,v){if(!S.seats[k]){S.seats[k]=v;snd('pop');}}
    api.onTick(function(dt){
      var k,t;
      if(!S.run){S.m+=((S.two?1:0)-S.m)*Math.min(1,dt*5);return;}
      S.t+=dt;t=S.t;
      if(t<3){
        for(k=0;k<4;k++)if(t>=.4+k*.6){seat(k,1);S.cnt=Math.max(S.cnt,k+1);}
        if(S.cnt>=4)S.shared=true;
      }else{
        if(!S.two){S.two=true;S.shared=true;S.seats=[0,0,0,0];S.cnt=0;setToggle(true);snd('swish');}
        S.m=clamp((t-3)/1.2,0,1);
        if(t>=4.4)seat(0,1);
        if(t>=4.8)seat(1,1);
        if(t>=5.2){seat(2,1);S.cnt=3;}
        if(t>=5.8){seat(3,2);S.cnt=4;}
        if(t>=6.4){
          S.run=false;S.done=true;snd('tada');
          api.ran({shared:[4,0],separate:[3,1]});
          api.say('Same 12 votes. One box per street: gold 4, green 0. Two boxes: gold 3, green 1.','gul');
        }
      }
    });
    function voter(x,y,g,r){
      if(g){ctx.fillStyle='#2f8a58';ctx.fillRect(x-r,y-r,2*r,2*r);ctx.strokeStyle='#14502f';ctx.lineWidth=2;ctx.strokeRect(x-r,y-r,2*r,2*r);}
      else circ(x,y,r+1,'#f2b63c','#8a5a00',2);
    }
    function box(cx,y,w){
      rr2(cx-w/2,y,w,46,8);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#8c6a4a';ctx.lineWidth=3;ctx.stroke();
      line2(cx-18,y+8,cx+18,y+8,'#3a2a1a',4);
    }
    api.onDraw(function(){
      var k,d,x,y,gold=0,green=0;
      ctx.fillStyle='#fbf1d6';ctx.fillRect(0,0,520,340);
      txt('Pretend town',12,26,20,'#17395c','left','800');
      txt(S.two?'Two boxes (separate)':'One box per street (shared)',508,26,18,'#8a5a00','right','800');
      for(k=0;k<4;k++){
        x=CX[k];
        rr2(x-40,36,80,58,10);ctx.fillStyle=S.seats[k]?'#fffdf6':'#efe2bd';ctx.fill();ctx.strokeStyle='#8c6a4a';ctx.lineWidth=3;ctx.stroke();
        if(S.seats[k]){voter(x,56,S.seats[k]===2,11);txt(S.seats[k]===2?'Green':'Gold',x,88,17,'#17395c','center','800');}
        else{txt('Seat',x,62,17,'#7a6a50','center','800');txt('?',x,84,19,'#7a6a50','center','800');}
        if(S.seats[k]===1)gold++;if(S.seats[k]===2)green++;
      }
      txt('Gold seats: '+gold+'     Green seats: '+green,260,117,19,'#17395c','center','800');
      if(!S.two){
        for(k=0;k<4;k++){
          x=CX[k];
          panel(x-61,126,122,128,'#fffdf6','#d9c79c');
          txt('Street '+'ABCD'.charAt(k),x,149,17,'#6b5a3a','center','800');
          box(x,199,108);
          if(k<S.cnt){
            voter(x-34,230,false,8);txt(GREEN[k]<0?'3':'2',x-16,236,19,'#17395c','center','800');
            voter(x+16,230,true,8);txt(GREEN[k]<0?'0':'1',x+34,236,19,'#17395c','center','800');
          }
        }
      }else{
        panel(6,126,376,128,'#fff3c9','#d9b45a');panel(394,126,120,128,'#e2f2e6','#6fae85');
        txt('Gold voters: 9',194,149,17,'#6b4400','center','800');
        txt('Green: 3',454,149,17,'#14502f','center','800');
        box(194,199,200);box(454,199,108);
        txt('choose 3',194,234,18,'#17395c','center','800');
        txt('choose 1',454,234,18,'#17395c','center','800');
      }
      for(k=0;k<12;k++){
        d=D[k];x=d.x1+(d.x2-d.x1)*S.m;y=176-Math.sin(S.m*Math.PI)*(d.g?18:6);
        voter(x,y,d.g,11);
      }
      txt(S.done?'Shared: 4 and 0.  Separate: 3 and 1.':(S.shared?'Shared: 4 and 0.':'Press Count the votes.'),260,281,21,'#c25b00','center','800');
      txt('Here each voter picks someone from their own group.',260,306,17,'#17395c','center','700');
      voter(150,326,false,8);txt('gold voter',166,332,17,'#17395c','left','700');
      voter(300,326,true,8);txt('green voter',316,332,17,'#17395c','left','700');
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='yes'?'You said the seats can change. Yes! With one box per street, green won 0 seats. With two boxes, green won 1.':(E.pred==='no'?'You said votes are just votes. Look at the seats: green won 0 with one box per street, but 1 with two boxes.':'You said people vote twice. Each voter still voted once. But green won 0 seats with one box per street, and 1 with two.');}},
    {who:'gul',face:'think',say:'In our pretend town, the green squares stand for a smaller group, such as Muslim voters in many provinces (big parts of India).'},
    {who:'zoya',face:'think',say:'In the toy, every voter chose someone from their own group. Real voters do not always do that.'},
    {who:'gul',face:'happy',say:'In 1909 a law let some more Indians be elected to councils, which are groups that talk about laws. It is often called the Morley-Minto Reforms.'},
    {who:'gul',face:'think',say:'Few people could vote, mostly men with land or money. And the councils could speak, but could not decide everything.'},
    {who:'gul',face:'happy',say:'The same law brought {{separate-electorates}}: Muslim voters chose their own members.'},
    {who:'feroze',face:'smug',say:'Morley-Minto is two men, not one. John Morley was the minister in London in charge of India. Lord Minto was the Viceroy in India.'},
    {who:'narrator',say:'Mr Feroze sets two printed name cards side by side on the table: MUSLIM LEAGUE and CONGRESS.'},
    {who:'gul',face:'think',say:'The League said a smaller group needs its own voice. Many in Congress said separate votes pull people apart. People saw it differently.'},
    {who:'zoya',face:'smug',say:'The red letter on this card is S. My notebook has it.'},
    {who:'gul',face:'cheer',say:'So here is what we found: how people vote can change who gets heard.'}
  ],
  why:[
    {q:'But WHY did the League want separate votes?',a:'A smaller group can be outvoted in place after place, like the green squares. With separate votes, Muslims would have members of their own.'},
    {q:'But WHY did many in Congress worry?',a:'They feared it would divide people. A member chosen by one group might listen mostly to that group.'},
    {q:'But WHY could so few people vote?',a:'The British government wrote the rules, and it wanted to keep the last word. It gave the vote to few people, mostly men with land or money.'}
  ],
  turn:[
    {type:'teach',c:'vote-separate',q:'Mithu cannot decide. Were separate ballot boxes a good idea or a bad one? What did people say in 1909?',opts:[{t:'All of India liked them, so they were simply good ones',m:'vote-allagreed'},'Some felt heard, but others feared they would divide',{t:'They just hid each vote, so there was nothing to say',m:'vote-secret'}],a:1,why:'The League felt a smaller group needed its own voice. Many in Congress feared it would pull people apart.',hint:'Think of the two name cards side by side.'},
    {type:'num',c:'vote-separate',q:'In the pretend town, how many seats did the green voters win with two boxes?',a:1,unit:'seats',min:0,max:4,step:1,why:'With two boxes, the 3 green voters chose 1 member, and the 9 gold voters chose 3.',hint:'Switch Two boxes on and look for the green square at the top.'},
    {c:'vote-1909',q:'Who could vote under the law of 1909?',opts:[{t:'Every grown-up man and woman in India',m:'vote-everyone'},'Just the British officers who lived there','Few people, mostly men with land or money'],a:2,why:'Only a few people could vote, mostly men with land or money.',hint:'Remember what Bibi Gul said after the word councils.'},
    {c:'vote-1909',q:'What were the Morley-Minto Reforms?',opts:['A 1909 law that carried the names of two men',{t:'A plan made by one man called Morley-Minto',m:'vote-oneman'},{t:'The day Indians began to rule India alone',m:'vote-selfrule'}],a:0,why:'It was a law of 1909, named after John Morley in London and Lord Minto, the Viceroy.',hint:'Think of what Mr Feroze said about the name.'},
    {c:'vote-separate',q:'What are separate electorates?',opts:[{t:'Each voter gets to vote two times',m:'vote-twice'},'A group chooses its own members',{t:'Each vote is hidden from all others',m:'vote-secret'}],a:1,why:'With separate electorates, Muslim voters chose their own members. The words tell you who chooses, not how many votes each person has.',hint:'Think of the two boxes: who used which one?'},
    {type:'num',hard:true,c:'vote-separate',q:'Another pretend town: 20 voters, 5 of them green, and one member for every 5 voters, with two boxes. How many members do the gold voters choose?',a:3,unit:'members',min:0,max:10,step:1,why:'20 − 5 = 15 gold voters. 15 makes three groups of 5, so they choose 3 members.',hint:'First find how many gold voters there are.'},
    {c:'vote-separate',transfer:true,q:'A club has 20 footballers and 4 chess players. One shared vote always picks football. Which plan is like separate electorates?',opts:['Chess players elect one helper of their own',{t:'Each chess player gets to vote twice over',m:'vote-twice'},{t:'All votes go into one tin with a tight lid',m:'vote-secret'}],a:0,why:'The smaller group chooses its own member. Some members may like that plan, and others may not.',hint:'Which plan lets the small group choose for itself?'}
  ],
  more:[
    {type:'num',c:'vote-1909',q:'An old newspaper says: Muslim leaders asked for their own voice in 1906, and a law came in 1909. How many years later was that?',a:3,unit:'years',min:0,max:20,step:1,why:'1909 − 1906 = 3 years.'},
    {c:'vote-1909',q:'A museum label says: In 1909 some more Indians could be elected to councils. What else is true?',opts:[{t:'Indians now ruled the whole of the country',m:'vote-selfrule'},{t:'Each grown-up in India now had a vote',m:'vote-everyone'},'The councils could not decide everything'],a:2,why:'The councils could talk about laws, but they could not decide everything, and few people could vote.'},
    {c:'vote-separate',q:'A pen friend writes that all people in India liked separate electorates. What do you reply?',opts:['People disagreed: some liked them, some feared them',{t:'Yes, there was not one person who disliked them',m:'vote-allagreed'},'No, not even the people who asked for them did'],a:0,why:'The League wanted them, while many in Congress worried that they would divide people.'},
    {c:'vote-separate',q:'Your school history club asks why the Muslim League wanted separate electorates. What is the best answer?',opts:[{t:'So everybody could vote two times',m:'vote-twice'},'So a smaller group had its own voice',{t:'So that no vote could ever be seen',m:'vote-secret'}],a:1,why:'The League felt a smaller group needed members of its own, so that it was heard.'}
  ],
  recall:[
    {c:'cause-kinds',q:'In 1857, many farmers were upset about high taxes. What does this show?',opts:[{t:'The soldiers alone were unhappy then',m:'cause-armyonly'},'Not just soldiers had reasons to be upset','Nobody had any real reason to be upset'],a:1,why:'People had different kinds of reason in 1857: land and power, money, faith and customs, and army life.',hint:'Were farmers soldiers?'},
    {c:'cause-spark',q:'Ten people tell you that the village well is dry. Nobody has looked. What have you heard?',opts:['A rumour, which is not yet proven',{t:'A fact, as ten people are saying it',m:'cause-rumourtrue'},'A lie, as nobody has looked at it'],a:0,why:'A rumour is a story that spreads before anyone knows if it is true.',hint:'Has anybody checked the well?'},
    {c:'league-founded',q:'Think about when Congress and the Muslim League began. Which is right?',opts:[{t:'Both of them began in the very same year',m:'league-sameyear'},'The League came first, years before Congress','Congress came first, years before the League'],a:2,why:'Congress began in 1885 and the Muslim League in 1906.',hint:'One began in 1885.'},
    {c:'war57-crown',q:'After 1858, who was the Viceroy of India?',opts:['A British official who ruled for the Crown',{t:'An Indian king who had a new grand title',m:'war57-viceroyking'},'The last Mughal emperor, back on his throne'],a:0,why:'The Viceroy was a British official who ruled India for the Crown, the British government.',hint:'Vice means in place of.'}
  ],
  gadget:{id:'ballot-box',name:'Ballot Box',line:'Two slots, one box. Mithu voted for himself in both.'},
  next:{beats:[
    {who:'feroze',face:'happy',holds:{feroze:'ink-roller'},say:'Up the stairs is Grandfather’s long table. He laid his pages there to dry. Take envelope four up, and mind the third step.'},
    {who:'narrator',scene:'longTable',say:'Upstairs, a very long table fills the room, with a chair on every side. All the chairs are empty.'},
    {who:'gul',face:'think',say:'One party wants one box. The other wants two. Could they ever sit down here and agree?'},
    {who:'mithu',face:'smug',say:'Mithu sits at the top end!'}
  ],to:'w4-lucknow',teaser:'The Lucknow Handshake'}
});
})();
