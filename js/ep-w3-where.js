/* World 3 "Peaks, Rivers and People", chapter 1 (room 3.1): Where in the World? Pakistan is in South Asia; the Arabian Sea is to its south;
   China (north-east), India (east), Afghanistan (north-west and west) and Iran (south-west) are its neighbours. Word: compass.
   Case: seven washed-out postcards arrive; card 1 (a beach, blue sea, a camel) goes to the south edge of Master Barkat's painted map.
   Canvas toy "Direction Game": a plain PAKISTAN tile (NOT a country shape, no lines) with eight empty direction slots round it and a compass rose.
   Child taps the slot for each card in turn. Placed: China NE, India E, Afghanistan NW and W, Iran SW, Arabian Sea S, then postcard 1 on S.
   Numbers the story quotes: none from the toy except "five placed"; 14 August (recall); 1933 and 1940 (recall). */
(function(){
PL.word({id:'compass',w:'compass',say:'KUM-pus',room:'3.1',mean:'A tool with a needle that points north, so you can tell which way is east, south and west.',ex:'The hikers checked their compass to find which way was north.',root:'An old word for a circle or a measuring tool. A compass draws the circle of all directions.',ur:'قطب نما',formal:'A compass is an instrument with a magnetic needle that points to the north. A compass rose is the star-shaped picture on a map that shows north, east, south and west.'});

NEXT.concept({id:'loc-place',name:'Pakistan in South Asia, with the sea to its south',world:'w3',room:'3.1',
  sum:'Pakistan is in South Asia, a part of the continent of Asia. The Arabian Sea lies to its south, and ports on that sea, such as Karachi, let ships carry goods in and out to the world.',
  dinner:'Which side of Pakistan is the Arabian Sea? Why is a port useful? Which continent is Pakistan in?',
  home:'Find the Arabian Sea on a world map or globe at home. Is it above or below Pakistan? Point with your finger.'});
NEXT.concept({id:'loc-neighbours',name:'The neighbours and the compass',world:'w3',room:'3.1',
  sum:'Pakistan has four land neighbours: China to the north-east, India to the east, Afghanistan to the north-west and west, and Iran to the south-west. On most maps north is at the top and east is on the right; a compass shows the directions.',
  dinner:'Name the four neighbours and say where each one is. Where is east on most maps?',
  home:'Stand in your garden or by a window with a compass or a phone. Which way is north? Which of your windows face east?'});

NEXT.misc({id:'loc-seanorth',c:'loc-place',kid:'The Arabian Sea is to the south of Pakistan, not the north. The high mountains are in the north.',parent:'A child may link the sea with the top of a page or mix up the mountains and the coast.',talk:'Ask: which direction did the sea card go in the game? Which way are the mountains?'});
NEXT.misc({id:'loc-island',c:'loc-place',kid:'Pakistan is not an island. It has the sea on one side only, and land neighbours on the other sides.',parent:'A child hears sea and imagines water all round.',talk:'Ask: which neighbours did we place on land? Is there a neighbour on every side?'});
NEXT.misc({id:'loc-chinaindia',c:'loc-neighbours',kid:'China is to the north-east and India is to the east. They are two different countries.',parent:'Both names sit on the right-hand side of Pakistan, so children swap them.',talk:'Ask: which one is higher up on the compass, NE or E?'});
NEXT.misc({id:'loc-afghaneast',c:'loc-neighbours',kid:'Afghanistan is to the north-west and west of Pakistan, not the east.',parent:'A child may place a neighbour on the wrong side of the page.',talk:'Ask: is Afghanistan on the right or the left of the tile? Which neighbour is on the right?'});
NEXT.misc({id:'loc-eastleft',c:'loc-neighbours',kid:'On a map with north at the top, east is on the right and west is on the left.',parent:'Left and right are easier to swap than north and south.',talk:'Ask: look at the compass rose. Which letter is on the right?'});
NEXT.misc({id:'loc-europe',c:'loc-place',kid:'Pakistan is in Asia, in the part called South Asia. It is not in Europe.',parent:'A child may know few continents and guess a famous one.',talk:'Ask: which continent is Pakistan in? Which part of Asia?'});

NEXT.episode({
  id:'w3-where',title:'Where in the World?',world:'w3',room:'3.1',age:'8+',
  scene:'lanternHouse',serial:'The Case of the Washed-Out Postcards',
  opener:'Seven picture postcards arrive soaked by a spring storm. Every place name has washed away. Where are these places, and who sent them?',
  concepts:['loc-place','loc-neighbours'],words:['compass'],
  hook:[
    {who:'narrator',say:'A spring morning at Lantern House. A storm blew all night, and puddles shine in the lane. Danyal bursts in, dripping. On the map table lies a soggy envelope.'},
    {who:'danyal',face:'cheer',say:'A MAP! I thought about it all winter. The answer is a map!'},
    {who:'zoya',face:'smug',say:'Correct. Only seven months late.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Master Barkat sent a big painted map of mountains, rivers and sea. It has no names on it, so you can meet the land yourselves.'},
    {who:'narrator',say:'Inside the envelope are seven picture postcards. The storm washed off every place name and the sender’s name. One line is left: "Can you find all seven places?" Each card has a tiny binoculars doodle in a corner.'},
    {who:'zoya',face:'think',holds:{zoya:'riddle'},say:'Let me check that. A suspect list. Master Barkat, who loves old paper. Dr Areeba, who loves maps.'},
    {who:'mithu',face:'worry',say:'Mithu has no stamps!'},
    {who:'sherbaz',radio:true,face:'happy',say:'Hello, Lantern House! Sherbaz here, in Hunza, a valley in the far north. Snow on the peaks, apricot blossom below. Come north soon!'},
    {who:'zoya',face:'smug',say:'Sherbaz has binoculars too. Suspect three! Card one shows a beach, blue sea and a camel. This sea is on Pakistan’s edge. But which side: north, south, east or west?'}
  ],
  predict:{q:'Which side of Pakistan is the sea on?',c:'loc-place',truth:'south',opts:[
    {k:'south',label:'The south',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="20" y="16" width="60" height="42" rx="8" fill="#e8d6a8"/><path d="M0 66 Q12 58 25 66 T50 66 T75 66 T100 66 V100 H0 Z" fill="#6fb8e0"/><path d="M50 8 V30 M44 14 L50 8 L56 14" stroke="#17395c" stroke-width="4" fill="none"/></svg>'},
    {k:'north',label:'The north, near the mountains',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M0 34 Q12 26 25 34 T50 34 T75 34 T100 34 V0 H0 Z" fill="#6fb8e0"/><rect x="20" y="42" width="60" height="42" rx="8" fill="#e8d6a8"/></svg>',m:'loc-seanorth'},
    {k:'round',label:'All the way round, like an island',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#6fb8e0"/><rect x="30" y="30" width="40" height="40" rx="12" fill="#e8d6a8"/><path d="M8 20 Q14 14 20 20 M80 80 Q86 74 92 80 M8 84 Q14 78 20 84 M78 16 Q84 10 90 16" stroke="#fff" stroke-width="3" fill="none"/></svg>',m:'loc-island'}]},
  toyTip:'Tap the slot where each card belongs. N is at the top and E is on the right. Stuck? Press the big button and watch.',
  toy:function(api){
    var S=api.state,COLX=[108,232,356],ROWY=[74,170,266],SWD=104,SHT=44,
      SL=[{id:'NW',c:0,r:0},{id:'N',c:1,r:0},{id:'NE',c:2,r:0},{id:'W',c:0,r:1},{id:'E',c:2,r:1},{id:'SW',c:0,r:2},{id:'S',c:1,r:2},{id:'SE',c:2,r:2}],
      CARDS=[
        {nm:'China',ok:['NE'],bg:'#fff3cf',ln:'#e0b23c'},
        {nm:'India',ok:['E'],bg:'#ffe3d2',ln:'#e08a5a'},
        {nm:'Afghanistan',ok:['NW','W'],bg:'#e6f0d0',ln:'#8fb05a'},
        {nm:'Iran',ok:['SW'],bg:'#f1e0f4',ln:'#b17fc0'},
        {nm:'Arabian Sea',ok:['S'],bg:'#cfeafb',ln:'#4f9fcf'}
      ];
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function slot(id){var i;for(i=0;i<SL.length;i++){if(SL[i].id===id)return SL[i];}return SL[0];}
    function sx(s){return COLX[s.c]-SWD/2;}
    function sy(s){return ROWY[s.r]-SHT/2;}
    function reset(){
      S.cur=0;S.full={};S.fly=null;S.wrong=0;S.tries=0;S.wc=0;S.glow=0;S.msg='';S.msgT=0;S.auto=false;S.autoT=0;S.pc=0;S.done=false;
    }
    S.t=0;
    reset();
    function note(m){S.msg=m;S.msgT=2.4;}
    function place(ci,sid){
      var c=CARDS[ci],tx,ty,s=slot(sid);
      if(c.ok.length>1){tx=COLX[0];ty=(ROWY[0]+ROWY[1])/2;}else{tx=COLX[s.c];ty=ROWY[s.r];}
      S.fly={ci:ci,sid:sid,t:0,tx:tx,ty:ty};S.glow=0;S.wc=0;snd('whoosh');
    }
    function land(){
      var f=S.fly,c=CARDS[f.ci],i;
      for(i=0;i<c.ok.length;i++){S.full[c.ok[i]]=f.ci;}
      S.fly=null;S.cur++;snd('ding');
      if(S.cur>=5){S.pc=0.001;}
    }
    api.button('Show me ▶',function(){
      if(S.done){note('All placed. Try Start again.');return;}
      if(S.fly||S.auto||S.cur>=5)return;
      S.auto=true;S.autoT=0;snd('whoosh');
    },'go big');
    api.button('Start again',function(){reset();});
    api.onPointer({down:function(x,y){
      var i,s,c;
      if(S.fly||S.auto||S.cur>=5||S.done)return;
      for(i=0;i<SL.length;i++){
        s=SL[i];
        if(x>=sx(s)-4&&x<=sx(s)+SWD+4&&y>=sy(s)-4&&y<=sy(s)+SHT+4){
          S.tries++;
          if(S.full[s.id]!==undefined){note('That slot is taken.');snd('tap');return;}
          c=CARDS[S.cur];
          if(c.ok.indexOf(s.id)>=0){place(S.cur,s.id);}
          else{
            S.wrong++;S.wc++;snd('boing');
            if(S.wc>=2){S.glow=1;note('Try the glowing slot.');}
            else note('Try another slot. N is up, E is right.');
          }
          return;
        }
      }
    }});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.msgT>0)S.msgT-=dt;
      if(S.auto&&!S.fly&&S.cur<5){
        S.autoT+=dt;
        if(S.autoT>=.45){S.autoT=0;place(S.cur,CARDS[S.cur].ok[0]);}
      }
      if(S.fly){S.fly.t+=dt;if(S.fly.t>=.55)land();}
      if(S.pc>0&&!S.done){
        S.pc+=dt;
        if(S.pc>=1.0){
          S.done=true;S.auto=false;snd('sparkle');
          api.ran({wrong:S.wrong,tries:S.tries,placed:5});
          api.say('Five places found. Postcard one has landed on the sea.','gul');
        }
      }
    });
    function chip(cx,cy,w,h,c,tx){
      rr2(cx-w/2,cy-h/2,w,h,9);ctx.fillStyle=c.bg;ctx.fill();ctx.strokeStyle=c.ln;ctx.lineWidth=3;ctx.stroke();
      txt(tx,cx,cy+6,17,'#17395c','center','800');
    }
    function postcard(x,y,rot){
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      rr2(-16,-11,32,22,3);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#c8553d';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#7ec3e6';ctx.fillRect(-13,-3,26,11);ctx.fillStyle='#f2c46b';ctx.fillRect(-13,4,26,4);
      txt('1',-9,-4,17,'#c8553d','center','800');
      ctx.restore();
    }
    api.onDraw(function(){
      var i,s,ci,c,f,e,px,py,w,h,al,placed=Math.min(S.cur,5),pulse=.5+.5*Math.sin(S.t*5),bob=Math.sin(S.t*3)*3,r;
      ctx.fillStyle='#f3ecd6';ctx.fillRect(0,0,520,340);
      txt('A direction game, not a map',10,28,17,'#6b5a3a','left','800');
      txt('Placed '+placed+' of 5',510,28,17,'#8a5a00','right','800');
      /* empty slots */
      for(i=0;i<SL.length;i++){
        s=SL[i];
        if(S.full[s.id]===undefined){
          rr2(sx(s),sy(s),SWD,SHT,10);ctx.fillStyle='rgba(255,255,255,.6)';ctx.fill();
          ctx.setLineDash([6,5]);ctx.strokeStyle='#cdb98a';ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([]);
          txt(s.id,COLX[s.c],ROWY[s.r]+7,19,'rgba(23,57,92,.4)','center','800');
        }
      }
      /* the plain centre tile */
      rr2(172,142,120,56,12);ctx.fillStyle='#17395c';ctx.fill();
      txt('PAKISTAN',232,177,19,'#fff6dc','center','800');
      /* filled slots */
      for(ci=0;ci<5;ci++){
        c=CARDS[ci];
        if(S.full[c.ok[0]]!==ci)continue;
        if(c.ok.length>1){
          rr2(COLX[0]-SWD/2,ROWY[0]-SHT/2,SWD,ROWY[1]-ROWY[0]+SHT,10);ctx.fillStyle=c.bg;ctx.fill();ctx.strokeStyle=c.ln;ctx.lineWidth=3;ctx.stroke();
          txt(c.nm,COLX[0],(ROWY[0]+ROWY[1])/2+6,17,'#17395c','center','800');
        }else{
          s=slot(c.ok[0]);
          chip(COLX[s.c],ROWY[s.r],SWD,SHT,c,c.nm);
        }
      }
      if(S.pc>0){
        e=Math.min(1,S.pc/.9);e=1-Math.pow(1-e,3);
        px=232+(266-232)*e;py=318+(244-318)*e;
        postcard(px,py,-.15*e);
      }
      /* the glowing slot after two wrong taps */
      if(S.glow&&S.cur<5&&!S.fly){
        c=CARDS[S.cur];
        for(i=0;i<c.ok.length;i++){
          s=slot(c.ok[i]);
          rr2(sx(s)-4,sy(s)-4,SWD+8,SHT+8,13);ctx.strokeStyle='rgba(242,182,60,'+(.5+.5*pulse).toFixed(2)+')';ctx.lineWidth=5;ctx.stroke();
        }
      }
      /* compass rose, N at the top */
      circ(458,168,17,'#fffdf6','#b99a63',2);
      ctx.beginPath();ctx.moveTo(458,140);ctx.lineTo(464,168);ctx.lineTo(458,196);ctx.lineTo(452,168);ctx.closePath();ctx.fillStyle='#e2574c';ctx.fill();
      ctx.beginPath();ctx.moveTo(430,168);ctx.lineTo(458,162);ctx.lineTo(486,168);ctx.lineTo(458,174);ctx.closePath();ctx.fillStyle='#17395c';ctx.fill();
      circ(458,168,4,'#fff6dc');
      txt('N',458,132,19,'#c8553d','center','800');
      txt('S',458,224,19,'#17395c','center','800');
      txt('E',497,175,19,'#17395c','center','800');
      txt('W',419,175,19,'#17395c','center','800');
      /* the card to place */
      if(S.cur<5){
        c=CARDS[S.cur];
        chip(108,318+bob*.5,200,34,c,'Place: '+c.nm);
        txt(S.msgT>0?S.msg:'Tap the slot where it belongs.',364,324,17,S.msgT>0?'#c25b00':'#46647f','center','800');
      }else{
        chip(108,318,200,34,{bg:'#eaf6d6',ln:'#8fb05a'},S.done?'All placed!':'Postcard one...');
        txt(S.msgT>0?S.msg:'The sea is to the south.',364,324,17,'#46647f','center','800');
      }
      if(S.fly){
        f=S.fly;c=CARDS[f.ci];
        e=Math.min(1,f.t/.55);e=1-Math.pow(1-e,3);
        px=108+(f.tx-108)*e;py=318+(f.ty-318)*e;
        w=200+(SWD-200)*e;h=34+(SHT-34)*e;
        chip(px,py,w,h,c,c.nm);
      }
      /* postcard pinned on the sea slot */
      if(S.done){postcard(266,244,-.15);}
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='south'?'You said the south. Yes! Look at the toy: the Arabian Sea card went to S, at the bottom.':(E.pred==='north'?'You said the north. Look at the toy again: the mountains are up there, and the sea card went to S, at the bottom.':'You said all the way round. Look at the toy again: the sea went to S only. The other sides have land neighbours.');}},
    {who:'gul',face:'think',say:'Postcard one goes to the south edge of Master Barkat’s big map: the Arabian Sea coast near Karachi, a port. A port is a harbour where ships load and unload.'},
    {who:'danyal',face:'wow',say:'So the beach card is the sea at the bottom of Pakistan! Do the ships bring snacks?'},
    {who:'gul',face:'smug',say:'Ships carry goods in and out of the ports, to and from countries far away. Fishing boats work there too.'},
    {who:'zoya',face:'think',say:'And the neighbours? A neighbour country is one next door. China is north-east, India east, Afghanistan north-west and west, and Iran south-west.'},
    {who:'gul',face:'happy',say:'Roads lead north to China and west to Afghanistan. All of this lies in Asia, a continent: a huge piece of land with many countries. Pakistan is in the part called South Asia.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! N is for Nuts!'},
    {who:'gul',face:'happy',say:'N is for north, Mithu. The star-shaped picture in the corner is a {{compass}} rose. It shows the directions: north at the top, east on the right.'},
    {who:'gul',face:'smug',say:'So Pakistan has China, India, Afghanistan and Iran next to it, and the Arabian Sea to the south.'}
  ],
  why:[
    {q:'But WHY does a sea coast matter?',a:'Ports let ships carry goods to far countries and bring things back. People also fish in the sea.'},
    {q:'But WHY is north at the top of the map?',a:'Mapmakers agreed on it, so everyone can read a map the same way.'},
    {q:'But WHY do neighbours matter?',a:'Neighbours visit each other and trade, and they share mountains and rivers.'}
  ],
  turn:[
    {type:'teach',c:'loc-place',q:'Mithu squawks: "Pakistan is an island in the sea!" What do you tell him?',opts:[{t:'Yes, it has the sea on every side',m:'loc-island'},'No, it has neighbours on land too',{t:'Yes, and the sea is to its north',m:'loc-seanorth'}],a:1,why:'Pakistan is not an island. The sea is to its south, and it has land neighbours on the other sides.',hint:'Look at the toy. Which sides of the PAKISTAN tile had countries?'},
    {c:'loc-neighbours',q:'Which neighbour is to the east of Pakistan?',opts:['India',{t:'China',m:'loc-chinaindia'},'Iran'],a:0,why:'India is to the east. China is to the north-east, a little higher up.',hint:'E is on the right of the compass rose.'},
    {c:'loc-neighbours',q:'Where is Afghanistan?',opts:['North-west and west',{t:'East, past the plains',m:'loc-afghaneast'},'South, down by the sea'],a:0,why:'Afghanistan is to the north-west and west. It sat on the left of the PAKISTAN tile.',hint:'Look at the card that filled two slots in the toy.'},
    {c:'loc-neighbours',uses:['compass'],q:'On a map with north at the top, where is east?',opts:['On the right',{t:'On the left',m:'loc-eastleft'},'At the bottom'],a:0,why:'East is on the right and west is on the left. The bottom is south.',hint:'E is on the right of the compass rose.'},
    {type:'fill',c:'loc-place',q:'Pakistan is in the continent of ___.',bank:['Asia',{t:'Europe',m:'loc-europe'},'South America'],a:'Asia',why:'Pakistan is in Asia, in the part called South Asia. A continent is a huge piece of land with many countries.',hint:'Bibi Gul said the part is called South ___.'},
    {c:'loc-neighbours',transfer:true,q:'A treasure map: the well is east of the big tree, and north is at the top. Which way do you walk from the tree?',opts:['To the right',{t:'To the left',m:'loc-eastleft'},'Up the page'],a:0,why:'East is on the right, so you walk to the right.',hint:'E is on the right of the compass rose.'}
  ],
  more:[
    {c:'loc-place',q:'A ship sails out from the port of Karachi. Which sea is it on?',opts:[{t:'A sea to the north of Pakistan',m:'loc-seanorth'},'The Arabian Sea, to the south',{t:'A sea that goes all round Pakistan',m:'loc-island'}],a:1,why:'Karachi is on the Arabian Sea, which lies to the south of Pakistan.'},
    {c:'loc-place',q:'A pen friend asks where in the world Pakistan is. Which answer is right?',opts:[{t:'In a southern part of Europe',m:'loc-europe'},{t:'On an island far out at sea',m:'loc-island'},'In South Asia, a part of Asia'],a:2,why:'Pakistan is in South Asia, which is part of the continent of Asia.'},
    {c:'loc-neighbours',q:'Which answer gives the right direction for both neighbours?',opts:['Iran south-west, China north-east',{t:'China to the east, India north-east',m:'loc-chinaindia'},{t:'Afghanistan east, Iran to the west',m:'loc-afghaneast'}],a:0,why:'Iran is to the south-west and China is to the north-east. India is to the east.'},
    {c:'loc-neighbours',q:'North is at the top of a map. A town is drawn to the left of a lake. Where is the town?',opts:[{t:'To the east of the lake',m:'loc-eastleft'},'To the west of the lake','To the south of the lake'],a:1,why:'With north at the top, west is on the left and east is on the right.'}
  ],
  recall:[
    {c:'june3-day',q:'On which day does Pakistan celebrate its independence?',opts:['14 August',{t:'15 August',m:'june3-15'},'3 June'],a:0,why:'Pakistan celebrates its independence on 14 August. India keeps 15 August.',hint:'Think of the calendar strip at the end of World 2.'},
    {c:'lahore-resolution',q:'Where was the big 1940 meeting in a park?',opts:['Lahore',{t:'Karachi',m:'lahore-karachi'},'Dhaka'],a:0,why:'The 1940 meeting was in Minto Park, in Lahore.',hint:'Think of the park where Master Barkat’s grandfather went by train.'},
    {c:'name-pakistan',q:'Who made up the name Pakistan in 1933?',opts:['Rahmat Ali, a student',{t:'Allama Iqbal, the poet',m:'name-iqbalnamed'},'A writer for a newspaper'],a:0,why:'Rahmat Ali, a student, made up the name in 1933. Iqbal had the idea of a homeland in 1930.',hint:'Think of the Letter Blocks: P, A, K, S and TAN.'}
  ],
  gadget:{id:'compass-rose',name:'Compass Rose',line:'A brass compass rose. N points to the mountains, S to the sea. Mithu points to snacks.'},
  next:{beats:[
    {who:'sherbaz',radio:true,face:'happy',say:'Gul! The road north is open and the peaks are white with snow. Bring warm jackets, and bring your detectives.'},
    {who:'danyal',face:'cheer',say:'Mountains! Is there a snack stall at the top?'},
    {who:'zoya',face:'smug',holds:{zoya:'riddle'},say:'Six cards still have no place. Suspect three has binoculars, and we are going to his mountains.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Chalo. On Monday we take the long road north to Hunza.'}
  ],to:'w3-land',teaser:'Mountains, Plateaux and Deserts'}
});
})();
