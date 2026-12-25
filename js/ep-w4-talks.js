/* World 4, chapter 9 (room 4.9, the finale): The Last Long Table. 1942 Cripps Mission, 1944 Gandhi and Jinnah, 1945 Simla, 1946 Cabinet Mission.
   Canvas toy: a long table, a bell, a lamp marked "Agreed" that stays off, two word boards. ran: talks 4, deals 0, groups 3. 1946 - 1942 = 4.
   The story ends in 1946 and solves the case (LISTENING: the index card is behind the radio's speaker). No real person is drawn or speaks. */
(function(){
PL.word({id:'mission',w:'mission',say:'MISH-un',room:'4.9',mean:'A group of people sent to do a job, such as holding talks.',ex:'In 1946 a mission of three British ministers came to India to hold talks.',root:'From the Latin word missio, which means a sending.',formal:'A mission is a group of people officially sent to another place to carry out a task, such as holding talks.'});

NEXT.concept({id:'talks-stuck',name:'Talks that ended with no deal',world:'w4',room:'4.9',
  sum:'In 1942, 1944 and 1945 leaders met to talk about India’s future. The sides wanted different things, and each time they left with no deal.',
  dinner:'Why can people talk for a long time and still not agree?',
  home:'Think of a time two people wanted different things. What did each one want? Did talking help?'});
NEXT.concept({id:'talks-cabinet',name:'The Cabinet Mission of 1946',world:'w4',room:'4.9',
  sum:'In 1946 the Cabinet Mission, three British ministers, offered one India with a small centre and three groups of provinces. At first both parties accepted it, but they read it differently, and the plan failed. Historians still discuss why.',
  dinner:'Why might two people both say yes to a plan and still mean different things?',
  home:'Agree a family plan in one sentence. Then ask each person what they think it means.'});

NEXT.misc({id:'talks-notried',c:'talks-stuck',kid:'It is easy to think nobody tried. In fact leaders met in 1942, 1944, 1945 and 1946 to talk it over.',parent:'A child may think that no agreement means no effort.',talk:'Ask: can you try hard at something and still not succeed?'});
NEXT.misc({id:'talks-yes1942',c:'talks-stuck',kid:'Both Congress and the League said no to the Cripps offer of 1942.',parent:'A child may think that an offer, once made, was taken.',talk:'Ask: what is the difference between making an offer and accepting it?'});
NEXT.misc({id:'talks-oneblame',c:'talks-stuck',kid:'Three friends pick a game. Each wants a different one, so no game starts. No single friend did it all. The talks were like that.',parent:'Children like one clear culprit. The talks failed because the sides wanted different things.',talk:'Ask: if two people want different things, is it one person’s fault?'});
NEXT.misc({id:'talks-two',c:'talks-cabinet',kid:'The 1946 plan kept one India. It put the provinces into three groups.',parent:'A child who knows about 1947 may think every plan before it made two countries.',talk:'Ask: how is one country with three groups different from two countries?'});
NEXT.misc({id:'talks-worked',c:'talks-cabinet',kid:'A common idea is that the last plan must have worked. It looked hopeful at first, but then it failed.',parent:'A child may expect the last try in a story to succeed.',talk:'Ask: what does it mean for a plan to look hopeful and then fail?'});
NEXT.misc({id:'talks-rocket',c:'talks-cabinet',kid:'A school sends three children to ask for a new bench. That small group is a mission. No rocket is needed.',parent:'A child may know the word mission only from space stories.',talk:'Ask: what other kinds of mission can you think of, besides space?'});

NEXT.episode({
  id:'w4-talks',title:'The Last Long Table',world:'w4',room:'4.9',age:'10+',
  scene:'longTable',guest:'feroze',concepts:['talks-stuck','talks-cabinet'],words:['mission'],
  hook:[
    {who:'narrator',say:'A clear, bright March morning. The fog has gone. Upstairs, nine cards lie in a row on the very long table.'},
    {who:'feroze',face:'happy',holds:{feroze:'ink-roller'},say:'Stop press! Envelope nine! Open it gently. Grandfather sealed this one with great care.'},
    {who:'narrator',say:'Out come a card that says THREE GROUPS and a small bell, the kind that calls people to a meeting.'},
    {who:'gul',face:'think',say:'Remember Lahore in 1940? The League passed a {{resolution}}, a formal decision. It asked for separate states where most people were Muslims.'},
    {who:'zoya',face:'think',say:'And Congress wanted one free India. So did they ever sit down and talk about it?'},
    {who:'gul',face:'happy',say:'They did, more than once. In 1946 Britain also sent the Cabinet Mission. A mission is a group sent to do a job.'},
    {who:'danyal',face:'wow',say:'A mission? In a rocket?'},
    {who:'gul',face:'smug',say:'No rocket, Danyal. This one came by aeroplane.'},
    {who:'zoya',face:'think',say:'So the bell rang for talks in 1942, 1944, 1945 and 1946. Did anyone say yes?'}
  ],
  predict:{q:'Leaders met in 1942, 1944, 1945 and 1946. What happened?',c:'talks-stuck',truth:'nodeal',opts:[
    {k:'nodeal',label:'They talked, but made no deal',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M14 24 H54 V50 H32 L22 60 V50 H14Z" fill="#4a90d9"/><path d="M46 46 H86 V72 H78 V82 L68 72 H46Z" fill="#f2b63c"/></svg>'},
    {k:'refused',label:'Nobody even tried to agree',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M28 30 V70 M28 50 H72 M72 30 V70" stroke="#8a5a34" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M38 20 L62 80" stroke="#e2574c" stroke-width="7" stroke-linecap="round"/></svg>',m:'talks-notried'},
    {k:'deal',label:'The last plan worked well',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="50" cy="50" r="28" fill="#5da34d"/><path d="M36 50 L47 61 L66 39" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',m:'talks-worked'}]},
  toyTip:'Press "Ring the bell" to watch all four talks. Then use Talk minus and plus to read each one slowly.',
  toy:function(api){
    var S=api.state,DUR=1.9,stepEl=null,
      TALK=[
        {name:'1942: Cripps Mission',lh:'Congress',l:'Real power now',ls:'',rh:'The League',r:'A clear promise',rs:'of a Muslim state',note:'Both said no to Britain’s offer.'},
        {name:'1944: Gandhi and Jinnah',lh:'Gandhi',l:'Freedom first',ls:'',rh:'Jinnah',r:'Division first',rs:'',note:'They parted with no deal.'},
        {name:'1945: Simla',lh:'Congress',l:'Choose any member',ls:'Muslims too',rh:'The League',r:'We choose Muslims',rs:'for the council',note:'Stuck on who picks Muslim members.'},
        {name:'1946: Cabinet Mission',lh:'Congress',l:'Strong centre',ls:'',rh:'The League',r:'Strong groups',rs:'',note:'One India, three groups. It failed.'}
      ];
    S.i=0;S.play=false;S.t=DUR;S.sv=1;S.sync=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    /* keep the stepper dots in step with the bell, by pressing its own + / - buttons */
    function syncStepper(){
      var bs=stepEl&&stepEl.querySelectorAll?stepEl.querySelectorAll('.step'):null,g=0;
      if(!bs||bs.length<2)return;
      S.sync=true;
      while(S.sv<S.i+1&&g++<8)bs[1].onclick();
      while(S.sv>S.i+1&&g++<16)bs[0].onclick();
      S.sync=false;
    }
    function ring(k){S.i=k;S.t=0;snd('ding');syncStepper();}
    stepEl=api.stepper('Talk',1,4,1,function(v){
      S.sv=v;
      if(!S.sync){S.play=false;S.i=v-1;S.t=DUR;snd('pop');}
    });
    api.button('Ring the bell ▶',function(){S.play=true;ring(0);},'go big');
    api.button('Start again',function(){S.play=false;S.i=0;S.t=DUR;syncStepper();});
    api.onTick(function(dt){
      if(!S.play){S.t=Math.min(DUR,S.t+dt);return;}
      S.t+=dt;
      if(S.t<DUR)return;
      if(S.i<3){ring(S.i+1);return;}
      S.t=DUR;S.play=false;snd('thud');
      api.ran({talks:4,deals:0,groups:3});
      api.say('Four talks, and four times no deal. The lamp never stayed on.','gul');
    });
    function board(x,dx,head,line,sub,col){
      panel(x+dx,64,236,88,'#fffdf6',col);
      txt(head,x+dx+118,87,18,col,'center','800');
      txt(line,x+dx+118,sub?117:126,line.length>15?20:22,'#17395c','center','800');
      if(sub)txt(sub,x+dx+118,141,17,'#6b5a3a','center','700');
    }
    function bell(x,y,a){
      ctx.save();ctx.translate(x,y-44);ctx.rotate(a);
      ctx.fillStyle='#8a5a34';rr2(-5,-12,10,24,5);ctx.fill();
      ctx.fillStyle='#d9a62f';ctx.beginPath();ctx.moveTo(-10,10);ctx.quadraticCurveTo(-12,28,-22,38);ctx.lineTo(22,38);ctx.quadraticCurveTo(12,28,10,10);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#8a6a1a';ctx.lineWidth=2.4;ctx.stroke();
      circ(0,42,5,'#8a6a1a');
      ctx.restore();
    }
    api.onDraw(function(){
      var k=TALK[S.i],t=S.t,slide=S.play?Math.max(0,1-t/.35):0,amber,flick,ang,b,x;
      ctx.fillStyle='#fbf1d6';ctx.fillRect(0,0,520,340);
      txt('What each side wanted, in a few words',260,24,18,'#6b5a3a','center','700');
      txt(k.name,260,53,22,'#17395c','center','800');
      board(16,-260*slide,k.lh,k.l,k.ls,'#2f6b4f');
      board(268,260*slide,k.rh,k.r,k.rs,'#3f5fa8');
      /* the long table, seen from the side */
      ctx.fillStyle='#c08d57';rr2(14,246,492,13,4);ctx.fill();
      ctx.fillStyle='#8a5a34';ctx.fillRect(30,259,10,30);ctx.fillRect(480,259,10,30);ctx.fillRect(255,259,10,30);
      /* the bell */
      ang=(S.play&&t<.7)?Math.sin(t*26)*.4:0;
      bell(58,244,ang);
      /* the lamp: in 1946 it glows amber for a moment, in the other talks it only flickers */
      amber=S.i===3&&S.play&&t>.6&&t<1.3;
      flick=S.i<3&&S.play&&t>.8&&t<1.3&&Math.floor(t*12)%2===0;
      if(amber)circ(180,197,34,'rgba(255,176,40,.35)');
      line2(180,246,180,214,'#5a4632',7);
      ctx.fillStyle='#5a4632';rr2(160,238,40,9,3);ctx.fill();
      circ(180,197,21,amber?'#ffb028':(flick?'#f5dc9a':'#8d8776'),'#5a4632',3);
      txt(amber?'glows':(flick?'flickers':'off'),208,204,17,'#6b5a3a','left','800');
      panel(140,261,82,26,'#fffdf6','#8a5a34');
      txt('Agreed',181,280,17,'#17395c','center','800');
      if(S.i===3&&(!S.play||t>.4)){
        rr2(266,157,240,83,20);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#c25b00';ctx.lineWidth=4;ctx.stroke();
        txt('One India',386,182,19,'#c25b00','center','800');
        for(b=0;b<3;b++){
          x=272+77*b;
          panel(x,194,74,34,'#ffe9a8','#8a6a1a');
          txt('Group '+'ABC'.charAt(b),x+37,217,17,'#17395c','center','800');
        }
      }
      txt('Talks: '+(S.i+1)+'. Deals: 0.',260,308,21,'#8a3f22','center','800');
      txt(k.note,260,332,17,'#17395c','center','700');
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='nodeal'?'You said they talked but made no deal. Yes! The bell rang for four talks, and the lamp never stayed on.':(E.pred==='refused'?'You said nobody even tried. Look at the boards: each time, each side said what it wanted. They did try, four times.':'You said the last plan worked. The lamp did glow amber for a moment in 1946. Then it went out.');}},
    {who:'gul',face:'think',say:'1942: a British minister, Cripps, offered self-rule, India ruling itself, after the war. Both parties said no. That August Congress told Britain to leave, and its leaders were put in prison.'},
    {who:'zoya',face:'think',say:'1944: Gandhi and Jinnah talked in Bombay, today’s Mumbai. Gandhi said freedom first, then decide on a division. Jinnah said agree on the division first.'},
    {who:'gul',face:'think',say:'1945: at Simla, a hill town, the talks stuck on one point. Who should choose the Muslim members of a new council, a group to help run India?'},
    {who:'gul',face:'think',say:'Then came elections, in the winter of 1945 to 1946. The League won most of the seats kept for Muslims. Congress won most of the others.'},
    {who:'gul',face:'happy',say:'1946: the Cabinet {{mission}}, three British ministers, offered one India. It had a small centre, a government for all India, and three groups of provinces.'},
    {who:'gul',face:'think',say:'At first both parties accepted it, but they read it differently. Then the League withdrew, and the plan failed.'},
    {who:'gul',face:'think',say:'Why did it fail? Some say Congress would not keep to the groups.'},
    {who:'zoya',face:'think',say:'Some say the League left too soon.'},
    {who:'feroze',face:'think',say:'And some say Britain rushed. Historians still discuss it.'},
    {who:'gul',face:'think',say:'The months after that were very hard for many people. The crate called The Quiet Room tells what came in 1947, with care.'},
    {who:'gul',face:'happy',say:'You already know what came next: a plan, a law, and a day in August.'},
    {who:'zoya',face:'wow',say:'Now the red letter: G, in GROUPS. I lay all nine in a row. L, I, S, T, E, N, I, N, G. LISTENING!'},
    {who:'narrator',say:'Everyone goes quiet. Even Danyal stops chewing.'},
    {who:'mithu',face:'think',say:'No buzz.'},
    {who:'zoya',face:'wow',say:'Mithu has said that since the fifth envelope, and we never listened. The radio buzzed until 1946. Then it stopped!'},
    {who:'narrator',scene:'press',say:'Downstairs, Mr Feroze turns the newer screw on the old radio. Folded behind the speaker, the part the sound comes from, is the index card.'},
    {who:'feroze',face:'wow',say:'It says: "LISTENING. Nine cards, one long road. At every table people spoke. Not everyone felt heard. R. Daruwala, 1946."'},
    {who:'zoya',face:'happy',say:'On the back, in pencil: "Radio fixed. Must print a new index card." He never did. No thief at all. He pushed it in tight to stop the buzz.'},
    {who:'danyal',face:'worry',say:'Sorry, Mithu. It was not the wind, or a bee, or Mr Feroze’s own pocket.'},
    {who:'zoya',face:'worry',say:'Sorry, Mithu. We should have listened.'},
    {who:'mithu',face:'smug',say:'Mithu was not a suspect!'},
    {who:'narrator',say:'Without its card, the radio buzzes again. So Mr Feroze folds up a samosa bag and pushes that in instead.'},
    {who:'gul',face:'cheer',say:'Four times they talked, and four times there was no deal. Speaking is not the same as listening.'}
  ],
  why:[
    {q:'But WHY did the 1946 plan look hopeful at first?',a:'The plan tried to give each side something: one India, and groups in which provinces where most people were Muslims could work together.'},
    {q:'But WHY could they not agree on the centre?',a:'Congress wanted a centre strong enough to hold the country together. The League feared a strong centre would leave Muslims with too small a voice.'},
    {q:'But WHY is LISTENING a good name for this show?',a:'People spoke at every table on this long road. Being heard is harder. It needs the other side to listen.'}
  ],
  turn:[
    {type:'teach',c:'talks-stuck',q:'Mithu says: "They talked and talked, and did not agree." Danyal thinks nobody tried. Who is right?',opts:['Mithu: they met four times, with no deal',{t:'Danyal: not one leader tried to agree',m:'talks-notried'},{t:'Neither: the 1946 plan worked out well',m:'talks-worked'}],a:0,why:'Leaders met in 1942, 1944, 1945 and 1946. They tried, but found no deal. Mithu is right.',hint:'How many times did the bell ring in the toy?'},
    {type:'order',c:'talks-stuck',q:'Put the four talks in order, earliest first.',items:['The Cripps Mission','Gandhi and Jinnah talk','The Simla Conference','The Cabinet Mission'],why:'Cripps came in 1942, Gandhi and Jinnah talked in 1944, Simla was in 1945 and the Cabinet Mission in 1946.',hint:'Start with the offer Britain made during the war. The plan with three groups came last.'},
    {c:'talks-cabinet',q:'What did the Cabinet Mission plan of 1946 offer?',opts:[{t:'Two separate countries at once',m:'talks-two'},'One India with three groups',{t:'A deal that both sides kept to',m:'talks-worked'}],a:1,why:'The plan kept one India, with a small centre and three groups of provinces.',hint:'Remember the ring the boxes sat inside.'},
    {c:'talks-cabinet',uses:['mission'],q:'The Cabinet Mission came to India in 1946. What was it?',opts:[{t:'A rocket trip into outer space',m:'talks-rocket'},{t:'A law that made two countries',m:'talks-two'},'A group sent to hold talks'],a:2,why:'A mission is a group of people sent to do a job. These three ministers came to hold talks.',hint:'Think of Bibi Gul’s answer to Danyal.'},
    {type:'num',c:'talks-cabinet',q:'How many years passed from the talks of 1942 to the plan of 1946?',a:4,unit:'years',min:0,max:20,step:1,why:'1946 − 1942 = 4. Count up: 1943, 1944, 1945, 1946.',hint:'Count up from 1942.'},
    {c:'talks-stuck',q:'Why did the talks of 1942 to 1945 end with no deal?',opts:[{t:'One person was to blame for all',m:'talks-oneblame'},'The sides wanted different things',{t:'Nobody came to any of the talks',m:'talks-notried'}],a:1,why:'Each side came and said what it wanted. The wishes did not fit together, so there was no deal.',hint:'Think of the two boards. Did they say the same thing?'},
    {c:'talks-stuck',transfer:true,q:'Two choirs want one shared concert but cannot agree on the songs. What would help most?',opts:['Sing louder until the others stop','Each listens, then both give a little',{t:'Pick one singer to blame for it all',m:'talks-oneblame'}],a:1,why:'When wishes differ, each side needs to hear the other and give something. Blame does not choose a song.',hint:'Think of speaking and listening.'}
  ],
  more:[
    {c:'talks-stuck',q:'An old newspaper reports Britain’s offer to India in 1942. What became of that offer?',opts:['Both main parties said no to it',{t:'Both parties said yes',m:'talks-yes1942'},{t:'The League alone agreed to take it',m:'talks-yes1942'}],a:0,why:'Congress wanted real power at once, and the League wanted a clear promise. Both said no.'},
    {c:'talks-stuck',q:'A museum label says: "Bombay, 1944. Gandhi and Jinnah meet." What should the next line say?',opts:[{t:'Neither man tried to agree',m:'talks-notried'},{t:'One man alone spoiled the talk',m:'talks-oneblame'},'They parted without any deal'],a:2,why:'They did meet and talk. Gandhi wanted independence first and Jinnah the division first, so there was no deal.'},
    {c:'talks-cabinet',q:'A quiz card says: "Cabinet Mission plan, 1946: three groups." Three groups of what?',opts:[{t:'New countries, each on its own',m:'talks-two'},'Provinces, all inside one India','British ministers, sent for talks'],a:1,why:'The plan put the provinces into three groups, and all of them stayed inside one India.'},
    {c:'talks-cabinet',q:'A school history club asks how the Cabinet Mission plan of 1946 ended. What is the answer?',opts:[{t:'It worked, and all kept to it',m:'talks-worked'},{t:'It cut India into two countries',m:'talks-two'},'It failed, after a hopeful start'],a:2,why:'At first both parties accepted it, but they read it differently, and it failed.'}
  ],
  recall:[
    {c:'views-both',q:'The League said Muslims were treated unfairly. Congress said it governed for all. What are these?',opts:[{t:'One truth and one lie',m:'views-lying'},'Two views of the very same years',{t:'Two facts that both sides accept',m:'views-isfact'}],a:1,why:'Each side told how the years looked from where it stood. A view is not the same as a fact both accept.',hint:'Did both sides say the same thing?'},
    {c:'views-1937',q:'In late 1939 the Congress governments resigned. What had the Viceroy done just before?',opts:[{t:'Thrown them all out of their offices',m:'views-thrownout'},{t:'Given their places to the winning League',m:'views-leaguewon'},'Taken India into a war without asking'],a:2,why:'The Viceroy joined India to the Second World War without asking them, so they chose to leave.',hint:'Think of something they were never asked about.'},
    {c:'lahore-resolution',q:'The League asked for separate states at Lahore in 1940. When did independence come?',opts:['In August 1947, years later',{t:'On that very same day in 1940',m:'lahore-1947'},{t:'At the end of that same month',m:'lahore-1947'}],a:0,why:'In 1940 the League asked for states. Independence came in August 1947.',hint:'Asking for something and getting it can be years apart.'},
    {c:'london-act',q:'How was the law of 1935 for India decided?',opts:[{t:'All the leaders agreed on every part',m:'london-agreed'},'Britain decided, with no agreed plan',{t:'Free India made it for itself that year',m:'london-free1935'}],a:1,why:'The talks in London ended with no agreed plan, so Britain decided.',hint:'Remember the empty chair.'}
  ],
  gadget:{id:'meeting-bell',name:'Meeting Bell',line:'Ring it and people stop talking. It does not work on Mithu.'},
  next:{beats:[
    {who:'narrator',scene:'lanternHouse',say:'On 23 March the courtyard is full of visitors. Nine cards hang in a row, under one big title: LISTENING.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'New label for the perch: MITHU. HE HEARD IT FIRST. PLEASE LISTEN TO HIM.'},
    {who:'feroze',face:'cheer',holds:{feroze:'ink-roller'},say:'Stop press! Grandfather’s show has opened at last. It is only about eighty years late.'},
    {who:'mithu',face:'cheer',say:'Mithu says: more seeds!'},
    {who:'danyal',face:'cheer',say:'We heard you, Mithu. We heard you the first time.'}
  ],teaser:'More worlds are coming. Visit your museum shelf!'}
});
})();
