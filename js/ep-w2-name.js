/* World 2, chapter 5 (room 2.5): The Poet's Dream and a Name. In 1930 Iqbal asked for the four north-west provinces to be joined (a homeland);
   in 1933 a student, Rahmat Ali, made a name from places: P Punjab, A Afghania, K Kashmir, S Sindh, TAN Balochistan (PAKSTAN, later with an i).
   Case clue 5: strip "the one with forty drawers, by the canal." Hinge clue: the lid snaps on Danyal's Question Book (a straight tear, rust dots).
   Canvas toy "Letter Blocks": six place cards (no outlines, no borders), five letter slots, a gold ring for Iqbal's four provinces (a toggle).
   Numbers the story quotes: 4 provinces in Iqbal's idea, 5 places in the name, PAKSTAN then PAKISTAN, 1930 and 1933 (fixed facts). */
(function(){
PL.word({id:'homeland',w:'homeland',say:'HOME-land',room:'2.5',mean:'A land that a people feel is their own home.',ex:'Iqbal spoke of a homeland in the north-west, where most people were Muslims.',root:'Two plain words joined together: home and land.',ur:'وطن',formal:'A homeland is a land that a group of people feel belongs to them and is their home.'});

NEXT.concept({id:'name-dream',name:'1930: Iqbal’s dream of a homeland',world:'w2',room:'2.5',
  sum:'In 1930, at Allahabad, the poet Allama Muhammad Iqbal (1877-1938) said the provinces in the north-west where most people were Muslims (Punjab, the North-West Frontier, Sindh and Balochistan) should be joined into one state: a homeland. He used no name, and Bengal was not part of his idea.',
  dinner:'What is a homeland? Which four provinces did Iqbal want joined in 1930?',
  home:'Find Punjab, Sindh and Balochistan on a map of today’s Pakistan. Which of them touch each other?'});
NEXT.concept({id:'name-pakistan',name:'1933: a student makes the name',world:'w2',room:'2.5',
  sum:'In 1933 a student at Cambridge, Rahmat Ali, made up the name from places: P for Punjab, A for Afghania (the North-West Frontier), K for Kashmir, S for Sindh and TAN for Balochistan. It was first spelled Pakstan, and the i was added later. In 1933 it was only a name and an idea, not a country.',
  dinner:'Which place gave each letter of the name? Who had the dream, and who made the name?',
  home:'Make a name for your own team or club from the first letters of five places or five friends. Write it in big letters.'});

NEXT.misc({id:'name-bengal',c:'name-dream',kid:'Iqbal’s 1930 idea was about four provinces in the north-west. Bengal, far to the east, was not in it.',parent:'A child may blur the 1930 idea with later plans and add Bengal.',talk:'Ask: which four provinces did the gold ring join? Was Bengal one of them?'});
NEXT.misc({id:'name-house',c:'name-dream',kid:'A homeland is not one house. It is a whole land that a people feel is their own home.',parent:'A child may take the word home too literally.',talk:'Ask: what is the difference between your home and your homeland?'});
NEXT.misc({id:'name-iqbalnamed',c:'name-pakistan',kid:'Iqbal had the dream, but he did not make up the name. Rahmat Ali made it up in 1933.',parent:'Iqbal is the best-known name, so children often give him credit for everything.',talk:'Ask: who had the idea in 1930, and who made the name in 1933?'});
NEXT.misc({id:'name-countryalready',c:'name-pakistan',kid:'In 1933 it was only a name and an idea. There was no country with that name yet.',parent:'A child may think the name and the country appeared together.',talk:'Ask: can you have a name for something that does not exist yet? Think of naming a pet before you have one.'});
NEXT.misc({id:'name-random',c:'name-pakistan',kid:'The letters were not picked at random. Each one came from a place: P, A, K, S and TAN.',parent:'A child may think a made-up name is just random letters.',talk:'Ask: which letter came from which place?'});
NEXT.misc({id:'name-karachi',c:'name-pakistan',kid:'The K stands for Kashmir, not for Karachi.',parent:'Karachi is the best-known K place, so children often guess it.',talk:'Ask: which place gave each of the five letters?'});
NEXT.misc({id:'name-1947',c:'name-pakistan',kid:'The name was made in 1933. The country came in 1947, many years later.',parent:'A child may give the name and the country the same date, 1947.',talk:'Ask: what is the difference between making a name and making a country?'});

NEXT.episode({
  id:'w2-name',title:'The Poet’s Dream and a Name',world:'w2',room:'2.5',age:'8+',
  scene:'library',guest:'barkat',concepts:['name-dream','name-pakistan'],words:['homeland'],
  hook:[
    {who:'narrator',say:'Weeks later, winter fog fills the window of Master Barkat’s library, and everyone wears a shawl. SNAP! The trunk lid shuts on Danyal’s Question Book. Its torn corner is straight, with rust-brown dots. Zoya writes a note and says nothing.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Hmm, let me look closer. In the 1930 bundle there is a strip, with little blocks in its margin: P, A, K! It says: "the one with forty drawers, by the canal."'},
    {who:'zoya',face:'wow',say:'Forty drawers, by the canal... That is OUR map chest at Lantern House!'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Yes! Long before it was a museum, Lantern House was a small school. My grandfather Karim taught there, and the map chest was his.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'And Mithu once hid a seal in that chest. The old chest keeps many secrets.'},
    {who:'narrator',say:'Under the strip lies a copy of an old leaflet, a small printed paper the family kept. One word fills it in big letters: PAKSTAN. Two plain name cards lie beside it: ALLAMA MUHAMMAD IQBAL, POET, 1877-1938, and RAHMAT ALI, STUDENT.'},
    {who:'danyal',face:'wow',say:'Someone spelled it wrong! Where is the I?'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1393!'},
    {who:'zoya',face:'think',say:'1933, Mithu. The digits swapped again. But who first made up that name, and from what?'}
  ],
  predict:{q:'Before 1947 there was no country called Pakistan, but there was a name. Who first made up the name?',c:'name-pakistan',truth:'student',opts:[
    {k:'student',label:'A student, Rahmat Ali',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="50" cy="40" r="14" fill="#f0c9a0"/><path d="M32 88 Q32 60 50 60 Q68 60 68 88 Z" fill="#2f6b3a"/><rect x="40" y="68" width="20" height="14" rx="2" fill="#f2b63c"/><path d="M28 30 L50 18 L72 30 L50 38 Z" fill="#17395c"/></svg>'},
    {k:'iqbal',label:'The poet Iqbal',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="18" y="18" width="46" height="64" rx="4" fill="#fffdf6" stroke="#b99a63" stroke-width="3"/><path d="M26 36h30M26 48h30M26 60h18" stroke="#b99a63" stroke-width="3"/><path d="M82 14 L56 66 L52 76 L62 71 L86 18 Z" fill="#17395c"/></svg>',m:'name-iqbalnamed'},
    {k:'random',label:'Somebody who picked letters at random',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><text x="14" y="48" font-size="28" font-weight="bold" fill="#c8553d" transform="rotate(-18 14 48)">K</text><text x="52" y="40" font-size="28" font-weight="bold" fill="#2f6b3a" transform="rotate(14 52 40)">T</text><text x="26" y="86" font-size="28" font-weight="bold" fill="#17395c" transform="rotate(8 26 86)">P</text><text x="62" y="80" font-size="28" font-weight="bold" fill="#c98a14" transform="rotate(-12 62 80)">S</text></svg>',m:'name-random'}]},
  toyTip:'Switch on Iqbal’s idea to see his four provinces. Then tap the place cards to build the name, or press the big button.',
  toy:function(api){
    var S=api.state,ringBtn=null,LET=['P','A','K','S','TAN'],WID=[52,52,52,52,84],
      CARDS=[
        {k:'punjab',nm:'Punjab',sub:'',x:226,y:188,w:124,h:48,slot:0,iq:true},
        {k:'afghania',nm:'Afghania',sub:'North-West Frontier',x:8,y:132,w:182,h:48,slot:1,iq:true},
        {k:'kashmir',nm:'Kashmir',sub:'',x:296,y:132,w:118,h:48,slot:2,iq:false},
        {k:'sindh',nm:'Sindh',sub:'',x:196,y:286,w:118,h:48,slot:3,iq:true},
        {k:'baloch',nm:'Balochistan',sub:'',x:8,y:240,w:150,h:48,slot:4,iq:true},
        {k:'bengal',nm:'Bengal',sub:'(far east)',x:394,y:188,w:118,h:48,slot:-1,iq:false}
      ],
      CHAIN=['baloch','afghania','punjab','sindh'];
    S.t=0;S.ring=false;S.rA=0;S.ringSeen=false;S.msg='';S.msgT=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function card(k){var i;for(i=0;i<CARDS.length;i++){if(CARDS[i].k===k)return CARDS[i];}return CARDS[0];}
    function reset(){S.slots=[false,false,false,false,false];S.fl=[];S.word=false;S.wt=0;S.iDone=false;S.iA=0;S.run=false;S.nx=0;S.rt=0;S.msgT=0;}
    function filled(){var i,n=0;for(i=0;i<5;i++){if(S.slots[i])n++;}return n;}
    function flying(k){var i;for(i=0;i<S.fl.length;i++){if(S.fl[i].k===k)return true;}return false;}
    function note(m){S.msg=m;S.msgT=2.2;}
    function add(k){if(S.slots[k]||flying(k))return false;S.fl.push({k:k,t:0});snd('pop');return true;}
    function geo(){
      var g=8+30*S.iA,gaps=[8,8,g,8],tot=0,i,xs=[];
      for(i=0;i<5;i++){tot+=WID[i];}
      for(i=0;i<4;i++){tot+=gaps[i];}
      xs[0]=(520-tot)/2;
      for(i=0;i<4;i++){xs[i+1]=xs[i]+WID[i]+gaps[i];}
      return {xs:xs,g:g};
    }
    function finish(){
      api.ran({letters:LET.slice(),word:'PAKISTAN',places:5,iqbalPlaces:4});
      api.say('Five places gave the letters P, A, K, S and TAN. Then a little i was added.','gul');
    }
    reset();
    ringBtn=api.toggle('Iqbal’s idea, 1930',function(on){S.ring=on;if(on)S.ringSeen=true;});
    api.button('Make the name ▶',function(){
      reset();S.run=true;snd('whoosh');
    },'go big');
    api.button('Start again',function(){
      reset();
      if(S.ring&&ringBtn&&typeof ringBtn.onclick==='function')ringBtn.onclick();
      S.ring=false;
    });
    api.onPointer({down:function(x,y){
      var i,c;
      for(i=0;i<CARDS.length;i++){
        c=CARDS[i];
        if(x>=c.x-4&&x<=c.x+c.w+4&&y>=c.y-4&&y<=c.y+c.h+4){
          if(c.slot<0){note('Bengal: not in the name');snd('boing');}
          else if(S.slots[c.slot]||flying(c.slot)){note('That letter is already in the name.');}
          else add(c.slot);
          return;
        }
      }
    }});
    api.onTick(function(dt){
      var i,f;
      S.t+=dt;
      S.rA+=((S.ring?1:0)-S.rA)*Math.min(1,dt*6);
      S.iA+=((S.iDone?1:0)-S.iA)*Math.min(1,dt*6);
      if(S.msgT>0)S.msgT-=dt;
      if(S.run){
        S.rt+=dt;
        while(S.nx<5&&S.rt>=.3+S.nx){add(S.nx);S.nx++;}
        if(S.nx>=5)S.run=false;
      }
      for(i=S.fl.length-1;i>=0;i--){
        f=S.fl[i];f.t+=dt;
        if(f.t>=.55){S.slots[f.k]=true;S.fl.splice(i,1);snd('tap');}
      }
      if(!S.word&&filled()===5){S.word=true;S.wt=0;snd('ding');}
      if(S.word){S.wt+=dt;if(!S.iDone&&S.wt>=1){S.iDone=true;snd('sparkle');finish();}}
    });
    function chip(cx,cy,w,h,fill,stroke,tx,col,size){
      rr2(cx-w/2,cy-h/2,w,h,8);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();
      txt(tx,cx,cy+size*.36,size,col,'center','800');
    }
    function drawCard(c){
      var used=c.slot>=0&&S.slots[c.slot],bg=c.slot<0?'#e8e5dc':(used?'#eaf6d6':'#fffdf6'),ln=c.slot<0?'#cfcabb':(used?'#8fc06a':'#d9c79a'),
        tc=c.slot<0?'#8d8776':'#17395c';
      rr2(c.x,c.y,c.w,c.h,10);ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle=ln;ctx.lineWidth=3;ctx.stroke();
      if(c.sub){
        txt(c.nm,c.x+10,c.y+21,19,tc,'left','800');
        txt(c.sub,c.x+10,c.y+41,17,c.slot<0?'#8d8776':'#6b5a3a','left','700');
      }else{
        txt(c.nm,c.x+10,c.y+37,19,tc,'left','800');
      }
      if(used)chip(c.x+c.w-24,c.y+14,38,20,'#f2b63c','#c98a14',LET[c.slot],'#5a3a00',17);
    }
    api.onDraw(function(){
      var i,k,c,c2,gm=geo(),xs=gm.xs,n=filled(),f,e,px,py,s,w1,w2,w3,x0,wA,wI,wC,al;
      ctx.fillStyle='#f6ecd2';ctx.fillRect(0,0,520,340);
      /* the five letter slots */
      for(k=0;k<5;k++){
        rr2(xs[k],8,WID[k],44,8);
        if(S.slots[k]){
          ctx.fillStyle='#f2b63c';ctx.fill();ctx.strokeStyle='#c98a14';ctx.lineWidth=3;ctx.stroke();
          txt(LET[k],xs[k]+WID[k]/2,40,28,'#5a3a00','center','800');
        }else{
          ctx.fillStyle='rgba(255,255,255,.55)';ctx.fill();ctx.setLineDash([6,5]);ctx.strokeStyle='#cdb98a';ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([]);
          txt(LET[k],xs[k]+WID[k]/2,38,26,'rgba(23,57,92,.25)','center','800');
        }
      }
      if(S.iA>.02){
        s=Math.min(1,S.iA);px=xs[2]+WID[2]+gm.g/2;
        ctx.save();ctx.translate(px,30);ctx.scale(s,s);
        chip(0,0,30,44,'#e2574c','#b83a30','i','#ffffff',28);
        ctx.restore();
      }
      /* the word line and the status line */
      if(S.word){
        ctx.font='800 38px Quicksand, sans-serif';
        wA=ctx.measureText('PAK').width;wI=ctx.measureText('I').width;wC=ctx.measureText('STAN').width;
        x0=260-(wA+wC+wI*S.iA)/2;
        txt('PAK',x0,98,38,'#17395c','left','800');
        if(S.iA>.02){ctx.globalAlpha=Math.min(1,S.iA);txt('I',x0+wA,98,38,'#e2574c','left','800');ctx.globalAlpha=1;}
        txt('STAN',x0+wA+wI*S.iA,98,38,'#17395c','left','800');
        txt(S.msgT>0?S.msg:(S.iDone?'1933: only a name, not a country yet':'The first spelling'),260,124,19,S.iDone?'#c25b00':'#6b5a3a','center','800');
      }else{
        al=n?1:.65+.35*Math.sin(S.t*3);
        txt('Tap a place card. Its letters fly up.',260,92,19,'rgba(23,57,92,'+al.toFixed(2)+')','center','800');
        txt(S.msgT>0?S.msg:'Places in the name: '+n+' of 5',260,120,19,S.msgT>0?'#c25b00':'#8a5a00','center','800');
      }
      /* Iqbal's joining line (under the cards) */
      if(S.rA>.02){
        ctx.globalAlpha=S.rA;
        for(i=0;i<CHAIN.length-1;i++){
          c=card(CHAIN[i]);c2=card(CHAIN[i+1]);
          line2(c.x+c.w/2,c.y+c.h/2,c2.x+c2.w/2,c2.y+c2.h/2,'#f2b63c',5,[10,7]);
        }
        ctx.globalAlpha=1;
      }
      for(i=0;i<CARDS.length;i++)drawCard(CARDS[i]);
      if(S.rA>.02){
        ctx.globalAlpha=S.rA;
        for(i=0;i<CARDS.length;i++){
          c=CARDS[i];
          if(c.iq){rr2(c.x-5,c.y-5,c.w+10,c.h+10,13);ctx.strokeStyle='#f2b63c';ctx.lineWidth=5;ctx.stroke();}
        }
        panel(330,244,184,90,'#fff3cf','#f2b63c');
        txt('Iqbal, 1930:',422,268,19,'#17395c','center','800');
        txt('join these four',422,292,19,'#17395c','center','800');
        txt('No name yet',422,318,17,'#8a5a00','center','800');
        ctx.globalAlpha=1;
      }
      /* letters flying from a card to its slot */
      for(i=0;i<S.fl.length;i++){
        f=S.fl[i];c=card(['punjab','afghania','kashmir','sindh','baloch'][f.k]);
        e=Math.min(1,f.t/.55);e=1-Math.pow(1-e,3);
        px=c.x+c.w/2+(xs[f.k]+WID[f.k]/2-(c.x+c.w/2))*e;
        py=c.y+c.h/2+(30-(c.y+c.h/2))*e-Math.sin(Math.PI*e)*26;
        chip(px,py,WID[f.k]-8,40,'#f2b63c','#c98a14',LET[f.k],'#5a3a00',24);
      }
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='student'?'You said a student, Rahmat Ali. Yes! Look at the toy: five places each gave a letter, and together they made a name.':(E.pred==='iqbal'?'You said the poet Iqbal. Look at the toy again: his idea of 1930 had no name at all. The name came three years later, from someone else.':'You said somebody picked letters at random. Look at the toy again: every letter came from a place card, so the name was built from places.');}},
    {who:'gul',face:'think',say:'First the dream. In 1930, in the city of Allahabad, the poet and thinker Allama Muhammad Iqbal spoke at a big meeting. Allama means a very learned person.'},
    {who:'gul',face:'happy',say:'He said that four provinces (the big regions of a land) in the north-west should be joined into one state, one land run together. Most people there were Muslims.'},
    {who:'gul',face:'think',say:'The four were Punjab, the North-West Frontier (today called Khyber Pakhtunkhwa), Balochistan and Sindh, which was still ruled from Bombay then. That is the gold ring in the toy. Bengal, far to the east, was not in the idea.'},
    {who:'gul',face:'happy',say:'Iqbal called this a {{homeland}}: a land a people feel is their own home. He did not give it a name.'},
    {who:'zoya',face:'smug',say:'Detective note. Iqbal is famous for poems in Urdu and Persian, but this idea had no name. The name came from someone else, three years later.'},
    {who:'gul',face:'happy',say:'In 1933 a student at Cambridge, a university town in England, made up a name. His name was Rahmat Ali, and he built the name from places.'},
    {who:'zoya',face:'think',say:'P for Punjab. A for Afghania, his word for the North-West Frontier. K for Kashmir. S for Sindh. And TAN, the end of Balochistan.'},
    {who:'danyal',face:'cheer',say:'Letters from places, like alphabet soup! P, A, K, S, TAN... is there a bowl of it?'},
    {who:'gul',face:'happy',say:'At first it was spelled PAKSTAN. An i was added later, to make it easy to say. Pak also means pure, in Urdu and in Persian.'},
    {who:'gul',face:'think',say:'This was the first time the word Pakistan appeared. There was no country called Pakistan yet: only a name and an idea.'},
    {who:'gul',face:'happy',say:'In 1933 many leaders thought it was only a student’s dream. Not everyone agreed with the idea, and it took years to grow.'},
    {who:'mithu',face:'cheer',say:'Mithu keeps the i safe! Mithu keeps it very safe!'},
    {who:'gul',face:'smug',say:'So Iqbal dreamed of a Muslim homeland in the north-west, and Rahmat Ali made the name Pakistan from its places.'}
  ],
  why:[
    {q:'But WHY the north-west?',a:'Most people in those provinces were Muslims, and the four provinces lay next to each other.'},
    {q:'But WHY does a name matter?',a:'A name helps people talk about an idea and share it with others.'},
    {q:'But WHY did people call it a student’s dream?',a:'In 1933 it was only a name and an idea. Not everyone agreed with it, and it took years to grow.'}
  ],
  turn:[
    {type:'teach',c:'name-pakistan',q:'Mithu squawks: "Iqbal did not make up the name Pakistan!" Danyal says he did. Who is right?',opts:[{t:'Danyal: Iqbal made it up in 1930',m:'name-iqbalnamed'},'Mithu: Rahmat Ali made it up in 1933',{t:'Neither: the letters were random picks',m:'name-random'}],a:1,why:'Rahmat Ali, a student, made up the name in 1933, from places. Iqbal’s idea of 1930 had no name.',hint:'Look back at the two name cards. One was a poet and one was a student.'},
    {c:'name-pakistan',q:'In the name, what does the K stand for?',opts:['Kashmir',{t:'Karachi',m:'name-karachi'},'Kasur'],a:0,why:'K is for Kashmir. The five places were Punjab, Afghania, Kashmir, Sindh and Balochistan.',hint:'Read the slots from left to right. Which card flew into the K slot?'},
    {c:'name-pakistan',q:'Was Pakistan a country in 1933?',opts:['No, it was only a name and an idea then',{t:'Yes, it was already a big country',m:'name-countryalready'},'Yes, it had been one for 100 years'],a:0,why:'In 1933 it was only a name and an idea. There was no country with that name yet.',hint:'The toy showed a label under the word. What did it say?'},
    {type:'fill',c:'name-pakistan',q:'Rahmat Ali made up the name in ___.',bank:['1933',{t:'1947',m:'name-1947'},'1857'],a:'1933',why:'Rahmat Ali made up the name in 1933. The country came much later, in 1947.',hint:'Zoya fixed Mithu’s muddled digits in the library.'},
    {c:'name-dream',q:'Which places did Iqbal’s 1930 idea join?',opts:['Four provinces in the north-west',{t:'Four provinces and also Bengal',m:'name-bengal'},'Only the city of Lahore'],a:0,why:'Iqbal’s 1930 idea joined four north-west provinces: Punjab, the North-West Frontier, Sindh and Balochistan. Bengal was not in it.',hint:'Look at which cards the gold ring joined.'},
    {c:'name-dream',uses:['homeland'],q:'What is a homeland?',opts:['A land people feel is home',{t:'One single house with one door',m:'name-house'},'A hotel where guests stay a night'],a:0,why:'A homeland is a whole land that a people feel is their own home. It is not one house.',hint:'Put the two small words together: home and land.'},
    {c:'name-pakistan',transfer:true,q:'A new cricket club takes letters from five village names to make its own name. Who in our story did the same thing?',opts:['Rahmat Ali, with five place names',{t:'Nobody, letters are always random',m:'name-random'},{t:'Iqbal, with his idea of 1930',m:'name-iqbalnamed'}],a:0,why:'Rahmat Ali built the name from letters of five places, just like the cricket club.',hint:'Who joined letters from places to make a name?'}
  ],
  more:[
    {c:'name-dream',q:'Which sentence about Iqbal’s idea of 1930 is true?',opts:[{t:'It put Bengal inside the homeland',m:'name-bengal'},'It did not give the homeland a name',{t:'It was about building one big house',m:'name-house'}],a:1,why:'Iqbal spoke of a homeland in the north-west. He did not name it, and Bengal was not in it.'},
    {c:'name-dream',q:'A family says, “This whole land is our homeland.” What do they mean?',opts:['The land feels like their own home',{t:'They have one big house on that land',m:'name-house'},'They are visiting it on a short trip'],a:0,why:'A homeland is a whole land that a people feel is their own home.'},
    {c:'name-pakistan',q:'How was the name Pakistan built?',opts:[{t:'From letters picked just by chance',m:'name-random'},{t:'From letters of Karachi and Lahore',m:'name-karachi'},'From parts of the names of places'],a:2,why:'Each part came from a place: P, A, K, S and TAN.'},
    {c:'name-pakistan',q:'A child hears the word Pakistan in 1935. What could the child truly say about it?',opts:[{t:'It is a country with its own map',m:'name-countryalready'},'It is a new name linked to an idea',{t:'The poet Iqbal made up that word',m:'name-iqbalnamed'}],a:1,why:'Rahmat Ali made up the name in 1933. In 1935 there was no country with that name.'}
  ],
  recall:[
    {c:'league-founded',q:'Which came first: the Congress party or the Muslim League?',opts:['The Congress party, back in 1885',{t:'The Muslim League, in 1906',m:'league-leaguefirst'},{t:'Neither, they are celebrations',m:'league-birthday'}],a:0,why:'Congress began in 1885 and the Muslim League in 1906, so Congress came first.',hint:'Think of the two badges on the station table. One was older.'},
    {c:'league-bengal',q:'In 1905 the British split the province of Bengal. What happened in 1911?',opts:['It was joined again',{t:'It stayed split for ever',m:'league-forever'},'It was split up even more'],a:0,why:'In 1911 Bengal was joined together again, six years after the split.',hint:'Think of the split province at the station.'},
    {c:'syed-education',q:'When did Sir Syed start what became the college at Aligarh?',opts:['In 1875',{t:'In 1857',m:'syed-yearswap'},'In 1906'],a:0,why:'Sir Syed started the school at Aligarh in 1875. It became a college in 1877. The year 1857 has the digits swapped.',hint:'Think of the inkpot and the library. Watch the order of the digits.'}
  ],
  gadget:{id:'letter-blocks',name:'Letter Blocks',line:'P, A, K, S, TAN, and one little i. Mithu keeps hiding the i.'},
  next:{beats:[
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'In 1940 my grandfather Karim took the train to Lahore for a huge meeting in a park. Here is that bundle.'},
    {who:'gul',face:'happy',say:'Then we go to Lahore too. The park is still there. Wrap up warm.'},
    {who:'danyal',face:'cheer',say:'Lahore! Can we eat on the way? Please?'},
    {who:'zoya',face:'think',say:'I am bringing the strips and the bundle. A good detective keeps her {{evidence}} close.'}
  ],teaser:'The resolution in the park'}
});
})();
