/* Chapter 3 of World 1 "Bricks and Gardens": Sails to Debal. Canvas toy (a sea chart and a timeline). Case clue 3: the dhow sketch. */
(function(){
PL.word({id:'trade',w:'trade',say:'TRAYD',room:'1.3',mean:'Buying, selling or swapping goods with people in other places.',ex:'The sailors crossed the sea to trade cloth for dates.',root:'From an old word for a track or path: the way goods travel.',ur:'تجارت',formal:'Trade is the exchange of goods or services between people, towns or countries.'});

NEXT.concept({id:'sindh-traders',name:'Traders and dhows on Sindh’s coast',world:'w1',room:'1.3',sum:'Historians think Arab traders were already sailing to Sindh\'s coast by dhow, using the seasonal winds, before 712. After Islam began in Arabia in the 600s CE, Muslim traders likely came too, so Islam probably reached Sindh first by sea, with traders. Trade means buying, selling or swapping goods.',dinner:'Why could a wooden sailing boat leave only when the wind blew the right way?',home:'Look at a map: find Arabia, the Arabian Sea and Sindh\'s coast. Which way must the wind blow for a sailing boat to go from one to the other?'});
NEXT.concept({id:'sindh-712',name:'712: Muhammad bin Qasim reaches Debal',world:'w1',room:'1.3',sum:'In 712 CE Muhammad bin Qasim reached Debal and Sindh came under Arab rule. Books describe him in more than one way, and historians disagree about why it happened. People changed slowly, over hundreds of years, not all at once.',dinner:'Why might two books tell the same event in two different ways?',home:'Ask two people to tell you about the same family trip. What did each one remember? Did they tell it the same way?'});

NEXT.misc({id:'sindh-armyfirst',c:'sindh-traders',kid:'It is easy to think Islam first came to Sindh with an army in 712. Historians think Muslim traders had likely sailed to the coast before that, and may have talked about their faith.',parent:'Children often take the date of a famous event as the start of the whole story. One old Arab history also tells of a sea raid on Debal in about 636.',talk:'Ask: who do historians think sailed to Sindh\'s coast before 712, and what might they have carried?'});
NEXT.misc({id:'sindh-north',c:'sindh-traders',kid:'Historians think the faith first reached Sindh’s coast by sea, on dhows, with traders, not over the northern mountains.',parent:'Children often picture every journey going over land.',talk:'Ask: Sindh has a long coast. What kind of boats could reach it?'});
NEXT.misc({id:'sindh-allatonce',c:'sindh-712',kid:'Change in Sindh was slow, over hundreds of years, not all in 712. Many people kept their own ways for a long time.',parent:'Children often picture history changing overnight.',talk:'Ask: can a whole town change what it believes in one day? Why not?'});
NEXT.misc({id:'sindh-onestory',c:'sindh-712',kid:'A common idea is that everyone agrees on why 712 happened. Historians give more than one reason, and they disagree.',parent:'Children often expect one correct story for every event in the past.',talk:'Ask: why might two books tell the same event in different ways?'});
NEXT.misc({id:'sindh-tradefree',c:'sindh-traders',kid:'Trade means buying, selling or swapping. It does not mean giving things away.',parent:'Children sometimes mix up trade with gifts.',talk:'Ask: when you swap stickers with a friend, is that trade? What do you each get?'});
NEXT.misc({id:'sindh-yearswap',c:'sindh-712',kid:'Say the digits of 712 slowly: seven, one, two. Hundreds first, then tens, then ones. That is not the same as 721.',parent:'Children often swap neighbouring digits in a date.',talk:'Ask: how can you check a date? Say the hundreds first, then the tens, then the ones.'});
NEXT.misc({id:'sindh-anywind',c:'sindh-traders',kid:'Many people first think a dhow can sail at any time. A dhow has sails and no engine, so it waits for the right wind.',parent:'Children often forget that a sailing boat needs wind.',talk:'Ask: what happens to a sailing boat on a day with no wind?'});

NEXT.episode({
  id:'w1-dhow',title:'Sails to Debal',world:'w1',room:'1.3',age:'8+',scene:'lanternHouse',concepts:['sindh-traders','sindh-712'],words:['trade'],
  hook:[
    {who:'narrator',scene:'lanternHouse',say:'Next morning at Lantern House, Zoya lifts the model dhow, a wooden sailing boat, off the old map chest. Under it lies a scratched drawing of a dhow.'},
    {who:'zoya',face:'smug',say:'Clue three! Scratches. Let me check that. I think Billo, the ginger cat from our lane, walked right across the paper.'},
    {who:'danyal',face:'happy',say:'Billo steals my jalebi too. He is a very busy cat.'},
    {who:'gul',face:'happy',say:'Chalo, let us look closer. I will unroll my old sea chart. Arabia, the land across the sea, is on the left. Sindh\'s coast is on the right.'},
    {who:'danyal',face:'wow',say:'In the corner it says Debal, 712. Is Debal a person? And what happened in 712?'},
    {who:'mithu',face:'smug',say:'Mithu knows! 721!'},
    {who:'zoya',face:'smug',say:'712, Mithu. You swapped the digits again. Next you will say 217.'},
    {who:'gul',face:'think',say:'Debal was an old port, a harbour town, in Sindh near today\'s Karachi. Nobody is sure exactly where it stood. Dhows came and went there for a very long time.'},
    {who:'narrator',scene:'sea',say:'The chart seems to move. A wooden dhow rocks on warm waves, and a small port waits on the shore. How did Islam first reach this coast?'}
  ],
  predict:{q:'How do historians think Islam FIRST reached Sindh\'s coast?',c:'sindh-traders',truth:'sea',opts:[
    {k:'sea',label:'By sea, with traders',icon:'<svg viewBox="0 0 100 100"><path d="M18 62 L82 56 L72 76 L28 76 Z" fill="#8a5a33"/><path d="M48 14 L78 54 L24 54 Z" fill="#fbf3df" stroke="#c9b48a" stroke-width="2"/><rect x="47" y="14" width="3" height="48" fill="#6b4a2b"/><path d="M8 86 q10 -8 20 0 t20 0 t20 0 t20 0" stroke="#4f9fc7" stroke-width="4" fill="none"/></svg>'},
    {k:'army',label:'Only with an army in 712',icon:'<svg viewBox="0 0 100 100"><rect x="30" y="12" width="5" height="78" fill="#6b4a2b"/><path d="M35 14 L82 26 L35 44 Z" fill="#7a4b8a"/><text x="62" y="84" font-size="26" text-anchor="middle" fill="#6b4a2b" font-family="sans-serif" font-weight="800">712</text></svg>',m:'sindh-armyfirst'},
    {k:'north',label:'Over the northern mountains',icon:'<svg viewBox="0 0 100 100"><path d="M6 82 L36 30 L58 64 L72 44 L96 82 Z" fill="#8f9aa8"/><path d="M36 30 L28 44 L36 40 L44 46 Z" fill="#ffffff"/></svg>',m:'sindh-north'}]},
  toyTip:'Press Set sail and watch the boats cross to Debal. Then flip the wind and try again.',
  toy:function(api){
    var S=api.state;
    var LABEL=['Long ago: traders, historians think','600s and 700s: Muslim traders, likely','712: ships carry supplies to Debal'];
    var TLAB=['Long ago','600s-700s','712'];
    var PX=[92,260,428],PCOL=['#c9622b','#4f7bc4','#2e8b57'];
    var CARGO=[['#c9622b','#4f7bc4','#6b3b22'],['#4f7bc4','#c9622b'],[]],FLAG=['#d9a43a','#2e8b57','#24407a'];
    var X0=150,X1=385,VT=2.4,TRAVEL=2.1;
    function sfx(k){if(window.SFX&&SFX[k])SFX[k]();}
    function ease(p){return p*p*(3-2*p);}
    function reset(){S.run=false;S.done=false;S.waited=false;S.turned=false;S.vi=0;S.t=0;S.x=X0;S.dir=1;S.age=[0,0,0];}
    S.back=false;S.clock=0;reset();
    api.toggle('Wind blows back',function(on){S.back=on;reset();});
    api.button('Set sail ▶',function(){if(S.run)return;reset();S.run=true;sfx('whoosh');},'go big');
    api.button('↺ Start again',function(){reset();});
    api.onTick(function(dt){
      S.clock+=dt;
      for(var i=0;i<3;i++)if(S.age[i]>0)S.age[i]=Math.min(S.age[i]+dt,5);
      if(!S.run)return;
      S.t+=dt;
      if(S.back){
        var q=clamp(S.t/VT,0,1);
        S.x=X0+(X1-X0)*(q<.5?q:1-q);
        if(q>=.5&&!S.turned){S.turned=true;S.dir=-1;sfx('boing');api.say('The wind blows back to Arabia. Dhows waited for the other season.','gul');}
        if(S.t>=VT){S.run=false;S.waited=true;S.dir=1;S.x=X0;}
        return;
      }
      S.dir=1;S.x=X0+(X1-X0)*ease(clamp(S.t/TRAVEL,0,1));
      if(S.t>=VT){
        S.age[S.vi]=.001;S.vi++;S.t=0;sfx('ding');
        if(S.vi>=3){
          S.run=false;S.done=true;S.vi=2;S.x=X1;
          api.ran({voyages:3,year:712,traderVoyages:2});
          api.say('Historians think traders came first, like these two boats. Then, in 712, ships brought supplies, and Muhammad bin Qasim reached Debal.','gul');
        }
      }
    });
    function dhow(x,y,s,dir,cargo,flag){
      ctx.save();
      ctx.translate(x,y+Math.sin(S.clock*3.2+x*.02)*2);ctx.scale(s*dir,s);ctx.rotate(Math.sin(S.clock*2.4+x*.03)*.03);
      ctx.fillStyle='#fbf3df';ctx.beginPath();ctx.moveTo(-6,-78);ctx.lineTo(40,-16);ctx.lineTo(-34,-16);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#c9b48a';ctx.lineWidth=2;ctx.stroke();
      line2(-6,-78,-6,-8,'#6b4a2b',4);
      ctx.fillStyle=flag;ctx.beginPath();ctx.moveTo(-6,-78);ctx.lineTo(-6,-66);ctx.lineTo(-24,-72);ctx.closePath();ctx.fill();
      ctx.fillStyle='#8a5a33';ctx.beginPath();ctx.moveTo(-42,-6);ctx.lineTo(46,-16);ctx.lineTo(30,10);ctx.lineTo(-30,10);ctx.closePath();ctx.fill();
      line2(-38,0,42,-9,'#c9955a',3);
      (cargo||[]).forEach(function(c,i){var cx=-32+i*14,dy=-6+(cx+42)/88*(-10);ctx.fillStyle=c;ctx.fillRect(cx,dy-9,11,9);});
      ctx.restore();
    }
    function caption(){
      if(S.run&&!S.back)return LABEL[S.vi];
      if(S.run&&S.back)return S.turned?'Wrong wind! The dhow turns round':'Setting sail...';
      if(S.done)return '712: Muhammad bin Qasim reaches Debal';
      if(S.waited)return 'No wind to Sindh: wait for another season';
      return 'Press Set sail to see who comes to Debal';
    }
    function pin(i){
      var x=PX[i],a=S.age[i];
      if(a<=0){
        ctx.setLineDash([4,4]);circ(x,276,12,null,'#b49a72',2);ctx.setLineDash([]);
        txt(TLAB[i],x,326,17,'#9a8a6a','center','800');
      }else{
        var e=clamp(a/.4,0,1),dy=(1-e)*(1-e)*-34;
        line2(x,288+dy,x,296,'#7a5230',3);
        circ(x,276+dy,13,PCOL[i],'#ffffff',2);
        txt(String(i+1),x,282+dy,17,'#ffffff','center','800');
        txt(TLAB[i],x,326,17,'#17395c','center','800');
      }
    }
    api.onDraw(function(){
      var g=ctx.createLinearGradient(0,0,0,114);g.addColorStop(0,'#ffe9b8');g.addColorStop(1,'#d6ecf7');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,114);
      circ(44,76,16,'#ffd35c');
      var g2=ctx.createLinearGradient(0,112,0,252);g2.addColorStop(0,'#8cc9e0');g2.addColorStop(1,'#4f9fc7');
      ctx.fillStyle=g2;ctx.fillRect(0,112,520,140);
      for(var r=0;r<4;r++){
        ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;ctx.beginPath();
        for(var x=100;x<=420;x+=10){var yy=135+r*34+Math.sin(x*.06+S.clock*2+r*1.7)*3;if(x===100)ctx.moveTo(x,yy);else ctx.lineTo(x,yy);}
        ctx.stroke();
      }
      /* Arabia (left) */
      ctx.fillStyle='#e8cf96';ctx.beginPath();ctx.moveTo(0,122);ctx.lineTo(46,116);ctx.lineTo(88,140);ctx.lineTo(104,252);ctx.lineTo(0,252);ctx.closePath();ctx.fill();
      line2(40,122,44,94,'#6b4a2b',4);circ(44,92,9,'#4c9a4a');circ(34,98,7,'#5aaa56');circ(54,98,7,'#5aaa56');
      /* Sindh coast and Debal (right) */
      ctx.fillStyle='#e8cf96';ctx.beginPath();ctx.moveTo(520,122);ctx.lineTo(474,114);ctx.lineTo(434,142);ctx.lineTo(418,252);ctx.lineTo(520,252);ctx.closePath();ctx.fill();
      ctx.fillStyle='#d9b98a';ctx.fillRect(478,94,22,22);ctx.fillRect(503,100,17,18);ctx.fillRect(454,108,18,18);
      ctx.fillStyle='#7a5230';ctx.fillRect(485,102,7,14);ctx.fillRect(508,106,7,12);ctx.fillRect(459,114,7,12);
      ctx.fillStyle='#7a5230';ctx.fillRect(410,184,36,6);line2(416,190,416,200,'#7a5230',3);line2(438,190,438,200,'#7a5230',3);
      txt('Arabia',50,236,18,'#6b4a2b','center','800');
      txt('Sindh',472,236,18,'#6b4a2b','center','800');
      txt('Debal',484,84,18,'#6b4a2b','center','800');
      txt('Simple chart, not to scale',260,244,17,'#ffffff','center','700');
      /* the wind */
      for(var k=0;k<3;k++){
        var ax=130+((S.clock*38+k*100)%300),ay=56+(k%2)*12;
        if(S.back)arrow(ax+46,ay,ax,ay,'#5a8fb4',3);else arrow(ax,ay,ax+46,ay,'#5a8fb4',3);
      }
      txt(S.back?'Wind: toward Arabia':'Wind: toward Sindh',260,102,18,'#2c5b82','center','800');
      /* the boats */
      var fleet=(S.run&&!S.back&&S.vi===2)||S.done;
      if(fleet){
        var p=S.done?1:ease(clamp(S.t/TRAVEL,0,1)),ends=[385,342,302],ys=[192,160,140],ss=[1,.74,.56];
        for(var j=2;j>=0;j--)dhow(X0+(ends[j]-X0)*p,ys[j],ss[j],1,['#6b3b22','#8a6a3a'],FLAG[2]);
      }else{
        var v=(S.run&&!S.back)?S.vi:0;
        dhow(S.x,192,1,S.dir,CARGO[v],FLAG[v]);
      }
      /* caption, timeline */
      panel(18,8,484,32,'rgba(255,253,246,.94)','#e0cfa6');
      txt(caption(),260,31,17,'#17395c','center','800');
      panel(8,256,504,80,'rgba(255,250,236,.96)','#e0cfa6');
      line2(30,296,490,296,'#7a5230',4);
      for(var i=0;i<3;i++)pin(i);
    });
  },
  reveal:[
    {who:'gul',face:'happy',scene:'lanternHouse',say:function(E){
      var t=['zero','one','two','three','four'][(E.last&&E.last.traderVoyages)||2];
      if(E.pred==='sea')return 'You said by sea, with traders. Yes! Look at the timeline: the first '+t+' boats carry traders. Historians think traders came before the ships of 712.';
      if(E.pred==='army')return 'You said only with an army in 712. A fair guess! But look at the timeline again: '+t+' boats of traders sail in first. Historians think traders came before 712.';
      return 'You said over the northern mountains. Look at the chart: historians think the first traders here came across the sea.';
    }},
    {who:'gul',face:'smug',say:'Historians think Arab traders were already sailing to these coasts before 712. They came to {{trade}}, which means buying, selling or swapping goods, like spices, cloth and dates.'},
    {who:'gul',face:'happy',say:'Islam began in Arabia in the 600s CE. Historians think Muslim traders soon sailed to Sindh\'s coast too. People there may have learned about their faith as they traded and talked. Few records are left, so nobody can be sure.'},
    {who:'danyal',face:'wow',say:'So the traders probably came first, and the ships of 712 came third!'},
    {who:'gul',face:'happy',say:'In 712 (some books say 711), Muhammad bin Qasim reached Debal. Many books say his army came over land, and ships brought supplies by sea.'},
    {who:'gul',face:'think',say:'His army took Debal and then Sindh. Sindh came under the rule of faraway Arab rulers.'},
    {who:'gul',face:'think',say:'Books tell his story in more than one way. Some call him a conqueror, a leader who takes over lands. Others remember him as the man who brought Islam to Sindh, though traders had likely come before him. Historians disagree.'},
    {who:'gul',face:'think',say:'Why 712 happened is told two ways as well. An old story says sea raiders near Debal took ships carrying travellers and gifts. Sindh\'s ruler, Raja Dahir, said he could not stop them.'},
    {who:'gul',face:'happy',say:'Other historians say the faraway rulers wanted more lands and safe trade. Nobody can say for sure.'},
    {who:'zoya',face:'think',say:'Then did everyone in Sindh change at once, in 712?'},
    {who:'gul',face:'happy',say:'No. After 712, many people kept their own faiths, Hindu or Buddhist, for a long time. Change was slow.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 712! Not 721!'},
    {who:'zoya',face:'happy',say:'So: historians think Islam first reached Sindh by sea, with traders. Then came Muhammad bin Qasim in 712.'}
  ],
  why:[
    {q:'But WHY did the dhows wait for the wind?',a:'A dhow has sails and no engine. The wind blows toward Sindh in one season and back toward Arabia in another, so sailors waited for the right season.'},
    {q:'But WHY did traders bring their faith with them?',a:'People share what they believe when they live and trade together. Traders would talk with the people they met, and some of those people may have listened.'},
    {q:'But WHY was the change slow, not all at once?',a:'Change takes time. After 712, people in Sindh changed slowly, over hundreds of years, and many kept their own ways for a long time.'}
  ],
  turn:[
    {type:'teach',c:'sindh-traders',q:'Mithu squawks: "Did Islam first reach Sindh with an army, or with traders by sea? Mithu cannot decide!" What do historians think?',opts:['Most likely by sea, with traders',{t:'With the army that came in 712',m:'sindh-armyfirst'},{t:'Neither: it came over the mountains',m:'sindh-north'}],a:0,why:'Historians think traders sailed to Sindh\'s coast before 712, so Islam likely reached the coast by sea first.',hint:'What did the toy\'s first two boats carry?'},
    {type:'order',c:'sindh-traders',q:'Put these in the order historians think they happened, earliest first.',items:['Islam begins in Arabia (600s)','Muslim traders first sail to Sindh\'s coast','Muhammad bin Qasim reaches Debal (712)'],why:'Islam began in Arabia in the 600s CE. Historians think Muslim traders then sailed to Sindh\'s coast. In 712 Muhammad bin Qasim reached Debal.',hint:'Count the pins on the timeline.'},
    {c:'sindh-712',q:'Why did the events of 712 happen?',opts:['Books give different reasons',{t:'Everyone agrees on one reason',m:'sindh-onestory'},'Nobody ever gave any reason'],a:0,why:'An old story tells of sea raiders. Other historians say the faraway rulers wanted more lands and safe trade. Historians disagree.',hint:'Remember the two stories Bibi Gul told about Debal.'},
    {type:'fill',c:'sindh-712',q:'Muhammad bin Qasim reached Debal in ___.',bank:['712',{t:'721',m:'sindh-yearswap'},'1526'],a:'712',why:'He reached Debal in 712. Say the digits slowly: seven, one, two.',hint:'Look at the last pin on the toy\'s timeline.'},
    {c:'sindh-traders',q:'Which sentence is true?',opts:['Dhows waited for the right wind',{t:'Everyone in Sindh changed in 712',m:'sindh-allatonce'},{t:'A dhow can sail in any wind at all',m:'sindh-anywind'}],a:0,why:'A dhow has sails and no engine, so it waits for the right wind. And after 712 people in Sindh changed slowly, not all at once.',hint:'What happened to the toy dhow when the wind blew back?'},
    {type:'num',c:'sindh-712',hard:true,q:'Brain-buster! A later, big empire, the Mughal Empire, began in 1526. How many years after 712 was that?',a:814,unit:'years',min:0,max:2000,step:1,why:'1526 - 712 = 814.',hint:'1526 - 712'},
    {c:'sindh-traders',transfer:true,uses:['trade'],q:'A shop sells mangoes from Multan and tea from far away. What is happening?',opts:['Trade between far places',{t:'Free gifts for everyone',m:'sindh-tradefree'},'Nothing: shops just sit'],a:0,why:'Goods are bought and sold between places. That is trade.',hint:'Think about what the toy\'s boats carried to Sindh.'}
  ],
  more:[
    {c:'sindh-traders',q:'A dhow is in harbour, loaded and ready to sail home to Arabia. What must the sailors wait for?',opts:[{t:'Nothing, as any wind at all will do',m:'sindh-anywind'},'A season when the wind is right','Fuel to fill up the engine'],a:1,why:'A dhow has sails and no engine. It waits for the season when the wind blows the right way.'},
    {c:'sindh-traders',q:'How do historians think people in Sindh may have heard about Islam before 712?',opts:[{t:'From an army that marched in first',m:'sindh-armyfirst'},{t:'From people crossing the mountains',m:'sindh-north'},'From traders sailing to the coast'],a:2,why:'Historians think Muslim traders likely sailed to the coast and talked with people as they traded.'},
    {c:'sindh-712',q:'One book calls Muhammad bin Qasim a conqueror. Another says he brought Islam to Sindh. What does this show?',opts:[{t:'Everyone tells the story the same way',m:'sindh-onestory'},'Books describe him in different ways','No book has ever written about him'],a:1,why:'Books tell his story in more than one way, and historians disagree. Traders had likely come before him.'},
    {c:'sindh-712',q:'Many years after 712, a Buddhist family in Sindh still kept their own faith. Could that happen?',opts:['Yes, because change was very slow',{t:'No, as everyone changed in 712',m:'sindh-allatonce'},'No, as nobody lived there by then'],a:0,why:'Change was slow, over hundreds of years. Many people kept their own ways for a long time.'}
  ],
  recall:[
    {c:'seal-mystery',q:'A visitor says: "Experts can read the Indus writing." What is true?',opts:['No: nobody can read it yet',{t:'Yes, experts read it all',m:'seal-readable'},'Only experts in Pakistan can'],a:0,why:'Nobody has been able to read the Indus writing yet.',hint:'Think about the signs on the unicorn seal.'},
    {c:'indus-planned',q:'What ran along the streets of Indus cities more than 4,000 years ago?',opts:['Covered drains to take water away',{t:'Nothing: drains came much later',m:'indus-drainsnew'},{t:'Tall walls to keep rain out',m:'indus-wall'}],a:0,why:'Indus cities had straight streets with covered drains along them.',hint:'Think about the pretend town in the rain.'},
    {c:'seal-evidence',q:'A broken clay pot is dug up in an old city. What is it?',opts:['Evidence about the past',{t:'Only a made-up story',m:'seal-makeup'},{t:'Proof that we know nothing',m:'seal-nothing'}],a:0,why:'Things people left behind are evidence. They tell us about the past.',hint:'Evidence is something you can hold or see.'}
  ],
  gadget:{id:'dhow-compass',name:'Dhow Compass',line:'Points the way to Debal. The wind decides when you go.'},
  next:{beats:[
    {who:'zoya',face:'think',say:'So people in Sindh did not all change at once. Then who helped, slowly, over hundreds of years?'},
    {who:'gul',face:'happy',say:'Tonight the whole lane comes for daal. I will light the clay lamps and tell you.'},
    {who:'danyal',face:'cheer',say:'Daal AND a story? Best evening ever.'}
  ],teaser:'Lamps for everyone'}
});
})();
