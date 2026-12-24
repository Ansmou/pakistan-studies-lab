/* World 3 "Peaks, Rivers and People", chapter 3 (room 3.3): The River's Long Journey. The Indus (old name Sindhu) starts in the mountains of Tibet, in China, and runs south across the country to the Arabian Sea.
   Canvas toy "River Map": a tall river PICTURE (labelled "not a map"; no country outline, no borders). A drop runs from the mountains to the sea in 7 seconds and lights up, in order:
   waterfall, Kabul River joins (from the left), meanders and floodplain, Jhelum + Ravi + Chenab + Sutlej (from the right, making the Panjnad), delta. Counter "Rivers that joined" ends at 5 (Kabul + 4).
   Numbers the story quotes: 5 rivers joined in the toy (the reveal does not say the number). Case clue 3: a dried apricot-blossom petal under the string; Dr Areeba is off the list. Card 3 is pinned at the delta. */
(function(){
PL.word({id:'tributary',w:'tributary',say:'TRIB-yoo-tair-ee',room:'3.3',mean:'A smaller river that flows into a bigger river.',ex:'The Kabul River is a tributary of the Indus.',root:'From Latin tributum, something paid or brought. A tributary brings its water to the big river.',ur:'معاون دریا',formal:'A tributary is a stream or river that flows into a larger river or a lake.'});
PL.word({id:'delta',w:'delta',say:'DEL-tuh',room:'3.3',mean:'The place where a river splits into many small channels and meets the sea.',ex:'The Indus splits into many channels in its delta, close to the Arabian Sea.',root:'The Greek letter delta looks like a triangle, and a river mouth can spread out in a fan of that shape.',ur:'ڈیلٹا',formal:'A delta is low land built up from mud and sand where a river slows and splits into several channels as it enters the sea.'});

NEXT.concept({id:'river-journey',name:'The Indus: from mountains to the sea',world:'w3',room:'3.3',
  sum:'The Indus (old name Sindhu) starts high in the mountains of Tibet in China. It runs north-west through the mountains, then turns south and crosses the country to the Arabian Sea. It has fast water and deep gorges in the mountains, meanders and floodplains on the plain, and a delta at the sea.',
  dinner:'Where does the Indus start, and where does it end? What does it look like in the mountains, on the plain and at the sea?',
  home:'Pour a little water on a tilted tray. Which way does it run? Where does it spread out at the bottom?'});
NEXT.concept({id:'river-tributaries',name:'Rivers that join the Indus',world:'w3',room:'3.3',
  sum:'Other rivers join the Indus: the Kabul River from the west near Attock, and the Jhelum, Ravi, Chenab and Sutlej, which gather into the Panjnad before it joins the Indus. Canals carry river water to farms.',
  dinner:'Name two rivers that join the Indus. What is a tributary? How does river water get to a farm?',
  home:'Next time it rains, watch from a window or doorway as small streams of water run along and join. Which ones are tributaries?'});

NEXT.misc({id:'river-uphill',c:'river-journey',kid:'Rivers flow downhill, from the mountains to the sea. They never run uphill on their own.',parent:'A child may think water can run from the sea up to the mountains.',talk:'Ask: if you spill water on a table, which way does it go? Why?'});
NEXT.misc({id:'river-startsea',c:'river-journey',kid:'A river starts high up, often in the mountains, and runs downhill. The Indus ends its journey at the sea.',parent:'The sea is the biggest water, so children often think rivers start there.',talk:'Ask: where did the drop start in the toy? Where did it end?'});
NEXT.misc({id:'river-deltastart',c:'river-journey',kid:'A delta is where a river ends, at the sea, not where it begins.',parent:'A child may mix up the two ends of the river, or take a delta for a source.',talk:'Ask: in the toy, which end had many channels fanning out?'});
NEXT.misc({id:'river-alone',c:'river-tributaries',kid:'Many rivers join the Indus: the Kabul, the Jhelum, the Chenab, the Ravi and the Sutlej.',parent:'A child may picture one river on its own, with nothing joining it.',talk:'Ask: how many rivers joined on the counter? Name one.'});
NEXT.misc({id:'river-straight',c:'river-journey',kid:'On flat land a river bends in big loops called meanders. It does not run dead straight.',parent:'A child may think a river on flat land is as straight as a road.',talk:'Ask: look at the toy. Was the river straight on the plain?'});

NEXT.episode({
  id:'w3-river',title:'The River’s Long Journey',world:'w3',room:'3.3',age:'8+',
  scene:'lanternHouse',concepts:['river-journey','river-tributaries'],words:['tributary','delta'],
  hook:[
    {who:'narrator',say:'Back at Lantern House, spring rain drums on the roof. The canal beside the lane runs fast and brown, right up to its banks.'},
    {who:'danyal',face:'cheer',say:'Look! My pakora wrapper is a boat now. Off you go, little boat! Where will you end up?'},
    {who:'zoya',face:'think',holds:{zoya:'riddle'},say:'Hold on. Something is caught under the string of the postcard bundle. A dried pink-white petal.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Apricot blossom, like the northern valleys have in spring. Chalo, we keep it with the clues.'},
    {who:'zoya',face:'smug',say:'Dr Areeba has been digging in the south all spring, so she could not have picked it. Crossed off the list.'},
    {who:'mithu',face:'worry',say:'Mithu has no stamps!'},
    {who:'mithu',face:'cheer',say:'Mithu knows! Rivers start in the sea!'},
    {who:'zoya',face:'think',say:'Card three shows water splitting into many channels by the sea, with mangrove trees (trees that grow in salty water). Where does a river start, and where does it end?'}
  ],
  predict:{q:'Which way does the Indus flow?',c:'river-journey',truth:'south',opts:[
    {k:'south',label:'Down to the sea in the south',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M14 40 L30 18 L46 40 Z" fill="#9aa6b2"/><rect x="0" y="78" width="100" height="22" fill="#4aa3df"/><path d="M50 20 V62" stroke="#17395c" stroke-width="6" stroke-linecap="round"/><path d="M36 54 L50 70 L64 54" fill="none" stroke="#17395c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
    {k:'north',label:'From the sea up into the mountains',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M14 40 L30 18 L46 40 Z" fill="#9aa6b2"/><rect x="0" y="78" width="100" height="22" fill="#4aa3df"/><path d="M50 68 V26" stroke="#17395c" stroke-width="6" stroke-linecap="round"/><path d="M36 38 L50 22 L64 38" fill="none" stroke="#17395c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'river-uphill'},
    {k:'circle',label:'Round and round in a big circle',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M50 22 A28 28 0 1 1 28 40" fill="none" stroke="#4aa3df" stroke-width="8" stroke-linecap="round"/><path d="M16 36 L30 44 L36 28" fill="none" stroke="#4aa3df" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>'}]},
  toyTip:'Press Drop water and follow the drop from the mountains to the sea. Watch the counter. Turn on "Show names" to read the river names.',
  toy:function(api){
    var S=api.state,Y0=68,DUR=7,KEYS=['wf','kabul','mea','jhelum','ravi','chenab','sutlej','panjnad','del'],
      EV=[{u:.12,f:'wf'},{u:.31,f:'kabul'},{u:.40,f:'mea'},{u:.64,f:'jhelum'},{u:.67,f:'ravi'},{u:.70,f:'chenab'},{u:.73,f:'sutlej'},{u:.77,f:'panjnad'},{u:.86,f:'del'}],
      MSG={wf:'A waterfall: the water tumbles down the mountains.',kabul:'The Kabul River joins from the west.',mea:'The river bends in loops and the fields turn green.',
        jhelum:'The Jhelum joins.',ravi:'The Ravi joins.',chenab:'The Chenab joins.',sutlej:'The Sutlej joins.',panjnad:'Together they make the Panjnad, and it joins the Indus.',del:'At the sea the river splits into many channels: a delta.'},
      uK=(140-Y0)/232,goBtn=null,k;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function px(u){
      var x=250,t;
      if(u<.34)x+=10*Math.sin(u*40)*(1-u/.34);
      else if(u>=.36&&u<=.72){t=(u-.36)/.36;x+=45*Math.sin(Math.PI*t)*Math.sin(3*Math.PI*t);}
      return x;
    }
    function py(u){return Y0+u*232;}
    var SPTS={kabul:[[16,140],[px(uK),140]],jhelum:[[500,125],[430,190]],ravi:[[500,245],[430,190]],chenab:[[500,190],[430,190],[380,238]],sutlej:[[500,290],[380,238]],panjnad:[[380,238],[250,258]]},
      PILL={kabul:['Kabul',null],jhelum:['Jhelum',[467,125]],ravi:['Ravi',[467,245]],chenab:['Chenab',[467,190]],sutlej:['Sutlej',[467,290]],panjnad:['Panjnad',[315,248]]};
    PILL.kabul[1]=[50,140];
    function reset(){
      S.u=0;S.run=false;S.done=false;S.ei=0;S.joined=0;S.on={};S.pg={};
      for(k=0;k<KEYS.length;k++){S.on[KEYS[k]]=false;S.pg[KEYS[k]]=0;}
    }
    S.t=0;S.names=false;S.started=false;reset();
    function fire(f){
      S.on[f]=true;snd(f==='del'?'sparkle':'pop');
      if(f==='kabul'||f==='jhelum'||f==='ravi'||f==='chenab'||f==='sutlej')S.joined++;
      api.say(MSG[f],'gul');
    }
    goBtn=api.button('Drop water ▶',function(){
      if(S.run)return;
      reset();S.run=true;S.started=true;snd('whoosh');
      api.say('Follow the drop from the mountains to the sea.','gul');
    },'go big');
    api.toggle('Show names',function(on){S.names=on;});
    api.button('Start again',function(){reset();});
    api.onTick(function(dt){
      var i,f;
      S.t+=dt;
      for(i=0;i<KEYS.length;i++){f=KEYS[i];if(S.on[f]&&S.pg[f]<1)S.pg[f]=Math.min(1,S.pg[f]+dt/.8);}
      if(S.run){
        S.u=Math.min(1,S.u+dt/DUR);
        while(S.ei<EV.length&&S.u>=EV[S.ei].u){fire(EV[S.ei].f);S.ei++;}
        if(S.u>=1){
          while(S.ei<EV.length){fire(EV[S.ei].f);S.ei++;}
          S.run=false;S.done=true;
          api.ran({joined:S.joined});
          api.say('The drop reached the sea. Rivers that joined: '+S.joined+'.','gul');
        }
      }
    });
    function strokePart(pts,p,col,w){
      var i,tot=0,seg=[],want,len;
      for(i=0;i<pts.length-1;i++){len=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(len);tot+=len;}
      want=p*tot;
      ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
      for(i=0;i<seg.length;i++){
        if(want>=seg[i]){ctx.lineTo(pts[i+1][0],pts[i+1][1]);want-=seg[i];}
        else{ctx.lineTo(pts[i][0]+(pts[i+1][0]-pts[i][0])*want/seg[i],pts[i][1]+(pts[i+1][1]-pts[i][1])*want/seg[i]);break;}
      }
      ctx.stroke();
    }
    function pill(cx,cy,t){
      var w;
      ctx.font='800 17px Quicksand, sans-serif';w=ctx.measureText(t).width+14;
      rr2(cx-w/2,cy-12,w,24,12);ctx.fillStyle='rgba(255,253,246,.95)';ctx.fill();ctx.strokeStyle='#2f7fb8';ctx.lineWidth=2;ctx.stroke();
      txt(t,cx,cy+6,17,'#17395c','center','800');
    }
    function peak(x1,y1,x2,y2,x3,y3,c){
      ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineTo(x3,y3);ctx.closePath();ctx.fillStyle=c;ctx.fill();
      ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2+(x1-x2)*.3,y2+(y1-y2)*.3);ctx.lineTo(x2+(x3-x2)*.3,y2+(y3-y2)*.3);ctx.closePath();ctx.fillStyle='#ffffff';ctx.fill();
    }
    api.onDraw(function(){
      var i,u,f,a,x,y,xe,ends=[190,220,280,310],al;
      ctx.fillStyle='#f1ecd2';ctx.fillRect(0,0,520,340);
      /* sea */
      ctx.fillStyle='#3a8fcc';ctx.fillRect(0,300,520,40);
      for(i=0;i<5;i++){x=20+i*105;line2(x,312,x+30,312,'rgba(255,255,255,.45)',3);line2(x+50,330,x+80,330,'rgba(255,255,255,.45)',3);}
      /* mountains */
      peak(170,76,212,36,254,76,'#8f9aa6');peak(225,76,280,28,335,76,'#a5afba');peak(296,76,322,50,348,76,'#8f9aa6');
      /* floodplain fields */
      a=S.pg.mea;
      if(a>0){
        ctx.globalAlpha=a;rr2(168,150,168,98,22);ctx.fillStyle='#d3e9a8';ctx.fill();
        for(i=0;i<5;i++){ctx.fillStyle=i%2?'#a9d36f':'#8fc65a';ctx.fillRect(176+i*7,166+i*3,22,14);ctx.fillRect(300+i*5,186+i*8,24,14);}
        ctx.globalAlpha=1;
      }
      /* tributaries */
      for(f in SPTS){if(S.pg[f]>0){strokePart(SPTS[f],S.pg[f],'#2f7fb8',12);strokePart(SPTS[f],S.pg[f],'#5ab4ee',7);}}
      /* the Indus */
      ctx.lineCap='round';ctx.lineJoin='round';
      for(i=0;i<2;i++){
        ctx.strokeStyle=i?'#5ab4ee':'#2f7fb8';ctx.lineWidth=i?8:13;
        ctx.beginPath();ctx.moveTo(px(0),py(0));
        for(u=.004;u<=.8601;u+=.004)ctx.lineTo(px(u),py(u));
        ctx.lineTo(250,py(1));ctx.stroke();
      }
      /* waterfall */
      if(S.pg.wf>0){
        ctx.globalAlpha=S.pg.wf;
        x=px(.14);y=py(.14);
        for(i=-1;i<=1;i++)line2(x+i*5,y-10,x+i*5,y+8,'#ffffff',3);
        circ(x-6,y+11,4,'#ffffff');circ(x+4,y+12,5,'#ffffff');circ(x+10,y+10,3,'#ffffff');
        ctx.globalAlpha=1;
      }
      /* delta channels and mangroves */
      if(S.pg.del>0){
        ctx.globalAlpha=S.pg.del;
        for(i=0;i<ends.length;i++){
          xe=250+(ends[i]-250)*S.pg.del;
          ctx.beginPath();ctx.moveTo(250,267);ctx.quadraticCurveTo((250+xe)/2,272,xe,300);
          ctx.strokeStyle='#2f7fb8';ctx.lineWidth=11;ctx.stroke();
          ctx.beginPath();ctx.moveTo(250,267);ctx.quadraticCurveTo((250+xe)/2,272,xe,300);
          ctx.strokeStyle='#5ab4ee';ctx.lineWidth=6;ctx.stroke();
        }
        for(i=0;i<4;i++){x=205+i*30;line2(x,296,x,284,'#6b4a2b',3);circ(x,280,8,'#3f8f4a');circ(x-5,284,5,'#4fa55a');}
        ctx.globalAlpha=1;
      }
      /* labels */
      txt('A river picture, not a map',10,22,17,'#6b5a3a','left','800');
      txt('Mountains of Tibet,',508,44,17,'#17395c','right','800');
      txt('in China',508,64,17,'#17395c','right','800');
      if(S.pg.wf>.5)txt('Waterfall',205,104,17,'#17395c','right','800');
      if(S.pg.mea>.5){txt('Meanders and',10,190,17,'#17395c','left','800');txt('floodplain',10,212,17,'#17395c','left','800');}
      if(S.pg.del>.5)txt('Delta',165,284,17,'#17395c','right','800');
      if(S.names){for(f in PILL){if(S.pg[f]>=.99)pill(PILL[f][1][0],PILL[f][1][1],PILL[f][0]);}}
      txt('Rivers that joined: '+S.joined,10,328,19,'#ffffff','left','800');
      /* the drop */
      if(S.run||(S.done===false&&S.u>0)){
        x=px(S.u);y=py(S.u);
        circ(x,y,13,'rgba(255,255,255,.55)');circ(x,y,8,'#1d7fd0','#ffffff',3);
      }else if(!S.done&&!S.started){
        al=.5+.5*Math.sin(S.t*3);
        circ(250,68,8,'#1d7fd0','#ffffff',3);
        ctx.globalAlpha=.55+.45*al;txt('Press the big button',508,100,19,'#c25b00','right','800');ctx.globalAlpha=1;
      }
      /* card 3 pinned at the delta */
      if(S.done){
        line2(396,318,314,298,'#b83a30',2,[6,5]);
        rr2(396,304,106,32,6);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=2;ctx.stroke();
        circ(404,310,5,'#e2574c');
        txt('Card 3',452,326,17,'#17395c','center','800');
      }
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='south'?'You said down to the sea in the south. Yes! The drop started in the mountains and ended at the sea.':(E.pred==='north'?'You said up into the mountains. Look again: the drop ran down, from the mountains to the sea. Rivers run downhill.':'You said round and round. Look again: the drop did not circle. It ran one way, from the mountains to the sea.');}},
    {who:'mithu',face:'worry',say:'Mithu was wrong! Mithu says sorry to the sea!'},
    {who:'gul',face:'happy',say:'No harm, Mithu. A river starts high up, often in mountains, and runs downhill. This river ends its journey at the sea.'},
    {who:'gul',face:'think',say:'This one is the Indus. Long ago it was called the Sindhu, and Sindh is named after it. Both names are used. It starts in the mountains of Tibet, in China.'},
    {who:'gul',face:'happy',say:'In the mountains the water is fast. Mountain streams tumble over waterfalls, places where water drops down a steep cliff, and rush into the river.'},
    {who:'zoya',face:'think',say:'Then the Kabul River joined from the west, near a town called Attock. Look at the counter: that was the first one.'},
    {who:'gul',face:'happy',say:'On the plain the land is flat, so the river slows down. It bends in big loops called meanders. In floods it spreads over the flat land beside it, the floodplain.'},
    {who:'gul',face:'happy',say:'Floods leave rich soil behind. That is why you saw the green fields appear on the floodplain.'},
    {who:'zoya',face:'smug',say:'Then the Jhelum and the Ravi joined the Chenab. The Chenab met the Sutlej, and together they made the Panjnad. Then the Panjnad joined the Indus.'},
    {who:'gul',face:'happy',say:'At the sea the river slows again and splits into many channels. Mangrove trees grow along them.'},
    {who:'narrator',say:'Zoya pins card three on Master Barkat’s painted map, in the south, where the river meets the sea. Many channels, mangrove trees: the Indus delta, by the Arabian Sea.'},
    {who:'gul',face:'happy',say:'The rivers that join a bigger river are called {{tributary|tributaries}}. And the fan of channels at the sea is a {{delta}}.'},
    {who:'gul',face:'smug',holds:{gul:'lantern'},say:'Now look out of the window. Our canal is a channel people dug to carry river water to farms. Its water comes from these rivers.'},
    {who:'danyal',face:'wow',say:'So my pakora boat is on a tiny part of a huge journey!'},
    {who:'gul',face:'cheer',say:'So: the Indus starts in the mountains, collects other rivers and flows south to the Arabian Sea, watering farms on the way.'}
  ],
  why:[
    {q:'But WHY do farms crowd the floodplain?',a:'Floods leave rich soil there, and the river is close by to give water. Good soil and water help crops grow.'},
    {q:'But WHY does a river bend on flat land?',a:'On flat land the water slows down and wanders. It wears away the outside of each bend, so the loops grow bigger.'},
    {q:'But WHY is it called the Panjnad?',a:'Panj means five and nad means river, so it means five rivers. The fifth, the Beas, joins the Sutlej in India.'}
  ],
  turn:[
    {type:'teach',c:'river-journey',q:'Mithu squawks: "Rivers start in the sea!" What do you tell him?',opts:[{t:'Yes, they all start at the sea',m:'river-startsea'},'No, they start on high land',{t:'No, they begin where the delta is',m:'river-deltastart'}],a:1,why:'A river starts high up, often in mountains, and runs downhill. The Indus ends at the sea, and its delta is at that end.',hint:'Follow the drop in the toy.'},
    {type:'order',c:'river-journey',q:'Put the river’s journey in order',items:['Waterfall in the mountains','Meanders on the plain','Panjnad joins','Delta by the sea'],why:'The drop fell down the mountains, bent through meanders on the plain, met the Panjnad, and ended in the delta.',hint:'Follow the drop in the toy.'},
    {c:'river-tributaries',uses:['tributary'],q:'What is a tributary?',opts:['A river that joins a bigger one',{t:'The place where a river ends, at the sea',m:'river-deltastart'},'A kind of boat'],a:0,why:'A tributary is a smaller river that flows into a bigger one, like the Kabul River joining the Indus.',hint:'Think of the Kabul River in the toy.'},
    {c:'river-journey',uses:['delta'],q:'Where is the Indus delta?',opts:['Where it meets the sea',{t:'Where it starts, high in the mountains',m:'river-deltastart'},'In the Thar desert'],a:0,why:'A delta is at the sea end of a river, where it splits into many channels.',hint:'Follow the drop in the toy.'},
    {type:'num',c:'river-tributaries',q:'In the toy, what number did the counter "Rivers that joined" show at the end?',a:5,unit:'rivers',min:0,max:10,step:1,wrong:{0:'river-alone'},why:'The Kabul, Jhelum, Chenab, Ravi and Sutlej joined: 5 rivers.',hint:'Count the rivers on the counter.'},
    {c:'river-journey',q:'What does a river do on a wide flat plain?',opts:['Bends in loops and sometimes floods',{t:'Runs dead straight, like a long road',m:'river-straight'},{t:'Climbs back up the hill',m:'river-uphill'}],a:0,why:'On flat land the water slows and wanders in big loops, and in floods it spreads over the land beside it.',hint:'Look at the river in the middle of the toy.'},
    {c:'river-tributaries',uses:['tributary'],transfer:true,q:'Rain on a hill: small streams run down and join one bigger stream. The small streams are like...',opts:['Tributaries of the big stream',{t:'A delta where the stream begins',m:'river-deltastart'},'Plateaux, flat high lands'],a:0,why:'Small streams that join a bigger one are tributaries, just like the Kabul River joining the Indus.',hint:'Which word means a smaller river that joins a bigger one?'}
  ],
  more:[
    {c:'river-journey',q:'A paper boat starts on the Indus in the mountains and floats all the way. Where does it end up?',opts:[{t:'Up at the top of a tall mountain',m:'river-uphill'},{t:'At a delta high up in the hills',m:'river-deltastart'},'At the Arabian Sea in the south'],a:2,why:'Rivers run downhill. The Indus flows south and ends at the Arabian Sea.'},
    {c:'river-journey',q:'A map shows a river splitting into many channels at one end. What is at that end?',opts:['The sea, where the river finishes',{t:'The spring, where the river starts',m:'river-deltastart'},'A mountain top with deep snow'],a:0,why:'Many channels like this make a delta. A delta is where a river reaches the sea.'},
    {c:'river-tributaries',q:'The Kabul River meets the Indus near Attock. What happens to its water?',opts:[{t:'It stops, as no river can join the Indus',m:'river-alone'},'It flows on as part of the Indus','It turns round and goes back to its start'],a:1,why:'The Kabul River is a tributary. Its water joins the Indus and flows on with it.'},
    {c:'river-tributaries',q:'Why does the Indus have more water after the Panjnad reaches it?',opts:[{t:'No other river ever joins the Indus',m:'river-alone'},'The sea pushes its water up into it','The Panjnad brings in several rivers'],a:2,why:'The Panjnad gathers several rivers and carries their water into the Indus.'}
  ],
  recall:[
    {c:'relief-north',q:'Which is the highest mountain in the world?',opts:['Everest',{t:'K2',m:'relief-everest'},'Nanga Parbat'],a:0,why:'Everest is the highest mountain in the world. K2 is Pakistan’s highest, and the second highest in the world.',hint:'Think of the Height Stick in the mountains.'},
    {c:'relief-shapes',q:'Do people live in Pakistan’s deserts?',opts:['Yes, in villages',{t:'No, nobody lives there',m:'relief-desertempty'},'Only in winter'],a:0,why:'People live in all the landforms, including deserts, in villages around wells and ponds.',hint:'Think of the desert village in the story.'},
    {c:'loc-neighbours',q:'Where is Afghanistan?',opts:['North-west and west',{t:'In the east, beside India',m:'loc-afghaneast'},'In the far south, by the sea'],a:0,why:'Afghanistan is to the north-west and west of Pakistan. India is to the east.',hint:'Think of the Compass Rose.'}
  ],
  gadget:{id:'river-map',name:'River Map',line:'A long river picture. Danyal’s paper boat is still sailing on it.'},
  next:{beats:[
    {who:'narrator',scene:'desert',say:'Two weeks later, Bibi Gul and the children visit a village in the Thar desert. It is a hot noon.'},
    {who:'danyal',face:'worry',say:'So hot! My ice lolly melted before I unwrapped it.'},
    {who:'sherbaz',radio:true,face:'happy',say:'Hello from the mountains! I am wearing three jackets, and it is snowing.'},
    {who:'zoya',face:'think',say:'Same day, same hour. Sand here, snow there. Card four is a snowy pass. Why so different?'}
  ],teaser:'Hot Plains, Cold Peaks',to:'w3-climate'}
});
})();
