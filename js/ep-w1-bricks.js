/* World 1 "Bricks and Gardens", chapter 1: The City of Neat Bricks (w1-bricks). Canvas toy: the pretend town in the rain. */
(function(){
PL.word({id:'civilisation',w:'civilisation',say:'siv-il-eye-ZAY-shun',room:'1.1',mean:'A big, organised way of living together, with planned cities and shared skills.',ex:'The Indus civilisation built cities with straight streets and drains.',root:'From a Latin word for a citizen: a person who lives in a city.',ur:'تہذیب',formal:'A civilisation is a large, organised society, usually with cities, trade and shared ways of working.'});
PL.word({id:'archaeologist',w:'archaeologist',say:'ar-kee-OL-uh-jist',room:'1.1',mean:'A person who digs up and studies things that people left long ago.',ex:'The archaeologist brushed the dust off an old brick.',root:'From Greek words meaning "ancient things" and "study".',ur:'ماہرِ آثارِ قدیمہ',formal:'An archaeologist studies the human past by finding and examining objects and places.'});

NEXT.concept({id:'indus-planned',name:'Planned cities',world:'w1',room:'1.1',sum:'The Indus cities were carefully planned: straight streets in a grid, same-size baked bricks and covered drains.',dinner:'Why would a city plan its streets and drains before building?',home:'Look for a drain cover on your street. Where do you think the water goes?'});
NEXT.concept({id:'indus-river',name:'The Indus river cities',world:'w1',room:'1.1',sum:'The Indus civilisation lived by the Indus river more than 4,000 years ago. Mohenjo-daro is in Sindh and Harappa is in Punjab.',dinner:'Which river did the Indus people live beside, and why build a city next to a river?',home:'Find the Indus river on a map of Pakistan, then find Sindh and Punjab.'});

NEXT.misc({id:'indus-messy',c:'indus-planned',kid:'Lots of people think towns long ago were messy and nobody planned them. The Indus cities had straight streets and drains, so somebody planned them.',parent:'Children often assume people in the distant past could not plan or organise.',talk:'Ask: what would you need to plan before building a whole street?'});
NEXT.misc({id:'indus-drainsnew',c:'indus-planned',kid:'Lots of people think drains are a modern idea. The Indus cities had covered drains more than 4,000 years ago.',parent:'Children often think everyday systems like drains were invented recently.',talk:'Ask: where does the water from our kitchen sink go?'});
NEXT.misc({id:'indus-bighouse',c:'indus-planned',kid:'Lots of people think bigger houses keep a town dry. Rain has to go somewhere, and drains are what carry it away.',parent:'Children often reach for size or strength as the answer to a water problem.',talk:'Ask: if rain falls on a big roof, where does the water go next?'});
NEXT.misc({id:'indus-wall',c:'indus-planned',kid:'Lots of people think a tall wall keeps rain out. A wall can stop people, but rain falls from above. Drains are what carry water away.',parent:'Children often think of walls as protection from every kind of danger.',talk:'Ask: can a wall stop rain that falls from the sky?'});
NEXT.misc({id:'indus-dino',c:'indus-river',kid:'Lots of people think archaeologists dig up dinosaurs. Archaeologists dig up things that people left, like bricks, pots and beads.',parent:'Children often mix up archaeologists with scientists who study dinosaur bones.',talk:'Ask: did people ever live at the same time as dinosaurs?'});
NEXT.misc({id:'indus-mughal',c:'indus-river',kid:'Lots of people think the Indus cities are only a few hundred years old, from Mughal times. They are more than 4,000 years old, far older.',parent:'Children often squash all "long ago" into one short stretch of time.',talk:'Ask: which is older, a house from 300 years ago or a city from 4,000 years ago?'});
NEXT.misc({id:'indus-egypt',c:'indus-river',kid:'Lots of people mix up Mohenjo-daro with Egypt, because both have very old ruins. Mohenjo-daro is in Sindh, in today\'s Pakistan.',parent:'Children often link "ancient ruins" with Egypt, the best-known ancient place.',talk:'Ask: can you find Sindh on a map of Pakistan?'});
NEXT.misc({id:'indus-mountains',c:'indus-river',kid:'Lots of people think old cities stood high in the mountains. The Indus cities stood on flat land beside the Indus river.',parent:'Children often picture old cities as forts on high hills.',talk:'Ask: why might people build a city beside a big river?'});

NEXT.episode({
  id:'w1-bricks',title:'The City of Neat Bricks',world:'w1',room:'1.1',age:'8+',scene:'lanternHouse',guest:'areeba',
  serial:'The Case of the Unicorn Seal',opener:'The unicorn seal has vanished! Six clues from six times long ago. Can you find it?',
  concepts:['indus-planned','indus-river'],words:['civilisation','archaeologist'],
  hook:[
    {who:'narrator',say:'Early morning at Lantern House. It is already hot and dry. Bibi Gul stares at her own label: UNICORN SEAL (CLAY COPY). DO NOT TOUCH. The glass case under it is empty.'},
    {who:'areeba',face:'worry',holds:{areeba:'brush'},say:'Good morning! I am Dr Areeba. I dig where very old cities lie buried, and I came to borrow your seal for my talk today. But the case is empty!'},
    {who:'narrator',say:'Dr Areeba phones the school. Her talk moves to next Saturday. That gives the detectives one whole week to find the seal.'},
    {who:'zoya',face:'smug',holds:{zoya:'riddle'},say:'Let me check that. Brick dust on the case, and one small hooked scrape on the lid. Suspect: small. Has a hook?'},
    {who:'mithu',face:'smug',say:'Mithu knows! 1979!'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Not 1979, Mithu. The real seal is much older. More than 4,000 years. I will write a new label: THE PARAKEET IS NOT A DETECTIVE.'},
    {who:'areeba',face:'happy',say:'A detective must know her seal. Come to Mohenjo-daro with me. I dig there this week.'},
    {who:'narrator',scene:'ruins',say:'Mohenjo-daro, in Sindh. Walls of baked brick, brick hardened in a fire, stand in the gold light. The main streets run straight, and narrow drains, which carry used water away, lie under brick lids.'},
    {who:'danyal',face:'think',say:'Why would people so long ago build straight streets and covered drains?'}
  ],
  predict:{q:'Rain pours on two pretend towns. Which stays dry?',c:'indus-planned',truth:'grid',opts:[
    {k:'grid',label:'Straight streets and drains',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="8" fill="#f3e4bb"/><rect x="16" y="16" width="28" height="28" rx="3" fill="#c4673a"/><rect x="56" y="16" width="28" height="28" rx="3" fill="#c4673a"/><rect x="16" y="56" width="28" height="28" rx="3" fill="#c4673a"/><rect x="56" y="56" width="28" height="28" rx="3" fill="#c4673a"/><rect x="10" y="47" width="80" height="6" fill="#d8bf8a"/><rect x="47" y="10" width="6" height="80" fill="#2f86d6"/></svg>'},
    {k:'big',label:'The one with the biggest houses',icon:'<svg viewBox="0 0 100 100"><rect x="12" y="42" width="76" height="46" fill="#c4673a"/><polygon points="6,44 50,12 94,44" fill="#8a4a2a"/><rect x="42" y="60" width="16" height="28" fill="#f3e4bb"/><rect x="20" y="52" width="14" height="12" fill="#f3e4bb"/><rect x="66" y="52" width="14" height="12" fill="#f3e4bb"/></svg>',m:'indus-bighouse'},
    {k:'wall',label:'The one with a tall wall round it',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="18" width="84" height="66" fill="#b9805a"/><path d="M8 40 H92 M8 62 H92 M30 18 V40 M60 18 V40 M18 40 V62 M48 40 V62 M78 40 V62 M30 62 V84 M60 62 V84" stroke="#7a4a2a" stroke-width="3" fill="none"/></svg>',m:'indus-wall'}]},
  toyTip:'Switch the street grid and the drains on or off, then press Pour rain. Count the blue houses each time.',
  toy:function(api){
    var S=api.state;
    var HW=60,HH=36;
    var GX=[90,206,322,438],GY=[72,140,208];
    var HG=[],r,c;
    var HT=[{x:82,y:68,a:-.2},{x:222,y:80,a:.15},{x:312,y:62,a:-.12},{x:450,y:82,a:.22},
      {x:102,y:148,a:.2},{x:192,y:130,a:-.25},{x:336,y:152,a:.1},{x:424,y:134,a:-.16},
      {x:80,y:202,a:-.1},{x:220,y:218,a:.22},{x:308,y:198,a:-.2},{x:450,y:216,a:.12}];
    for(r=0;r<3;r++)for(c=0;c<4;c++)HG.push({x:GX[c],y:GY[r],a:0});
    /* which houses flood, by "grid, drains" (0 = off, 1 = on): the numbers the story quotes */
    var FL={'00':[4,5,6,8,9,10,11],'01':[5,6,9,10],'10':[6,8,9,10,11],'11':[]};
    var LX=[148,264,380],BLK=[118,160,100];
    function vlane(i,tw){var p=[],y;for(y=44;y<=262;y+=6)p.push([tw?LX[i]+15*Math.sin((y-44)/24+i*1.7):LX[i],y]);return p;}
    function hlane(y0,tw){var p=[],x;for(x=30;x<=490;x+=6)p.push([x,tw?y0+8*Math.sin(x/28+y0):y0]);return p;}
    var VT=[0,1,2].map(function(i){return vlane(i,true);}),VS=[0,1,2].map(function(i){return vlane(i,false);});
    var TH=[106,174,244].map(function(y){return hlane(y,true);}),SH=[106,174,244].map(function(y){return hlane(y,false);});
    function poly(pts,col,w,cut){var on=false,j,p;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
      for(j=0;j<pts.length;j++){p=pts[j];if(cut&&p[1]>cut)break;if(on)ctx.lineTo(p[0],p[1]);else{ctx.moveTo(p[0],p[1]);on=true;}}ctx.stroke();}
    function net(tw,col,wv,wh){(tw?VT:VS).forEach(function(p){poly(p,col,wv);});(tw?TH:SH).forEach(function(p){poly(p,col,wh);});}
    function drains(tw){(tw?VT:VS).forEach(function(p){
      poly(p,'#7a4a2a',9);ctx.setLineDash([5,5]);poly(p,'rgba(255,228,180,.7)',3);ctx.setLineDash([]);circ(p[p.length-1][0],262,6,'#5a3418');});}
    function house(h,flooded){
      var col=flooded?'#4a93d1':'#c4673a',j,x,yy;
      ctx.save();ctx.translate(h.x,h.y);ctx.rotate(h.a);
      if(flooded){ctx.fillStyle='rgba(74,147,209,.45)';ctx.beginPath();ctx.ellipse(0,2,HW/2+10,HH/2+8,0,0,7);ctx.fill();}
      ctx.fillStyle='rgba(60,40,20,.2)';rr2(-HW/2+3,-HH/2+4,HW,HH,5);ctx.fill();
      ctx.fillStyle=col;rr2(-HW/2,-HH/2,HW,HH,5);ctx.fill();
      ctx.strokeStyle=shade2(col,-45);ctx.lineWidth=2;ctx.stroke();
      if(flooded){
        for(j=0;j<2;j++){ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2.5;ctx.beginPath();
          for(x=-22;x<=22;x+=4){yy=-5+j*12+3*Math.sin(x/4+S.clock*4);if(x===-22)ctx.moveTo(x,yy);else ctx.lineTo(x,yy);}ctx.stroke();}
      }else{
        line2(-HW/2+2,-HH/6,HW/2-2,-HH/6,shade2(col,-35),1.5);line2(-HW/2+2,HH/6,HW/2-2,HH/6,shade2(col,-35),1.5);
        line2(-8,-HH/2+2,-8,-HH/6,shade2(col,-35),1.5);line2(14,-HH/6,14,HH/6,shade2(col,-35),1.5);line2(-14,HH/6,-14,HH/2-2,shade2(col,-35),1.5);
      }
      ctx.restore();
    }
    S.grid=false;S.drains=false;S.k=0;S.dr=0;S.phase=0;S.t=0;S.fl=[];S.n=0;S.clock=0;
    function clear(){S.phase=0;S.t=0;S.fl=[];S.n=0;}
    function pour(){
      S.fl=FL[(S.grid?'1':'0')+(S.drains?'1':'0')].slice();S.phase=1;S.t=0;S.n=0;
      if(window.SFX&&SFX.swish)SFX.swish();
    }
    api.toggle('Neat street grid',function(on){S.grid=on;clear();});
    api.toggle('Covered drains',function(on){S.drains=on;clear();});
    api.button('Pour rain ▶',pour,'go big');
    api.button('↺ Start again',clear);
    api.onTick(function(dt){
      S.clock+=dt;
      S.k+=clamp((S.grid?1:0)-S.k,-dt*3,dt*3);
      S.dr+=clamp((S.drains?1:0)-S.dr,-dt*3,dt*3);
      if(S.phase===1){S.t+=dt;if(S.t>=3){S.phase=2;S.t=0;}}
      else if(S.phase===2){
        S.t+=dt;S.n=Math.min(S.fl.length,Math.ceil(S.t/1.6*S.fl.length));
        if(S.t>=2){
          S.phase=3;S.n=S.fl.length;
          api.ran({grid:S.grid,drains:S.drains,flooded:S.n,dry:12-S.n});
          if(window.SFX&&SFX.pop)SFX.pop();
          api.say(S.n===0?'<b>0 flooded.</b> All 12 houses are dry! The water ran straight down the drains to the river.':
            '<b>'+S.n+' flooded.</b> '+(S.grid?'The straight streets sent the water along, but it had nowhere to go.':(S.drains?'The drains helped, but they got stuck at the twisty bends.':'The twisty lanes trapped the water, and it crept into the houses.')),'gul');
        }
      }
    });
    api.onDraw(function(){
      var e=S.k*S.k*(3-2*S.k),i,q,rx,ry;
      ctx.fillStyle='#f3e4bb';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#5aa9d6';ctx.fillRect(0,262,520,78);
      ctx.fillStyle='#d8bf8a';ctx.fillRect(0,254,520,8);
      for(i=0;i<7;i++){rx=((i*83+S.clock*16)%560)-30;ry=282+(i%3)*18;line2(rx,ry,rx+28,ry,'rgba(255,255,255,.55)',3);}
      if(S.phase===0)circ(494,30,14,'#ffcf4a');
      /* lanes and streets (they fade into each other when the grid is switched) */
      if(e<.99){ctx.globalAlpha=1-e;net(true,'#e2c68a',17,13);ctx.globalAlpha=1;}
      if(e>.01){ctx.globalAlpha=e;net(false,'#e2c68a',22,16);ctx.globalAlpha=1;}
      var base=S.drains?.25:.8,wet=S.phase===0?0:(S.phase===1?base*S.t/3:base);
      if(wet>.01){ctx.globalAlpha=wet*(1-e);net(true,'#5b9fdc',15,11);ctx.globalAlpha=wet*e;net(false,'#5b9fdc',20,14);ctx.globalAlpha=1;}
      if(S.dr>.01){ctx.globalAlpha=S.dr*(1-e);drains(true);ctx.globalAlpha=S.dr*e;drains(false);ctx.globalAlpha=1;}
      /* water running in the drains */
      if(S.drains&&(S.phase>=2||(S.phase===1&&S.t>1.2))){
        ctx.globalAlpha=S.phase===1?clamp(S.t-1.2,0,1):1;
        for(i=0;i<3;i++){
          if(S.grid){
            ctx.setLineDash([9,9]);ctx.lineDashOffset=-S.clock*70;poly(VS[i],'#2f86d6',5);ctx.setLineDash([]);
            circ(LX[i],268,6+((S.clock*20+i*5)%16),null,'rgba(255,255,255,.8)',2);
          }else{
            ctx.setLineDash([9,9]);ctx.lineDashOffset=-S.clock*40;poly(VT[i],'#2f86d6',5,BLK[i]);ctx.setLineDash([]);
            q=VT[i][Math.round((BLK[i]-44)/6)];circ(q[0],q[1],8+3*Math.sin(S.clock*5),'rgba(47,134,214,.9)');
          }
        }
        ctx.globalAlpha=1;
      }
      /* houses slide between the twisty and the grid layout */
      for(i=0;i<12;i++){
        var a=HT[i],b=HG[i],k=S.fl.indexOf(i);
        house({x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e,a:a.a*(1-e)},S.phase>=2&&k>=0&&k<S.n);
      }
      /* rain */
      if(S.phase===1||(S.phase===2&&S.t<.6)){
        ctx.globalAlpha=S.phase===1?1:1-S.t/.6;
        ctx.fillStyle='rgba(60,80,110,.12)';ctx.fillRect(0,0,520,254);
        for(i=0;i<46;i++){rx=(i*47.3+S.clock*30)%540-10;ry=(i*83.7+S.clock*420)%340;line2(rx,ry,rx-5,ry+14,'rgba(70,120,190,.85)',2.5);}
        ctx.globalAlpha=1;
      }
      /* counters and labels */
      panel(8,6,290,36,'rgba(255,253,246,.92)');
      if(S.phase===0)txt('Pretend town: 12 houses',18,32,20,'#5a3a1c');
      else if(S.phase===1)txt('Rain is pouring...',18,32,21,'#2c5d8f');
      else{txt('Flooded: '+S.n,18,32,21,'#2f6fb0');txt('Dry: '+(12-S.n),170,32,21,'#2f7a3a');}
      txt((S.grid?'Straight streets':'Twisty lanes')+(S.drains?' + drains':', no drains'),16,328,19,'#0f3a5f');
      txt('Indus river',504,328,19,'#0f3a5f','right');
    });
  },
  reveal:[
    {who:'gul',face:'happy',scene:'ruins',say:function(E){return E.pred==='grid'?'You said straight streets and drains. Look at the toy: together, they kept all 12 houses dry!':(E.pred==='big'?'You said the biggest houses. A fair guess! But in the toy, big houses did not help. Straight streets and drains did.':'You said a tall wall. A fair guess! But a wall does not carry water away. Straight streets and drains did.');}},
    {who:'gul',face:'think',say:'The straight streets let the water run along. The covered drains carried it away to the river. Each one alone was not enough.'},
    {who:'areeba',face:'happy',holds:{areeba:'brush'},say:'Now something real. Hold still, Danyal, I am brushing dust off your hat. This drain cover is from Mohenjo-daro. Mohenjo-daro had covered drains more than 4,000 years ago.'},
    {who:'danyal',face:'wow',say:'They planned their drains. I cannot even plan my second samosa.'},
    {who:'areeba',face:'smug',say:'Their bricks were baked, and each had the same shape, so walls fitted together. Builders in different Indus cities used the same brick shape.'},
    {who:'areeba',face:'think',say:'These people lived beside the Indus river. Mohenjo-daro is in Sindh. Harappa, another big Indus city, is in Punjab. Mohenjo-daro even had a Great Bath, a brick pool about 12 metres long and 7 metres wide.'},
    {who:'gul',face:'happy',say:'A big, organised way of living, with planned cities, is a {{civilisation}}. People who dig up the past, like Dr Areeba, are {{archaeologist|archaeologists}}.'},
    {who:'gul',face:'cheer',say:'So now we can say it. Long ago, people by the Indus built neat cities with straight streets and drains.'}
  ],
  why:[
    {q:'But WHY straight streets?',a:'Water and people move easily along a straight street. A drain can run right beside it, all the way to the river.'},
    {q:'But WHY were all the bricks the same size?',a:'Same-size bricks fit together into strong walls. Builders in many places used the same plan, so it looks as if somebody organised it.'},
    {q:'Is an archaeologist a dinosaur digger?',a:'No. Archaeologists dig up things that PEOPLE left, like bricks, pots and beads. Dinosaurs lived millions of years before any people.'}
  ],
  turn:[
    {type:'teach',c:'indus-planned',q:'Mithu squawks: "Old towns were messy. Nobody planned anything!" What do you tell him?',opts:['Not so: old Indus cities were neatly planned',{t:'He is right: nobody planned old towns',m:'indus-messy'},{t:'Right, and drains were not invented yet',m:'indus-drainsnew'}],a:0,why:'The Indus cities had straight streets, same-size bricks and covered drains. Long ago, people did plan their towns.',hint:'Think about the toy\'s blue houses, and what Dr Areeba showed at the ruins.'},
    {type:'num',c:'indus-planned',q:'In the pretend town with no grid but with drains, how many of the 12 houses stayed dry?',a:8,unit:'houses',min:0,max:12,step:1,why:'With drains but no grid, 4 houses flooded. So 12 - 4 = 8 houses stayed dry.',hint:'Flooded was 4. How many are left of 12?'},
    {c:'indus-river',q:'Where is Mohenjo-daro?',opts:['Sindh, in Pakistan',{t:'Egypt, in Africa',m:'indus-egypt'},{t:'High in the mountains',m:'indus-mountains'}],a:0,why:'Mohenjo-daro is in Sindh, in today\'s Pakistan, on flat land beside the Indus river.',hint:'Dr Areeba named the province at the ruins.'},
    {type:'fill',c:'indus-river',q:'People who dig up the past are ___.',bank:['archaeologists',{t:'dinosaur hunters',m:'indus-dino'},'builders'],a:'archaeologists',why:'Archaeologists dig up things that people left, like bricks and pots. Dinosaurs lived long before people.',hint:'Dr Areeba digs up things that people left behind.',uses:['archaeologist']},
    {c:'indus-river',q:'How old are the Indus cities?',opts:['More than 4,000 years old',{t:'Only about 300 years old',m:'indus-mughal'},'Only about 50 years old'],a:0,why:'The big Indus cities are more than 4,000 years old, far older than Mughal times.',hint:'Think of the number Dr Areeba said at the drain cover.'},
    {c:'indus-planned',transfer:true,q:'A new street in your town floods every time it rains. What helps most?',opts:['Drains along the street',{t:'Bigger and taller houses',m:'indus-bighouse'},{t:'A tall wall round the street',m:'indus-wall'}],a:0,why:'Rain needs somewhere to go. Drains carry it away, just as the Indus builders planned.',hint:'Where did the rain water run away in the toy?'}
  ],
  more:[
    {c:'indus-planned',q:'You are planning a town the way the Indus builders did. Which plan copies them?',opts:[{t:'Each house built anywhere at all',m:'indus-messy'},{t:'Big, tall houses and no drains',m:'indus-bighouse'},'Straight streets with covered drains'],a:2,why:'The Indus cities had straight streets and covered drains. Somebody planned them with care.'},
    {c:'indus-planned',q:'A builder uses bricks that are all the same size and shape. Why is that helpful?',opts:['They fit together into strong walls',{t:'They make a wall that stops the rain',m:'indus-wall'},'They stop anyone needing a plan'],a:0,why:'Bricks of the same shape fit together well, so the walls are strong.'},
    {c:'indus-river',q:'Zoya puts a pin on the map at Harappa, a big Indus city. Which place is the pin in?',opts:[{t:'Egypt',m:'indus-egypt'},'Punjab','Sindh'],a:1,why:'Harappa is in Punjab. Mohenjo-daro, another big Indus city, is in Sindh.'},
    {c:'indus-river',q:'An archaeologist finds beads and pots at Harappa, an old Indus city. What can these help to show?',opts:[{t:'How dinosaurs once lived there',m:'indus-dino'},{t:'How people lived in Mughal times',m:'indus-mughal'},'How people lived long, long ago'],a:2,why:'People left these things. The Indus cities are more than 4,000 years old, far older than Mughal times.'}
  ],
  recall:[
    {c:'indus-planned',q:'A town floods in every rain. What did the Indus builders use to keep their streets dry?',opts:['Covered drains along the streets',{t:'Nothing, drains came much later',m:'indus-drainsnew'},{t:'One very tall wall round the town',m:'indus-wall'}],a:0,why:'The Indus builders planned covered drains along the streets to carry water away.',hint:'Think about the streets of Mohenjo-daro.'},
    {c:'indus-river',q:'Which river did the people of Mohenjo-daro live beside?',opts:['The Indus river',{t:'A mountain stream',m:'indus-mountains'},{t:'The Nile in Egypt',m:'indus-egypt'}],a:0,why:'The Indus cities stood on flat land beside the Indus river, more than 4,000 years ago.',hint:'The whole civilisation is named after it.'}
  ],
  gadget:{id:'brick-gauge',name:'Brick Gauge',line:'Checks if a brick is the right shape. Danyal tested a samosa. It failed.'},
  next:{beats:[
    {who:'areeba',face:'happy',scene:'ruins',say:'Tomorrow I will show you our finds tent. Every find has a label, and some of them still puzzle me.'},
    {who:'danyal',face:'wow',say:'Things that puzzle a real archaeologist? That goes in my Question Book.'},
    {who:'zoya',face:'smug',say:'And a seal like ours might be in there. A good detective checks everything.'}
  ],teaser:'Seals nobody can read'}
});
})();
