/* World 11 (The Quiet Room), chapter 1: What They Carried. The families who had to leave home in 1947, told through five ordinary things.
   Karim, Sakina, Yusuf, Kartar Singh and Kamla Devi are made up; the background is real (sources: pakistan-studies-notes/PARTITION-CHAPTER.md).
   Canvas toy: five things on a bench. Tap one and read. No score, no count, no wrong tap, nothing to win. No question asks how many people died.
   House rules: every community suffered and every community helped; no attack is described; nobody is blamed; numbers are given as ranges. */
(function(){
PL.word({id:'refugee',w:'refugee',say:'ref-yoo-JEE',room:'11.1',mean:'A person who has to leave home to find a safe place.',ex:'In 1947 there were refugees on both sides of the new line.',root:'From the French word réfugié, which comes from a Latin word for running to safety.',formal:'A refugee is a person who has been forced to leave their home or country because it is not safe to stay.'});

NEXT.concept({id:'part-leaving',name:'Leaving home in 1947',world:'w11',room:'11.1',
  sum:'When British India was divided in 1947, millions of families had to leave home, in both directions. Most could take only what they could carry. Very many people died. Nobody could count everyone, so books give different numbers.',
  dinner:'What would you want a neighbour to do for us, and what would we do for them?',
  home:'Ask a grown-up to show you one old thing your family has kept, and to tell you who it belonged to.'});
NEXT.concept({id:'part-helping',name:'People who helped in 1947',world:'w11',room:'11.1',
  sum:'People of every community suffered in 1947, and people of every community helped. Neighbours and strangers shared food, water and shelter, and newspapers printed the names of people who were lost or found.',
  dinner:'Who has helped our family when things were hard? What did they do?',
  home:'Think of one person who might be new or lonely where you live. Plan one small kind thing with a grown-up.'});

NEXT.misc({id:'part-all',c:'part-leaving',kid:'Many families had to leave very quickly, and they had to walk or squeeze onto a train. They could take only what they could carry or pull.',parent:'A child may picture an ordinary house move, with boxes and lorries.',talk:'Ask: why is leaving in one night so different from moving house?'});
NEXT.misc({id:'part-trip',c:'part-leaving',kid:'Many families hoped to come home soon, so some locked the door and kept the key. But they left because it was not safe to stay.',parent:'A child may take “they hoped to come back” to mean that it was a short trip.',talk:'Ask: why might someone lock the door of a house they could not come back to?'});
NEXT.misc({id:'part-oneway',c:'part-leaving',kid:'Families moved in both directions. Many Muslim families went towards Pakistan. Many Hindu and Sikh families went towards India.',parent:'Children often hear the story of one side only.',talk:'Ask: what might two families, going opposite ways, have had in common?'});
NEXT.misc({id:'part-invent',c:'part-leaving',kid:'The people who write these books work hard to find out. But in 1947 nobody could stand on every road and count, so the numbers are estimates, and people still discuss them.',parent:'A child may think that if numbers differ, somebody must be lying.',talk:'Ask: how would you count the people on a very crowded road?'});
NEXT.misc({id:'part-nohelp',c:'part-helping',kid:'It was a frightening time, but many people did help. They gave water, bread and shelter, and some took great risks for others.',parent:'After hearing how sad it was, a child may think that nobody was kind.',talk:'Ask: which helper in the story do you remember best?'});
NEXT.misc({id:'part-own',c:'part-helping',kid:'Many people helped neighbours and strangers of another faith, on both sides of the line.',parent:'A child may think that people helped only their own community. Many recorded memories say otherwise.',talk:'Ask: why did Kamla Devi help a boy she did not know?'});

NEXT.episode({
  id:'w11-carried',title:'What They Carried',world:'w11',room:'11.1',age:'10+',
  opener:'A quiet, sad story. Read it with a grown-up',
  scene:'quietRoom',guest:'barkat',concepts:['part-leaving','part-helping'],words:['refugee'],
  hook:[
    {who:'narrator',say:'This is a quiet story, and parts of it are sad. It is a good one to read with a grown-up. You can stop at any time, and your place will be kept.'},
    {who:'narrator',say:'Karim and the families in this story are made up. But things like these really happened, to millions of people.'},
    {who:'narrator',say:'At the back of Lantern House is a small room with one lamp. The old map chest stands here now. Nobody runs in this room, not even Danyal.'},
    {who:'barkat',face:'think',say:'There was something else in drawer 1947, behind the letters. A cloth, folded small. My grandfather Karim tied this knot himself.'},
    {who:'gul',face:'think',say:'In August 1947, British India became two countries, India and Pakistan. Two big provinces, Punjab and Bengal, were each cut in two by a new line.'},
    {who:'gul',face:'think',say:'There was fear, and there was violence. Many Muslim families went towards Pakistan. Many Hindu and Sikh families went towards India.'},
    {who:'danyal',face:'worry',say:'Did they take everything? Their beds? Their goats?'},
    {who:'barkat',face:'think',say:'Grandfather kept five ordinary things. He used to say: “It is too big to hold all at once. Hold one thing at a time.”'},
    {who:'gul',face:'think',say:'Before we untie it, what do you think? What could most families take with them?'}
  ],
  predict:{q:'What could most families take when they left home in 1947?',c:'part-leaving',truth:'some',opts:[
    {k:'some',label:'Only what they could carry or pull',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#eef0ea"/><path d="M22 56 Q22 84 50 84 Q78 84 78 56 Q66 44 50 46 Q34 44 22 56Z" fill="#8fa3b5" stroke="#5a6b7a" stroke-width="3"/><path d="M50 47 Q34 24 26 34 Q34 44 50 47 Q66 24 74 34 Q66 44 50 47Z" fill="#a9bac8" stroke="#5a6b7a" stroke-width="3"/></svg>'},
    {k:'all',label:'Everything, packed with plenty of time',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#eef0ea"/><g fill="#d9b88a" stroke="#8a6a3c" stroke-width="3"><rect x="14" y="54" width="34" height="30"/><rect x="52" y="54" width="34" height="30"/><rect x="32" y="22" width="36" height="30"/></g></svg>',m:'part-all'}]},
  toyTip:'Tap a thing on the bench to read about it. There is nothing to win here. Take as long as you like.',
  toy:function(api){
    var S=api.state,X=[56,158,260,362,464],
      THINGS=[
        {n:'The bundle',l:['Sakina’s family left home in one night.','They took flour, a cooking pot, two quilts','and one photograph.'],
          h:'An old Sikh farmer they did not know gave Sakina’s grandmother a place on his bullock cart.'},
        {n:'The key',l:['Kartar Singh lived next door to Karim.','His family had to go the other way.','He locked his door and left his key.'],
          h:'Karim walked to the station with them, so that they would not have to go alone.'},
        {n:'The ticket',l:['The trains were so full that people sat','on the roofs. In the crowd Yusuf, aged seven,','lost his sister’s hand.'],
          h:'A teacher called Kamla Devi found Yusuf by the water tap, and stayed with him.'},
        {n:'The cup',l:['A camp: rows of tents and long lines for','water. Many people were ill. Some families','lived there for months.'],
          h:'Volunteers brought water on carts. People from the town and the villages gave food.'},
        {n:'The notice',l:['“FOUND: a boy, Yusuf, 7, blue cap. His','sister is Sakina.” Newspapers printed many','notices for lost and found people.'],
          h:'Karim read the names in the newspaper aloud at the camp, every single evening.'}];
    S.i=-1;S.seen=[0,0,0,0,0];S.all=false;S.t=0;S.told=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function enough(){
      if(S.told)return;
      if(!S.all&&S.seen.indexOf(0)>=0)return;
      S.told=true;api.ran({things:5});
    }
    function open(k){S.i=k;S.all=false;S.seen[k]=1;S.t=0;snd('tap');api.say(THINGS[k].h,'gul');enough();}
    api.button('Next thing ▶',function(){open(S.all?0:(S.i+1)%5);},'go big');
    api.button('Look at all five together',function(){S.all=true;S.i=-1;S.t=0;api.say('Something was lost in every one. In these five, somebody helped. Many people had nobody to help them.','gul');enough();});
    api.onPointer({down:function(x,y){
      var k;if(y>184)return;
      k=Math.floor((x-5)/102);if(k>=0&&k<5)open(k);
    }});
    api.onTick(function(dt){S.t+=dt;});
    function seam(d,w,c){ctx.beginPath();d();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
    function bundle(x,y){
      ctx.beginPath();ctx.moveTo(x-34,y+6);ctx.quadraticCurveTo(x-36,y+36,x,y+36);ctx.quadraticCurveTo(x+36,y+36,x+34,y+6);ctx.quadraticCurveTo(x+16,y-12,x,y-8);ctx.quadraticCurveTo(x-16,y-12,x-34,y+6);ctx.closePath();
      ctx.fillStyle='#8fa3b5';ctx.fill();ctx.strokeStyle='#5a6b7a';ctx.lineWidth=3;ctx.stroke();
      ctx.beginPath();ctx.moveTo(x,y-8);ctx.quadraticCurveTo(x-22,y-36,x-28,y-20);ctx.quadraticCurveTo(x-18,y-10,x,y-8);ctx.quadraticCurveTo(x+22,y-36,x+28,y-20);ctx.quadraticCurveTo(x+18,y-10,x,y-8);ctx.closePath();
      ctx.fillStyle='#a9bac8';ctx.fill();ctx.stroke();
    }
    function key(x,y){
      circ(x-18,y+2,14,null,'#5f4f33',7);
      seam(function(){ctx.moveTo(x-4,y+2);ctx.lineTo(x+34,y+2);ctx.moveTo(x+20,y+2);ctx.lineTo(x+20,y+16);ctx.moveTo(x+32,y+2);ctx.lineTo(x+32,y+14);},7,'#5f4f33');
    }
    function ticket(x,y){
      ctx.save();ctx.translate(x,y+4);ctx.rotate(-.1);
      ctx.fillStyle='#d9c08e';ctx.fillRect(-35,-19,70,38);ctx.strokeStyle='#8a6a3c';ctx.lineWidth=3;ctx.strokeRect(-35,-19,70,38);
      line2(18,-18,18,18,'#8a6a3c',2,[4,4]);line2(-26,-7,8,-7,'#8a6a3c',3);line2(-26,3,2,3,'#8a6a3c',3);ctx.restore();
    }
    function cup(x,y){
      ctx.beginPath();ctx.moveTo(x-22,y-24);ctx.lineTo(x-16,y+34);ctx.lineTo(x+16,y+34);ctx.lineTo(x+22,y-24);ctx.closePath();
      ctx.fillStyle='#b9c0c4';ctx.fill();ctx.strokeStyle='#6f7a80';ctx.lineWidth=3;ctx.stroke();
      ctx.beginPath();ctx.ellipse(x,y-24,22,7,0,0,7);ctx.fillStyle='#dbe7ee';ctx.fill();ctx.stroke();
      line2(x-12,y-6,x-9,y+22,'#e6ebee',4);
    }
    function notice(x,y){
      var r;ctx.fillStyle='#f4efe2';ctx.fillRect(x-30,y-30,60,66);ctx.strokeStyle='#9a9078';ctx.lineWidth=3;ctx.strokeRect(x-30,y-30,60,66);
      line2(x-20,y-19,x+20,y-19,'#4a4636',5);
      for(r=0;r<4;r++){line2(x-20,y-6+r*10,x-4,y-6+r*10,'#a59c84',3);line2(x+5,y-6+r*10,x+20,y-6+r*10,'#a59c84',3);}
      ctx.strokeStyle='#5a7a94';ctx.lineWidth=3;ctx.strokeRect(x-24,y+1,24,26);
    }
    var DRAW=[bundle,key,ticket,cup,notice];
    api.onDraw(function(){
      var k,on,t;
      ctx.fillStyle='#e9e2d3';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#8a6a48';rr2(0,148,520,14,3);ctx.fill();
      ctx.fillStyle='#c9d1d6';ctx.fillRect(12,140,496,12);
      for(k=0;k<5;k++){
        on=S.all||S.i===k;
        if(on)circ(X[k],98,49,'rgba(255,226,160,.85)');
        DRAW[k](X[k],102);
        txt(THINGS[k].n,X[k],182,18,on?'#7a4a10':'#4a4636','center',on?'800':'700');
      }
      panel(10,196,500,134,'#fffdf6','#cbbf9f');
      if(S.all)t=['Five ordinary things.','Each one belonged to somebody.'];
      else if(S.i<0)t=['Five ordinary things from 1947.','Tap one, or press “Next thing”.','Take as long as you like.'];
      else t=THINGS[S.i].l;
      ctx.globalAlpha=Math.min(1,.25+S.t*1.8);
      for(k=0;k<t.length;k++)txt(t[k],260,(t.length===2?256:240)+k*32,21,'#33404a','center','700');
      ctx.globalAlpha=1;
    });
  },
  reveal:[
    {who:'gul',face:'think',say:function(E){return E.pred==='some'?'You said, only what they could carry or pull. Yes. Look at the bundle. It had to last a family for the whole journey.':'You said they had plenty of time to pack. Many families had to leave very quickly. Look at the bundle. It had to last for the whole journey.';}},
    {who:'barkat',face:'think',say:'Sakina was my grandfather’s niece. She was twelve. Her village was on the other side of the new line. They walked for days, and then they waited for a train.'},
    {who:'gul',face:'think',say:'A person who has to leave home to find a safe place is a {{refugee}}. In 1947 there were refugees on both sides of the line.'},
    {who:'barkat',face:'think',say:'Kartar Singh’s family was Sikh, and ours is Muslim. They were neighbours for thirty years. He said, “Keep the key, Karim. We will be home by winter.”'},
    {who:'danyal',face:'worry',say:'Did they come home?'},
    {who:'barkat',face:'worry',say:'No. They never could. Grandfather oiled that key every year, just in case.'},
    {who:'gul',face:'think',say:'The journeys were dangerous. Many people died of hunger and illness, and many were killed. People of every community were hurt, and some people in every community did wrong.'},
    {who:'zoya',face:'think',say:'How many people was it?'},
    {who:'gul',face:'think',say:'Nobody could count everyone. Many books say that between 12 and 20 million people had to move.'},
    {who:'gul',face:'think',say:'For the people who died, the numbers go from two hundred thousand to two million, and some say more. Each one was somebody’s family.'},
    {who:'narrator',say:'Nobody speaks for a while. The lamp burns quietly. Mithu moves along the bench, and sits close to Danyal.'},
    {who:'barkat',scene:'station',face:'think',say:'Now, the ticket. The train left, and Yusuf was still on the platform. A teacher found him by the water tap. Her name was Kamla Devi.'},
    {who:'zoya',face:'think',say:'She did not know him at all. What did she do?'},
    {who:'barkat',face:'happy',say:'She was Hindu, and he was Muslim. She said, “He is somebody’s child.” She gave him bread, and a bed next to her own children. Then she wrote to a newspaper. That is the notice.'},
    {who:'barkat',scene:'quietRoom',face:'happy',say:'Seven weeks later my grandfather read out the names at the camp, and there was Yusuf’s. A nurse brought him across the line with other families, still in his blue cap. Sakina held his hand all evening.'},
    {who:'gul',face:'think',say:'Not every family found each other. Some people searched for years, and some never knew what had happened.'},
    {who:'danyal',face:'think',say:'Did anybody help Kartar Singh’s family?'},
    {who:'barkat',face:'happy',say:'Yes. One letter came, from a camp in India. On their first night there, strangers gave them bread and a blanket. Grandfather wrote back, but no other letter came.'},
    {who:'gul',face:'think',say:'Real people have told stories like these, on both sides. Neighbours and strangers of different faiths hid people, fed them and walked with them. Some took great risks.'},
    {who:'zoya',face:'think',say:'So every thing on the bench has two parts. Something that was lost, and somebody who helped.'},
    {who:'gul',face:'think',say:'Yes. The help did not take the sadness away. But people remembered it all their lives.'}
  ],
  why:[
    {q:'But WHY did they have to leave?',a:'Punjab and Bengal were cut in two, and there was violence and great fear. Many families were forced out, or did not feel safe. Most of the moving was in Punjab. Many Hindu families left Sindh too. In Bengal, people moved both ways over many years. Many other families stayed where they were.'},
    {q:'But WHY did nobody keep them safe?',a:'It all happened very fast, and there were not enough soldiers and police to protect everyone. Historians still discuss what the leaders, and Britain, could have done better.'},
    {q:'But WHY do the numbers differ so much?',a:'Nobody could count on every road and at every station. Later, historians compared old records and made careful estimates. An estimate is a sensible guess that uses evidence.'}
  ],
  turn:[
    {type:'teach',c:'part-leaving',q:'Mithu asks softly: “Did they take the whole house?” What do you tell him?',opts:[{t:'Yes, they packed all that they owned',m:'part-all'},'No, mostly just what they could carry',{t:'No, they were only going on a trip',m:'part-trip'}],a:1,why:'Many families had to leave very quickly, with a long way to go on foot, by cart or by train.',hint:'Think of what was in the bundle.'},
    {type:'fill',c:'part-leaving',q:'A person who has to leave home to find a safe place is called a ___.',bank:['refugee',{t:'traveller',m:'part-trip'},'viceroy'],a:'refugee',why:'A refugee has to leave home because it is not safe to stay. In 1947 there were refugees on both sides.',hint:'It sounds a little like the word refuge, which means a safe place.'},
    {c:'part-leaving',q:'Which way did families move in 1947?',opts:[{t:'Only towards Pakistan',m:'part-oneway'},{t:'Only towards India',m:'part-oneway'},'Both ways, across the new line'],a:2,why:'Sakina’s family came one way, and Kartar Singh’s family went the other way.',hint:'Think of the bundle, and then of the key.'},
    {c:'part-leaving',q:'Books give different numbers for how many people moved. Why?',opts:['Nobody could count everyone on the roads',{t:'The writers just made the numbers up',m:'part-invent'},'People kept moving the line on the map'],a:0,why:'The numbers are estimates, and people still discuss them. That is why it is honest to say “between 12 and 20 million”.',hint:'Imagine trying to count a very crowded road.'},
    {c:'part-helping',q:'Kamla Devi found Yusuf by the tap. What did she do?',opts:[{t:'She walked on, as he was not her family',m:'part-nohelp'},'She took him in and wrote to a newspaper','She put him on the next train by himself'],a:1,why:'She fed him, kept him safe, and sent his name to a newspaper so that his family could find him.',hint:'How did Karim come to read Yusuf’s name?'},
    {c:'part-helping',q:'Who helped people in 1947?',opts:['People of every community',{t:'Only people of the same faith',m:'part-own'},{t:'Nobody helped anyone at all',m:'part-nohelp'}],a:0,why:'People of every community suffered, and people of every community helped, on both sides of the line.',hint:'Think of Karim and Kartar Singh, and of Kamla Devi and Yusuf.'},
    {c:'part-helping',transfer:true,q:'After a flood, families sleep in a school hall. People nearby bring them water and rice. Which of the five things is this most like?',opts:['The key, left with a neighbour',{t:'None of them: only relatives help',m:'part-own'},'The cup, filled by volunteers'],a:2,why:'At the camp, too, volunteers brought water, and people nearby gave food.',hint:'Which thing came from the camp?'}
  ],
  more:[
    {c:'part-leaving',q:'Why did Kartar Singh leave his door key with Karim?',opts:[{t:'He was only going on a short visit',m:'part-trip'},'He hoped to come home again','He had sold the house to Karim'],a:1,why:'Many families hoped that they would soon be able to come home.'},
    {c:'part-leaving',q:'In 1947 a Hindu family left Lahore, and a Muslim family left Amritsar. What does this show?',opts:['Families moved in both directions',{t:'Everyone moved towards Pakistan',m:'part-oneway'},{t:'Everyone moved towards India',m:'part-oneway'}],a:0,why:'Lahore is in Pakistan and Amritsar is in India. Families crossed the new line both ways.'},
    {c:'part-helping',q:'How did newspapers help families in 1947?',opts:['They sold train tickets to families',{t:'They did not help families at all',m:'part-nohelp'},'They printed names of lost people'],a:2,why:'Notices in newspapers helped some families to find each other again.'},
    {c:'part-helping',q:'What did volunteers do at the camps in 1947?',opts:[{t:'They helped only their own relatives',m:'part-own'},'They gave out water and helped people','They sent everyone back home at once'],a:1,why:'Volunteers brought water and helped the people who arrived. Townspeople and villagers gave food.'}
  ],
  recall:[
    {c:'june3-day',q:'When was the new boundary line announced?',opts:[{t:'On 14 August, with independence',m:'june3-border'},'On 17 August, a few days later','On 3 June, together with the plan'],a:1,why:'Pakistan became free on 14 August. The boundary was announced on 17 August.',hint:'Think of the last card on the calendar strip.'},
    {c:'june3-steps',q:'What did the plan of 3 June 1947 say?',opts:['British India would be divided',{t:'Pakistan was free from that day',m:'june3-oneday'},'Britain would stay for ten years'],a:0,why:'The plan was to divide British India into two countries. The law and the day came later.',hint:'It was announced on the radio.'}
  ],
  gadget:{id:'kept-key',name:'Kept Key',line:'It is not ours. We are only keeping it safe.'},
  next:{beats:[
    {who:'narrator',say:'Master Barkat ties the cloth again, but he leaves the key out. He writes a label for it, slowly, in his best handwriting.'},
    {who:'barkat',face:'think',say:'It says: “This key belongs to the family of Kartar Singh. We are keeping it safe for them.”'},
    {who:'mithu',face:'think',say:'Mithu will keep it safe.'},
    {who:'danyal',face:'think',say:'Yes, Mithu. We all will.'},
    {who:'gul',face:'happy',say:'If this story made you sad, that is all right. Go and sit with someone you love. Some families like to talk about 1947, and some would rather not. Both are all right.'}
  ],teaser:'The Quiet Room is always here if you want to come back.'}
});

/* The engine plays a fanfare and writes a party popper when a chapter ends or a new word is found. In this world both are left out:
   one soft bell, and the same heading without the picture. Everywhere else the sounds are untouched. */
(function(){
  if(!window.SFX||typeof SFX.tada!=='function')return;
  var tada=SFX.tada,sparkle=SFX.sparkle,quiet=function(){return !!(window.ART&&ART.ctx&&ART.ctx.world==='w11');};
  SFX.tada=function(){
    if(!quiet())return tada.apply(SFX,arguments);
    if(SFX.ding)SFX.ding();
    setTimeout(function(){var h=document.querySelector('#panel h2');if(h)h.textContent=h.textContent.replace(/^🎉\s*/,'');},0);
  };
  if(typeof sparkle==='function')SFX.sparkle=function(){if(!quiet())return sparkle.apply(SFX,arguments);};
})();
})();
