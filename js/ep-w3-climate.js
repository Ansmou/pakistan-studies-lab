/* World 3 "Peaks, Rivers and People", chapter 4 (room 3.4): Hot Plains, Cold Peaks. Two ideas: the higher you climb, the colder (about 6.5 C per 1,000 m, a rounded rule), and Pakistan's four kinds of climate.
   Canvas toy "Thermometer": a side-on HEIGHT picture (labelled "not a map"), a climber, a big thermometer. Pretend start: 30 C at 0 m. Toy temperatures: 30 / 23.5 / 17 / 10.5 / 4 C at 0 / 1,000 / 2,000 / 3,000 / 4,000 m.
   Sums: 30 - 17 = 13 (worked), 30 - 4 = 26 (fade), 17 - 4 = 13 (Brain-buster). Case clue 4: Sherbaz on the radio asks "Did my post... I mean, did ANY post arrive?". Card 4 is pinned at the top, on the highland card. */
(function(){
PL.word({id:'climate',w:'climate',say:'KLY-mut',room:'3.4',mean:'The usual weather of a place over many years.',ex:'The climate of the Thar desert is hot and dry, even if one day brings a little rain.',root:'From Greek klima, a slope or lean. Long ago it meant how far a place lies toward the north, which changes how warm it is.',ur:'آب و ہوا',formal:'Climate is the average pattern of weather in a place over a long time, usually thirty years or more.'});

NEXT.concept({id:'clim-height',name:'Higher means colder',world:'w3',room:'3.4',
  sum:'The higher you go, the colder the air. A rounded rule is about 6.5 °C colder for every 1,000 m you climb, though real days vary. Thin air holds less warmth, so mountain tops are cold even though they are a little nearer the sun.',
  dinner:'Why is the top of a mountain colder than the plain below? How much colder is it for every 1,000 m?',
  home:'Next time you climb a hill or go up a tall building, notice the air. Is it cooler or warmer than at the bottom?'});
NEXT.concept({id:'clim-zones',name:'Four kinds of climate',world:'w3',room:'3.4',
  sum:'Climate is the usual weather of a place over many years. Pakistan has four main kinds: highland (the cold northern mountains), arid (very dry deserts and Balochistan), semi-arid lowland (the hot plains with some rain) and humid coastal (damp air by the sea, as in Karachi). Height, distance from the sea and how far north a place is all change its temperature.',
  dinner:'Name two of the four kinds of climate. What is the difference between weather and climate?',
  home:'Write down the weather today. Then ask someone what the weather is usually like in this month. Which one is climate?'});

NEXT.misc({id:'clim-closersun',c:'clim-height',kid:'Mountain tops are a little nearer the sun, but they are colder. Thin air holds less warmth.',parent:'The sun feels strong on a mountain, so children think higher means hotter.',talk:'Ask: if nearer the sun meant hotter, why is there snow on a mountain top?'});
NEXT.misc({id:'clim-weather',c:'clim-zones',kid:'Weather is what the sky is doing today. Climate is the usual weather over many years.',parent:'A child may use the two words as if they mean the same.',talk:'Ask: if it rains in the desert tomorrow, does the desert have a wet climate? Why not?'});
NEXT.misc({id:'clim-onezone',c:'clim-zones',kid:'Pakistan has four main kinds of climate, from the cold mountains to the hot desert and the damp coast.',parent:'A child may think a whole country has one climate.',talk:'Ask: which two places in the story had very different weather on the same day?'});
NEXT.misc({id:'clim-seahot',c:'clim-zones',kid:'Places by the sea are often milder than a desert far from the sea, because breezes from the sea cool the air.',parent:'Beach holidays are hot, so children think the coast is always the hottest.',talk:'Ask: what can a sea breeze do on a hot day?'});
NEXT.misc({id:'clim-add',c:'clim-height',kid:'To find how much colder, take one temperature away from the other. Do not add them.',parent:'A child may add the two numbers instead of finding the difference.',talk:'Ask: 30 and 17. Which number is bigger? How far apart are they?'});
NEXT.misc({id:'clim-readonly',c:'clim-height',kid:'The thermometer shows how hot it is, not how much colder. Take the two readings away from each other for the difference.',parent:'A child may give one reading when the question asks for the gap between two.',talk:'Ask: is the answer one of the readings on the thermometer, or the gap between them?'});

NEXT.episode({
  id:'w3-climate',title:'Hot Plains, Cold Peaks',world:'w3',room:'3.4',age:'10+',
  scene:'desert',concepts:['clim-height','clim-zones'],words:['climate'],
  hook:[
    {who:'narrator',say:'In the shade of the village well, Bibi Gul hangs her little thermometer, a small tube that shows how hot or cold the air is. Everyone wears a sun hat.'},
    {who:'gul',face:'worry',holds:{gul:'lantern'},say:'The red line is nearly at the top. Very hot. And no, I do not know why I brought my lantern.'},
    {who:'danyal',face:'wow',say:'Splash! I poured water over my hat. Ahh. Oh no, it is already dry again.'},
    {who:'sherbaz',radio:true,face:'happy',say:'Gul, are you there? Good. One question. Did my post... I mean, did ANY post arrive at Lantern House?'},
    {who:'zoya',face:'smug',say:'Suspicious.'},
    {who:'mithu',face:'worry',say:'Mithu has no stamps!'},
    {who:'gul',face:'think',say:'Card four shows a snowy pass, a stone hut and a yak. A yak is a shaggy mountain animal with long hair.'},
    {who:'danyal',face:'think',say:'But WHY is it boiling here and freezing up there, on the same day?'}
  ],
  predict:{q:'If you climb a very high mountain, what happens to the air?',c:'clim-height',truth:'colder',opts:[
    {k:'colder',label:'It gets colder',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#e6f2fb"/><path d="M10 88 L50 24 L90 88 Z" fill="#8f9aa6"/><path d="M50 24 L38 44 L62 44 Z" fill="#ffffff"/><path d="M72 18 V40 M62 24 L82 34 M82 24 L62 34" stroke="#2f7fb8" stroke-width="4" stroke-linecap="round"/></svg>'},
    {k:'hotter',label:'It gets hotter, nearer the sun',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff0cc"/><path d="M10 88 L50 34 L90 88 Z" fill="#a8803f"/><circle cx="74" cy="22" r="12" fill="#f2b63c"/><path d="M74 4 V0 M92 22 H98 M56 22 H50" stroke="#f2b63c" stroke-width="4" stroke-linecap="round"/></svg>',m:'clim-closersun'},
    {k:'same',label:'It stays just the same',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M10 88 L50 30 L90 88 Z" fill="#9aa6b2"/><path d="M26 22 H74 M26 34 H74" stroke="#17395c" stroke-width="6" stroke-linecap="round"/></svg>'}]},
  toyTip:'Choose a height with the + and −. Press Climb and watch the thermometer. Turn on "Show climates" to see four kinds of climate on the slope.',
  toy:function(api){
    var S=api.state,TEMP=[30,23.5,17,10.5,4];
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function hx(h){return 140+h/4000*220;}
    function hy(h){return 290-h/4000*220;}
    function temp(h){return 30-6.5*h/1000;}
    function fmt(t){return String(Math.round(t*10)/10);}
    function comma(h){return h>=1000?Math.floor(h/1000)+','+('000'+Math.round(h%1000)).slice(-3):String(Math.round(h));}
    function reset(){S.h=0;S.run=false;S.rt=0;S.from=0;S.to=0;S.dur=1;S.arrived=false;}
    S.t=0;S.tgt=2000;S.cl=false;S.ca=0;S.started=false;reset();
    api.stepper('Climb to (x 1,000 m)',0,4,2,function(v){S.tgt=v*1000;snd('tap');});
    api.button('Climb ▶',function(){
      if(S.run)return;
      S.from=S.h;S.to=S.tgt;S.dur=Math.max(.5,Math.abs(S.to-S.from)/4000*3);S.rt=0;S.run=true;S.started=true;snd('whoosh');
    },'go big');
    api.toggle('Show climates',function(on){S.cl=on;});
    api.button('Start again',function(){reset();});
    api.onTick(function(dt){
      var e,h;
      S.t+=dt;
      S.ca+=((S.cl?1:0)-S.ca)*Math.min(1,dt*6);
      if(S.run){
        S.rt+=dt;e=Math.min(1,S.rt/S.dur);e=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;
        S.h=S.from+(S.to-S.from)*e;
        if(S.rt>=S.dur){
          S.run=false;S.h=S.to;S.arrived=true;h=S.to;
          snd(h>=3000?'wind':'ding');
          api.ran({h:h,t:temp(h)});
          api.say('At '+comma(h)+' m the thermometer says '+fmt(temp(h))+' °C.'+(h>=4000?' Snow on the ground!':''),'gul');
        }
      }
    });
    function card(x,y,w,nm,fill,line){
      rr2(x,y,w,28,8);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=2;ctx.stroke();
      txt(nm,x+w/2,y+20,17,'#17395c','center','800');
    }
    api.onDraw(function(){
      var i,h,T,x,y,g,ty,ax,fy,al,sx;
      skyBg();
      txt('Pretend numbers: a hot day on the plain',8,22,17,'#6b5a3a','left','800');
      circ(36,62,15,'#f6c445','#e0a21c',3);
      /* ground and slope */
      g=ctx.createLinearGradient(0,70,0,290);g.addColorStop(0,'#7d8794');g.addColorStop(1,'#9c7338');
      ctx.beginPath();ctx.moveTo(0,340);ctx.lineTo(0,290);ctx.lineTo(140,290);ctx.lineTo(360,70);ctx.lineTo(412,70);ctx.lineTo(412,340);ctx.closePath();
      ctx.fillStyle=g;ctx.fill();
      line2(0,290,140,290,'#6b4a1f',4);line2(140,290,360,70,'#6b4a1f',4);line2(360,70,412,70,'#6b4a1f',4);
      /* snow at the top */
      if(S.h>=3500){
        ctx.lineCap='round';
        line2(hx(3300),hy(3300),360,70,'#ffffff',9);line2(360,70,412,70,'#ffffff',9);
        for(i=0;i<7;i++){x=290+((i*47+S.t*14)%120);y=20+((i*29+S.t*34)%90);circ(x,y,3,'#ffffff','#9cc4e4',1);}
      }
      /* height marks and labels */
      for(i=1;i<=4;i++){
        h=i*1000;circ(hx(h),hy(h),5,'#fff6dc','#6b4a1f',2);
        txt(comma(h)+' m',hx(h)+(i===4?-12:4),hy(h)+28,17,'#ffffff','left','800');
      }
      txt('Plain, 0 m',8,316,17,'#ffffff','left','800');
      txt('A height picture, not a map',404,334,17,'#ffffff','right','800');
      /* climate cards */
      if(S.ca>.02){
        ctx.globalAlpha=Math.min(1,S.ca);
        card(236,34,104,'Highland','#e3f0fb','#6aa7d6');
        card(4,182,64,'Arid','#fbe6bd','#d9a24a');
        card(4,216,158,'Semi-arid lowland','#f3e8a8','#c9b247');
        card(4,252,124,'Humid coastal','#cdeedd','#5fb58a');
        ctx.globalAlpha=1;
      }
      /* target flag */
      if(!S.run&&S.tgt!==S.h){
        fy=hy(S.tgt);ax=hx(S.tgt);
        line2(ax,fy,ax,fy-26,'#6b4a1f',3);
        ctx.beginPath();ctx.moveTo(ax,fy-26);ctx.lineTo(ax+16,fy-19);ctx.lineTo(ax,fy-12);ctx.closePath();ctx.fillStyle='#e2574c';ctx.fill();
      }
      /* the climber */
      person(hx(S.h),hy(S.h),'#e2574c',.8);
      /* card 4 pinned at the top */
      if(S.arrived&&S.h>=4000){
        rr2(256,64,84,26,6);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=2;ctx.stroke();
        circ(264,70,4,'#e2574c');
        txt('Card 4',298,83,17,'#17395c','center','800');
      }
      if(!S.started){
        al=.5+.5*Math.sin(S.t*3);
        ctx.globalAlpha=.55+.45*al;txt('Press the big button',60,108,19,'#c25b00','left','800');ctx.globalAlpha=1;
      }
      /* the thermometer */
      T=temp(S.h);
      txt(comma(S.h)+' m',465,34,19,'#17395c','center','800');
      rr2(456,48,18,226,9);ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=3;ctx.stroke();
      circ(465,286,16,'#e2574c','#17395c',3);
      ty=270-T/30*220;
      rr2(461,ty,8,282-ty,4);ctx.fillStyle='#e2574c';ctx.fill();
      for(i=0;i<4;i++){y=270-i*10/30*220;line2(448,y,456,y,'#17395c',2);txt(String(i*10),444,y+6,17,'#17395c','right','800');}
      txt(fmt(T)+' °C',465,326,24,'#17395c','center','800');
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='colder'?'You said it gets colder. Yes! Watch the thermometer: the higher the climber goes, the lower the red line falls.':(E.pred==='hotter'?'You said hotter, nearer the sun. Look again: mountain tops are a little nearer the sun, but thin air holds less warmth, so it is colder.':'You said it stays just the same. Look again: the red line fell at every step up the slope.');}},
    {who:'gul',face:'think',say:'The rule is about 6.5 °C colder for every 1,000 m you climb. It is a rounded rule, and real days vary. In the toy, the plain starts at a pretend hot day.'},
    {who:'zoya',face:'think',say:'Height above the sea is called altitude. Higher up, the air is thin, and thin air holds less warmth. Even the sunshine cannot warm it much.'},
    {who:'narrator',say:'Zoya pins card four on Master Barkat’s painted map, up in the cold north: a snowy pass, a stone hut and a yak.'},
    {who:'gul',face:'happy',say:'So Sherbaz is not joking about his three jackets. Weather is what the sky is doing today. {{climate}} is the usual weather over many years.'},
    {who:'zoya',face:'smug',say:'Pakistan has four main kinds of climate. Press Show climates in the toy. At the top is the highland: the cold northern mountains.'},
    {who:'gul',face:'happy',say:'Arid means very dry. Deserts and Balochistan (also spelt Baluchistan) are arid. Semi-arid lowland is the hot plains, with some rain.'},
    {who:'zoya',face:'think',say:'And humid coastal is by the sea, where the air is damp and milder, as in Karachi. Humid means damp.'},
    {who:'gul',face:'happy',say:'Three big things change a place’s temperature: its height, its distance from the sea, and how far north it is.'},
    {who:'danyal',face:'cheer',say:'So my melted lolly and Sherbaz’s three jackets are both correct. Nobody tell my lolly.'},
    {who:'gul',face:'cheer',say:'So: the higher up you go, the colder it gets, so the mountains are cold while the plains are hot.'}
  ],
  why:[
    {q:'But WHY is it colder higher up?',a:'The air gets thin, and thin air holds less warmth. The top of a mountain is nearer the sun, but that does not make it hotter.'},
    {q:'But WHY is Karachi often milder than the desert?',a:'Breezes from the sea cool it, so a place by the sea is often milder than a desert far from the sea.'},
    {q:'But WHY two words, weather and climate?',a:'Weather is what the sky is doing today. Climate is the usual pattern of weather over many years.'}
  ],
  worked:{intro:'Let us find the difference the way Danyal counts samosas: tens first.',q:'How much colder is it at 2,000 m than on the plain?',
    steps:['On the plain: 30 °C','At 2,000 m: 17 °C','30 − 10 = 20, then 20 − 7 = 13','13 °C colder'],a:'13 °C colder'},
  fade:[
    {q:'Now you help. How much colder is it at 4,000 m than on the plain?',
      steps:['On the plain: 30 °C','At 4,000 m: 4 °C','30 − 4 = 26','26 °C colder'],blank:2,
      ask:{type:'num',c:'clim-height',q:'Take 4 away from 30. How many degrees colder is it?',a:26,unit:'°C',min:0,max:40,step:1,wrong:{34:'clim-add',4:'clim-readonly'},hint:'Difference: take the smaller number away from the bigger one.',why:'30 − 4 = 26. It is 26 °C colder at 4,000 m than on the plain.'}},
    {q:'On your own. At 1,000 m the thermometer says 23.5 °C, and at 3,000 m it says 10.5 °C. How much colder is it at 3,000 m?',
      ask:{type:'num',c:'clim-height',q:'Take 10.5 away from 23.5. How many degrees colder is it?',a:13,unit:'°C',min:0,max:40,step:1,wrong:{34:'clim-add'},hint:'The halves match, so 23.5 − 10.5 works like 23 − 10.',why:'23.5 − 10.5 = 13. It is 13 °C colder at 3,000 m than at 1,000 m.'}}
  ],
  turn:[
    {type:'teach',c:'clim-height',q:'Mithu squawks: "Mountain tops are nearer the sun. So is it hotter up there?" What do you tell him?',opts:[{t:'Yes, nearer the sun is hotter',m:'clim-closersun'},'No, the higher, the colder',{t:'No, it stays the same up there'}],a:1,why:'Higher up, the thin air holds less warmth, so mountain tops are colder.',hint:'Read the thermometer at each height.'},
    {type:'fill',c:'clim-zones',uses:['climate'],q:'The usual weather of a place over many years is its ___.',bank:['climate',{t:'weather today',m:'clim-weather'},'altitude'],a:'climate',why:'Climate is the usual weather of a place over many years. Weather is only today’s sky.',hint:'One of these words means today only. The other means many years.'},
    {c:'clim-zones',q:'Does all of Pakistan have the same climate?',opts:['No, it has four main kinds',{t:'Yes, one climate for the whole country',m:'clim-onezone'},'Only in summer'],a:0,why:'Pakistan has highland, arid, semi-arid lowland and humid coastal climates.',hint:'Press Show climates in the toy and count the cards.'},
    {c:'clim-zones',q:'Why is Karachi often milder than the Thar desert?',opts:['Sea breezes cool it',{t:'Places by the sea are the hottest',m:'clim-seahot'},'It is high up'],a:0,why:'Breezes from the sea cool Karachi, so it is often milder than a desert far from the sea.',hint:'Think of Karachi’s damp coastal climate.'},
    {type:'num',c:'clim-height',hard:true,q:'In the toy, from 2,000 m (17 °C) up to 4,000 m (4 °C), how many degrees colder?',a:13,unit:'°C',min:0,max:40,step:1,wrong:{21:'clim-add',4:'clim-readonly'},why:'17 − 4 = 13. It is 13 °C colder at 4,000 m than at 2,000 m.',hint:'Difference: take the smaller number away from the bigger one.'},
    {c:'clim-height',transfer:true,q:'On a sunny day you ride a cable car up a high hill. What should you pack?',opts:['A warm jumper',{t:'Nothing: it gets hotter near the sun',m:'clim-closersun'},'Swimming goggles'],a:0,why:'Higher up it is colder, even on a sunny day, so a warm jumper is a good idea.',hint:'Read the thermometer at each height.'}
  ],
  more:[
    {type:'num',c:'clim-height',q:'At the foot of a mountain it is 20 °C. You climb 2,000 m. Using the rounded rule, how warm is it up there?',a:7,unit:'°C',min:-20,max:40,step:1,why:'2,000 m means 6.5 + 6.5 = 13 °C colder. 20 − 13 = 7 °C.'},
    {c:'clim-height',q:'One hut is at 1,000 m and another is at 3,000 m on the same mountain. Which is usually colder?',opts:[{t:'The lower one, as it is farther from the sun',m:'clim-closersun'},'The higher one, as its air is much thinner','Neither one, as both always feel the same'],a:1,why:'The higher you go, the thinner and colder the air.'},
    {c:'clim-zones',q:'It rains hard in a town today. Does that tell you what its climate is?',opts:['No, climate takes many years',{t:'Yes, today shows the climate',m:'clim-weather'},{t:'Yes, and all Pakistan has it',m:'clim-onezone'}],a:0,why:'Today’s rain is weather. Climate is the usual weather over many years.'},
    {c:'clim-zones',q:'A family moves from a desert far inland to a town by the sea. What will they likely find?',opts:[{t:'Even hotter days, as the sea is hot',m:'clim-seahot'},{t:'Just the same climate as they had before',m:'clim-onezone'},'Milder, damper air near the water'],a:2,why:'Breezes from the sea cool a coast, so it is often milder and damper than an inland desert.'}
  ],
  recall:[
    {c:'river-journey',q:'Which way does the Indus flow?',opts:['South to the sea',{t:'North into the mountains',m:'river-uphill'},'East to India'],a:0,why:'The Indus starts in the mountains and flows south to the Arabian Sea. Rivers run downhill.',hint:'Think of the drop in the River Map.'},
    {c:'river-tributaries',q:'Do other rivers join the Indus?',opts:['Yes, several',{t:'No, never',m:'river-alone'},'Only one, the sea'],a:0,why:'The Kabul, Jhelum, Chenab, Ravi and Sutlej all join it, some by way of the Panjnad.',hint:'Think of the counter in the River Map.'},
    {c:'relief-north',q:'Where are Pakistan’s biggest mountains?',opts:['In the north',{t:'In the far south',m:'relief-southhigh'},'By the sea'],a:0,why:'The huge ranges, such as the Karakoram, Himalaya and Hindu Kush, are in the north.',hint:'Think of where Sherbaz lives.'}
  ],
  gadget:{id:'thermometer',name:'Thermometer',line:'A pocket thermometer. In the desert it said HOT. Danyal’s ice lolly agreed.'},
  next:{beats:[
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Four cards placed. Card five shows a white city below green hills, with wide straight roads.'},
    {who:'danyal',face:'wow',say:'Wide roads mean a big city. A big city means big bakeries.'},
    {who:'zoya',face:'smug',say:'Easy. It is a capital city. I only need to check which one.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! Capital letters! A, B, C!'},
    {who:'gul',face:'happy',say:'Not that kind, Mithu. Tomorrow we read the big board at Qandeelpur Junction.'}
  ],teaser:'Provinces and Capitals',to:'w3-cities'}
});
})();
