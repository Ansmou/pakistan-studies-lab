/* World 1, chapter 6 (room 1.6, the finale): The Shrinking Map. After 1707 the Mughal Empire shrank step by step and ended in 1857.
   Canvas toy: 12 pretend map tiles, a year bar with 7 stops. Gold tiles per stop: 12, 12, 9, 6, 2, 1, 0 (pretend, not real sizes). 1857 - 1707 = 150. */
(function(){
PL.word({id:'invasion',w:'invasion',say:'in-VAY-zhun',room:'1.6',mean:'An army coming into a land to take it, or to take its riches.',ex:'In 1739 an invasion carried treasure away from Delhi.',root:'From the Latin word invadere, which means to go in.',ur:'حملہ',formal:'An invasion is when an armed force enters another land to take control of it or its wealth.'});

NEXT.concept({id:'decline-steps',name:'The Mughal map shrinks step by step',world:'w1',room:'1.6',
  sum:'After Aurangzeb died in 1707 the Mughal Empire got smaller step by step and ended in 1857, 150 years later.',
  dinner:'Did the Mughal Empire end in one day? How can you work out how long it took?',
  home:'Take 12 coins for the empire. Take a few away at each date (1739, 1757, 1799, 1849, 1857) until none are left.'});
NEXT.concept({id:'decline-reasons',name:'Many reasons, not one',world:'w1',room:'1.6',
  sum:'Several reasons worked together: quarrels over who should rule next, an empire too big and costly to hold, invasions, and new rulers growing stronger. Historians weigh them differently.',
  dinner:'Why do you think historians disagree about which reason mattered most?',
  home:'Think of a time something went wrong for many small reasons. Was it one person’s fault?'});

NEXT.misc({id:'decline-sudden',c:'decline-steps',kid:'The empire did not vanish in one day. It got smaller in steps, over many years.',parent:'A child may think an empire ends at once, like a switch.',talk:'Ask: what is the difference between a sandcastle washed away by one big wave and one that loses a bit each time?'});
NEXT.misc({id:'decline-grew',c:'decline-steps',kid:'After 1707 the empire got smaller, not bigger. Look at the gold tiles turning grey.',parent:'A child may assume the Mughal Empire kept growing, because it was so famous.',talk:'Ask: what happens to the gold tiles as the years pass?'});
NEXT.misc({id:'decline-1707end',c:'decline-steps',kid:'1707 is when Aurangzeb died. The empire went on, getting smaller, until 1857.',parent:'A child may mix up the death of an emperor with the end of the empire.',talk:'Ask: how many years were there between 1707 and 1857?'});
NEXT.misc({id:'decline-nadirend',c:'decline-reasons',kid:'Nadir Shah took treasure in 1739, but the empire went on for many more years.',parent:'A child may pick one famous event as the cause, when several reasons worked together.',talk:'Ask: if Nadir Shah did not end it, what else was happening?'});
NEXT.misc({id:'decline-onecause',c:'decline-reasons',kid:'There was no single reason or single person to blame. Many changes added up.',parent:'Children like one clear culprit. Historians describe several reasons working together.',talk:'Ask: can you name two different reasons the empire got smaller?'});
NEXT.misc({id:'decline-invasionvisit',c:'decline-reasons',kid:'An invasion is an army coming in to take land or riches. It is not a friendly visit.',parent:'A child may not know the word invasion and guess it means a visit.',talk:'Ask: how is an army coming to take treasure different from a guest coming to dinner?'});
NEXT.misc({id:'decline-ranjit',c:'decline-steps',kid:'Ranjit Singh was a ruler who took Lahore in 1799. He was not a Mughal emperor.',parent:'A child may think every ruler in the story was a Mughal.',talk:'Ask: which new rulers appear on the map as the Mughal tiles turn grey?'});
NEXT.misc({id:'decline-hundreds',c:'decline-steps',kid:'From 1707 to 1857 is 150 years, not 100. The tens place counts too: 5 tens is 50.',parent:'A child may look only at the hundreds when subtracting years.',talk:'Ask: how many years from 1707 to 1807? And then 50 more?'});

NEXT.episode({
  id:'w1-shrink',title:'The Shrinking Map',world:'w1',room:'1.6',age:'10+',
  scene:'lanternHouse',sky:'dusk',guest:'areeba',concepts:['decline-steps','decline-reasons'],words:['invasion'],
  hook:[
    {who:'narrator',say:'Dusk at Lantern House. The clay lamps glow gold. Dr Areeba is back for Saturday’s talk, and the old map chest waits in the lamplight.'},
    {who:'areeba',face:'happy',say:'The talk is tomorrow, detectives. I do hope my clay seal is found by then.'},
    {who:'danyal',face:'cheer',say:'Forty drawers! Mithu said 1979, so I will open drawer 1979 first. For Mithu!'},
    {who:'danyal',face:'wow',say:'Paper, paper, everywhere! Recipes! Halwa! Pakoras! Bibi Gul, were you a cook?'},
    {who:'gul',face:'happy',say:'My old recipes, yes. Thank you, Danyal. But there is no seal in there. Chalo, shut it gently.'},
    {who:'zoya',face:'think',say:'The tile came from the Mughal garden, and that garden is in Lahore. So the right year must be about Lahore. But which one?'},
    {who:'gul',face:'think',say:'Chalo, the Mughal maps. Here is the old Year Slider. Aurangzeb died in 1707. What do you think happened to the empire after that?'}
  ],
  predict:{q:'What happened to the Mughal Empire after 1707?',c:'decline-steps',truth:'shrink',opts:[
    {k:'shrink',label:'It slowly got smaller',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="8" y="12" width="26" height="26" rx="4" fill="#f2b63c"/><rect x="38" y="12" width="26" height="26" rx="4" fill="#f2b63c"/><rect x="68" y="12" width="26" height="26" rx="4" fill="#d9d3c4"/><rect x="8" y="44" width="26" height="26" rx="4" fill="#f2b63c"/><rect x="38" y="44" width="26" height="26" rx="4" fill="#d9d3c4"/><rect x="68" y="44" width="26" height="26" rx="4" fill="#d9d3c4"/></svg>'},
    {k:'sudden',label:'It vanished in one day',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><text x="50" y="62" font-size="40" text-anchor="middle" fill="#8d8776">poof</text></svg>',m:'decline-sudden'},
    {k:'grew',label:'It kept growing bigger',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="30" y="30" width="40" height="40" rx="6" fill="#f2b63c"/><path d="M14 14 L30 30 M86 14 L70 30 M14 86 L30 70 M86 86 L70 70" stroke="#c98a14" stroke-width="6" stroke-linecap="round"/></svg>',m:'decline-grew'}]},
  toyTip:'Press Play to watch the years go by, or drag the red button along the year bar. Turn on "Show what happened" to read each stop.',
  toy:function(api){
    var S=api.state,YEARS=[1700,1707,1739,1757,1799,1849,1857],GOLD=[12,12,9,6,2,1,0],
      NOTE=['Aurangzeb is the emperor','Aurangzeb dies','Nadir Shah takes Delhi’s treasure','A trading company wins at Plassey','Ranjit Singh takes Lahore','The British take the Punjab','The empire ends'],
      ORDER=[11,7,3,10,1,0,8,9,4,2,6,5],LP=[],stepEl=null,i;
    /* ORDER = the tiles in the order they turn grey; LP[tile] = its place in that list. Tile 5 is Delhi, tile 1 is Lahore. */
    for(i=0;i<12;i++)LP[ORDER[i]]=i;
    S.stop=0;S.sv=1;S.sync=false;S.labels=false;S.play=false;S.pt=0;S.drag=false;S.t=0;S.kx=40;S.ta=[];
    for(i=0;i<12;i++)S.ta.push(1);
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function kxFor(s){return 40+s*440/6;}
    function stopAt(x){return Math.max(0,Math.min(6,Math.round((x-40)/(440/6))));}
    /* keep the stepper dots in step with the bar and with Play, by pressing its own + / - buttons */
    function syncStepper(){
      var bs=stepEl&&stepEl.querySelectorAll?stepEl.querySelectorAll('.step'):null,g=0;
      if(!bs||bs.length<2)return;
      S.sync=true;
      while(S.sv<S.stop+1&&g++<10)bs[1].onclick();
      while(S.sv>S.stop+1&&g++<20)bs[0].onclick();
      S.sync=false;
    }
    function finish(){
      api.ran({from:1707,to:1857,years:150,tiles:GOLD.slice()});
      api.say('Step by step, the gold tiles turned grey, until none were left in 1857.','gul');
    }
    function goStop(k){
      if(k===S.stop)return;
      S.stop=k;snd('pop');syncStepper();
      if(k===6)finish();
    }
    stepEl=api.stepper('Year',1,7,1,function(v){S.sv=v;if(!S.sync)goStop(v-1);});
    api.toggle('Show what happened',function(on){S.labels=on;});
    api.button('Play the years ▶',function(){
      S.stop=0;syncStepper();S.play=true;S.pt=0;snd('whoosh');
    },'go big');
    api.button('Start again',function(){
      S.play=false;S.stop=0;S.pt=0;syncStepper();
    });
    api.onPointer({
      down:function(x,y){if(y>=250){S.drag=true;S.play=false;goStop(stopAt(x));}},
      move:function(x,y){if(S.drag){S.play=false;goStop(stopAt(x));}},
      up:function(){S.drag=false;}
    });
    api.onTick(function(dt){
      var k,tg;
      S.t+=dt;
      if(S.play){S.pt+=dt;if(S.pt>=1){S.pt-=1;goStop(Math.min(6,S.stop+1));if(S.stop>=6)S.play=false;}}
      for(k=0;k<12;k++){tg=LP[k]>=12-GOLD[S.stop]?1:0;S.ta[k]+=(tg-S.ta[k])*Math.min(1,dt*5);}
      S.kx+=(kxFor(S.stop)-S.kx)*Math.min(1,dt*9);
    });
    function tile(k){
      var c=k%4,r=Math.floor(k/4),x=14+c*68,y=50+r*57,a=S.ta[k];
      rr2(x,y,64,52,8);ctx.fillStyle='#d9d3c4';ctx.fill();
      if(a>.01){ctx.globalAlpha=a;rr2(x,y,64,52,8);ctx.fillStyle='#f2b63c';ctx.fill();ctx.strokeStyle='#c98a14';ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=1;}
      if(k===5)txt('Delhi',x+32,y+32,17,a>.5?'#5a3a00':'#8d8776','center','700');
      if(k===1)txt('Lahore',x+32,y+32,17,a>.5?'#5a3a00':'#8d8776','center','700');
    }
    api.onDraw(function(){
      var k,x;
      ctx.fillStyle='#fbf1d6';ctx.fillRect(0,0,520,340);
      txt('Year '+YEARS[S.stop],14,34,28,'#17395c','left','800');
      txt('Gold tiles: '+GOLD[S.stop]+' of 12',508,32,20,'#8a5a00','right','800');
      for(k=0;k<12;k++)tile(k);
      txt('Pretend tiles, not real sizes',14,242,17,'#6b5a3a','left','700');
      panel(300,50,208,166,'rgba(255,253,246,.95)','#e0cfa4');
      ctx.textAlign='left';
      if(S.labels){
        txt(String(YEARS[S.stop]),314,88,30,'#c25b00','left','800');
        ctx.font='700 19px Quicksand, sans-serif';ctx.fillStyle='#17395c';ctx.textAlign='left';
        wrap(NOTE[S.stop],314,120,184,24);
      }else{
        ctx.font='700 19px Quicksand, sans-serif';ctx.fillStyle='#17395c';ctx.textAlign='left';
        wrap('Drag the year, or press Play. Watch the gold tiles turn grey.',314,84,184,24);
      }
      txt('Drag the red button',260,272,17,'#6b5a3a','center','700');
      line2(40,292,480,292,'#b99a63',8);
      for(k=0;k<7;k++){
        x=kxFor(k);
        circ(x,292,7,k<=S.stop?'#f2b63c':'#efe2bd','#b99a63',2);
        txt(String(YEARS[k]),x,327,17,k===S.stop?'#17395c':'#7a6a50','center','800');
      }
      circ(S.kx,292,15,'#e2574c','#ffffff',3);
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='shrink'?'You said it slowly got smaller. Yes! As the years went by, more tiles turned grey.':(E.pred==='sudden'?'You said it vanished in one day. Look again at the toy: the gold tiles turned grey a few at a time.':'You said it kept growing. Look at the toy: after 1707 the gold tiles turned grey, a few at a time.');}},
    {who:'gul',face:'think',say:'After Aurangzeb died in 1707, many people argued over who should rule next. Far lands began to rule themselves, and the gold tiles faded step by step.'},
    {who:'zoya',face:'smug',say:'In 1739 Nadir Shah came from Persia, which is today’s Iran, with an army. He took the treasure of Delhi, the emperor’s city, and left. That was an {{invasion}}: an army coming into a land to take land or riches.'},
    {who:'danyal',face:'wow',say:'Next, a British trading company won at Plassey, in Bengal, far to the east, in 1757. By then the Mughals had lost Lahore too. Ranjit Singh took it in 1799, and the British took the Punjab in 1849.'},
    {who:'gul',face:'happy',say:'And in 1857 the empire ended. Quarrels over who should rule, an empire too big to hold, invasions and new rulers all played a part. Historians weigh them differently.'},
    {who:'gul',face:'cheer',say:'So after 1707 the Mughal Empire slowly shrank, until it ended in 1857.'},
    {who:'narrator',say:'Click! The old Year Slider on the map table stops by itself, on 1799. Mithu is perched on it, looking very proud.'},
    {who:'zoya',face:'wow',say:'Ranjit Singh took Lahore in 1799, and our tile came from Lahore! Mithu swaps his numbers. His 1979 is really 1799!'},
    {who:'narrator',say:'Danyal pulls out drawer 1799. Its label says LAHORE. Inside, wrapped in Bibi Gul’s spare dupatta (a long scarf), lies the clay seal, right where the lantern keeps things warm.'},
    {who:'mithu',face:'cheer',say:'Mithu kept the seal safe! Seals like warm!'},
    {who:'gul',face:'smug',say:'A clay seal, Mithu, not a sea seal.'},
    {who:'zoya',face:'think',say:'Small. Has a hook. Likes warm places. All the clues pointed at Mithu, and I suspected a cat!'},
    {who:'areeba',face:'cheer',say:'Ha ha! The hooked scrape on the case lid was a beak! Nobody is cross, Mithu. Not one scratch on my seal.'}
  ],
  why:[
    {q:'But WHY did the empire shrink?',a:'Several reasons worked together: quarrels over who should rule, an empire too big and costly to hold, invasions, and new rulers growing stronger. Historians disagree about which mattered most.'},
    {q:'But WHY not blame one person?',a:'Because no single person did it. Many changes in many places added up, one after another.'},
    {q:'But WHY is what Nadir Shah did called an invasion?',a:'An army came into the land to take its riches, and then left. A friendly visit brings gifts. It does not carry treasure away.'}
  ],
  worked:{intro:'Let us count the years the way Bibi Gul counts drawers: one place at a time.',q:'How many years from Aurangzeb’s death in 1707 to the end of the empire in 1857?',
    steps:['Write the later year first: 1857','Take away the earlier year: 1857 − 1707','Hundreds: 8 − 7 = 1; tens: 5 − 0 = 5; ones: 7 − 7 = 0','150 years'],a:'150 years'},
  fade:[
    {q:'Now you help. How many years from Plassey in 1757 to the end of the empire in 1857?',
      steps:['Write the later year first: 1857','Take away the earlier year: 1857 − 1757','Hundreds: 8 − 7 = 1; tens: 5 − 5 = 0; ones: 7 − 7 = 0','100 years'],blank:2,
      ask:{type:'num',c:'decline-steps',q:'Take 1757 away from 1857. How many years is that?',a:100,unit:'years',min:0,max:200,step:10,hint:'Do each place: hundreds 8 − 7, tens 5 − 5, ones 7 − 7.',why:'Hundreds: 8 − 7 = 1; tens: 5 − 5 = 0; ones: 7 − 7 = 0. That is 100 years.'}},
    {q:'On your own. How many years from Nadir Shah in 1739 to Ranjit Singh taking Lahore in 1799?',
      steps:['Write the later year first: 1799','Take away the earlier year: 1799 − 1739','Hundreds: 7 − 7 = 0; tens: 9 − 3 = 6; ones: 9 − 9 = 0','60 years'],
      ask:{type:'num',c:'decline-steps',q:'How many years from 1739 to 1799?',a:60,unit:'years',min:0,max:100,step:10,hint:'1799 − 1739. Later year minus earlier year.',why:'1799 − 1739 = 60. Hundreds 7 − 7 = 0; tens 9 − 3 = 6; ones 9 − 9 = 0.'}}
  ],
  turn:[
    {type:'teach',c:'decline-steps',q:'Mithu squawks: "The empire ended in 1707, the day Aurangzeb died!" What do you tell him?',opts:[{t:'Yes, it all ended on that very same day',m:'decline-1707end'},'No, it shrank slowly and ended in 1857',{t:'No, it kept getting bigger until 1857',m:'decline-grew'}],a:1,why:'Aurangzeb died in 1707, but the empire went on, getting smaller step by step, until 1857.',hint:'Look at the gold tiles at 1707. Were any lost yet?'},
    {type:'num',c:'decline-steps',q:'How many years from 1707 to 1857?',a:150,unit:'years',min:100,max:200,step:10,wrong:{'100':'decline-hundreds'},why:'1857 − 1707 = 150. Hundreds: 8 − 7 = 1; tens: 5 − 0 = 5; ones: 7 − 7 = 0.',hint:'Take 1707 away from 1857.'},
    {type:'order',c:'decline-steps',q:'Put these in order, earliest first.',items:['1707: Aurangzeb dies','1739: Nadir Shah takes treasure','1799: Ranjit Singh takes Lahore','1857: The empire ends'],why:'The years run 1707, 1739, 1799, 1857. After 1707 the map kept shrinking.',hint:'Look at the year bar in the toy. It runs from left to right.'},
    {c:'decline-reasons',q:'Why did the Mughal Empire shrink?',opts:[{t:'One person caused all of it',m:'decline-onecause'},'Several reasons added up',{t:'Nadir Shah ended it in 1739',m:'decline-nadirend'}],a:1,why:'Quarrels, a huge empire, invasions and new rulers worked together. Historians weigh them differently.',hint:'Remember Bibi Gul’s list of reasons. How many were there?'},
    {c:'decline-reasons',q:'What is an invasion?',opts:['An army taking land or riches',{t:'A friendly visit by a king',m:'decline-invasionvisit'},'A big trading fair with many shops'],a:0,why:'An invasion is an army coming into a land to take land or riches, like Nadir Shah taking Delhi’s treasure.',hint:'Think of what Nadir Shah took away from Delhi.'},
    {c:'decline-steps',q:'Who was Ranjit Singh?',opts:['A ruler who took Lahore in 1799',{t:'A Mughal emperor in Delhi',m:'decline-ranjit'},'A trader who sailed to Sindh'],a:0,why:'Ranjit Singh was a ruler who took Lahore in 1799. He was not a Mughal emperor.',hint:'Look at what the toy said at 1799.'},
    {c:'decline-steps',transfer:true,q:'A sandcastle loses a bit to each wave until it is gone. Which words fit?',opts:['It shrank step by step',{t:'It vanished all at once',m:'decline-sudden'},{t:'It just kept on growing',m:'decline-grew'}],a:0,why:'A bit was lost with each wave, step by step. The Mughal map shrank the same way.',hint:'Does it go all at once, or a bit at a time?'}
  ],
  more:[
    {type:'num',c:'decline-steps',q:'Nadir Shah came with an army in 1739. The empire ended in 1857. How many years later was that?',a:118,unit:'years',min:0,max:300,step:1,why:'1857 − 1739 = 118. From 1739 to 1839 is 100, and from 1839 to 1857 is 18.'},
    {c:'decline-steps',q:'You see maps of the Mughal Empire for 1707, 1799 and 1849, in that order. What do you expect?',opts:[{t:'More Mughal land on each new map',m:'decline-grew'},{t:'No Mughal empire at all after 1707',m:'decline-1707end'},'Less Mughal land on each new map'],a:2,why:'After 1707 the empire got smaller step by step. It ended in 1857.'},
    {c:'decline-reasons',q:'A team loses a match. Two players are ill, the pitch is wet and the other side is strong. How is this like the Mughal story?',opts:[{t:'One person is to blame for it all',m:'decline-onecause'},'Several things added up together','Nothing at all made it happen'],a:1,why:'The empire shrank for several reasons working together, not just one.'},
    {c:'decline-reasons',q:'Which of these was one reason why the Mughal Empire got weaker?',opts:['Quarrels over who should rule next',{t:'A friendly visit from Nadir Shah',m:'decline-invasionvisit'},{t:'Nadir Shah ending it all by himself',m:'decline-nadirend'}],a:0,why:'Quarrels over who should rule were one reason. Invasions, size, cost and new rulers mattered too.'}
  ],
  recall:[
    {c:'mughal-garden',q:'In which city are the Shalimar Gardens?',opts:['Lahore, in Punjab',{t:'Karachi, in Sindh',m:'mughal-karachi'},'Mohenjo-daro, in Sindh'],a:0,why:'Shalimar Gardens are in Lahore, in Punjab.',hint:'Think of the balanced garden with the water channel.'},
    {c:'sufi-kindness',q:'Who could eat at a Sufi langar, the shared meal?',opts:['Anyone at all who came',{t:'Only Muslims were invited',m:'sufi-muslimsonly'},'Only the rich people'],a:0,why:'Sufis shared food with anyone who came, whoever they were.',hint:'Think of Bibi Gul’s daal on the lantern evening.'},
    {c:'sindh-traders',q:'How do historians think Islam first reached Sindh’s coast?',opts:['By sea, on dhows, with traders',{t:'Over the northern mountains',m:'sindh-north'},{t:'Only with an army in 712',m:'sindh-armyfirst'}],a:0,why:'Historians think Muslim traders sailed there in dhows, with the winds, before 712.',hint:'Think of the dhow and the winds.'},
    {type:'num',hard:true,c:'mughal-empire',q:'Babur began the Mughal Empire in 1526. How many years until it ended in 1857?',a:331,unit:'years',min:0,max:800,step:1,why:'1857 − 1526 = 331 years.',hint:'1857 − 1526'}
  ],
  gadget:{id:'year-slider',name:'Year Slider',line:'Slides from 1700 to 1857. It stops at 1799 whenever Mithu sits on it.'},
  next:{beats:[
    {who:'areeba',face:'cheer',say:'The seal is safe and my talk is tomorrow. Thank you, detectives. And thank you, Mithu... I think.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'New label for the perch: MITHU. SEAL KEEPER. DO NOT ASK HIM TO KEEP THINGS.'},
    {who:'zoya',face:'think',say:'On the map, a trading company kept growing while the empire shrank. How does a shop become a ruler?'},
    {who:'gul',face:'happy',say:'My old friend Master Barkat has letters about that. His trunk arrives next week.'},
    {who:'mithu',face:'cheer',say:'Mithu will keep the trunk safe!'},
    {who:'danyal',face:'worry',say:'NO, Mithu!'}
  ],to:'w2-company',teaser:'Coming next: From Shop to Throne'}
});
})();
