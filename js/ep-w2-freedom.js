/* World 2, chapter 7 (room 2.7, the finale): The Plan and the Day. In 1947 it went step by step: Mountbatten (March), the 3 June Plan,
   the Indian Independence Act (July), then 14 August (Pakistan; India 15 August); the boundary was announced on 17 August.
   Canvas toy: a calendar strip, March to August, and five shuffled cards. Tap a card, then its place. The day counts show 27, 31 and 14
   (June after the 3rd, July, August to the 14th); the total is never shown. Case: the strip caught in the hinge, the hinge is guilty. */
(function(){
PL.word({id:'independence',w:'independence',say:'in-dee-PEN-dens',room:'2.7',mean:'Being free to rule yourselves, with no other country in charge.',ex:'Pakistan gained its independence on 14 August 1947.',root:'From the Latin word dependere, which means to hang from, and in, which means not. Not hanging on anyone else.',ur:'آزادی',formal:'Independence is when a country governs itself and is not ruled by another country.'});

NEXT.concept({id:'june3-steps',name:'A new country, step by step',world:'w2',room:'2.7',
  sum:'In 1947 it went step by step: Lord Mountbatten arrived as the last Viceroy in March, the 3 June Plan was announced on the radio, Britain’s parliament passed the Indian Independence Act in July, and then came 14 August.',
  dinner:'Why do you think a new country does not begin in one morning with no plan? What had to happen first?',
  home:'Make five cards for a calendar strip: March, 3 June, July, 14 August and 17 August. Shuffle them, then put them in order.'});
NEXT.concept({id:'june3-day',name:'Independence on 14 August 1947',world:'w2',room:'2.7',
  sum:'Pakistan became independent on 14 August 1947, and Muhammad Ali Jinnah became its first Governor-General in August 1947. India celebrates 15 August. The boundary between the two countries was announced on 17 August.',
  dinner:'Pakistan and India each keep their own independence day. Which comes first, and why might the two days be different?',
  home:'Look at a calendar. Circle 14 August and 15 August. Which country keeps which day?'});

NEXT.misc({id:'june3-oneday',c:'june3-steps',kid:'Pakistan did not appear in one morning with no plan. A plan came in June and a law in July, and then came the day.',parent:'A child may think a country begins suddenly, like a switch. In 1947 there were months of steps first.',talk:'Ask: what had to happen first, before 14 August 1947?'});
NEXT.misc({id:'june3-1940',c:'june3-steps',kid:'In 1940 a big meeting in Lahore asked for independent states. Pakistan became a free country in 1947.',parent:'A child may mix up the 1940 resolution with independence itself. The resolution asked; independence came in 1947.',talk:'Ask: what happened in 1940, and what happened in 1947?'});
NEXT.misc({id:'june3-act',c:'june3-steps',kid:'An Act is a law. The Indian Independence Act was passed by Britain’s parliament in July 1947. It was not a play.',parent:'The word Act has two meanings, and a child may picture a play.',talk:'Ask: what are two different meanings of the word act?'});
NEXT.misc({id:'june3-months',c:'june3-steps',kid:'Months are not all the same length. June after the 3rd has 27 days, July has 31 and August to the 14th has 14. Add all three.',parent:'A child may guess two months of 30 days instead of counting each month on its own.',talk:'Ask: which months have 30 days and which have 31? How can you check?'});
NEXT.misc({id:'june3-15',c:'june3-day',kid:'Pakistan celebrates 14 August. India celebrates 15 August. Each country keeps its own day.',parent:'A child may think both countries share one day, or may give India’s date for Pakistan.',talk:'Ask: which of the two days comes first, and which country keeps it?'});
NEXT.misc({id:'june3-border',c:'june3-day',kid:'The boundary, the line between the two countries, was announced on 17 August, after the 14th. Becoming free and drawing the line were two different things.',parent:'A child may mix up the day the country began with the day the boundary was announced.',talk:'Ask: what is a boundary? Why is it not the same as independence?'});
NEXT.misc({id:'june3-mountbatten',c:'june3-day',kid:'Lord Mountbatten was the last Viceroy. Muhammad Ali Jinnah became Pakistan’s first Governor-General.',parent:'A child may think the last Viceroy became Pakistan’s Governor-General. Mountbatten became the Governor-General of India.',talk:'Ask: who was the last Viceroy, and who was Pakistan’s first Governor-General?'});

NEXT.episode({
  id:'w2-freedom',title:'The Plan and the Day',world:'w2',room:'2.7',age:'8+',
  scene:'lanternHouse',guest:'barkat',concepts:['june3-steps','june3-day'],words:['independence'],
  hook:[
    {who:'narrator',say:'Master Barkat comes in under the bunting, the little flags on strings. He carries the green tin trunk, and its hinge squeaks all the way to the map table.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Good morning, everyone! Here is the last bundle, marked 1947. Oh dear. The bus bumped over a hole, and now the pages are jumbled.'},
    {who:'narrator',say:'Six torn strips lie in a row on the map table. One is still missing. Mithu sits on the trunk, very still, and Zoya narrows her eyes at him.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1974!'},
    {who:'danyal',face:'cheer',say:'1947, Mithu. The 4 comes before the 7. Master Barkat, do the letters say anything about lunch?'},
    {who:'barkat',face:'think',holds:{barkat:'magnifier'},say:'Hmm, let me look closer. My grandfather Karim wrote that in March a new {{viceroy|Viceroy}} came, and in June, on the radio, there was a plan.'},
    {who:'barkat',face:'happy',say:'In July, a law was made in London. Then came a great day. No lunch, Danyal, but one letter does mention mangoes.'},
    {who:'narrator',say:'Two name cards stand beside the bundle, with names only and no faces: LORD MOUNTBATTEN, LAST VICEROY, and MUHAMMAD ALI JINNAH, {{quaid-e-azam|QUAID-E-AZAM}}.'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'Chalo, the days are all mixed up. Which came first, and how did a new country begin?'}
  ],
  predict:{q:'How did Pakistan become free in 1947?',c:'june3-steps',truth:'steps',opts:[
    {k:'steps',label:'A plan, a law, then the day',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="10" y="62" width="22" height="26" rx="3" fill="#f2b63c"/><rect x="39" y="46" width="22" height="42" rx="3" fill="#f2b63c"/><rect x="68" y="28" width="22" height="60" rx="3" fill="#f2b63c"/><path d="M79 28 L79 12 L94 17 L79 22" fill="#e2574c" stroke="#e2574c" stroke-width="2"/></svg>'},
    {k:'oneday',label:'All in one day, with no plan',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><text x="50" y="46" font-size="26" text-anchor="middle" fill="#8d8776">one</text><text x="50" y="76" font-size="26" text-anchor="middle" fill="#8d8776">day</text></svg>',m:'june3-oneday'},
    {k:'1940',label:'It had already been free since 1940',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="14" y="18" width="72" height="66" rx="8" fill="#ffffff" stroke="#b99a63" stroke-width="3"/><rect x="14" y="18" width="72" height="18" rx="8" fill="#e2574c"/><text x="50" y="68" font-size="24" text-anchor="middle" fill="#17395c">1940</text></svg>',m:'june3-1940'}]},
  toyTip:'Tap a card, then tap its place on the strip. Try the day counts, or press the big button to place them all.',
  toy:function(api){
    var S=api.state,PLACES=['mar','apr','may','jun','jul','a14','a15','a17'],MONTHS=['Mar','Apr','May','Jun','Jul'],
      CARDS=[{d:'Mar',e:'Mountbatten arrives',at:'mar'},{d:'3 Jun',e:'The Plan (radio)',at:'jun'},{d:'Jul',e:'A law, in London',at:'jul'},
             {d:'14 Aug',e:'Pakistan is free',at:'a14'},{d:'17 Aug',e:'Boundary announced',at:'a17'}],
      TRAY=[2,4,0,3,1],TX=8,TW=310,TH=36;
    /* TRAY = which card sits in each slot of the tray (shuffled). S.put[k] = 1 when card k (0 to 4, in calendar order) is stuck on the strip. */
    S.put=[0,0,0,0,0];S.when=[0,0,0,0,0];S.sel=-1;S.t=0;S.run=0;S.rt=0;S.idx=0;S.wob=0;S.wobCard=-1;S.days=false;S.msg='';S.msgT=0;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function count(){var k,n=0;for(k=0;k<5;k++){if(S.put[k])n++;}return n;}
    function filledAt(p){var k;for(k=0;k<5;k++){if(S.put[k]&&CARDS[k].at===p)return k;}return -1;}
    function note(m){S.msg=m;S.msgT=2.4;}
    function slotAt(x,y){
      var s;
      if(x<TX||x>TX+TW)return -1;
      for(s=0;s<5;s++){if(y>=136+s*40&&y<=136+s*40+TH)return s;}
      return -1;
    }
    function placeAt(x,y){
      var i;
      if(y<38||y>110)return null;
      if(x<296){i=Math.floor((x-8)/58);return (i>=0&&i<=4)?PLACES[i]:null;}
      if(x<300)return null;
      if(x<373)return 'a14';
      if(x<443)return 'a15';
      if(x<=512)return 'a17';
      return null;
    }
    function finish(){
      S.run=0;S.sel=-1;
      api.ran({placed:5,order:['Mar','3 Jun','Jul','14 Aug','17 Aug'],june:27,july:31,august:14});
      api.say('All five cards are in place, from March to August. It went step by step.','gul');
    }
    function stick(k){
      S.put[k]=1;S.when[k]=S.t;snd('ding');
      if(count()>=5)finish();
    }
    api.toggle('Show the day counts',function(on){S.days=on;});
    api.button('Place them all ▶',function(){
      S.put=[0,0,0,0,0];S.sel=-1;S.run=1;S.rt=0;S.idx=0;S.wob=0;S.msgT=0;snd('whoosh');
    },'go big');
    api.button('Start again',function(){
      S.put=[0,0,0,0,0];S.sel=-1;S.run=0;S.rt=0;S.idx=0;S.wob=0;S.msgT=0;
    });
    api.onPointer({down:function(x,y){
      var s,k,p;
      if(S.run)return;
      s=slotAt(x,y);
      if(s>=0){k=TRAY[s];if(!S.put[k]){S.sel=k;snd('tap');}return;}
      p=placeAt(x,y);
      if(!p)return;
      if(S.sel<0){note('Tap a card first.');return;}
      if(CARDS[S.sel].at===p){k=S.sel;S.sel=-1;stick(k);}
      else{S.wob=.6;S.wobCard=S.sel;snd('boing');api.say((p.charAt(0)==='a'&&CARDS[S.sel].at.charAt(0)==='a')?'Look at the day on the card.':'Look at the month on the card.','gul');}
    }});
    api.onTick(function(dt){
      S.t+=dt;
      if(S.wob>0)S.wob-=dt;
      if(S.msgT>0)S.msgT-=dt;
      if(S.run){
        S.rt+=dt;
        while(S.idx<5&&S.rt>=.6+S.idx){S.put[S.idx]=1;S.when[S.idx]=S.t;S.idx++;snd('ding');}
        if(S.idx>=5&&S.rt>=5.0)finish();
      }
    });
    function pop(k){return .5+.5*Math.min(1,(S.t-S.when[k])/.25);}
    function tick(cx,cy,sc,col){
      ctx.save();ctx.translate(cx,cy);ctx.scale(sc,sc);ctx.strokeStyle=col||'#17395c';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(-3,7);ctx.lineTo(9,-8);ctx.stroke();ctx.restore();
    }
    function monthBlock(i){
      var x=8+i*58,k=filledAt(PLACES[i]),on=k>=0;
      rr2(x,38,56,72,8);ctx.fillStyle=on?'#f2b63c':'#fffaf0';ctx.fill();ctx.strokeStyle=on?'#c98a14':'#b99a63';ctx.lineWidth=3;ctx.stroke();
      txt(MONTHS[i],x+28,64,19,'#17395c','center','800');
      if(on)tick(x+28,90,pop(k));
    }
    function dayMark(cx,r,p,label,size){
      var k=filledAt(p),on=k>=0,sc=on?pop(k):1;
      if(p==='a15'){circ(cx,88,r,'#e1ebf4','#8fa9c0',2);txt(label,cx,94,size,'#4a6a8a','center','800');return;}
      circ(cx,88,r*sc,on?'#f2b63c':'#fffaf0',on?'#2f8f4a':'#b99a63',on?5:3);
      txt(label,cx,95,size,'#17395c','center','800');
    }
    function lab(label,num,y){
      txt(label,334,y,17,'#17395c','left','700');
      txt(num,334,y+26,23,'#c25b00','left','800');
    }
    function card(s){
      var k=TRAY[s],c=CARDS[k],y=136+s*40,on=!!S.put[k],sel=(S.sel===k),off=0;
      if(on){
        rr2(TX,y,TW,TH,8);ctx.fillStyle='#dff0d4';ctx.fill();ctx.strokeStyle='#7fb56a';ctx.lineWidth=2;ctx.stroke();
        txt(c.d,TX+12,y+25,19,'#4a6a4a','left','800');txt(c.e,TX+84,y+25,17,'#4a6a4a','left','700');
        tick(TX+TW-20,y+18,.8,'#2f8f4a');
        return;
      }
      if(S.wob>0&&S.wobCard===k)off=Math.sin(S.t*45)*7*Math.min(1,S.wob/.3);
      rr2(TX+off,y-(sel?2:0),TW,TH,8);ctx.fillStyle=sel?'#fff1c2':'#ffffff';ctx.fill();
      ctx.strokeStyle=sel?'#e08a00':'#b99a63';ctx.lineWidth=sel?4:2;ctx.stroke();
      txt(c.d,TX+off+12,y+25-(sel?2:0),19,'#8a3b00','left','800');
      txt(c.e,TX+off+84,y+25-(sel?2:0),17,'#17395c','left','700');
    }
    api.onDraw(function(){
      var i,n=count(),s,msg;
      ctx.fillStyle='#fbf1d6';ctx.fillRect(0,0,520,340);
      txt('1947: March to August',10,28,22,'#17395c','left','800');
      txt('Placed: '+n+' of 5',510,28,19,'#8a5a00','right','800');
      for(i=0;i<5;i++)monthBlock(i);
      rr2(300,38,212,72,8);ctx.fillStyle='#fffaf0';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=3;ctx.stroke();
      txt('August',310,62,19,'#17395c','left','800');
      dayMark(338,19,'a14','14',20);dayMark(408,13,'a15','15',17);dayMark(478,19,'a17','17',20);
      txt('India: 15 August',408,127,17,'#4a6a8a','center','700');
      for(s=0;s<5;s++)card(s);
      panel(322,136,190,198,'rgba(255,253,246,.96)','#e0cfa4');
      if(S.days){
        lab('June after the 3rd:','27 days',160);lab('July:','31 days',226);lab('August to the 14th:','14 days',292);
      }else{
        if(n>=5)msg='All five are in place. Now try the day counts.';
        else if(S.msgT>0)msg=S.msg;
        else if(S.sel>=0)msg='Now tap its place on the strip.';
        else msg='Tap a card. Then tap its place on the strip.';
        ctx.font='700 19px Quicksand, sans-serif';ctx.fillStyle=(n===0&&S.sel<0&&S.msgT<=0)?'rgba(23,57,92,'+(.65+.35*Math.sin(S.t*3)).toFixed(2)+')':'#17395c';ctx.textAlign='left';
        wrap(msg,334,166,166,26);
      }
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='steps'?'You said a plan, a law, then the day. Yes! Look at the strip: the cards stuck in that order, from March to August.':(E.pred==='oneday'?'You said it all happened in one day, with no plan. Look at the strip: the cards stick in different months, from March to August.':'You said it was free since 1940. Look at the strip: every card sits in 1947, between March and August.');}},
    {who:'gul',face:'happy',say:'Step one. In March 1947, Lord Mountbatten arrived as the last {{viceroy|Viceroy}} of British India.'},
    {who:'zoya',face:'smug',say:'Step two. On 3 June a plan was announced on the radio: British India would be divided into two countries. That is a {{partition}} too, the partition of India in 1947, not the Bengal one.'},
    {who:'gul',face:'think',say:'Step three. In July, Britain’s parliament, the group that makes its laws, passed the Indian Independence Act. Here, Act means a law, not a play.'},
    {who:'danyal',face:'worry',say:'A law, not a play? I brought my clapping hands for nothing.'},
    {who:'gul',face:'happy',say:'Step four. On 14 August 1947 Pakistan became a free country. That is {{independence}}: being free to rule yourselves.'},
    {who:'gul',face:'happy',say:'Muhammad Ali Jinnah became its first Governor-General in August 1947. That is the country’s top official in those first years.'},
    {who:'zoya',face:'think',say:'But India celebrates 15 August. Why are there two days?'},
    {who:'gul',face:'happy',say:'The law named 15 August. Pakistan held its ceremonies, its special events, on 14 August, and Pakistan celebrates 14 August. Each country keeps its own day.'},
    {who:'gul',face:'think',say:'On 17 August the boundary was announced: the line that shows where one country ends and the other begins. People still discuss how it was drawn.'},
    {who:'gul',face:'think',say:'It was a very hard time too. Millions of people had to leave their homes, and very many people lost their lives. The crate called The Quiet Room tells this part, with care.'},
    {who:'narrator',say:'The room is quiet for a moment. Then Danyal lifts the trunk lid to put the 1947 bundle away. SQUEAK! A last torn strip is caught in the hinge, the joint that lets the lid swing. It has a little calendar page and a 14 in its margin.'},
    {who:'zoya',face:'wow',say:'The hinge itself! Evidence. One: the lid snapped shut and cut Danyal’s samosa neatly in two. Two: the torn edge of the 1857 strip has tiny rust-brown dots. Three: the trunk was opened and shut a thousand times.'},
    {who:'zoya',face:'smug',say:'Four: Mithu’s nibble on a train ticket was jagged, with uneven edges, but the strips are straight. Five: the lid snapped on Danyal’s Question Book and tore it straight, with rust dots.'},
    {who:'zoya',face:'cheer',say:'The tearer is the HINGE! Every time the lid slammed, the sharp, rusty hinge caught the top letter.'},
    {who:'zoya',face:'worry',say:'Sorry, Mithu.'},
    {who:'mithu',face:'cheer',say:'Mithu has no teeth! Mithu said so!'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Then I will mend it. A few strokes with my little file, and the hinge is smooth. It still squeaks, but it will not tear anything again.'},
    {who:'narrator',say:'Bibi Gul glues the seven strips in a row on a card. The doodles in the margins make a picture timeline, pictures in time order. It shows a ship, a crown, an inkpot, two badges, blocks with P A K, a scroll and a calendar page.'},
    {who:'barkat',face:'think',holds:{barkat:'magnifier'},say:'Hmm, let me read it. To whoever opens this trunk: these letters tell our family’s long road, from the Company’s ships to this morning. Keep them safe in my old map chest, the one with forty drawers, by the canal.'},
    {who:'barkat',face:'happy',say:'Then go and meet our land: its mountains, rivers and people. Today our new country begins. Karim, Qandeelpur, 14 August 1947.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'New label for the trunk: HINGE. GUILTY. DO NOT BLAME PARAKEETS.'},
    {who:'narrator',say:'Danyal slides the letters into the old map chest, drawer 1947, just as Karim asked. Mithu watches from his perch, very proud of having no teeth.'},
    {who:'gul',face:'happy',say:'After a plan in June and a law in July, Pakistan became a free country on 14 August 1947.'}
  ],
  why:[
    {q:'But WHY did it happen so fast?',a:'After the Second World War, a huge war across many countries, Britain wanted to leave quickly. Leaders could not agree on one united plan. Historians still discuss whether the speed was wise.'},
    {q:'But WHY did it need a law?',a:'Britain’s parliament, its law-making group, had to pass a law to hand over power. That law was the Indian Independence Act, in July 1947.'},
    {q:'But WHY does India celebrate the 15th?',a:'The law named 15 August. Pakistan held its ceremonies on the 14th. Each country keeps its own day.'}
  ],
  turn:[
    {type:'teach',c:'june3-steps',q:'Mithu squawks: "How did Pakistan begin? Did it just appear one morning?" What do you tell him?',opts:[{t:'Yes: it just appeared one morning',m:'june3-oneday'},'No: first came a plan, then a law',{t:'No: it was free already in 1940',m:'june3-1940'}],a:1,why:'A plan in June and a law in July came first. Pakistan became a free country on 14 August 1947, not in 1940.',hint:'Look at the strip. Which cards come before the 14 Aug card?'},
    {type:'order',c:'june3-steps',q:'Put these in order, earliest first.',items:['Mountbatten arrives (March 1947)','The 3 June Plan','The Independence law (July)','Pakistan is free (14 August)','The boundary is announced (17 August)'],why:'It went step by step: March, 3 June, July, 14 August, then 17 August.',hint:'Look at the month on each card. The strip runs from March to August.'},
    {c:'june3-day',q:'Which day does Pakistan celebrate as Independence Day?',opts:['14 August',{t:'15 August',m:'june3-15'},{t:'17 August',m:'june3-border'}],a:0,why:'Pakistan celebrates 14 August. India celebrates 15 August, and the boundary was announced on 17 August.',hint:'Pakistan’s day comes first, before India’s.'},
    {c:'june3-steps',q:'What was the Indian Independence Act of 1947?',opts:['A law passed in London in July',{t:'A play put on in London in July',m:'june3-act'},'A speech given in a park in July'],a:0,why:'Britain’s parliament, its law-making group, passed the Indian Independence Act in July 1947. Here, Act means a law, not a play.',hint:'Remember what Bibi Gul said about the word Act.'},
    {c:'june3-day',q:'Who became Pakistan’s first Governor-General, the country’s top official in those first years?',opts:['Muhammad Ali Jinnah, of the League',{t:'Lord Mountbatten, the Viceroy',m:'june3-mountbatten'},'Allama Muhammad Iqbal, the poet'],a:0,why:'Muhammad Ali Jinnah became Pakistan’s first Governor-General in August 1947. Lord Mountbatten was the last Viceroy.',hint:'Think of the two name cards. Which one was for the Quaid-e-Azam?'},
    {type:'num',hard:true,c:'june3-steps',q:'How many days after the 3 June Plan was 14 August?',a:72,unit:'days',min:0,max:200,step:1,wrong:{'60':'june3-months'},why:'27 days left in June, 31 in July and 14 in August: 27 + 31 + 14 = 72.',hint:'Turn on the day counts: 27 + 31 + 14.'},
    {c:'june3-steps',transfer:true,q:'A town builds a new playground: first a plan, then permission, then opening day. Which is like 1947?',opts:['A plan, permission, then opening day',{t:'It opened one morning, with no plan at all',m:'june3-oneday'},{t:'It had been open for years already',m:'june3-1940'}],a:0,why:'A plan, then permission, then the day. That is how 1947 went: a plan in June, a law in July, then 14 August.',hint:'Which one has steps in order, just like the cards on the strip?'}
  ],
  more:[
    {c:'june3-steps',q:'Which of these had to happen before Pakistan’s first Independence Day?',opts:['Britain’s parliament passing a law','The new boundary being announced',{t:'Nothing: it all came in one morning',m:'june3-oneday'}],a:0,why:'The Indian Independence Act was passed in July. Independence came on 14 August.'},
    {c:'june3-steps',q:'A family hears the 3 June Plan on the radio in 1947. What has just been announced?',opts:[{t:'Pakistan is already free, from this day',m:'june3-oneday'},'British India will become two countries','The exact boundary line is now decided'],a:1,why:'The plan said British India would be divided into two countries. A law in July and independence on 14 August came later.'},
    {c:'june3-day',q:'It is 16 August 1947. What is true on this day?',opts:[{t:'The boundary has already been announced',m:'june3-border'},'Pakistan is still waiting to become free','Pakistan is free. The boundary comes later'],a:2,why:'Pakistan became free on 14 August. The boundary was announced on 17 August.'},
    {c:'june3-day',q:'Zoya’s pen friend lives in India. On which day does their country celebrate independence?',opts:['15 August',{t:'14 August',m:'june3-15'},{t:'17 August',m:'june3-border'}],a:0,why:'India celebrates 15 August. Pakistan celebrates 14 August. Each country keeps its own day.'}
  ],
  recall:[
    {c:'lahore-resolution',q:'What word did the 1940 resolution use for the lands it asked for?',opts:['Independent states',{t:'The country Pakistan',m:'lahore-wordused'},'A bigger British India'],a:0,why:'The 1940 resolution asked for independent states. Some newspapers called it the Pakistan Resolution, but its text did not use the word Pakistan.',hint:'Think of the big meeting in Minto Park, Lahore.'},
    {c:'name-pakistan',q:'A student made up the name Pakistan from the names of places. Which place is the K?',opts:['Kashmir',{t:'Karachi',m:'name-karachi'},'Khyber'],a:0,why:'The K stands for Kashmir. P is Punjab, A is Afghania, S is Sindh and TAN is Balochistan.',hint:'Think of the Letter Blocks: P, A, K, S and TAN.'},
    {c:'league-founded',q:'What is a political party?',opts:['A group who share ideas on how to rule a land',{t:'A big celebration with music and cake',m:'league-birthday'},'A trading business from far across the sea'],a:0,why:'A political party is a group of people who share ideas about how a land should be run. Congress and the Muslim League were two of them.',hint:'Think of Congress and the Muslim League.'}
  ],
  gadget:{id:'calendar-strip-1947',name:'1947 Calendar Strip',line:'March to August 1947. Mithu circled 14 August twice.'},
  next:{beats:[
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'My grandfather asked us to meet our land: its mountains, rivers and people. I never went. Will you go, for him?'},
    {who:'danyal',face:'cheer',say:'Mountains AND rivers? I am packing snacks right now.'},
    {who:'zoya',face:'smug',say:'Riddle: I have mountains but no stone, and rivers with no water of their own. What am I?'},
    {who:'mithu',face:'cheer',say:'Mithu will keep it safe!'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'No, Mithu. But you may come along.'}
  ],to:'w3-where',teaser:'Coming next: Where in the World?'}
});
})();
