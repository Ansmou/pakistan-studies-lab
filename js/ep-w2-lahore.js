/* World 2, chapter 6 (room 2.6): The Resolution in the Park. March 1940, Minto Park (now Iqbal Park), Lahore: a huge Muslim League meeting;
   on 23 March a resolution was put forward asking that areas where most people were Muslims, in the north-west and the east, become
   independent states. The text did not use the word Pakistan (newspapers soon did). Leader: Muhammad Ali Jinnah, the Quaid-e-Azam.
   Case clue 6: strip "Then go and meet our land: its mountains, rivers and people." No hinge clue (the trunk is not here).
   Canvas toy "the meeting": a park seen from above. Numbers the toy produces: 3 lines, 2 areas, the word Pakistan not in the text,
   1960-1968 on the Today label (Minar-e-Pakistan). The crowd dots are pretend. */
(function(){
PL.word({id:'resolution',w:'resolution',say:'rez-uh-LOO-shun',room:'2.6',mean:'A decision that a meeting agrees on and writes down.',ex:'At the big meeting in the park, a resolution was put forward and written down.',root:'From the Latin word resolvere, which means to loosen or to settle.',ur:'قرارداد',formal:'A resolution is a formal decision made by a meeting, usually by a vote, and written down.'});
PL.word({id:'quaid-e-azam',w:'Quaid-e-Azam',say:'KY-deh AH-zum',room:'2.6',mean:'The Great Leader: the title given to Muhammad Ali Jinnah.',ex:'Muhammad Ali Jinnah led the Muslim League in Lahore in 1940, and people call him the Quaid-e-Azam.',root:'From Urdu and Arabic words: quaid means leader, and azam means greatest.',ur:'قائداعظم',formal:'Quaid-e-Azam is an Urdu title that means the Great Leader. It is the title used for Muhammad Ali Jinnah.'});

NEXT.concept({id:'lahore-resolution',name:'1940: the resolution in Minto Park',world:'w2',room:'2.6',
  sum:'In March 1940 the Muslim League held a huge meeting in Minto Park, Lahore (now Iqbal Park). On 23 March a resolution was put forward asking that areas where most people were Muslims, in the north-west and in the east, become independent states. Its text did not use the word Pakistan, but newspapers soon called it the Pakistan Resolution. Pakistan Day is 23 March.',
  dinner:'What is a resolution? Which two parts of India did the 1940 resolution talk about?',
  home:'Write a family resolution, one decision that everyone at home agrees on, and put it on the fridge.'});
NEXT.concept({id:'lahore-jinnah',name:'Jinnah and the Muslim League at Lahore',world:'w2',room:'2.6',
  sum:'The Muslim League’s leader in 1940 was Muhammad Ali Jinnah, called the Quaid-e-Azam, the Great Leader. He said that Muslims were a nation with their own way of life. Others disagreed, including many Congress leaders and some Muslim leaders, who wanted one united India.',
  dinner:'Why did people disagree about this idea? What could each side say?',
  home:'Look up a picture of the Minar-e-Pakistan in Lahore. It was built from 1960 to 1968, in the park where the 1940 meeting was held.'});

NEXT.misc({id:'lahore-wordused',c:'lahore-resolution',kid:'The text of the resolution did not use the word Pakistan. Newspapers soon called it the Pakistan Resolution, using Rahmat Ali’s name from 1933.',parent:'Because the meeting is called the Pakistan Resolution, a child may think the word was in the text.',talk:'Ask: if the word was not in the text, why did newspapers use it?'});
NEXT.misc({id:'lahore-newyear',c:'lahore-resolution',kid:'Here a resolution is a decision that a meeting agrees on and writes down. It is not a New Year promise.',parent:'Resolution also means a New Year promise, so a child may mix up the two meanings.',talk:'Ask: what would a resolution for your family or your football club say?'});
NEXT.misc({id:'lahore-karachi',c:'lahore-resolution',kid:'The 1940 meeting was in Minto Park, in Lahore, not in Karachi.',parent:'Karachi is a famous city in Pakistan, so a child may guess it.',talk:'Ask: which city is the park in? Is Lahore in Punjab or in Sindh?'});
NEXT.misc({id:'lahore-1947',c:'lahore-resolution',kid:'No country was made that day. The resolution asked for states. Independence came in 1947, many years later.',parent:'A child may think a famous meeting and the country appeared on the same day.',talk:'Ask: what is the difference between asking for something and getting it?'});
NEXT.misc({id:'lahore-westonly',c:'lahore-resolution',kid:'The resolution talked about two areas: the north-west and the east.',parent:'A child may remember only the north-west, because of the 1930 idea.',talk:'Ask: which two areas were on the green patches of the map?'});
NEXT.misc({id:'lahore-iqbal',c:'lahore-jinnah',kid:'Iqbal died in 1938. The Muslim League’s leader at Lahore in 1940 was Muhammad Ali Jinnah.',parent:'Iqbal is the best-known name in this story, so a child may give him every part.',talk:'Ask: who spoke at Allahabad in 1930, and who led the League in 1940?'});
NEXT.misc({id:'lahore-augustday',c:'lahore-resolution',kid:'23 March is Pakistan Day. Independence Day is in August.',parent:'A child may mix up the two national days.',talk:'Ask: which day is in March, and which is in August?'});

NEXT.episode({
  id:'w2-lahore',title:'The Resolution in the Park',world:'w2',room:'2.6',age:'8+',
  scene:'park',concepts:['lahore-resolution','lahore-jinnah'],words:['resolution','quaid-e-azam'],
  hook:[
    {who:'narrator',say:'By train to Lahore. The winter fog is lifting from a big park. A wooden stage, a banner and bunting (little flags on a string) wait on the lawn.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'This was Minto Park. Today it is called Iqbal Park. And this bench has a new label: BENCH. FOR SITTING.'},
    {who:'zoya',face:'wow',say:'The 1940 bundle! Strip six has a rolled scroll in its margin. It says: "Then go and meet our land: its mountains, rivers and people."'},
    {who:'danyal',face:'cheer',say:'Mountains! Rivers! That sounds like a trip. Can we take snacks?'},
    {who:'gul',face:'happy',say:'Karim’s letter says this park was packed. People came by train from far away, just as we did.'},
    {who:'zoya',face:'smug',say:'Easy. A huge meeting, a huge park, and Iqbal led it. Case closed.'},
    {who:'gul',face:'think',say:'Good try, Zoya! But Iqbal died in 1938. The leader here was Jinnah.'},
    {who:'mithu',face:'cheer',say:'One, two, many! Mithu knows! 1904!'},
    {who:'zoya',face:'think',say:'1940, Mithu. So what did all these people ask for?'}
  ],
  predict:{q:'At the big meeting, what did the Muslim League ask for?',c:'lahore-resolution',truth:'free',opts:[
    {k:'free',label:'Free Muslim homelands',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><ellipse cx="30" cy="34" rx="22" ry="14" fill="#5fb866"/><ellipse cx="74" cy="64" rx="16" ry="20" fill="#5fb866"/><path d="M50 10 L50 90" stroke="#d8c9a0" stroke-width="3" stroke-dasharray="4 5"/></svg>'},
    {k:'promise',label:'A New Year’s promise list',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="24" y="14" width="52" height="72" rx="5" fill="#fffdf6" stroke="#b99a63" stroke-width="3"/><path d="M34 34l6 6 10-12M34 54l6 6 10-12M34 74l6 6 10-12" stroke="#2f6b3a" stroke-width="4" fill="none"/><path d="M58 36h12M58 56h12M58 76h12" stroke="#b99a63" stroke-width="3"/></svg>',m:'lahore-newyear'},
    {k:'nowpk',label:'A new country that same day',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="30" y="14" width="5" height="76" fill="#8a5a00"/><path d="M35 18 L80 30 L35 46 Z" fill="#2f6b3a"/><text x="14" y="92" font-size="14" font-weight="bold" fill="#c8553d">today?</text></svg>',m:'lahore-1947'}]},
  toyTip:'Press the big button to fill the park and read what the meeting asked. Tap the stage to read the lines again. Try the map and Today.',
  toy:function(api){
    var S=api.state,N=150,seed=11,dots=[],i,mapBtn=null,todayBtn=null,
      PAL=['#f6e8c8','#e8b4a0','#a8c8e8','#f2b63c','#ffffff','#d9b8e8'],
      LINES=['1. Areas where most people are Muslims','2. in the north-west and in the east','3. should be free, independent states.'],
      MAP=[[8,22],[40,10],[75,5],[110,8],[140,18],[146,34],[138,48],[128,56],[122,76],[108,100],[92,126],[80,146],[70,128],[56,102],[46,84],[36,76],[26,68],[14,56],[4,44]],
      MTN=[[36,20],[54,13],[72,9],[90,8],[108,10],[126,14],[138,22]];
    function rnd(){seed=(seed*9301+49297)%233280;return seed/233280;}
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    for(i=0;i<N;i++){
      var tx=14+rnd()*492,ty=92+rnd()*238;
      dots.push({tx:tx,ty:ty,ex:tx+(rnd()-.5)*90,ey:352,c:PAL[i%PAL.length],s:i*(2.6/N)});
    }
    S.t=0;S.run=false;S.rt=0;S.crowdOn=false;S.ct=0;S.lines=0;S.badge=false;S.gl=0;S.glowOn=false;S.rep=false;S.rpT=0;
    S.map=false;S.today=false;S.mA=0;S.tA=0;S.said=false;
    function finish(){
      S.badge=true;
      api.ran({lines:3,areas:2,wordPakistan:false});
      if(!S.said){S.said=true;api.say('Three lines. Look at the badge: the word Pakistan is not in the text.','gul');}
    }
    function fillPark(){
      S.run=true;S.rt=0;S.rep=false;S.lines=0;S.badge=false;S.crowdOn=true;S.ct=0;S.glowOn=false;snd('whoosh');
    }
    function offToggle(btn,key){
      if(S[key]&&btn&&typeof btn.onclick==='function')btn.onclick();
      S[key]=false;
    }
    api.button('Fill the park ▶',fillPark,'go big');
    mapBtn=api.toggle('Show the map',function(on){
      S.map=on;
      if(on&&S.today)offToggle(todayBtn,'today');
    });
    todayBtn=api.toggle('Today',function(on){
      S.today=on;
      if(on&&S.map)offToggle(mapBtn,'map');
    });
    api.button('Start again',function(){
      S.run=false;S.rt=0;S.crowdOn=false;S.ct=0;S.lines=0;S.badge=false;S.glowOn=false;S.rep=false;S.rpT=0;S.said=false;
      offToggle(mapBtn,'map');offToggle(todayBtn,'today');
    });
    api.onPointer({down:function(x,y){
      if(y>80||S.run)return;
      S.rep=true;S.rpT=0;S.lines=1;S.badge=false;S.glowOn=true;snd('ding');
    }});
    api.onTick(function(dt){
      S.t+=dt;
      S.mA+=((S.map?1:0)-S.mA)*Math.min(1,dt*7);
      S.tA+=((S.today?1:0)-S.tA)*Math.min(1,dt*7);
      S.gl+=((S.glowOn?1:0)-S.gl)*Math.min(1,dt*5);
      if(S.crowdOn&&S.ct<20)S.ct+=dt;
      if(S.run){
        S.rt+=dt;
        if(S.rt>=3&&!S.glowOn){S.glowOn=true;snd('sparkle');}
        S.lines=S.rt<3?0:Math.min(3,Math.floor((S.rt-3)/1.2)+1);
        if(S.rt>=6.6){S.run=false;finish();}
      }else if(S.rep){
        S.rpT+=dt;
        S.lines=Math.min(3,Math.floor(S.rpT/1.2)+1);
        if(S.rpT>=4){S.rep=false;finish();}
      }
    });
    function mp(p){return [30+p[0]*1.35,118+p[1]*1.35];}
    function drawMap(a){
      var k,q,q2,x,y;
      ctx.globalAlpha=a;
      panel(8,82,250,252,'rgba(255,253,246,.97)','#e0cfa4');
      txt('Rough outline, no borders',133,106,17,'#17395c','center','800');
      rr2(14,114,238,214,10);ctx.fillStyle='#d9eef8';ctx.fill();
      ctx.beginPath();
      for(k=0;k<MAP.length;k++){q=mp(MAP[k]);if(k===0)ctx.moveTo(q[0],q[1]);else ctx.lineTo(q[0],q[1]);}
      ctx.closePath();ctx.fillStyle='#f1e3bd';ctx.fill();ctx.strokeStyle='#9a7b4f';ctx.lineWidth=2.5;ctx.stroke();
      for(k=0;k<MTN.length;k++){
        q=mp(MTN[k]);
        ctx.beginPath();ctx.moveTo(q[0]-9,q[1]+8);ctx.lineTo(q[0],q[1]-8);ctx.lineTo(q[0]+9,q[1]+8);ctx.closePath();
        ctx.fillStyle='#a89a7a';ctx.fill();
        ctx.beginPath();ctx.moveTo(q[0]-3,q[1]-2);ctx.lineTo(q[0],q[1]-8);ctx.lineTo(q[0]+3,q[1]-2);ctx.closePath();
        ctx.fillStyle='#ffffff';ctx.fill();
      }
      q=mp([30,40]);ctx.beginPath();ctx.ellipse(q[0],q[1],30,21,0,0,Math.PI*2);ctx.fillStyle='rgba(95,184,102,.65)';ctx.fill();
      q=mp([131,42]);ctx.beginPath();ctx.ellipse(q[0],q[1],15,21,0,0,Math.PI*2);ctx.fillStyle='rgba(95,184,102,.65)';ctx.fill();
      q=mp([22,72]);rr2(q[0]-4,q[1]-17,98,24,6);ctx.fillStyle='rgba(255,253,246,.85)';ctx.fill();
      txt('north-west',q[0]+2,q[1],17,'#1f5c2a','left','800');
      q2=mp([104,76]);rr2(q2[0]-4,q2[1]-17,46,24,6);ctx.fillStyle='rgba(255,253,246,.85)';ctx.fill();
      txt('east',q2[0]+2,q2[1],17,'#1f5c2a','left','800');
      ctx.globalAlpha=1;
    }
    function drawToday(a){
      ctx.globalAlpha=a;
      panel(8,82,250,252,'rgba(255,253,246,.97)','#e0cfa4');
      txt('Today, in the same park',133,106,17,'#17395c','center','800');
      ctx.beginPath();ctx.ellipse(133,262,78,12,0,0,Math.PI*2);ctx.fillStyle='#b9d9a0';ctx.fill();
      /* a wide flower-shaped base, a tall tapering shaft and a small cap */
      ctx.beginPath();ctx.moveTo(78,262);ctx.lineTo(98,222);ctx.lineTo(168,222);ctx.lineTo(188,262);ctx.closePath();
      ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#a8a090';ctx.lineWidth=3;ctx.stroke();
      line2(110,262,116,224,'#d8d2c2',3);line2(133,262,133,224,'#d8d2c2',3);line2(156,262,150,224,'#d8d2c2',3);
      ctx.beginPath();ctx.moveTo(114,224);ctx.lineTo(124,140);ctx.lineTo(142,140);ctx.lineTo(152,224);ctx.closePath();
      ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#a8a090';ctx.lineWidth=3;ctx.stroke();
      ctx.beginPath();ctx.moveTo(133,140);ctx.lineTo(142,140);ctx.lineTo(152,224);ctx.lineTo(133,224);ctx.closePath();
      ctx.fillStyle='rgba(160,150,125,.18)';ctx.fill();
      circ(133,134,9,'#ffffff','#a8a090',3);
      line2(133,125,133,114,'#a8a090',3);
      txt('Today: Minar-e-Pakistan,',133,298,17,'#17395c','center','800');
      txt('built 1960-1968',133,320,17,'#8a5a00','center','800');
      ctx.globalAlpha=1;
    }
    api.onDraw(function(){
      var k,d,p,e,x,y,y0,al,pul,star;
      ctx.fillStyle='#8cc57a';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='rgba(255,255,255,.07)';
      for(k=0;k<7;k++){ctx.fillRect(0,80+k*40,520,20);}
      /* the stage, banner and bunting */
      if(S.gl>.02){
        rr2(86,0,348,68,12);ctx.fillStyle='rgba(255,236,160,'+(.5*S.gl).toFixed(2)+')';ctx.fill();
        ctx.globalAlpha=S.gl;rr2(86,0,348,68,12);ctx.strokeStyle='#f2b63c';ctx.lineWidth=6;ctx.stroke();ctx.globalAlpha=1;
      }else if(!S.run&&!S.rep&&!S.lines){
        pul=.25+.25*Math.sin(S.t*3);
        ctx.globalAlpha=pul;rr2(86,0,348,68,12);ctx.strokeStyle='#f2b63c';ctx.lineWidth=5;ctx.stroke();ctx.globalAlpha=1;
      }
      rr2(96,6,328,54,8);ctx.fillStyle='#b9895a';ctx.fill();ctx.strokeStyle='#8a5f36';ctx.lineWidth=3;ctx.stroke();
      line2(96,18,424,18,'#9a7044',2);
      rr2(150,22,220,30,6);ctx.fillStyle='#c8553d';ctx.fill();
      txt('Lahore, March 1940',260,44,19,'#ffffff','center','800');
      line2(8,66,512,66,'#8a5f36',2);
      for(k=0;k<24;k++){
        x=14+k*21;
        ctx.beginPath();ctx.moveTo(x,66);ctx.lineTo(x+16,66);ctx.lineTo(x+8,78);ctx.closePath();
        ctx.fillStyle=['#e2574c','#f2b63c','#ffffff','#2f6b3a'][k%4];ctx.fill();
      }
      /* the crowd */
      for(k=0;k<N;k++){
        d=dots[k];p=Math.max(0,Math.min(1,(S.ct-d.s)/.9));
        if(!S.crowdOn||S.ct<d.s)continue;
        e=1-Math.pow(1-p,3);
        x=d.ex+(d.tx-d.ex)*e;y=d.ey+(d.ty-d.ey)*e;
        circ(x,y,5.5,d.c,'rgba(40,60,40,.45)',1.5);
      }
      if(!S.crowdOn){
        al=.65+.35*Math.sin(S.t*3);
        txt('Press the big button',133,205,21,'rgba(23,57,92,'+al.toFixed(2)+')','center','800');
        txt('to fill the park',133,232,21,'rgba(23,57,92,'+al.toFixed(2)+')','center','800');
      }else{
        panel(8,84,224,46,'rgba(255,253,246,.92)','#e0cfa4');
        txt('Pretend crowd:',18,104,17,'#8a5a00','left','800');
        txt('each dot is many people',18,124,17,'#17395c','left','800');
      }
      if(S.mA>.02)drawMap(S.mA);
      if(S.tA>.02)drawToday(S.tA);
      /* the board with the three lines */
      panel(266,82,246,180,'rgba(255,253,246,.97)','#e0cfa4');
      txt('In plain words:',278,106,17,'#8a5a00','left','800');
      for(k=0;k<3;k++){
        y0=134+k*48;
        if(S.lines>k){
          rr2(274,y0-17,4,40,2);ctx.fillStyle='#f2b63c';ctx.fill();
          ctx.font='700 17px Quicksand, sans-serif';ctx.fillStyle='#17395c';ctx.textAlign='left';
          wrap(LINES[k],284,y0,222,21);
        }else{
          txt((k+1)+'.',284,y0,17,'rgba(23,57,92,.25)','left','800');
        }
      }
      if(S.badge){
        panel(266,270,246,56,'#fff1c2','#f2b63c');
        txt('The word Pakistan:',389,294,17,'#17395c','center','800');
        txt('not in the text',389,316,17,'#c25b00','center','800');
      }
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='free'?'You said free Muslim homelands. Yes! The three lines in the toy asked for areas where most people were Muslims to become free, independent states.':(E.pred==='promise'?'You said a New Year’s promise list. Look at the toy again: the meeting asked for something much bigger, in just three lines.':'You said a new country that same day. Look at the toy again: the three lines only asked. No country was made that day.');}},
    {who:'gul',face:'think',say:'In March 1940 the Muslim League held a huge meeting right here. On 23 March a {{resolution}} was put forward: a decision a meeting agrees on and writes down.'},
    {who:'gul',face:'happy',say:'It asked that areas where most people were Muslims, in the north-west and in the east, should become free, independent states: lands that rule themselves. Those are the three lines in the toy.'},
    {who:'zoya',face:'smug',say:'Detective check. Did the text say Pakistan? Look at the badge in the toy. It did not.'},
    {who:'gul',face:'think',say:'Soon after, newspapers called it the "Pakistan Resolution", using Rahmat Ali’s name from 1933. The name was spreading, but the text itself did not use it.'},
    {who:'narrator',say:'A plain name card lies on the bench: MUHAMMAD ALI JINNAH, LEADER OF THE MUSLIM LEAGUE, 1876-1948.'},
    {who:'gul',face:'happy',say:'The League’s leader was Muhammad Ali Jinnah. Many people call him the {{quaid-e-azam|Quaid-e-Azam}}, which means the Great Leader.'},
    {who:'gul',face:'think',say:'He said that Muslims and Hindus were two nations: two peoples, each with its own way of life. Many Congress leaders, and some Muslim leaders too, disagreed. They wanted one united India.'},
    {who:'danyal',face:'cheer',say:'Was there a snack stall? A crowd that big must have been hungry.'},
    {who:'gul',face:'happy',say:'Pakistan remembers 23 March as Pakistan Day. Today a tall tower, the Minar-e-Pakistan, stands in this park. It was built from 1960 to 1968.'},
    {who:'zoya',face:'smug',say:'And 23 March is not Independence Day. That is a different day, in August 1947.'},
    {who:'gul',face:'smug',say:'So in Lahore in 1940 the Muslim League, led by Jinnah, asked for free homelands where most people were Muslim. We remember it on 23 March.'}
  ],
  why:[
    {q:'But WHY a park?',a:'A huge crowd needs a big open space, and a park has room for everyone to see the stage.'},
    {q:'But WHY did newspapers call it the Pakistan Resolution if the word was not in it?',a:'Rahmat Ali’s name from 1933 was becoming known, and newspapers began to use it.'},
    {q:'But WHY did it say states, not one country?',a:'People still discuss exactly what it meant. The plans changed over the next years.'}
  ],
  turn:[
    {type:'teach',c:'lahore-resolution',q:'Mithu squawks: "Pakistan was made that day in the park!" What do you tell him?',opts:[{t:'Yes, a new country began that very day',m:'lahore-1947'},'No, it asked for states; no country yet',{t:'Yes, and it used the word Pakistan a lot',m:'lahore-wordused'}],a:1,why:'The resolution asked for independent states. No country was made that day, and its text did not use the word Pakistan.',hint:'Read the three lines in the toy again. Do they say a country was made?'},
    {c:'lahore-jinnah',q:'Who led the Muslim League at Lahore in 1940?',opts:['Muhammad Ali Jinnah',{t:'Allama Muhammad Iqbal',m:'lahore-iqbal'},'Sir Syed Ahmed Khan'],a:0,why:'Muhammad Ali Jinnah, the Quaid-e-Azam, led the League. Iqbal had died in 1938.',hint:'Iqbal had died in 1938.'},
    {c:'lahore-resolution',q:'Which areas did the resolution talk about?',opts:['Lands in the north-west and in the east',{t:'Only lands in the north-west',m:'lahore-westonly'},'Only the city of Lahore and its park'],a:0,why:'The resolution talked about two areas: the north-west and the east, where most people were Muslims.',hint:'Look at the two green patches on the map in the toy.'},
    {c:'lahore-resolution',uses:['resolution'],q:'What is a resolution, here?',opts:['A decision a meeting agrees on',{t:'A promise made at New Year',m:'lahore-newyear'},'How clear a TV picture looks'],a:0,why:'A resolution is a decision that a meeting agrees on and writes down.',hint:'Think of the three lines on the board in the toy.'},
    {c:'lahore-resolution',q:'What is 23 March in Pakistan?',opts:['Pakistan Day',{t:'Independence Day',m:'lahore-augustday'},'New Year’s Day'],a:0,why:'Pakistan remembers 23 March as Pakistan Day. Independence Day is a different day, in August.',hint:'The meeting was in March. Independence is in a different month.'},
    {type:'fill',c:'lahore-resolution',q:'The 1940 meeting was in Minto Park, ___.',bank:['Lahore',{t:'Karachi',m:'lahore-karachi'},'Dhaka'],a:'Lahore',why:'Minto Park is in Lahore. Today it is called Iqbal Park.',hint:'Think of the city we went to by train.'},
    {c:'lahore-resolution',transfer:true,q:'Your football club votes on a plan and writes the decision down. What is that like?',opts:['A resolution',{t:'A New Year’s promise',m:'lahore-newyear'},'A wish list'],a:0,why:'A decision that a meeting agrees on and writes down is a resolution.',hint:'Think of what the League wrote down at the big meeting.'}
  ],
  more:[
    {c:'lahore-resolution',q:'Which of these happened at the meeting in Lahore in March 1940?',opts:['A resolution asked for independent states',{t:'A new country was born that very day',m:'lahore-1947'},{t:'A list of New Year promises was made',m:'lahore-newyear'}],a:0,why:'The resolution asked for independent states. It did not make a new country that day.'},
    {c:'lahore-resolution',q:'Zoya reads the words of the 1940 resolution like a detective. What will she find in them?',opts:[{t:'The word Pakistan, written many times',m:'lahore-wordused'},{t:'Areas in the north-west and nowhere else',m:'lahore-westonly'},'Areas in the north-west and in the east'],a:2,why:'It named areas in the north-west and in the east. Its text did not use the word Pakistan.'},
    {c:'lahore-jinnah',q:'A poster says “Quaid-e-Azam”. Who does it mean, and what do the words mean?',opts:[{t:'Iqbal, and it means the Great Poet',m:'lahore-iqbal'},'Jinnah, and it means the Great Leader','Jinnah, and it means the Learned Teacher'],a:1,why:'Many people call Muhammad Ali Jinnah the Quaid-e-Azam, which means the Great Leader.'},
    {c:'lahore-jinnah',q:'Did everyone agree when Jinnah said that Muslims were a nation?',opts:['Yes, every single leader agreed',{t:'Yes, because Iqbal led that meeting',m:'lahore-iqbal'},'No, others wanted one united India'],a:2,why:'Many Congress leaders, and some Muslim leaders, disagreed. They wanted one united India.'}
  ],
  recall:[
    {c:'name-dream',q:'Which places were in Iqbal’s 1930 idea?',opts:['Four provinces in the north-west',{t:'Four provinces and also Bengal',m:'name-bengal'},'One state for all of India'],a:0,why:'Iqbal’s 1930 idea joined four north-west provinces. Bengal was not in it.',hint:'Think of the gold ring in the Letter Blocks toy.'},
    {c:'name-pakistan',q:'In 1933, who made up the name Pakistan?',opts:['Rahmat Ali, a student',{t:'Allama Iqbal, the poet',m:'name-iqbalnamed'},'Sir Syed, of Aligarh'],a:0,why:'Rahmat Ali, a student at Cambridge, made up the name from places. Iqbal’s idea of 1930 had no name.',hint:'Think of the two name cards in the library.'},
    {c:'league-founded',q:'Did Congress and the League start in the same year?',opts:['No, the Congress began first',{t:'Yes, they began the same year',m:'league-sameyear'},{t:'No, the League began first',m:'league-leaguefirst'}],a:0,why:'Congress began in 1885 and the Muslim League in 1906, so Congress came first.',hint:'Think of the two badges on the station table.'}
  ],
  gadget:{id:'resolution-scroll',name:'Resolution Scroll',line:'Three lines that changed a lot. Mithu tried to roll himself up in it.'},
  next:{beats:[
    {who:'narrator',scene:'lanternHouse',say:'Months later, on a bright August morning, Lantern House is hung with green and white bunting.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Master Barkat is bringing the trunk and the last bundle, marked 1947. Six strips found. One still missing.'},
    {who:'zoya',face:'smug',say:'And today I name the tearer. I have my evidence.'},
    {who:'mithu',face:'worry',say:'Mithu has no teeth!'}
  ],teaser:'The plan and the day'}
});
})();
