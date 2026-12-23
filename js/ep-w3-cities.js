/* World 3 "Peaks, Rivers and People", chapter 5 (room 3.5): Provinces and Capitals. Four provinces, each with a capital (Punjab Lahore, Sindh Karachi,
   Khyber Pakhtunkhwa Peshawar, Balochistan Quetta); Islamabad is the capital of the whole country, a planned city built from 1961 below the Margalla Hills;
   Karachi was the first capital (1947); Karachi and Lahore are megacities (more than 10 million people each). No map shapes, no outlines, nothing in the far north.
   Case clue 5: postmark under Zoya's lens "...ZA". Canvas toy "City Badge": five place cards (labelled "not a map"), tap or Flip all.
   Numbers the toy produces: 5 capitals found of 5, 4 provinces, 2 ribbons (Karachi and Lahore only), postcard 5 pinned on Islamabad. */
(function(){
PL.word({id:'capital-city',w:'capital city',say:'KAP-ih-tul SIT-ee',room:'3.5',mean:'The city where the government of a country, or of a province, works.',ex:'Lahore is the capital city of Punjab, and Islamabad is the capital city of the whole country.',root:'From the Latin word caput, which means head. A capital city is the head city.',ur:'دارالحکومت',formal:'A capital city is the city where the government of a country or a province has its main offices.'});

NEXT.concept({id:'admin-provinces',name:'Four provinces, four capitals',world:'w3',room:'3.5',
  sum:'Pakistan has four provinces: big parts of the country, each with its own government. Each has a capital city where that government works: Punjab (Lahore), Sindh (Karachi), Khyber Pakhtunkhwa (Peshawar) and Balochistan (Quetta, also spelt Baluchistan). A province is a part of one country, not a country of its own. Besides the provinces there are the Islamabad Capital Territory and the regions of Gilgit-Baltistan and Azad Jammu and Kashmir.',
  dinner:'Name the four provinces and the capital city of each. Is a province a country?',
  home:'Write the four province names on four cards and the four capital cities on four more. Mix them up and match them, then time yourself.'});
NEXT.concept({id:'admin-islamabad',name:'Islamabad, and the megacities',world:'w3',room:'3.5',
  sum:'Islamabad is the capital of the whole country: a new, planned city built from 1961 below the Margalla Hills. Karachi was the first capital, in 1947. Karachi and Lahore are megacities, cities with more than 10 million people each (2023 census).',
  dinner:'Which city is the capital of Pakistan today, and which was the first? What makes a city a megacity?',
  home:'Look up pictures of Islamabad, Karachi and Lahore. Which one has hills behind it, which one has a port, and which one has an old fort?'});

NEXT.misc({id:'admin-karachi',c:'admin-islamabad',kid:'Karachi was the first capital of Pakistan, in 1947. Today the capital of the whole country is Islamabad. Karachi is the capital of Sindh.',parent:'Karachi is the biggest and best-known city, so a child may think it is still the capital.',talk:'Ask: which city was the capital first, and which is the capital now?'});
NEXT.misc({id:'admin-lahore',c:'admin-islamabad',kid:'Lahore is the capital of the province of Punjab. It is not the capital of the whole country.',parent:'Lahore is famous and old, and a child may think a famous city must be the capital of the country.',talk:'Ask: a province has a capital and a country has a capital. Which one is Lahore?'});
NEXT.misc({id:'admin-swap',c:'admin-provinces',kid:'Each province has its own capital: Punjab (Lahore), Sindh (Karachi), Khyber Pakhtunkhwa (Peshawar), Balochistan (Quetta).',parent:'Four provinces and four city names are easy to mix up.',talk:'Ask: can you match each province to its capital without looking? Which one is hardest?'});
NEXT.misc({id:'admin-provincecountry',c:'admin-provinces',kid:'A province is a big part of one country, with its own government. Pakistan is one country with four provinces.',parent:'A province has its own government and name, so a child may think it is a country.',talk:'Ask: if you live in a province, which country do you live in?'});
NEXT.misc({id:'admin-capitalletter',c:'admin-islamabad',kid:'A capital letter is a big letter, like the A at the start of a name. A capital city is the city where a government works. Same word, two meanings.',parent:'Children first meet capital as a big letter, so they may use only that meaning.',talk:'Ask: which two meanings of capital do you know? Can you make a sentence for each?'});
NEXT.misc({id:'admin-megatall',c:'admin-islamabad',kid:'A megacity is a city with more than 10 million people. It is about how many people live there, not how tall the buildings are.',parent:'Mega sounds like giant, so a child may think of the tallest buildings.',talk:'Ask: how could you tell a megacity from a tall-building city?'});

NEXT.episode({
  id:'w3-cities',title:'Provinces and Capitals',world:'w3',room:'3.5',age:'8+',
  scene:'station',concepts:['admin-provinces','admin-islamabad'],words:['capital-city'],
  hook:[
    {who:'narrator',say:'Qandeelpur Junction, a warm spring morning. High above the platform, a big board lists five cities: Lahore, Karachi, Peshawar, Quetta and Islamabad.'},
    {who:'danyal',face:'cheer',say:'Five cities, and one snack stall right underneath. I will study the board from the stall.'},
    {who:'zoya',face:'smug',say:'Easy. Karachi is the capital of Pakistan. Next case.'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'Let me check that, as somebody always says. Zoya, the envelope, please.'},
    {who:'narrator',say:'Zoya holds the soggy envelope under her lens. The postmark is washed away, except two letters at the end: ...ZA.'},
    {who:'danyal',face:'wow',say:'PIZZA!'},
    {who:'gul',face:'smug',say:'Or HUNZA.'},
    {who:'zoya',face:'think',say:'Hmm. Five cities on the board. Which are capitals, and capitals of what?'}
  ],
  predict:{q:'Which city is the capital of Pakistan today?',c:'admin-islamabad',truth:'isb',opts:[
    {k:'isb',label:'Islamabad',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#e8f3fb"/><ellipse cx="34" cy="80" rx="46" ry="30" fill="#7fbf7a"/><ellipse cx="74" cy="84" rx="40" ry="26" fill="#4f9e56"/><rect x="40" y="66" width="12" height="14" fill="#ffffff" stroke="#b9b3a0" stroke-width="2"/><rect x="58" y="70" width="14" height="10" fill="#ffffff" stroke="#b9b3a0" stroke-width="2"/></svg>'},
    {k:'khi',label:'Karachi, the big port',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#e8f3fb"/><rect y="58" width="100" height="42" fill="#4a90d9"/><path d="M16 58 L84 58 L74 76 L26 76 Z" fill="#c8553d"/><rect x="32" y="44" width="12" height="14" fill="#f2b63c"/><rect x="46" y="44" width="12" height="14" fill="#2f6b3a"/><path d="M70 58 V22 H88 M88 22 V34" stroke="#17395c" stroke-width="4" fill="none"/></svg>',m:'admin-karachi'},
    {k:'lhr',label:'Lahore, in Punjab',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#e8f3fb"/><rect x="14" y="26" width="18" height="60" fill="#b5573a"/><rect x="68" y="26" width="18" height="60" fill="#b5573a"/><rect x="28" y="40" width="44" height="46" fill="#c8553d"/><path d="M40 86 V62 A10 10 0 0 1 60 62 V86 Z" fill="#3a2418"/></svg>',m:'admin-lahore'}]},
  toyTip:'Tap a place card to flip it and see its capital, or press the big button to flip them all. Look for the glowing ribbons.',
  toy:function(api){
    var S=api.state,
      CARDS=[
        {k:'kp',L:['Khyber','Pakhtunkhwa'],t:'Khyber Pakhtunkhwa',cap:'Peshawar',pic:'gate',x:8,y:40,w:192,h:142,mega:false},
        {k:'isb',L:['Islamabad','Capital Territory'],t:'Capital Territory',cap:'Islamabad',sub:'of the whole country',pic:'hills',x:208,y:40,w:176,h:142,mega:false},
        {k:'pun',L:['Punjab'],t:'Punjab',cap:'Lahore',pic:'fort',x:392,y:40,w:120,h:142,mega:true},
        {k:'bal',L:['Balochistan'],t:'Balochistan',cap:'Quetta',pic:'orch',x:8,y:190,w:250,h:142,mega:false},
        {k:'sin',L:['Sindh'],t:'Sindh',cap:'Karachi',pic:'port',x:266,y:190,w:246,h:142,mega:true}
      ],
      ORDER=[2,4,0,3,1],i;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function found(){var n=0,k;for(k=0;k<5;k++){if(CARDS[k].fl&&CARDS[k].p>=.5)n++;}return n;}
    function flip(k){var c=CARDS[k];if(c.fl)return;c.fl=true;snd('pop');}
    function reset(){var k;for(k=0;k<5;k++){CARDS[k].fl=false;}S.run=false;S.rt=0;S.nx=0;S.done=false;S.pin=0;}
    S.t=0;
    for(i=0;i<5;i++){CARDS[i].fl=false;CARDS[i].p=0;}
    reset();
    api.button('Flip all ▶',function(){reset();S.run=true;snd('whoosh');},'go big');
    api.button('Start again',function(){reset();});
    api.onPointer({down:function(x,y){
      var k,c;
      for(k=0;k<5;k++){
        c=CARDS[k];
        if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h){
          if(!c.fl)flip(k);else snd('tap');
          return;
        }
      }
    }});
    api.onTick(function(dt){
      var k,c;
      S.t+=dt;
      if(S.run){
        S.rt+=dt;
        while(S.nx<5&&S.rt>=.15+S.nx*1.1){flip(ORDER[S.nx]);S.nx++;}
        if(S.nx>=5&&found()===5)S.run=false;
      }
      for(k=0;k<5;k++){
        c=CARDS[k];
        c.p+=(c.fl?1:-1)*dt*3.6;
        if(c.p<0)c.p=0;if(c.p>1)c.p=1;
      }
      if(found()===5&&!S.done){
        S.done=true;S.pin=0;snd('tada');
        api.ran({found:5,provinces:4,ribbons:2});
        api.say('Five capitals found. Four provinces, four capitals, and Islamabad for the whole country. Postcard five is pinned on Islamabad.','gul');
      }
      if(S.done&&S.pin<1)S.pin=Math.min(1,S.pin+dt*2.5);
    });
    function pic(kind,x,y,w,h){
      var cx=x+w/2,k,gx;
      ctx.save();rr2(x,y,w,h,8);ctx.clip();
      ctx.fillStyle='#d6ecf7';ctx.fillRect(x,y,w,h);
      if(kind==='fort'){
        ctx.fillStyle='#d9b88a';ctx.fillRect(x,y+h-8,w,8);
        ctx.fillStyle='#b5573a';ctx.fillRect(x+w*.14,y+4,w*.18,h-10);ctx.fillRect(x+w*.68,y+4,w*.18,h-10);
        ctx.fillStyle='#c8553d';ctx.fillRect(x+w*.3,y+14,w*.4,h-20);
        ctx.fillStyle='#b5573a';
        for(k=0;k<3;k++){ctx.fillRect(x+w*.14+k*w*.075,y,w*.045,6);ctx.fillRect(x+w*.68+k*w*.075,y,w*.045,6);}
        ctx.fillStyle='#3a2418';ctx.beginPath();ctx.moveTo(cx-11,y+h-8);ctx.lineTo(cx-11,y+28);ctx.arc(cx,y+28,11,Math.PI,0);ctx.lineTo(cx+11,y+h-8);ctx.closePath();ctx.fill();
      }else if(kind==='port'){
        ctx.fillStyle='#4a90d9';ctx.fillRect(x,y+h*.58,w,h*.42);
        ctx.fillStyle='#c8553d';ctx.beginPath();ctx.moveTo(x+w*.1,y+h*.58);ctx.lineTo(x+w*.62,y+h*.58);ctx.lineTo(x+w*.54,y+h*.8);ctx.lineTo(x+w*.18,y+h*.8);ctx.closePath();ctx.fill();
        for(k=0;k<4;k++){ctx.fillStyle=['#f2b63c','#2f6b3a','#e2574c','#4a90d9'][k];ctx.fillRect(x+w*.16+k*w*.11,y+h*.58-12,w*.1,12);}
        line2(x+w*.74,y+h*.62,x+w*.74,y+8,'#17395c',4);line2(x+w*.62,y+8,x+w*.94,y+8,'#17395c',4);line2(x+w*.62,y+8,x+w*.62,y+h*.36,'#17395c',2);
      }else if(kind==='gate'){
        ctx.fillStyle='#d9b88a';ctx.fillRect(x,y+h-8,w,8);
        ctx.fillStyle='#c9b99a';ctx.fillRect(x+w*.1,y+12,w*.8,h-18);
        ctx.fillStyle='#b8a888';
        for(k=0;k<6;k++){ctx.fillRect(x+w*.1+k*w*.145,y+6,w*.07,8);}
        ctx.fillStyle='#4a3a28';ctx.beginPath();ctx.moveTo(cx-14,y+h-8);ctx.lineTo(cx-14,y+34);ctx.quadraticCurveTo(cx-10,y+20,cx,y+14);ctx.quadraticCurveTo(cx+10,y+20,cx+14,y+34);ctx.lineTo(cx+14,y+h-8);ctx.closePath();ctx.fill();
      }else if(kind==='orch'){
        ctx.fillStyle='#c9a46b';ctx.beginPath();ctx.moveTo(x,y+h*.6);ctx.lineTo(x+w*.25,y+8);ctx.lineTo(x+w*.5,y+h*.6);ctx.lineTo(x+w*.78,y+14);ctx.lineTo(x+w,y+h*.6);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();
        ctx.fillStyle='#9ac46a';ctx.fillRect(x,y+h*.62,w,h*.38);
        for(k=0;k<6;k++){
          gx=x+w*.1+k*w*.16;
          line2(gx,y+h-2,gx,y+h*.72,'#6b4426',3);
          circ(gx,y+h*.64,9,'#3f8f4a');
          circ(gx-3,y+h*.62,2.5,'#e2574c');circ(gx+4,y+h*.67,2.5,'#e2574c');
        }
      }else{
        ctx.fillStyle='#7fbf7a';ctx.beginPath();ctx.ellipse(x+w*.3,y+h+14,w*.62,h*.72,0,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#4f9e56';ctx.beginPath();ctx.ellipse(x+w*.78,y+h+16,w*.6,h*.55,0,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#ffffff';ctx.fillRect(x+w*.38,y+h-18,13,12);ctx.fillRect(x+w*.54,y+h-14,15,9);ctx.fillRect(x+w*.7,y+h-17,12,11);
      }
      ctx.restore();
    }
    function drawCard(c){
      var p=c.p,sx=Math.max(.03,Math.abs(Math.cos(Math.PI*p))),back=p>=.5,cx=c.x+c.w/2,k,ry,al,hl;
      ctx.save();ctx.translate(cx,0);ctx.scale(sx,1);ctx.translate(-cx,0);
      rr2(c.x,c.y,c.w,c.h,12);
      if(back){ctx.fillStyle=c.k==='isb'?'#e2f1de':'#eaf6d6';ctx.fill();ctx.strokeStyle='#8fc06a';ctx.lineWidth=3;ctx.stroke();}
      else{ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#d9c79a';ctx.lineWidth=3;ctx.stroke();}
      if(!back){
        ry=c.y+(c.L.length>1?52:60);
        for(k=0;k<c.L.length;k++){txt(c.L[k],cx,ry+k*24,k===0?21:18,'#17395c','center','800');}
        al=.55+.4*Math.sin(S.t*3);
        txt('Tap me',cx,c.y+c.h-16,17,'rgba(138,90,0,'+al.toFixed(2)+')','center','800');
      }else{
        txt(c.t,cx,c.y+22,17,'#6b5a3a','center','700');
        pic(c.pic,c.x+10,c.y+30,c.w-20,48);
        txt(c.cap,cx,c.y+102,22,'#17395c','center','800');
        if(c.mega){
          hl=.3+.25*Math.sin(S.t*4);
          ctx.globalAlpha=hl;rr2(c.x+6,c.y+c.h-34,c.w-12,28,9);ctx.fillStyle='#ffe27a';ctx.fill();ctx.globalAlpha=1;
          rr2(c.x+10,c.y+c.h-30,c.w-20,22,6);ctx.fillStyle='#f2b63c';ctx.fill();ctx.strokeStyle='#c98a14';ctx.lineWidth=2;ctx.stroke();
          txt('MEGACITY',cx,c.y+c.h-13,17,'#5a3a00','center','800');
        }else if(c.sub){
          txt(c.sub,cx,c.y+c.h-12,17,'#1f5c2a','center','800');
        }
      }
      ctx.restore();
    }
    api.onDraw(function(){
      var k,c=CARDS[1],px,py,s;
      ctx.fillStyle='#f6ecd2';ctx.fillRect(0,0,520,340);
      txt('Place cards, not a map',8,26,17,'#17395c','left','800');
      txt('Capitals found: '+found()+' of 5',512,26,17,found()===5?'#1f5c2a':'#8a5a00','right','800');
      for(k=0;k<5;k++)drawCard(CARDS[k]);
      if(S.pin>.02){
        s=S.pin;px=c.x+c.w-34;py=c.y+52;
        ctx.save();ctx.translate(px,py);ctx.rotate(-.12);ctx.scale(s,s);
        rr2(-24,-17,48,34,4);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=2;ctx.stroke();
        txt('5',0,7,19,'#c8553d','center','800');
        circ(0,-17,5,'#e2574c','#b83a30',1.5);
        ctx.restore();
      }
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='isb'?'You said Islamabad. Yes! Flip the cards in the toy: it is the capital of the whole country.':(E.pred==='khi'?'You said Karachi. There is a story in that. Look at the cards: Karachi is a capital, but today the capital of the whole country is Islamabad.':'You said Lahore. Lahore is a capital, but of one province. Look at the cards: the capital of the whole country is Islamabad.');}},
    {who:'gul',face:'think',say:'Pakistan has four provinces: big parts of the country, each with its own government and a capital city where it works. There is also the Islamabad Capital Territory, and the regions of Gilgit-Baltistan and Azad Jammu and Kashmir.'},
    {who:'gul',face:'happy',say:'Punjab has Lahore, Sindh has Karachi, Khyber Pakhtunkhwa has Peshawar, and Balochistan (also spelt Baluchistan) has Quetta.'},
    {who:'narrator',say:'In the toy, the Islamabad card lights up and postcard five lands on it: a white city below green hills, with wide straight roads.'},
    {who:'gul',face:'think',say:'Islamabad is the capital of the whole country. It is a new, planned city, built from 1961 below the Margalla Hills. A planned city is drawn on paper before it is built.'},
    {who:'zoya',face:'smug',say:'I was half right. Karachi was the FIRST capital, in 1947.'},
    {who:'gul',face:'happy',say:'Yes, Zoya. Karachi, the port city, was the first capital. Later the country built Islamabad as its new one.'},
    {who:'gul',face:'think',say:'Look at the glowing ribbons. Karachi and Lahore are megacities: cities with more than 10 million people each.'},
    {who:'danyal',face:'wow',say:'More than ten million! That is a lot of people queuing at a lot of bakeries.'},
    {who:'gul',face:'happy',say:'A city where a government works is a {{capital-city|capital city}}. It is not the big letters on Mithu’s list, but a city.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! Capital letters for writing. Capital cities for governing!'},
    {who:'gul',face:'smug',say:'Pakistan has four provinces, each with a capital city, and Islamabad is the capital of the whole country.'}
  ],
  why:[
    {q:'But WHY did Pakistan build a new capital?',a:'The government wanted a new, planned city for its offices. Books give several reasons. What we know for sure is that it was built from 1961.'},
    {q:'But WHY do so many people live in Karachi and Lahore?',a:'They have many jobs, shops and schools. Karachi has a big port on the sea, and Lahore has flat land and rivers near it.'},
    {q:'But WHY is a province not a country?',a:'A province is a part of one country. Each has its own government, but all four belong to Pakistan.'}
  ],
  turn:[
    {type:'teach',c:'admin-islamabad',uses:['capital-city'],q:'Mithu squawks: "Is the capital of Pakistan Karachi, or Islamabad? Mithu cannot decide!" Help him.',opts:[{t:'Karachi is still the capital today',m:'admin-karachi'},'Islamabad is. Karachi was the first',{t:'Neither: Lahore is the capital today',m:'admin-lahore'}],a:1,why:'Karachi was the first capital, in 1947. Today the capital of the whole country is Islamabad.',hint:'Flip the cards in the toy. Which card says it is for the whole country?'},
    {type:'fill',c:'admin-provinces',q:'Lahore is the capital of ___.',bank:['Punjab',{t:'Pakistan',m:'admin-lahore'},'Sindh'],a:'Punjab',why:'Lahore is the capital of the province of Punjab. The capital of the whole country is Islamabad.',hint:'Flip the Punjab card in the toy.'},
    {c:'admin-provinces',q:'What is the capital of Sindh?',opts:['Karachi',{t:'Quetta',m:'admin-swap'},'Peshawar'],a:0,why:'Karachi is the capital of Sindh. Quetta is the capital of Balochistan.',hint:'Each province has its own capital. Flip the Sindh card in the toy.'},
    {c:'admin-provinces',q:'What is a province?',opts:['A big part of a country',{t:'A separate country of its own',m:'admin-provincecountry'},'A small village'],a:0,why:'A province is a big part of one country, with its own government. Pakistan has four.',hint:'Pakistan is one country with four of them.'},
    {c:'admin-islamabad',q:'What makes a city a megacity?',opts:['More than 10 million people',{t:'The tallest building in the land',m:'admin-megatall'},'A big wall round it'],a:0,why:'A megacity has more than 10 million people. Karachi and Lahore both do.',hint:'Look for the glowing ribbons in the toy.'},
    {c:'admin-islamabad',transfer:true,q:'A sports club has teams in four towns, but one main office runs them all. That office town is like...',opts:['A capital city',{t:'A capital letter',m:'admin-capitalletter'},'A delta'],a:0,why:'A capital city is where the government that runs a whole country or a province has its offices, like the club’s main office.',hint:'Think of the city where a government works.'}
  ],
  more:[
    {c:'admin-provinces',q:'Which province is matched with its own capital city?',opts:[{t:'Sindh with Quetta',m:'admin-swap'},{t:'Balochistan with Karachi',m:'admin-swap'},'Punjab with Lahore'],a:2,why:'Lahore is the capital of Punjab. Sindh has Karachi and Balochistan has Quetta.'},
    {c:'admin-provinces',q:'Each province has its own government. Does that make it a country of its own?',opts:['No, it is one part of Pakistan',{t:'Yes, each one is its own country',m:'admin-provincecountry'},'Yes, but only the biggest one is'],a:0,why:'A province is a big part of one country. All four provinces belong to Pakistan.'},
    {c:'admin-islamabad',q:'Islamabad is called a planned city. What does that tell you?',opts:[{t:'It was the first capital, back in 1947',m:'admin-karachi'},'It was drawn on paper before being built','It has the tallest towers in the country'],a:1,why:'A planned city is drawn on paper before it is built. Islamabad was built from 1961.'},
    {c:'admin-islamabad',q:'A town has very tall towers, but only 50,000 people live there. Is it a megacity?',opts:[{t:'Yes, tall towers make it a megacity',m:'admin-megatall'},'Yes, any town with towers is one','No, it has far too few people'],a:2,why:'A megacity has more than 10 million people. Tall towers do not count.'}
  ],
  recall:[
    {c:'clim-height',q:'You climb a high mountain. What happens to the air?',opts:['It gets colder',{t:'It gets hotter, nearer the sun',m:'clim-closersun'},'Nothing changes'],a:0,why:'The higher you go, the colder it gets. It is about 6.5 °C colder for every 1,000 m.',hint:'Think of the thermometer and the snowy peaks.'},
    {c:'clim-zones',q:'Does all of Pakistan have one climate?',opts:['No, several kinds',{t:'Yes, one everywhere',m:'clim-onezone'},'Only in winter'],a:0,why:'Pakistan has four kinds of climate: highland, arid, semi-arid lowland and humid coastal.',hint:'Think of sand in the desert and snow on the peaks.'},
    {c:'river-journey',q:'Where does a river’s delta lie?',opts:['Near the sea',{t:'Where the river begins',m:'river-deltastart'},'High on a mountain top'],a:0,why:'A delta is where a river splits into channels as it reaches the sea.',hint:'Think of the end of the river’s journey.'}
  ],
  gadget:{id:'city-badge',name:'City Badge',line:'A tin badge with five stars, one for each capital. Mithu wants a sixth for his perch.'},
  next:{beats:[
    {who:'narrator',say:'A family steps off the train from Peshawar, another from Karachi. Danyal hears three languages in one minute.'},
    {who:'danyal',face:'wow',say:'Everyone talks differently! But they all understood the tea seller.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Master Barkat has books in many of our languages. Card six is only a greeting. Let us take it to him.'},
    {who:'zoya',face:'think',say:'A greeting with no place. How do you pin THAT on a map?'}
  ],teaser:'Many Tongues, One Song',to:'w3-tongues'}
});
})();
