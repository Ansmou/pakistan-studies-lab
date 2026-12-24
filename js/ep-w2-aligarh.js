/* World 2, chapter 3 (room 2.3): The College at Aligarh. After 1857 Sir Syed Ahmed Khan believed Muslims needed modern subjects as well as their own learning.
   Canvas toy: four bricks (1859, 1864, 1867, 1875) go into a college wall, earliest year at the bottom; the 4th brick opens the college.
   Case: strip 3 ("from the Company's ships to this morning.", margin inkpot) is found in the 1875 bundle. Hinge clue: it squeaks, "opened and shut a thousand times". */
(function(){
PL.word({id:'college',w:'college',say:'KOL-ij',room:'2.3',mean:'A place where older students study more advanced subjects.',ex:'Sir Syed Ahmed Khan started a college at Aligarh.',root:'From the Latin word collegium, which means a group of people joined together.',ur:'کالج',formal:'A college is a place of learning for older students, where they study more advanced subjects than they do as children.'});

NEXT.concept({id:'syed-education',name:'Sir Syed and the college at Aligarh',world:'w2',room:'2.3',
  sum:'Sir Syed Ahmed Khan (1817 to 1898) believed Muslims needed modern subjects, like science and English, as well as their own learning and faith. In 1875 he started what became the college at Aligarh, which is in today’s India.',
  dinner:'Can a person learn new things and still keep what they already know? Why might both matter?',
  home:'Find Aligarh and Lahore on a map. Which country is each in today?'});
NEXT.concept({id:'syed-bridge',name:'Sir Syed built bridges after 1857',world:'w2',room:'2.3',
  sum:'After 1857 he worked for trust between Muslims and the British (a booklet in 1859), had science books put into Urdu (1864) and spoke up for Urdu (1867). Many people admired him; some people at the time disagreed with him.',
  dinner:'Why can one person have both admirers and people who disagree with them?',
  home:'Put four small notes in order: 1859, 1864, 1867, 1875. Say what Sir Syed did at each date.'});

NEXT.misc({id:'syed-englishonly',c:'syed-education',kid:'The college taught modern subjects and English, and Muslims kept their own learning too. It was not English only.',parent:'A child may think that new learning has to replace the old.',talk:'Ask: can you learn a new skill and still keep what you already know?'});
NEXT.misc({id:'syed-collegekids',c:'syed-education',kid:'A college is for older students who study more advanced subjects, not for small children.',parent:'A child may know only the word school and guess that a college is for little ones.',talk:'Ask: who studies at a college, and what do they learn there?'});
NEXT.misc({id:'syed-aligarhpak',c:'syed-education',kid:'Aligarh is a city in today’s India, not in today’s Pakistan.',parent:'Many places in this story are in India today. A child may think every place in the story is in Pakistan.',talk:'Find Aligarh and Lahore on a map. Which country is each one in today?'});
NEXT.misc({id:'syed-yearswap',c:'syed-education',kid:'Sir Syed started the college in 1875. Check the digits: 1857 has the last two digits swapped.',parent:'A child may swap two digits of a year (1875 and 1857).',talk:'Ask: how can you check that the digits of a year are in the right order?'});
NEXT.misc({id:'syed-fight',c:'syed-education',kid:'After 1857 Sir Syed wanted Muslims to learn new subjects and build trust. He did not want them to fight again.',parent:'A child may think that anyone who cares about their people wants to fight.',talk:'Ask: what can people do to make their lives better without fighting?'});
NEXT.misc({id:'syed-everyoneagreed',c:'syed-bridge',kid:'Many people admired Sir Syed, but some people at the time disagreed with him.',parent:'A child may think a famous person was liked by everybody.',talk:'Ask: why might two people disagree about the same idea?'});
NEXT.misc({id:'syed-pakistan',c:'syed-bridge',kid:'Sir Syed lived from 1817 to 1898. He died long before 1947, so he did not live to see Pakistan.',parent:'A child may link every famous Muslim leader to the start of Pakistan.',talk:'Ask: how many years between 1898 and 1947? Could he have been there?'});

NEXT.episode({
  id:'w2-aligarh',title:'The College at Aligarh',world:'w2',room:'2.3',age:'8+',
  scene:'library',guest:'barkat',concepts:['syed-education','syed-bridge'],words:['college'],
  hook:[
    {who:'narrator',say:'Master Barkat’s library, the next day, after a bumpy bus ride. Rain taps the window. Tall shelves reach the ceiling, a ladder leans against them, a globe stands in the corner, and the green trunk waits by the glass.'},
    {who:'narrator',say:'Mithu has hopped onto the trunk lid and fallen asleep, his head tucked under one wing. Master Barkat lifts the lid. Eeek! The hinge squeaks, and Mithu rides up with it, still snoring.'},
    {who:'zoya',face:'smug',say:'Caught napping on the {{evidence}}! Suspect number one is fast asleep at the scene.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Hmm, let me look closer. This trunk rode every train with my family. It has been opened and shut a thousand times. Here is the bundle marked 1875.'},
    {who:'zoya',face:'wow',say:'A strip was tucked between two letters! It says "from the Company’s ships to this morning." A tiny inkpot is drawn in the margin. Into my riddle tin it goes. Three strips now.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Hmm, this letter is from a young cousin of my grandfather. He went to study at Aligarh. He writes that he is learning science and English there, and that he is still learning his own language and faith too.'},
    {who:'narrator',say:'On the table stands a name card: SIR SYED AHMED KHAN, 1817-1898. There is no picture, only the name. Master Barkat holds his magnifier an inch from the card and reads it twice.'},
    {who:'danyal',face:'think',say:'Science, English AND his own language? I would need a snack between every one.'},
    {who:'gul',face:'think',say:'After 1857 many Muslims had lost jobs and hope. People said different things about what to do next. After 1857, what did Sir Syed think would help Muslims most?'}
  ],
  predict:{q:'After 1857, what did Sir Syed think would help Muslims most?',c:'syed-education',truth:'learn',opts:[
    {k:'learn',label:'Learning new subjects',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><path d="M50 30 C38 22 22 22 14 26 L14 72 C22 68 38 68 50 76 Z" fill="#4a90d9"/><path d="M50 30 C62 22 78 22 86 26 L86 72 C78 68 62 68 50 76 Z" fill="#7bb3ea"/><path d="M50 30 L50 76" stroke="#17395c" stroke-width="3"/></svg>'},
    {k:'fight',label:'Fighting the British again',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="50" cy="50" r="30" fill="#e2574c"/><rect x="45" y="30" width="10" height="26" rx="5" fill="#ffffff"/><circle cx="50" cy="66" r="5" fill="#ffffff"/></svg>',m:'syed-fight'},
    {k:'wait',label:'Waiting and doing nothing',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><circle cx="46" cy="54" r="30" fill="#efe2bd" stroke="#b99a63" stroke-width="4"/><path d="M46 54 L46 36 M46 54 L60 60" stroke="#17395c" stroke-width="4" stroke-linecap="round"/><text x="74" y="32" font-size="22" fill="#8d8776">z</text></svg>'}]},
  toyTip:'Tap a brick to send it up into the wall. Turn on "Show what each brick means" to read them, or press the big button.',
  toy:function(api){
    var S=api.state,Y=[1859,1864,1867,1875],
      FULL=['A booklet on 1857','Science books in Urdu','Speaks up for Urdu','Starts the college'],
      TAG=['Booklet','Science','For Urdu','College'],
      SLOT=[2,3,0,1],SOF=[0,0,0,0],i,
      WX=30,WW=220,RH=44,GY=300,COL=['#d98a5f','#cf7c52','#c66f47','#bb633d'];
    /* SLOT[s] = which brick (0 = the earliest year) sits in tray slot s, shuffled; SOF[k] = the slot of brick k */
    for(i=0;i<4;i++)SOF[SLOT[i]]=i;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function reset(){
      S.placed=[false,false,false,false];S.land=[0,0,0,0];S.next=0;S.auto=false;S.an=0;
      S.complete=false;S.bt=0;S.ranSent=false;S.wrong=0;S.wobK=-1;S.wobT=0;S.sayT=0;
    }
    S.show=false;S.t=0;reset();
    function rowY(k){return GY-RH*(k+1);}
    function trayY(k){return 46+SOF[k]*68;}
    function lerp(a,b,p){return a+(b-a)*p;}
    function place(k){S.placed[k]=true;S.land[k]=0;S.next=k+1;snd('ding');}
    api.toggle('Show what each brick means',function(on){S.show=on;});
    api.button('Build it for me ▶',function(){
      if(S.complete)reset();
      if(S.auto)return;
      S.auto=true;S.an=.3;snd('whoosh');
    },'go big');
    api.button('Start again',function(){reset();});
    api.onPointer({down:function(x,y){
      var s,k;
      if(S.auto||S.complete)return;
      if(x<288||x>506||y<46)return;
      s=Math.floor((y-46)/68);
      if(s<0||s>3||y>46+s*68+60)return;
      k=SLOT[s];
      if(S.placed[k])return;
      if(k===S.next){place(k);return;}
      S.wobK=k;S.wobT=.5;S.wrong++;snd('boing');
      if(S.sayT<=0){api.say('Earlier years go lower in the wall.','gul');S.sayT=2.5;}
    }});
    api.onTick(function(dt){
      var k;
      S.t+=dt;
      if(S.sayT>0)S.sayT-=dt;
      if(S.wobT>0)S.wobT-=dt;
      if(S.auto){
        S.an-=dt;
        if(S.an<=0){if(S.next<4){place(S.next);S.an=1;}else S.auto=false;}
      }
      for(k=0;k<4;k++){if(S.placed[k]&&S.land[k]<1)S.land[k]=Math.min(1,S.land[k]+dt/.45);}
      if(!S.complete&&S.placed[3]&&S.land[3]>=1){S.complete=true;S.bt=0;S.auto=false;snd('sparkle');}
      if(S.complete){
        S.bt+=dt;
        if(S.bt>=1.2&&!S.ranSent){
          S.ranSent=true;
          api.ran({bricks:4,first:Y[0],last:Y[3],wrongTaps:S.wrong});
          api.say('Four bricks went in, from 1859 up to 1875. The last one opens the school that became the college.','gul');
        }
      }
    });
    function arch(cx,yb,w,h,solid){
      var r=w/2;
      ctx.beginPath();ctx.moveTo(cx-r,yb);ctx.lineTo(cx-r,yb-h+r);ctx.arc(cx,yb-h+r,r,Math.PI,0);ctx.lineTo(cx+r,yb);
      if(solid){ctx.closePath();ctx.fillStyle='rgba(70,35,15,.38)';ctx.fill();ctx.strokeStyle='rgba(255,236,200,.85)';ctx.lineWidth=2;ctx.setLineDash([]);ctx.stroke();}
      else{ctx.strokeStyle='#a8946a';ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.stroke();ctx.setLineDash([]);}
    }
    function brickShape(x,y,w,h,k){
      rr2(x,y,w,h,6);ctx.fillStyle=COL[k];ctx.fill();ctx.strokeStyle='#8c4a2c';ctx.lineWidth=3;ctx.stroke();
      line2(x+8,y+h-7,x+w-8,y+h-7,'rgba(255,255,255,.22)',2);
    }
    function wallBrick(k){
      var y=rowY(k);
      brickShape(WX,y,WW,RH,k);
      txt(String(Y[k]),WX+14,y+31,24,'#fffaf0','left','800');
      if(S.show)txt(TAG[k],WX+WW-12,y+29,17,'#fff1da','right','700');
    }
    function trayBrick(k){
      var x=288,y=trayY(k),w=218,h=60,dx=0;
      if(S.wobK===k&&S.wobT>0)dx=Math.sin(S.wobT*50)*6*(S.wobT/.5);
      brickShape(x+dx,y,w,h,k);
      if(S.show){
        txt(String(Y[k]),x+dx+14,y+25,22,'#fffaf0','left','800');
        txt(FULL[k],x+dx+14,y+49,17,'#fff1da','left','700');
      }else txt(String(Y[k]),x+dx+w/2,y+42,32,'#fffaf0','center','800');
    }
    function flyingBrick(k){
      var p=S.land[k],e=1-Math.pow(1-p,3),x=lerp(288,WX,e),y=lerp(trayY(k),rowY(k),e)-Math.sin(Math.PI*p)*36,
        w=lerp(218,WW,e),h=lerp(60,RH,e);
      brickShape(x,y,w,h,k);
      txt(String(Y[k]),x+w/2,y+h/2+8,24,'#fffaf0','center','800');
    }
    api.onDraw(function(){
      var k,i,a,yo,px,al,pulse,y;
      ctx.fillStyle='#f6ecd2';ctx.fillRect(0,0,520,340);
      txt('Bricks in the wall: '+S.next+' of 4',12,27,20,'#17395c','left','800');
      txt(S.auto?'Building...':(S.complete?'Built!':'Tap a brick'),508,27,18,'#8a5a00','right','800');
      /* the plot: sky and ground, clipped to a rounded panel */
      rr2(6,36,262,298,10);
      ctx.save();ctx.clip();
      ctx.fillStyle='#e1f1fa';ctx.fillRect(6,36,262,298);
      ctx.fillStyle='#9fcf86';ctx.fillRect(6,GY,262,34);
      ctx.fillStyle='#86bb70';ctx.fillRect(6,GY,262,4);
      ctx.restore();
      rr2(6,36,262,298,10);ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;ctx.stroke();
      /* the college front as an outline, then the bricks over it */
      for(k=0;k<4;k++){
        y=rowY(k);
        if(S.land[k]>=1){wallBrick(k);}
        else{rr2(WX,y,WW,RH,6);ctx.strokeStyle='#a8946a';ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.stroke();ctx.setLineDash([]);}
        if(k===0)arch(140,GY,30,40,S.land[0]>=1);else arch(140,y+RH-5,22,30,S.land[k]>=1);
      }
      /* the roof and the small dome, once the 4th brick is in */
      a=S.complete?Math.min(1,S.bt/.8):0;
      if(a>0){
        yo=(a-1)*26;
        ctx.save();ctx.globalAlpha=a;ctx.translate(0,yo);
        rr2(WX-8,rowY(3)-14,WW+16,14,4);ctx.fillStyle='#e8d6a8';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=3;ctx.stroke();
        ctx.beginPath();ctx.arc(140,rowY(3)-14,34,Math.PI,0);ctx.closePath();ctx.fillStyle='#f4ead0';ctx.fill();ctx.strokeStyle='#b99a63';ctx.lineWidth=3;ctx.stroke();
        line2(140,rowY(3)-48,140,rowY(3)-62,'#b99a63',4);circ(140,rowY(3)-65,4,'#f2b63c');
        ctx.restore();
      }
      if(!S.complete&&S.next===0&&!S.auto){
        pulse=.65+.35*Math.sin(S.t*3);
        panel(40,176,200,68,'rgba(255,253,246,.93)');
        ctx.globalAlpha=pulse;
        txt('Build the college',140,206,22,'#17395c','center','800');
        txt('Tap a brick',140,234,19,'#8a5a00','center','800');
        ctx.globalAlpha=1;
      }
      if(S.complete){
        for(i=0;i<3;i++){
          px=((S.t*42+i*62)%190)-36;
          al=px>118?Math.max(0,Math.min(1,(154-px)/36)):1;
          if(px>-20&&al>0){ctx.globalAlpha=al;person(px,GY+2,['#e2574c','#4a90d9','#f2b63c'][i],.5);ctx.globalAlpha=1;}
        }
        ctx.globalAlpha=Math.min(1,S.bt/.8);
        panel(44,306,192,26,'#fff6dc','#b99a63');
        txt('Aligarh, 1875',140,326,19,'#17395c','center','800');
        ctx.globalAlpha=1;
      }
      /* the tray */
      rr2(278,36,236,298,10);ctx.fillStyle='#fff3d6';ctx.fill();ctx.strokeStyle='#e0cfa4';ctx.lineWidth=2;ctx.stroke();
      if(!S.complete){
        for(k=0;k<4;k++){
          if(S.placed[k]){rr2(288,trayY(k),218,60,6);ctx.strokeStyle='#d8c79c';ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.stroke();ctx.setLineDash([]);}
          else trayBrick(k);
        }
      }else{
        txt('The school opens!',397,92,24,'#17395c','center','800');
        ctx.font='700 19px Quicksand, sans-serif';ctx.fillStyle='#17395c';ctx.textAlign='left';
        wrap('Four bricks went in, with the earliest year at the bottom.',296,134,204,25);
        wrap('The students are pretend.',296,244,204,25);
      }
      for(k=0;k<4;k++){if(S.placed[k]&&S.land[k]<1)flyingBrick(k);}
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='learn'?'You said learning new subjects. Yes! Look at the toy: four things Sir Syed did, brick by brick, and the last one opened a school that became a college.':(E.pred==='fight'?'You said fighting the British again. Look again at the toy: every brick is about learning, writing or speaking up. None is about fighting.':'You said waiting and doing nothing. Look at the toy: Sir Syed did a lot, one brick at a time.');}},
    {who:'gul',face:'think',say:'After 1857, many British officials blamed Muslims for what had happened, and many Muslims had lost jobs and hope. Sir Syed Ahmed Khan, who lived from 1817 to 1898, thought hard about a better future.'},
    {who:'gul',face:'happy',say:'He believed Muslims needed modern subjects, like science and English, as well as their own learning and faith. Then they could get good jobs and have a voice.'},
    {who:'zoya',face:'smug',say:'Brick one, 1859: he wrote a booklet explaining why 1857 had happened, to build trust between Muslims and the British. Brick two, 1864: a society he started put science books into Urdu.'},
    {who:'gul',face:'happy',say:'Brick three, 1867: some people wanted Urdu replaced in government offices, and he spoke up for Urdu. Brick four, 1875: he started what became the college at Aligarh.'},
    {who:'gul',face:'think',say:'A {{college}} is a place where older students study more advanced subjects. Aligarh is a city in today’s India, not in today’s Pakistan.'},
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Many students came from far away. Some later became leaders.'},
    {who:'danyal',face:'wow',say:'Older students, so no toddlers. Does the college canteen sell bigger samosas?'},
    {who:'gul',face:'think',say:'Many people admired Sir Syed. Some people at the time disagreed with his new ideas, or with his work to build trust with the British. Both views are part of the story.'},
    {who:'gul',face:'cheer',say:'So Sir Syed started a college at Aligarh so Muslims could learn modern subjects and English.'}
  ],
  why:[
    {q:'But WHY science and English?',a:'New knowledge and good jobs often used science and English then. Sir Syed wanted Muslims to have the same chances, and to keep their own learning too.'},
    {q:'But WHY build trust with the British?',a:'After 1857, many British officials blamed Muslims for what had happened. Sir Syed explained why 1857 had happened, hoping to calm things down. Some people disagreed with this way.'},
    {q:'But WHY speak up for Urdu?',a:'Many Muslims, and other people too, used Urdu every day. He felt it should stay in government offices.'}
  ],
  turn:[
    {type:'teach',c:'syed-education',q:'Mithu squawks: "Mithu heard that Sir Syed wanted Muslims to fight the British again!" Is that true?',opts:[{t:'Yes: he wanted them to fight again',m:'syed-fight'},'No: he built a college for learning',{t:'No: he wanted English and nothing else',m:'syed-englishonly'}],a:1,why:'Sir Syed started a college so Muslims could learn modern subjects and English, and keep their own learning too.',hint:'Think of the four bricks. Was one of them a fight?'},
    {c:'syed-education',q:'Where is Aligarh?',opts:['In today’s India',{t:'In today’s Pakistan',m:'syed-aligarhpak'},'In Rangoon'],a:0,why:'Aligarh is a city in today’s India.',hint:'Aligarh is not in Pakistan.'},
    {c:'syed-education',uses:['college'],q:'Who studies at a college?',opts:['Older students',{t:'Babies and toddlers',m:'syed-collegekids'},'Only the teachers'],a:0,why:'A college is a place where older students study more advanced subjects.',hint:'Think of the word card: more advanced subjects.'},
    {type:'order',c:'syed-bridge',q:'Put Sir Syed’s four bricks in order, earliest first.',items:['1859: A booklet on 1857','1864: Science books in Urdu','1867: Speaks up for Urdu','1875: Starts the college'],why:'The years run 1859, 1864, 1867, 1875. The college came last.',hint:'Which brick went in first, at the bottom of the wall?'},
    {type:'fill',c:'syed-education',q:'Sir Syed started what became the college at Aligarh in ___.',bank:['1875',{t:'1857',m:'syed-yearswap'},{t:'1947',m:'syed-pakistan'}],a:'1875',why:'It opened as a school in 1875 and became a college in 1877. The year 1857 has its last digits swapped, and 1947 came long after Sir Syed died.',hint:'It was the last brick, at the top of the wall.'},
    {c:'syed-bridge',q:'Did everyone agree with Sir Syed?',opts:['No, some people disagreed',{t:'Yes, every single person',m:'syed-everyoneagreed'},'Nobody listened to him at all'],a:0,why:'Many people admired him, but some people at the time disagreed with his ideas.',hint:'Remember the two views Bibi Gul gave.'},
    {c:'syed-education',transfer:true,q:'A village wants its children to get jobs in new kinds of work. Which plan is most like Sir Syed’s idea?',opts:['A school for new and old skills',{t:'Learn only the new, forget the old',m:'syed-englishonly'},'Stop all learning'],a:0,why:'Sir Syed wanted modern subjects as well as people’s own learning, so a plan for new skills and old ones fits.',hint:'Sir Syed wanted new subjects and the old learning too.'}
  ],
  more:[
    {c:'syed-education',q:'Why did Sir Syed want Muslims to learn modern subjects like science?',opts:['So they could get good jobs and a voice',{t:'So they could fight the British again',m:'syed-fight'},{t:'So they could drop their own learning',m:'syed-englishonly'}],a:0,why:'He hoped new learning would help them get good jobs and have a voice, while keeping their own learning.'},
    {c:'syed-education',q:'A student at the college is learning science. Would Sir Syed want the student to keep learning about their faith?',opts:[{t:'No, only English and science matter',m:'syed-englishonly'},'Yes, he wanted both kinds of learning',{t:'No, a college is only for toddlers',m:'syed-collegekids'}],a:1,why:'Sir Syed wanted modern subjects as well as Muslims’ own learning and faith.'},
    {c:'syed-bridge',q:'Sir Syed wrote a booklet in 1859 about why 1857 had happened. What did he hope it would do?',opts:[{t:'Win cheers from every single person',m:'syed-everyoneagreed'},'Build trust after a very hard time','Start all the fighting once again'],a:1,why:'He wanted Muslims and the British to trust each other more. Not everyone agreed with him.'},
    {c:'syed-bridge',q:'Which sentence about Sir Syed and Pakistan is true?',opts:[{t:'He led Pakistan in its first year',m:'syed-pakistan'},'He started his college in Pakistan','He died before Pakistan was made'],a:2,why:'Sir Syed died in 1898, long before 1947. His college was at Aligarh, in today’s India.'}
  ],
  recall:[
    {c:'war57-crown',q:'After 1858, who ruled India?',opts:['The British government',{t:'The same Company, as before',m:'war57-companystill'},'The last Mughal emperor'],a:0,why:'From 1858 the British government, the Crown, ruled India through a Viceroy. The Company lost its power.',hint:'Think of what happened to the Company after 1857.'},
    {c:'war57-causes',q:'Why does 1857 have several names?',opts:['People saw it in different ways',{t:'It has one name that everyone uses',m:'war57-onename'},'Each name belongs to a different day'],a:0,why:'Different people, in different books, saw 1857 in different ways, so it has several names.',hint:'Remember the War of Independence, the Mutiny and the Uprising.'},
    {c:'company-rule',q:'The Company grew into a ruler. What did it have to help it rule?',opts:['An army, taxes and courts',{t:'No army, only traders',m:'company-army'},'Only ships and a few shops'],a:0,why:'The Company had its own army, collected taxes and ran courts. It was no longer only a shop.',hint:'Think of Plassey, and what came after it.'},
    {c:'seal-evidence',q:'Master Barkat’s old letters tell us about the past. What are they?',opts:['Evidence people left behind',{t:'Things someone made up',m:'seal-makeup'},'Just old paper, nothing more'],a:0,why:'Letters are evidence: things people left behind that help us learn about the past.',hint:'Think of the seal and what it taught us.'}
  ],
  gadget:{id:'aligarh-inkpot',name:'Aligarh Inkpot',line:'Ink for science notes and Urdu letters. Danyal dipped a jalebi in it.'},
  next:{beats:[
    {who:'barkat',face:'happy',holds:{barkat:'magnifier'},say:'Take the 1905 bundle with you. My great-uncle wrote it. He was a station master, so read it at a station!'},
    {who:'danyal',face:'cheer',say:'A station! Is there a snack stall?'},
    {who:'gul',face:'happy',say:'There is. Qandeelpur Junction, tomorrow. Bring your raincoats.'},
    {who:'zoya',face:'smug',say:'Riddle: I have a face but cannot smile, and two hands that point all the while.'}
  ],teaser:'Two parties and a split province'}
});
})();
