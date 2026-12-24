/* World 3 "Peaks, Rivers and People", chapter 2 (room 3.2): Mountains, Plateaux and Deserts. Huge ranges in the north (Karakoram, Himalaya, Hindu Kush);
   K2 8,611 m (second highest in the world, highest in Pakistan), Nanga Parbat 8,126 m; plateaux, the Indus plain, deserts. Mostly high in the north, lower in the south.
   Canvas toy "Height Stick": a side-on picture walk, not to scale, not a map. Six tap points; a Height Stick rises beside each; a hiker can walk past all six.
   Sticks (picture heights): K2 tallest, Nanga Parbat next, the two plateaux in the middle, the plain and the desert lowest. Postcard 2 is pinned on K2.
   Numbers the story quotes: K2 8,611 m, Nanga Parbat 8,126 m (fixed facts); Mithu flips K2 to 1,168; "six places". Case: Sherbaz sketches clouds in soft pencil; the cards are soft pencil. */
(function(){
PL.word({id:'plateau',w:'plateau',say:'PLAT-oh',room:'3.2',mean:'High, wide land with a flat top, like a table.',ex:'The Potwar Plateau is high land with a wide, flat top.',root:'From a French word meaning flat. A plateau is high, but its top is flat.',ur:'سطح مرتفع',formal:'A plateau is an area of high, mostly flat land, often with steep sides. It is different from a mountain, which rises to a peak.'});

NEXT.concept({id:'relief-north',name:'Huge mountains in the north',world:'w3',room:'3.2',
  sum:'The north of Pakistan has huge mountain ranges: the Karakoram (also spelt Karakorum), the Himalaya and the Hindu Kush. K2, in the Karakoram, is 8,611 m: Pakistan’s highest peak and the second highest in the world, after Everest. Nanga Parbat is 8,126 m.',
  dinner:'Which ranges are in the north? Which peak is Pakistan’s highest, and what is the world’s highest?',
  home:'Stack books on a table to make a tall peak and a shorter one. Which one would be K2? Which one Nanga Parbat?'});
NEXT.concept({id:'relief-shapes',name:'Plateaux, plains and deserts',world:'w3',room:'3.2',
  sum:'Lower down are plateaux (high, wide land with a flat top, such as the Potwar and Balochistan plateaux), the wide Indus plain with its farms and cities, and deserts (the Thar and Cholistan) with sand dunes, wells and rain ponds. Overall the land is high in the north and lower in the south, and people live in all of these places.',
  dinner:'What is a plateau? Which land is high in the north and which is low in the south? Do people live in deserts?',
  home:'Make a plateau from a folded blanket: high, with a flat top. Then make a mountain with a pointy top. How are they different?'});

NEXT.misc({id:'relief-everest',c:'relief-north',kid:'Mount Everest is the highest mountain in the world. K2 is the second highest, and the highest in Pakistan.',parent:'A child may take the highest mountain in Pakistan to be the highest in the world.',talk:'Ask: which is higher, K2 or Everest? Which is higher in Pakistan?'});
NEXT.misc({id:'relief-allflat',c:'relief-shapes',kid:'Pakistan is not flat everywhere. It has huge mountains in the north, high plateaux, flat plains and deserts.',parent:'A child who knows only a flat town may think the whole country is flat.',talk:'Ask: which places in the picture walk were high? Which were low?'});
NEXT.misc({id:'relief-southhigh',c:'relief-shapes',kid:'The huge mountains are in the north. The land mostly gets lower as you go south.',parent:'A child may mix up which end of the country is high.',talk:'Ask: which end of the picture walk had the tallest sticks, the north or the south?'});
NEXT.misc({id:'relief-plateaupeak',c:'relief-shapes',kid:'A plateau is high land with a flat top, like a table. A peak is pointy.',parent:'High land is often pointed in cartoons, so children picture a plateau as a peak.',talk:'Ask: what would you put on top of a plateau, like a picnic? Could you do that on a pointy peak?'});
NEXT.misc({id:'relief-desertempty',c:'relief-shapes',kid:'People live in deserts. There are villages in the Thar, with wells, camels and crafts.',parent:'Deserts are often drawn empty in cartoons.',talk:'Ask: where would you get water if you lived in a desert village?'});

NEXT.episode({
  id:'w3-land',title:'Mountains, Plateaux and Deserts',world:'w3',room:'3.2',age:'8+',
  scene:'peaks',guest:'sherbaz',concepts:['relief-north','relief-shapes'],words:['plateau'],
  hook:[
    {who:'narrator',say:'A crisp morning in Hunza, a valley in the far north. Snow shines on the peaks, and between them a glacier, a slow river of ice, glitters. Below, apricot trees are in blossom.'},
    {who:'sherbaz',face:'happy',holds:{sherbaz:'binoculars'},say:'Khush amdeed, which means welcome! Gul, a lantern in the sunshine? Never change. Dried apricots for everyone: Danyal, Zoya, Gul and Mithu too.'},
    {who:'danyal',face:'worry',say:'My World 3 page in the Question Book is already full! Why is snow white? Can yaks swim? Where do I write now?'},
    {who:'zoya',face:'think',holds:{zoya:'riddle'},say:'Card two shows a giant snowy pyramid peak. Sherbaz, is it near here?'},
    {who:'sherbaz',face:'smug',holds:{sherbaz:'binoculars'},say:'A good guide never spoils a surprise.'},
    {who:'zoya',face:'think',say:'Detective note. He keeps sketching clouds in a pocket notebook, with a soft pencil. And all seven postcards are drawn in soft pencil too.'},
    {who:'mithu',face:'worry',say:'Mithu has no pencil! Mithu has no stamps!'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Look how high we stand! Is all of Pakistan high like this, or does the land change as you go south?'}
  ],
  predict:{q:'Going from the north to the south, what happens to the land?',c:'relief-shapes',truth:'lower',opts:[
    {k:'lower',label:'It mostly gets lower',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M10 28 H34 V46 H56 V64 H78 V82 H92" stroke="#2f6b3a" stroke-width="7" fill="none" stroke-linejoin="round"/></svg>'},
    {k:'higher',label:'It gets higher and higher',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M8 82 H30 V64 H52 V46 H74 V28 H92" stroke="#c8553d" stroke-width="7" fill="none" stroke-linejoin="round"/></svg>',m:'relief-southhigh'},
    {k:'flat',label:'It is flat the whole way',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M8 56 H92" stroke="#17395c" stroke-width="7" stroke-linecap="round"/></svg>',m:'relief-allflat'}]},
  toyTip:'Tap a place to raise its Height Stick. Or press the big button and watch the little hiker walk south.',
  toy:function(api){
    var S=api.state,CX=[47,133,219,305,391,477],BY=250,H=[190,179,88,88,20,24],
      LAB=[['K2'],['Nanga','Parbat'],['Potwar','Plateau'],['Balochistan','Plateau'],['Indus','plain'],['Thar','Desert']],
      INFO=['K2: 8,611 m','Nanga Parbat: 8,126 m','Potwar Plateau: high, flat top','Balochistan Plateau: high, flat top','Indus plain: low and flat, farms','Thar Desert: low, sand dunes, villages'];
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function reset(){
      S.seen=[false,false,false,false,false,false];S.stk=[0,0,0,0,0,0];S.sel=-1;S.msg='';S.walk=false;S.hx=18;S.rf=false;
    }
    S.t=0;
    reset();
    function count(){var i,n=0;for(i=0;i<6;i++){if(S.seen[i])n++;}return n;}
    function raise(i){
      if(!S.seen[i]){S.seen[i]=true;snd('pop');}
      S.sel=i;S.msg=INFO[i];
      if(count()===6&&!S.rf){
        S.rf=true;snd('sparkle');
        api.ran({seen:6});
        api.say('All six places seen. The tallest stick is K2, in the far north.','gul');
      }
    }
    api.button('Walk south ▶',function(){
      if(S.walk)return;
      S.walk=true;S.hx=-10;snd('whoosh');
    },'go big');
    api.button('Start again',function(){reset();});
    api.onPointer({down:function(x,y){
      var i;
      if(y<46||y>300)return;
      for(i=0;i<6;i++){
        if(Math.abs(x-CX[i])<=43){raise(i);return;}
      }
    }});
    api.onTick(function(dt){
      var i;
      S.t+=dt;
      for(i=0;i<6;i++){
        if(S.seen[i]&&S.stk[i]<1)S.stk[i]=Math.min(1,S.stk[i]+dt/.5);
        if(!S.seen[i])S.stk[i]=0;
      }
      if(S.walk){
        S.hx+=90*dt;
        for(i=0;i<6;i++){
          if(!S.seen[i]&&S.hx>=CX[i]-8)raise(i);
        }
        if(S.hx>=540){S.walk=false;S.hx=560;}
      }
    });
    function peak(cx,h,col,cap){
      ctx.beginPath();ctx.moveTo(cx-35,BY);ctx.lineTo(cx,BY-h);ctx.lineTo(cx+35,BY);ctx.closePath();ctx.fillStyle=col;ctx.fill();
      ctx.beginPath();ctx.moveTo(cx-35*cap/h,BY-h+cap);ctx.lineTo(cx,BY-h);ctx.lineTo(cx+35*cap/h,BY-h+cap);ctx.lineTo(cx+8,BY-h+cap-10);ctx.lineTo(cx-4,BY-h+cap-3);ctx.closePath();ctx.fillStyle='#ffffff';ctx.fill();
    }
    function stick(x,e,h){
      var top=BY-h*e,k,y0,y1;
      if(e<=0)return;
      for(k=0;BY-k*12>top;k++){
        y0=Math.max(top,BY-(k+1)*12);y1=BY-k*12;
        ctx.fillStyle=k%2?'#ffffff':'#e2574c';ctx.fillRect(x-4,y0,8,y1-y0);
      }
      ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.strokeRect(x-4,top,8,h*e);
      ctx.beginPath();ctx.moveTo(x+4,top);ctx.lineTo(x+16,top+5);ctx.lineTo(x+4,top+10);ctx.closePath();ctx.fillStyle='#f2b63c';ctx.fill();
    }
    function postcard(x,y,rot){
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);
      rr2(-16,-11,32,22,3);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#c8553d';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#dfeefa';ctx.fillRect(-13,-3,26,11);
      ctx.beginPath();ctx.moveTo(-9,8);ctx.lineTo(0,-2);ctx.lineTo(9,8);ctx.closePath();ctx.fillStyle='#8d8f9c';ctx.fill();
      txt('2',-9,-4,17,'#c8553d','center','800');
      circ(14,-10,3,'#e2574c');
      ctx.restore();
    }
    api.onDraw(function(){
      var i,k,cx,pulse=.5+.5*Math.sin(S.t*5),ly;
      /* sky and ground */
      ctx.fillStyle='#d6ebfa';ctx.fillRect(0,0,520,BY);
      ctx.fillStyle='#e9dfc4';ctx.fillRect(0,BY,520,90);
      cloud(((S.t*7)%620)-70,100,1);cloud(((S.t*5+300)%620)-70,150,.8);
      /* the six places, north to south */
      peak(CX[0],190,'#8d8f9c',58);
      peak(CX[1],179,'#a09388',54);
      for(i=2;i<4;i++){
        cx=CX[i];
        ctx.beginPath();ctx.moveTo(cx-36,BY);ctx.lineTo(cx-24,BY-88);ctx.lineTo(cx+24,BY-88);ctx.lineTo(cx+36,BY);ctx.closePath();ctx.fillStyle='#b89466';ctx.fill();
        ctx.fillStyle='#d3b27f';ctx.fillRect(cx-24,BY-88,48,7);
      }
      cx=CX[4];rr2(cx-38,BY-20,76,20,4);ctx.fillStyle='#8fc06a';ctx.fill();
      for(k=0;k<4;k++){line2(cx-27+k*18,BY-3,cx-27+k*18,BY-15,'#5e9a45',3);}
      cx=CX[5];
      ctx.beginPath();ctx.moveTo(cx-38,BY);ctx.quadraticCurveTo(cx-20,BY-34,cx-2,BY);ctx.quadraticCurveTo(cx+14,BY-26,cx+38,BY);ctx.closePath();ctx.fillStyle='#e8c97a';ctx.fill();
      rr2(cx+16,BY-17,12,10,2);ctx.fillStyle='#8a5a2b';ctx.fill();
      /* Height Sticks and the pinned postcard */
      for(i=0;i<6;i++){stick(CX[i]+41,S.stk[i]>0?1-Math.pow(1-S.stk[i],3):0,H[i]);}
      if(S.seen[0])postcard(CX[0]+14,BY-78,-.2);
      /* a hint ring before any tap */
      if(count()===0&&!S.walk){circ(CX[0],BY-60,20+4*pulse,null,'#f2b63c',4);}
      /* labels under the ground line */
      for(i=0;i<6;i++){
        ly=BY+26;
        for(k=0;k<LAB[i].length;k++){txt(LAB[i][k],CX[i],ly+k*20,17,S.sel===i?'#c25b00':'#17395c','center','800');}
      }
      /* the hiker */
      if(S.hx<530){person(S.hx,BY+6+Math.abs(Math.sin(S.t*8))*(S.walk?-3:0),'#e2574c',.6);}
      /* the info panel and the footer */
      panel(8,6,504,40,'rgba(255,253,246,.95)','#cfe0ee');
      txt(S.msg||'Tap a place, or walk north to south.',260,34,19,'#17395c','center','800');
      txt('Seen: '+count()+' of 6',10,326,17,'#8a5a00','left','800');
      txt('Not to scale, not a map',510,326,17,'#6b5a3a','right','800');
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='lower'?'You said it mostly gets lower. Yes! Look at the toy: the tall sticks stand in the north, and the sticks get shorter toward the south.':(E.pred==='higher'?'You said higher and higher. Look at the toy again: the tallest sticks stand in the north, and the south is low.':'You said flat the whole way. Look at the toy again: the K2 stick is far taller than the plain’s stick.');}},
    {who:'zoya',face:'smug',say:'Card two is K2! The giant snowy pyramid. It goes to the far north of Master Barkat’s big map. K2 stands in the Karakoram (also spelt Karakorum), a huge range, which is a long line of mountains.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! K2 is 1,168 metres!'},
    {who:'zoya',face:'think',say:'8,611 metres, Mithu. You flipped the digits again.'},
    {who:'gul',face:'happy',say:'Everest is higher, so K2 is the second highest peak in the world, and the highest in Pakistan. Nanga Parbat, in the Himalaya, is 8,126 metres.'},
    {who:'sherbaz',face:'happy',holds:{sherbaz:'binoculars'},say:'The north has three huge ranges: the Karakoram, the Himalaya and the Hindu Kush. Even a guide needs a rest after looking at them.'},
    {who:'gul',face:'think',say:'Lower down are plateaux, like the Potwar and Balochistan (also spelt Baluchistan). A {{plateau}} is high, wide land with a flat top, like a table.'},
    {who:'zoya',face:'smug',say:'Then the wide, flat Indus plain, with many farms and cities. And deserts, the Thar and Cholistan, with sand dunes (hills of sand), wells and ponds that catch the rain.'},
    {who:'danyal',face:'wow',say:'And people live in all of them, from mountain valleys to desert villages. That is a lot of snack stalls.'},
    {who:'gul',face:'happy',say:'Geographers call this the relief of the land, its height and shape. Mostly it is high in the north and lower in the south.'},
    {who:'gul',face:'smug',say:'So Pakistan has huge mountains in the north, flat plains in the middle and deserts too. K2 is its highest peak.'}
  ],
  why:[
    {q:'But WHY do most people live on the plains?',a:'The land is flat, so building and roads are easier. Rivers bring water, and the soil is good for farms.'},
    {q:'But WHY can people live in deserts?',a:'They dig deep wells and save rain in ponds called tobas. They keep camels and make crafts, and the Thar has many villages.'},
    {q:'But WHY is a plateau not a mountain?',a:'A mountain rises to a peak. A plateau is high too, but its top is wide and flat, like a table.'}
  ],
  turn:[
    {type:'teach',c:'relief-shapes',q:'Mithu squawks: "A crow on the wall told Mithu that Pakistan is flat everywhere!" Is the crow right?',opts:[{t:'Yes, it is flat from top to bottom',m:'relief-allflat'},'No, the north has very high mountains',{t:'No, only the south has big mountains',m:'relief-southhigh'}],a:1,why:'The north has huge mountains, and the land mostly gets lower toward the south.',hint:'Look at the tallest stick in the toy. Which end of the walk was it?'},
    {c:'relief-north',q:'Which is Pakistan’s highest peak?',opts:['K2',{t:'Mount Everest',m:'relief-everest'},'Nanga Parbat'],a:0,why:'K2 is Pakistan’s highest peak. Everest is higher still, but it is not in Pakistan. K2 is second in the world.',hint:'Look at the tallest stick in the toy.'},
    {c:'relief-shapes',uses:['plateau'],q:'What is a plateau?',opts:['High land that is flat on top',{t:'A very sharp, pointy peak',m:'relief-plateaupeak'},'A deep valley with a river'],a:0,why:'A plateau is high land with a wide, flat top, like a table.',hint:'A plateau is like a table.'},
    {type:'order',c:'relief-north',q:'Put these in order, highest first.',items:['K2','Nanga Parbat','Potwar Plateau','Indus plain'],why:'K2 is highest, then Nanga Parbat. A plateau is lower, and the Indus plain is low and flat.',hint:'Look at the sticks in the toy, from tall to short.'},
    {c:'relief-shapes',q:'Do people live in the Thar desert?',opts:['Yes, in many villages',{t:'No, nobody lives there',m:'relief-desertempty'},'No, only camels do'],a:0,why:'People live in the Thar in many villages. They use wells, keep camels and make crafts.',hint:'Look at the tiny hut on the desert in the toy.'},
    {c:'relief-shapes',transfer:true,q:'In a park there is a hill with a wide flat top, good for a picnic. What is it most like?',opts:['A plateau',{t:'A sharp peak',m:'relief-plateaupeak'},'A sand dune'],a:0,why:'A hill with a wide, flat top is like a plateau, high land shaped like a table.',hint:'A plateau is like a table.'}
  ],
  more:[
    {type:'num',c:'relief-north',q:'K2 is 8,611 m high. A climber on K2 has reached 8,000 m. How many metres are left to climb to the top?',a:611,unit:'metres',min:0,max:2000,step:1,why:'8,611 is 8,000 and 611 more. So there are 611 metres left to climb.'},
    {c:'relief-north',q:'Which sentence about K2 is true?',opts:[{t:'It is the highest peak in all the world',m:'relief-everest'},'Only Everest is higher in the whole world','It stands among the sand of the Thar desert'],a:1,why:'K2 is Pakistan’s highest peak and the second highest in the world, after Everest.'},
    {c:'relief-shapes',q:'A traveller goes south from the northern mountains. What are they likely to find?',opts:[{t:'Taller and taller mountain ranges',m:'relief-southhigh'},{t:'Flat ground all the way from the start',m:'relief-allflat'},'Lower land, such as the Indus plain'],a:2,why:'The huge mountains are in the north. The land mostly gets lower towards the south.'},
    {c:'relief-shapes',q:'A photo shows a village, a well and camels among sand dunes. What does it show?',opts:['People living in a desert',{t:'A film set, as deserts are empty',m:'relief-desertempty'},'A mountain valley in the far north'],a:0,why:'People do live in deserts. They have villages, wells and camels.'}
  ],
  recall:[
    {c:'loc-neighbours',q:'Which country is north-east of Pakistan?',opts:['China',{t:'India',m:'loc-chinaindia'},'Iran'],a:0,why:'China is to the north-east. India is to the east.',hint:'Think of the PAKISTAN tile and its eight slots.'},
    {c:'loc-place',q:'Which side of Pakistan is the Arabian Sea?',opts:['The south',{t:'The north',m:'loc-seanorth'},{t:'Every side',m:'loc-island'}],a:0,why:'The Arabian Sea is to the south. Pakistan is not an island.',hint:'Think of where postcard one went.'}
  ],
  gadget:{id:'height-stick',name:'Height Stick',line:'A striped stick for measuring mountains. It reaches Danyal’s knee.'},
  next:{beats:[
    {who:'sherbaz',face:'happy',holds:{sherbaz:'binoculars'},say:'All this snow melts into streams in summer. The streams run to one great river. Follow it home!'},
    {who:'danyal',face:'worry',say:'Follow a river all the way to Qandeelpur? My legs say no.'},
    {who:'gul',face:'smug',say:'We take the bus. And our own canal at home is fed by those rivers.'},
    {who:'zoya',face:'think',say:'Card three shows water splitting into many channels by the sea. Where can that be?'}
  ],to:'w3-river',teaser:'The River’s Long Journey'}
});
})();
