/* World 2 "Letters on the Long Road", chapter 2 (room 2.2): The Summer of 1857. In 1857 many soldiers and others rose up against the Company's rule; from 1858 the British Crown ruled India through a Viceroy.
   Canvas toy: the Before-After Viewer, five panels that flip from 1857 to 1858 (Who rules, Top official, The army, The emperor, The law). Years strip shows 1600, 1757 and 1858.
   Sum in worked/fade: 1858 - 1757 = 101; 1858 - 1843 = 15; 1858 - 1849 = 9. Case: strip 2 in the 1857 bundle (a crown); hinge clue: rust-brown dots on the torn edge. */
(function(){
PL.word({id:'war-of-independence',w:'War of Independence',say:'WOR ov in-dih-PEN-dens',room:'2.2',mean:'One of the names for 1857, when many soldiers and other people rose up against the Company’s rule. Many people in Pakistan and India use this name.',ex:'Many books in Pakistan call the rising of 1857 the War of Independence.',root:'Independence comes from Latin words meaning not hanging from someone else: being free of another’s rule.',ur:'جنگِ آزادی',formal:'The name used in the Pakistan Studies syllabus and many Pakistani and Indian books for the 1857 rising; British books of the time said the Mutiny, and many historians say the Rebellion or Uprising of 1857.'});
PL.word({id:'viceroy',w:'Viceroy',say:'VYS-roy',room:'2.2',mean:'An official who ruled India for the British queen or king after 1858.',ex:'From 1858 a Viceroy ruled India for the Queen.',root:'From French: vice means in place of, and roi means king. A viceroy rules in place of the king or queen.',ur:'وائسرائے',formal:'The Viceroy was the British Crown’s representative and the top official in India from 1858 until 1947.'});

NEXT.concept({id:'war57-causes',name:'1857: many people rose up',world:'w2',room:'2.2',
  sum:'In 1857 many soldiers and other people rose up against the Company’s rule, beginning at Meerut on 10 May and going on into 1858. People had many reasons together, and historians use different names for it.',
  dinner:'Why do you think different people give the same year different names? What could each name stress?',
  home:'Ask two people to tell you about the same family event. How do their stories differ, and why?'});
NEXT.concept({id:'war57-crown',name:'1858: the Crown takes over',world:'w2',room:'2.2',
  sum:'From 1858 the British government, the Crown, ruled India itself through a Viceroy. The Company lost its power, and the last Mughal emperor, Bahadur Shah Zafar, was sent away to Rangoon.',
  dinner:'What changed in 1858: who ruled, who led for the Queen, and what happened to the Mughal emperor?',
  home:'Fold a paper in half. On one side draw 1857, on the other 1858. Write who ruled on each side.'});

NEXT.misc({id:'war57-onename',c:'war57-causes',kid:'Different people call 1857 by different names: the War of Independence, the Mutiny, the Rebellion or Uprising of 1857.',parent:'A child may think history always has one agreed name.',talk:'Ask: why might two people name the same event differently?'});
NEXT.misc({id:'war57-onereason',c:'war57-causes',kid:'People had many reasons together: lands taken, high taxes, and worries about customs and faiths. Historians weigh them differently.',parent:'Children like one clear cause. Most big events have several.',talk:'Ask: can you name two different reasons people might have had?'});
NEXT.misc({id:'war57-companystill',c:'war57-crown',kid:'After 1858 the Company did not rule any more. The British government, the Crown, ruled India itself.',parent:'A child may think nothing changed after the rising.',talk:'Ask: look at the Who rules panel before and after. What changed?'});
NEXT.misc({id:'war57-mughalwon',c:'war57-crown',kid:'The Mughal emperor did not get his empire back. It ended in 1857, and in 1858 he was sent away to Rangoon.',parent:'A child may think the rising was won by the people it was about.',talk:'Ask: what happened to the emperor panel in the viewer?'});
NEXT.misc({id:'war57-crownyear',c:'war57-crown',kid:'The Crown took over in 1858, not 1857. 1857 was the year of the rising. So from 1757 to the end of Company rule is 101 years, not 100.',parent:'A child may mix up the year of the rising with the year Crown rule began.',talk:'Ask: which year did the rising begin, and which year did the Company lose its power?'});
NEXT.misc({id:'war57-hat',c:'war57-crown',kid:'Here, the Crown means the British queen and her government, not a gold hat.',parent:'Crown has an everyday meaning, a king’s hat, and a second meaning, the rule of a king or queen.',talk:'Ask: can a word mean a thing and also an idea? Can you think of another one?'});
NEXT.misc({id:'war57-viceroyking',c:'war57-crown',kid:'The Viceroy was a British official who ruled India for the Queen. He was not a Mughal emperor or an Indian king.',parent:'A child may take any grand title for a king.',talk:'Ask: vice means in place of. Who was the Viceroy in place of?'});

NEXT.episode({
  id:'w2-1857',title:'The Summer of 1857',world:'w2',room:'2.2',age:'10+',
  scene:'lanternHouse',sky:'dusk',concepts:['war57-causes','war57-crown'],words:['war-of-independence','viceroy'],
  hook:[
    {who:'narrator',say:'Dusk, the next day. The rain has not stopped, so Bibi Gul lit the lamps early. The bundle marked 1857 waits on the takht, the low wooden platform, tied with string.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Chalo, let us untie the string, gently. Oh! A torn strip slides out. It reads: "these letters tell our family’s long road," A small crown is drawn in the margin.'},
    {who:'zoya',face:'think',holds:{zoya:'riddle'},say:'Look at the torn edge. A row of tiny rust-brown dots. Rust? Or parakeet crumbs?'},
    {who:'mithu',face:'worry',say:'Mithu has no teeth!'},
    {who:'gul',face:'think',say:'A cousin in Delhi wrote this letter. This summer, soldiers at Meerut, a town near Delhi, rose up against the Company’s rule, and many people joined them. It was a hard and sad time, he wrote.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1875!'},
    {who:'gul',face:'smug',say:'1857, Mithu. 1875 is a different story, for next time.'},
    {who:'danyal',face:'wow',say:'My Question Book is full already! The whole World 2 page has no room left!'},
    {who:'zoya',face:'think',say:'Careful, detectives. The letter says many people rose up against the Company’s rule. After all that, who ruled India?'}
  ],
  predict:{q:'After 1857, who ruled India?',c:'war57-crown',truth:'crown',opts:[
    {k:'crown',label:'The British government',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M22 70 L22 38 L38 54 L50 30 L62 54 L78 38 L78 70 Z" fill="#f2b63c" stroke="#c98a14" stroke-width="3"/></svg>'},
    {k:'company',label:'The same Company, as before',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="24" y="22" width="52" height="58" rx="5" fill="#8a5a2b"/><rect x="30" y="28" width="40" height="46" rx="3" fill="#fff6dc"/><path d="M36 40 H64 M36 52 H64 M36 64 H56" stroke="#b99a63" stroke-width="4"/></svg>',m:'war57-companystill'},
    {k:'mughal',label:'The Mughal emperor again',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><rect x="30" y="18" width="40" height="40" rx="6" fill="#8a5a2b"/><rect x="24" y="52" width="52" height="22" rx="5" fill="#8a5a2b"/><rect x="34" y="44" width="32" height="8" rx="4" fill="#f2b63c"/></svg>',m:'war57-mughalwon'}]},
  toyTip:'Press the big button to flip the panels from 1857 to 1858, one by one. Tap a panel to hear it read. Turn on "Show the years" for the dates.',
  toy:function(api){
    var S=api.state,TITLES=['Who rules','Top official','The army','The emperor','The law'],
      VAL=[['The East India Company','Governor-General (Company)','The Company’s army','Bahadur Shah Zafar, Delhi','Company rules and courts'],
           ['The British Crown','Viceroy (for the Queen)','The Crown’s army','Sent away to Rangoon','Queen’s promise, 1 Nov 1858']],
      goBtn=null,i;
    S.fl=[];S.tg=[];S.glow=[];
    for(i=0;i<5;i++){S.fl.push(0);S.tg.push(0);S.glow.push(0);}
    S.year=1857;S.run=0;S.dir=1;S.rt=0;S.idx=0;S.years=false;S.t=0;S.touched=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function rowY(k){return 36+k*50;}
    function setLabel(){if(goBtn&&goBtn.textContent!==undefined)goBtn.textContent=S.year===1857?'Flip to 1858 ▶':'Flip back to 1857 ▶';}
    function startFlip(){
      if(S.run){api.say('The panels are still flipping. Watch them, one by one.','gul');return;}
      S.dir=S.year===1857?1:-1;S.run=1;S.rt=0;S.idx=0;snd('whoosh');
      if(S.dir<0)api.say('Flipping back to 1857.','gul');
    }
    goBtn=api.button('Flip to 1858 ▶',startFlip,'go big');
    api.toggle('Show the years',function(on){S.years=on;});
    api.button('Start again',function(){
      var k;S.run=0;S.year=1857;S.idx=0;S.rt=0;
      for(k=0;k<5;k++){S.fl[k]=0;S.tg[k]=0;S.glow[k]=0;}
      setLabel();
    });
    api.onPointer({down:function(x,y){
      var k,face;
      if(x<10||x>510)return;
      for(k=0;k<5;k++){
        if(y>=rowY(k)&&y<=rowY(k)+46){
          S.touched=true;S.glow[k]=1.6;snd('tap');
          face=S.fl[k]>=0.5?1:0;
          api.say(TITLES[k]+', in '+(face?1858:1857)+': '+VAL[face][k]+'.','gul');
          return;
        }
      }
    }});
    api.onTick(function(dt){
      var k,rate=dt/0.6,all=true;
      S.t+=dt;
      for(k=0;k<5;k++)if(S.glow[k]>0)S.glow[k]=Math.max(0,S.glow[k]-dt);
      if(S.run){
        S.rt+=dt;
        while(S.idx<5&&S.rt>=S.idx){S.tg[S.idx]=S.dir>0?1:0;S.idx++;snd('pop');}
        for(k=0;k<5;k++){
          if(S.fl[k]<S.tg[k])S.fl[k]=Math.min(S.tg[k],S.fl[k]+rate);
          else if(S.fl[k]>S.tg[k])S.fl[k]=Math.max(S.tg[k],S.fl[k]-rate);
          if(S.fl[k]!==S.tg[k])all=false;
        }
        if(S.idx>=5&&all){
          S.run=0;S.year=S.dir>0?1858:1857;setLabel();
          if(S.dir>0){
            snd('sparkle');
            api.ran({from:1857,to:1858,panels:5});
            api.say('All five panels flipped. Who rules? Now it reads The British Crown.','gul');
          }else{
            api.say('Back to 1857: the Company rules again.','gul');
          }
        }
      }
    });
    /* ---- icons: no people, no weapons. face 0 = 1857, face 1 = 1858. ---- */
    function miniCrown(cx,cy,s){
      ctx.beginPath();ctx.moveTo(cx-8*s,cy+6*s);ctx.lineTo(cx-8*s,cy-4*s);ctx.lineTo(cx-3*s,cy+1*s);ctx.lineTo(cx,cy-7*s);ctx.lineTo(cx+3*s,cy+1*s);ctx.lineTo(cx+8*s,cy-4*s);ctx.lineTo(cx+8*s,cy+6*s);ctx.closePath();
      ctx.fillStyle='#f2b63c';ctx.fill();ctx.strokeStyle='#c98a14';ctx.lineWidth=2;ctx.stroke();
    }
    function icon(k,face,cx,cy){
      if(k===0){
        if(!face){
          rr2(cx-16,cy-18,32,36,4);ctx.fillStyle='#8a5a2b';ctx.fill();
          rr2(cx-12,cy-14,24,28,2);ctx.fillStyle='#fff6dc';ctx.fill();
          line2(cx-8,cy-6,cx+8,cy-6,'#b99a63',2);line2(cx-8,cy,cx+8,cy,'#b99a63',2);line2(cx-8,cy+6,cx+4,cy+6,'#b99a63',2);
        }else{
          miniCrown(cx,cy,2.2);circ(cx,cy+8,3,'#e2574c');
        }
      }else if(k===1){
        rr2(cx-20,cy-2,40,8,2);ctx.fillStyle='#8a5a2b';ctx.fill();
        ctx.fillStyle='#6b4a2b';ctx.fillRect(cx-17,cy+6,5,13);ctx.fillRect(cx+12,cy+6,5,13);
        rr2(cx-9,cy-8,18,6,2);ctx.fillStyle='#fff6dc';ctx.fill();
        if(face)miniCrown(cx,cy-15,1.1);
      }else if(k===2){
        var c=face?'#2f6b9a':'#c25b00';
        rr2(cx-16,cy-6,32,22,4);ctx.fillStyle=c;ctx.fill();
        ctx.beginPath();ctx.ellipse(cx,cy-6,16,6,0,0,7);ctx.fillStyle=shade2(c,50);ctx.fill();
        line2(cx-12,cy-2,cx-4,cy+14,'#fff6dc',2);line2(cx-4,cy-2,cx+4,cy+14,'#fff6dc',2);line2(cx+4,cy-2,cx+12,cy+14,'#fff6dc',2);
      }else if(k===3){
        var tc=face?'#b8b2a2':'#8a5a2b';
        rr2(cx-12,cy-20,24,18,3);ctx.fillStyle=tc;ctx.fill();
        rr2(cx-15,cy-4,30,16,3);ctx.fillStyle=tc;ctx.fill();
        ctx.fillStyle=face?'#9d978a':'#6b4a2b';ctx.fillRect(cx-13,cy+12,5,8);ctx.fillRect(cx+8,cy+12,5,8);
        if(!face){rr2(cx-11,cy-7,22,6,3);ctx.fillStyle='#f2b63c';ctx.fill();}
      }else{
        if(!face){
          ctx.save();ctx.translate(cx,cy);ctx.rotate(0.7);
          ctx.beginPath();ctx.ellipse(0,-6,7,17,0,0,7);ctx.fillStyle='#e8d6a8';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=2;ctx.stroke();
          line2(0,-20,0,12,'#b99a63',2);line2(0,11,0,21,'#6b4a2b',3);
          ctx.restore();
        }else{
          ctx.beginPath();ctx.ellipse(cx-16,cy,5,12,0,0,7);ctx.fillStyle='#e8d6a8';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=2;ctx.stroke();
          rr2(cx-16,cy-12,32,24,3);ctx.fillStyle='#fff6dc';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=2;ctx.stroke();
          ctx.fillStyle='#e2574c';ctx.fillRect(cx-3,cy-12,6,24);
        }
      }
    }
    function row(k){
      var y=rowY(k),f=S.fl[k],face=f>=0.5?1:0,sx=Math.max(0.03,Math.abs(Math.cos(Math.PI*f))),cy=y+23,a;
      ctx.save();ctx.translate(260,cy);ctx.scale(sx,1);ctx.translate(-260,-cy);
      rr2(10,y,500,46,10);ctx.fillStyle=face?'#dcebf7':'#f6e7c3';ctx.fill();ctx.strokeStyle=face?'#9bbcd8':'#d9bf86';ctx.lineWidth=2;ctx.stroke();
      icon(k,face,40,cy);
      txt(TITLES[k],74,y+19,17,'#6b5a3a','left','700');
      txt(VAL[face][k],74,y+40,19,'#17395c','left','800');
      if(S.years){
        rr2(440,y+11,60,24,8);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fill();
        txt(face?'1858':'1857',470,y+29,17,face?'#a83a2e':'#8a5a00','center','800');
      }
      if(S.glow[k]>0){a=Math.min(1,S.glow[k]);ctx.globalAlpha=a;rr2(10,y,500,46,10);ctx.strokeStyle='#f2b63c';ctx.lineWidth=5;ctx.stroke();ctx.globalAlpha=1;}
      else if(!S.touched&&!S.run&&S.year===1857&&k===0){ctx.globalAlpha=.35+.35*Math.sin(S.t*3);rr2(10,y,500,46,10);ctx.strokeStyle='#e2574c';ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=1;}
      ctx.restore();
    }
    api.onDraw(function(){
      var k,n=0,done;
      ctx.fillStyle='#fbf1d6';ctx.fillRect(0,0,520,340);
      for(k=0;k<5;k++)if(S.fl[k]>=0.5)n++;
      txt('Year '+(n>=3?1858:1857),14,28,28,'#17395c','left','800');
      txt(S.years?(n>=3?'1858: a new British law':'1857: the Company rules'):'Tap a panel to read it',508,26,17,'#6b5a3a','right','700');
      for(k=0;k<5;k++)row(k);
      done=S.fl[4]>=0.99;
      txt('Trade from the 1600s. Rule from 1757.',260,303,17,'#6b5a3a','center','800');
      line2(30,314,490,314,'#b99a63',6);
      circ(30,314,9,'#f2b63c','#c98a14',3);
      circ(310,314,7,'#f2b63c','#c98a14',3);
      circ(490,314,9,done?'#e2574c':'#f2b63c',done?'#a83a2e':'#c98a14',3);
      txt(S.years?'1600: permission to trade':'1600',14,334,17,'#17395c','left','800');
      if(!S.years)txt('1757',310,334,17,'#17395c','center','800');
      txt(S.years?'1858: a new British law':'1858',508,334,17,'#17395c','right','800');
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='crown'?'You said the British government. Yes! Look at the top panel: after the flip, Who rules reads The British Crown.':(E.pred==='company'?'You said the same Company, as before. Look again at the top panel: after the flip, Who rules reads The British Crown.':'You said the Mughal emperor again. Look at the emperor panel: after the flip, his throne is empty.');}},
    {who:'gul',face:'think',say:'In 1857 many soldiers and other people in north India rose up against the Company’s rule. It began at Meerut on 10 May and went on into 1858. It was a hard and sad time for many people.'},
    {who:'zoya',face:'think',say:'People had many reasons, all together. The Company had taken lands and kingdoms. Farmers paid high taxes. And many worried that new rules did not respect their customs and faiths.'},
    {who:'gul',face:'happy',say:'Different people see it differently. Some see it as a fight to be free of foreign rule.'},
    {who:'zoya',face:'smug',say:'Others, like British writers of the time, saw a soldiers’ revolt about army matters. Historians weigh these views differently.'},
    {who:'gul',face:'happy',say:'So it has different names. Many in Pakistan and India say the {{war-of-independence|War of Independence}}. British books of the time said the Mutiny, a soldiers’ revolt. Many historians say the Rebellion or the Uprising of 1857.'},
    {who:'gul',face:'happy',say:'The Company came to trade in the early 1600s. It began to rule land after 1757. So by 1857 it had ruled for about 100 years.'},
    {who:'gul',face:'think',say:'In 1858 a British law ended the Company’s rule. The Crown, meaning the British queen and her government, ruled India itself. The Company lost its power.'},
    {who:'gul',face:'happy',say:'Before, the Company’s top official was the Governor-General. Now a {{viceroy|Viceroy}} ruled India for the Queen. See the desk with a crown badge in the viewer.'},
    {who:'narrator',say:'A name card lies on the table: Queen Victoria. On 1 November 1858 her promise was read out. In plain words, it said she would respect people’s religions and customs.'},
    {who:'gul',face:'happy',say:'The last Mughal emperor, Bahadur Shah Zafar, lost his throne in 1857. In 1858 he was sent away to Rangoon, today’s Yangon in Myanmar. The throne panel is empty now.'},
    {who:'zoya',face:'wow',say:'So the Mughal {{empire}} had ended, just as the shrinking map showed.'},
    {who:'gul',face:'cheer',say:'So: in 1857 many people rose up against the Company, and afterwards the British government ruled India itself.'}
  ],
  why:[
    {q:'But WHY did people rise up?',a:'There were many reasons together: lands and kingdoms taken, high taxes, and worries about customs and faiths. Historians weigh them differently, so no single reason tells the whole story.'},
    {q:'But WHY does 1857 have so many names?',a:'People saw it from different sides. For some it was a fight to be free. For British writers of the time it was a soldiers’ revolt.'},
    {q:'But WHY did the Company lose its power?',a:'Britain’s government decided that a business should no longer rule India. So from 1858 the Crown ruled directly.'}
  ],
  worked:{intro:'Let us count the Company’s years of rule the way Bibi Gul counts drawers: one place at a time.',q:'How many years from Plassey in 1757, when the Company began to rule, to the end of its rule in 1858?',
    steps:['Write the later year first: 1858','Take away the earlier year: 1858 − 1757','Hundreds: 8 − 7 = 1; tens: 5 − 5 = 0; ones: 8 − 7 = 1','101 years'],a:'101 years'},
  fade:[
    {q:'Now you help. How many years from the Company taking Sindh in 1843 to the end of its rule in 1858?',
      steps:['Write the later year first: 1858','Take away the earlier year: 1858 − 1843','Hundreds: 8 − 8 = 0; tens: 5 − 4 = 1; ones: 8 − 3 = 5','15 years'],blank:2,
      ask:{type:'num',c:'war57-crown',q:'Take 1843 away from 1858. How many years is that?',a:15,unit:'years',min:0,max:30,step:1,hint:'Do each place: hundreds 8 − 8, tens 5 − 4, ones 8 − 3.',why:'Hundreds: 8 − 8 = 0; tens: 5 − 4 = 1; ones: 8 − 3 = 5. That is 15 years.'}},
    {q:'On your own. How many years from the Company taking the Punjab in 1849 to the end of its rule in 1858?',
      steps:['Write the later year first: 1858','Take away the earlier year: 1858 − 1849','1849 and 1 more is 1850; 1850 and 8 more is 1858','9 years'],
      ask:{type:'num',c:'war57-crown',q:'How many years from 1849 to 1858?',a:9,unit:'years',min:0,max:30,step:1,hint:'1858 − 1849. Count up from 1849 to 1858.',why:'1858 − 1849 = 9. From 1849 to 1850 is 1, and from 1850 to 1858 is 8.'}}
  ],
  turn:[
    {type:'teach',c:'war57-crown',q:'Mithu squawks: "After 1857 the Company ruled even more!" What do you tell him?',opts:[{t:'Yes, the Company ruled even more',m:'war57-companystill'},'No: the British Crown ruled instead',{t:'No, the Mughal emperor ruled again',m:'war57-mughalwon'}],a:1,why:'From 1858 the British government, the Crown, ruled India itself. The Company lost its power, and the Mughal Empire was over.',hint:'Look at the top panel after the flip.'},
    {type:'num',c:'war57-crown',q:'The Company began to rule land in 1757. Its rule ended in 1858. How many years is that?',a:101,unit:'years',min:0,max:300,step:1,wrong:{'100':'war57-crownyear'},why:'1858 − 1757 = 101. Hundreds: 8 − 7 = 1; tens: 5 − 5 = 0; ones: 8 − 7 = 1.',hint:'Use 1858, the year the Crown took over.'},
    {c:'war57-crown',q:'What does "the Crown" mean here?',opts:['The queen and her government',{t:'A shiny gold hat that kings wear',m:'war57-hat'},'The Mughal emperor and his court'],a:0,why:'Here, the Crown means the British queen and her government. It is not a gold hat.',hint:'Look at who ruled in the top panel after 1858.'},
    {c:'war57-causes',uses:['war-of-independence'],q:'What do people call the events of 1857?',opts:['Several quite different names',{t:'Everyone says the same name',m:'war57-onename'},'It was never given a name'],a:0,why:'Some say the War of Independence, British books of the time said the Mutiny, and many historians say the Rebellion or Uprising of 1857.',hint:'Think of the three names Bibi Gul told you.'},
    {c:'war57-causes',q:'Why did people rise up in 1857?',opts:['For many reasons together',{t:'For one single reason only',m:'war57-onereason'},'To help the Company'],a:0,why:'Lands taken, high taxes and worries about customs and faiths all came together. Historians weigh them differently.',hint:'Remember the reasons Zoya listed.'},
    {type:'fill',c:'war57-crown',uses:['viceroy'],q:'From 1858 the official who ruled India for the Queen was the ___.',bank:['Viceroy',{t:'Mughal emperor',m:'war57-viceroyking'},'Company'],a:'Viceroy',why:'The Viceroy ruled India for the Queen from 1858. He was a British official, not a Mughal emperor.',hint:'Look at the second panel after the flip: the desk with a crown badge.'},
    {c:'war57-crown',transfer:true,q:'A sports shop ran the town’s football club. After a big argument, the town council takes it over. Who runs the club now?',opts:['The town council now runs it',{t:'The sports shop, as before',m:'war57-companystill'},'Nobody runs it at all'],a:0,why:'The council took over, just as the Crown took over from the Company in 1858.',hint:'Who took the club over?'}
  ],
  more:[
    {c:'war57-causes',q:'In 1857 one person is angry about high taxes. Another is angry that a kingdom was taken. What does this show?',opts:['People had different reasons',{t:'There was just one single reason',m:'war57-onereason'},'Nobody had any complaint'],a:0,why:'People rose up for many reasons together. Historians weigh them differently.'},
    {c:'war57-causes',q:'One book says “the Mutiny”. Another says “the War of Independence”. Both mean 1857. What is true?',opts:[{t:'Only one name is ever used',m:'war57-onename'},'They are about two different years','People see 1857 in different ways'],a:2,why:'People saw 1857 from different sides, so it has different names.'},
    {c:'war57-crown',q:'A letter written in India in 1862 talks about “the Viceroy”. Who does it mean?',opts:['A British official ruling for the Queen',{t:'A Mughal emperor back on his throne',m:'war57-viceroyking'},{t:'A trader who runs India for the Company',m:'war57-companystill'}],a:0,why:'From 1858 the Viceroy, a British official, ruled India for the Queen.'},
    {c:'war57-crown',q:'What happened to the last Mughal emperor in 1858?',opts:[{t:'He got back all of his empire',m:'war57-mughalwon'},'He was sent away to Rangoon',{t:'He was made the new Viceroy',m:'war57-viceroyking'}],a:1,why:'Bahadur Shah Zafar was sent away to Rangoon, and the Mughal Empire was over.'}
  ],
  recall:[
    {c:'company-rule',q:'How did the Company become a ruler?',opts:['Bit by bit, over many years',{t:'All at once, in one single day',m:'company-oneday'},{t:'It never became a ruler',m:'company-onlytrade'}],a:0,why:'It won at Plassey in 1757, then took more lands, step by step, until the 1850s.',hint:'Think of the years 1757, 1843 and 1849.'},
    {c:'company-trade',q:'What was the Company at first?',opts:['A trading business',{t:'A country with a king',m:'company-country'},'A big Mughal army'],a:0,why:'It was a business. In the early 1600s it came to buy and sell goods, such as spices and cloth.',hint:'Think of the cards in the trader box.'},
    {c:'mughal-empire',q:'What is an empire?',opts:['Many lands, one ruler',{t:'One big city and its walls',m:'mughal-small'},'A palace and its gardens'],a:0,why:'An empire is many lands ruled together by one ruler, like the Mughal Empire.',hint:'Think of the Mughal map.'}
  ],
  gadget:{id:'before-after-viewer',name:'Before-After Viewer',line:'Flip it: 1857, then 1858. Mithu flips it until he is dizzy.'},
  next:{beats:[
    {who:'gul',face:'happy',say:'After 1857, one man asked how Muslims could build a better future. His answer was learning.'},
    {who:'danyal',face:'worry',say:'Learning? I hoped the answer was samosas.'},
    {who:'gul',face:'smug',holds:{gul:'lantern'},say:'Tomorrow we take the bus to Master Barkat\'s library. His next bundle says 1875.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1875!'},
    {who:'zoya',face:'wow',say:'Mithu got a date right. Write that down, Danyal.'}
  ],teaser:'The college at Aligarh'}
});
})();
