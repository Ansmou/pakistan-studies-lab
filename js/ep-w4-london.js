/* World 4, chapter 7 (room 4.7): Round Tables in London. Three conferences (1930-31, 1931, 1932); Congress came only to the second; no deal; Britain decided (1932 votes, 1935 law, provinces elected from 1937).
   Canvas toy: four name-card chairs round a table. Chairs filled per meeting: 3, 4, 3. Agreement: no each time. Congress is there only at meeting 2.
   Years the story quotes: 1935 - 1930 = 5. No faces, no flags: chairs and cards only. */
(function(){
PL.word({id:'conference',w:'conference',say:'KON-fer-uns',room:'4.7',mean:'A big planned meeting, where people talk about an important matter.',ex:'Britain held a conference in London about how India should be governed.',root:'From the Latin word conferre, which means to bring together.',formal:'A conference is a large planned meeting at which people discuss a particular subject, often over several days.'});

NEXT.concept({id:'london-chairs',name:'Three meetings in London, and one empty chair',world:'w4',room:'4.7',
  sum:'There were three Round Table Conferences in London, from 1930 to 1932. Congress came only to the second one.',
  dinner:'If one side does not come to a talk, what can the others still do, and what can they not do?',
  home:'Put four cushions round a table, one for each group. Take one away and try to agree on a plan for all four.'});
NEXT.concept({id:'london-act',name:'No deal, so Britain decided',world:'w4',room:'4.7',
  sum:'The meetings ended with no full plan that all sides accepted, so Britain decided. A law in 1935 gave the provinces their own elected governments, but not independence.',
  dinner:'When people cannot agree and someone else decides, what might each side feel?',
  home:'Think of a time when a grown-up decided because two children could not agree. What did each child think?'});

NEXT.misc({id:'london-everyone',c:'london-chairs',kid:'Three meetings were held, and Congress came to just one of them: the second.',parent:'A child may think every group came to every meeting.',talk:'Ask: at which meetings was the Congress chair empty?'});
NEXT.misc({id:'london-one',c:'london-chairs',kid:'It can seem like one big meeting. In fact there were three, one after another, from 1930 to 1932.',parent:'A child may fold three meetings into one.',talk:'Ask: how many times did the chairs fill in the picture?'});
NEXT.misc({id:'london-delhi',c:'london-chairs',kid:'Many people first think talks about India were held in India. These three were held in London, in Britain.',parent:'A child may assume that a talk about a place happens in that place.',talk:'Ask: who ruled India then, and where was that government?'});
NEXT.misc({id:'london-agreed',c:'london-act',kid:'Picture three friends who cannot agree on a game, so a fourth picks one. Here too there was no shared plan: Britain decided.',parent:'A child may think a new law means everyone agreed to it.',talk:'Ask: what did the toy say after "Full plan" each time?'});
NEXT.misc({id:'london-free1935',c:'london-act',kid:'The 1935 law gave the provinces elected governments. The Viceroy kept great power, so it was not independence.',parent:'A child may think any big new law means freedom.',talk:'Ask: who still had great power after 1935?'});
NEXT.misc({id:'london-emptyok',c:'london-act',kid:'You are not alone if you think fewer people means an easier deal. A side that is not there has not said yes.',parent:'A child may think that fewer voices always makes agreeing simpler.',talk:'Ask: if your friend is away, can you promise what your friend will do?'});

NEXT.episode({
  id:'w4-london',title:'Round Tables in London',world:'w4',room:'4.7',age:'12+',ready:false,
  scene:'lanternHouse',concepts:['london-chairs','london-act'],words:['conference'],
  hook:[
    {who:'narrator',scene:'lanternHouse',say:'Evening at Lantern House. Fog presses on the windows, the lamps are lit, and the cocoa is hot.'},
    {who:'danyal',face:'cheer',say:'I made a ticket to London! It is made of paper, so please keep your cocoa away from it.'},
    {who:'gul',face:'happy',holds:{gul:'lantern'},say:'Envelope seven. The card says IN LONDON.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1390!'},
    {who:'zoya',face:'think',say:'1930, Mithu. Let me check the card. Talks about how India should be run, and all of them far away, in London.'},
    {who:'narrator',say:'Zoya sets four cushions round the map table. She walks from one to the next, pretending to be each group in turn.'},
    {who:'narrator',say:'One cushion stays empty. Mithu hops on to it.'},
    {who:'mithu',face:'smug',say:'Mithu agrees with Mithu!'},
    {who:'zoya',face:'think',say:'Can you make a deal with someone who is not in the room?'}
  ],
  predict:{q:'There were three meetings in London. How many did Congress come to?',c:'london-chairs',truth:'one',opts:[
    {k:'three',label:'All three of them',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><g fill="#4a90d9"><rect x="10" y="36" width="22" height="28" rx="4"/><rect x="39" y="36" width="22" height="28" rx="4"/><rect x="68" y="36" width="22" height="28" rx="4"/></g></svg>',m:'london-everyone'},
    {k:'one',label:'Just one of them',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><g fill="none" stroke="#8d8776" stroke-width="3" stroke-dasharray="5 4"><rect x="10" y="36" width="22" height="28" rx="4"/><rect x="68" y="36" width="22" height="28" rx="4"/></g><rect x="39" y="36" width="22" height="28" rx="4" fill="#4a90d9"/></svg>'},
    {k:'none',label:'Not even one',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#fff6dc"/><g fill="none" stroke="#8d8776" stroke-width="3" stroke-dasharray="5 4"><rect x="10" y="36" width="22" height="28" rx="4"/><rect x="39" y="36" width="22" height="28" rx="4"/><rect x="68" y="36" width="22" height="28" rx="4"/></g></svg>'}]},
  toyTip:'Press "Open the doors" and watch each meeting. Use Meeting to look again, and "What Britain decided" to see the two decisions.',
  toy:function(api){
    var S=api.state,HEAD=['1st, 1930-31','2nd, 1931','3rd, 1932'],FILLED=[3,4,3],LEN=2.4,stepEl=null,nextEl=null;
    /* seats in order: Britain (top), Muslim leaders (right), Other Indian groups (left), Congress (bottom) */
    var SEAT=[{x:260,y:94},{x:344,y:176},{x:176,y:176},{x:260,y:258}];
    S.m=0;S.t=0;S.play=false;S.done=false;S.next=false;S.sv=1;S.sync=false;
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    /* keep the stepper dots in step with the meeting being shown, by pressing its own + / - buttons */
    function syncStepper(n){
      var bs=stepEl&&stepEl.querySelectorAll?stepEl.querySelectorAll('.step'):null,g=0;
      if(!bs||bs.length<2)return;
      S.sync=true;
      while(S.sv<n&&g++<6)bs[1].onclick();
      while(S.sv>n&&g++<12)bs[0].onclick();
      S.sync=false;
    }
    /* the "What Britain decided" page covers the picture, so close it when the child looks at the meetings again */
    function closeNext(){if(S.next&&nextEl&&nextEl.onclick)nextEl.onclick();S.next=false;}
    stepEl=api.stepper('Meeting',1,3,1,function(v){
      S.sv=v;if(S.sync)return;
      closeNext();S.play=false;S.m=v;S.t=LEN;snd('pop');
    });
    api.button('Open the doors ▶',function(){
      closeNext();S.play=true;S.done=false;S.m=1;S.t=0;syncStepper(1);snd('whoosh');
    },'go big');
    nextEl=api.toggle('What Britain decided',function(on){S.next=on;});
    api.button('Start again',function(){
      closeNext();S.play=false;S.done=false;S.m=0;S.t=0;syncStepper(1);
    });
    api.onTick(function(dt){
      if(!S.play)return;
      S.t+=dt;
      if(S.t>=LEN){
        if(S.m<3){S.m++;S.t-=LEN;syncStepper(S.m);snd('pop');}
        else{
          S.t=LEN;S.play=false;
          if(!S.done){
            S.done=true;snd('ding');
            api.ran({meetings:3,congressAt:2,filled:FILLED.slice()});
            api.say('Congress came only to the second meeting. All three ended with no full plan that all sides accepted.','gul');
          }
        }
      }
    });
    function here(i){return S.m>0&&(i<3||S.m===2);}
    function sat(i){return here(i)&&S.t>=.2+i*.3;}
    function chair(i){
      var p=SEAT[i];
      rr2(p.x-23,p.y-23,46,46,9);ctx.fillStyle=sat(i)?'#d9a35f':'#f4ecd6';ctx.fill();
      ctx.strokeStyle='#8c5a2c';ctx.lineWidth=3;ctx.setLineDash(sat(i)?[]:[6,5]);ctx.stroke();ctx.setLineDash([]);
      if(sat(i)){
        /* a plain name card on the seat */
        rr2(p.x-15,p.y-11,30,22,4);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#17395c';ctx.lineWidth=2;ctx.stroke();
        line2(p.x-9,p.y-3,p.x+9,p.y-3,'#17395c',2);line2(p.x-9,p.y+4,p.x+4,p.y+4,'#17395c',2);
      }
    }
    api.onDraw(function(){
      var i,n=0,filled;
      ctx.fillStyle='#fbf1d6';ctx.fillRect(0,0,520,340);
      txt('A simple picture: four chairs for many people',260,23,17,'#6b5a3a','center','700');
      txt(S.m?HEAD[S.m-1]:'Three meetings in London',260,54,24,'#17395c','center','800');
      circ(260,176,54,'#a8683a','#5a3a22',4);
      circ(260,176,40,'#c48d55',null);
      for(i=0;i<4;i++){chair(i);if(sat(i))n++;}
      txt('Britain',292,101,19,'#17395c','left','800');
      txt('Muslim',374,172,19,'#17395c','left','800');
      txt('leaders',374,195,19,'#17395c','left','800');
      txt('Other Indian',146,172,19,'#17395c','right','800');
      txt('groups',146,195,19,'#17395c','right','800');
      txt('Congress',292,265,19,'#17395c','left','800');
      if(S.m===0){
        txt('Press Open the doors',260,313,20,'#8a5a00','center','800');
      }else{
        filled=n;
        txt('Chairs filled: '+filled+' of 4',140,313,19,'#17395c','center','800');
        if(S.t>=1.5)txt('Full plan: no',390,313,19,'#b0362c','center','800');
      }
      if(S.next){
        panel(10,34,500,292,'#fffdf6','#b99a63');
        txt('What Britain decided',260,78,24,'#c25b00','center','800');
        txt('1932: separate votes will stay',260,136,22,'#17395c','center','800');
        txt('This came before the third meeting.',260,166,19,'#6b5a3a','center','700');
        txt('1935: a new law for India',260,226,22,'#17395c','center','800');
        txt('This came after all three meetings.',260,256,19,'#6b5a3a','center','700');
      }
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='one'?'You said just one. Yes! The Congress chair was filled at the second meeting, and empty at the other two.':(E.pred==='three'?'You said all three. Look at the Congress chair again: it was filled only at the second meeting.':'You said not even one. Look at the second meeting again: the Congress chair was filled that time.');}},
    {who:'gul',face:'think',say:'A {{conference}} is a big planned meeting. Britain held three in London, from 1930 to 1932, about how India should be governed.'},
    {who:'zoya',face:'think',say:'At the first, in 1930 and 1931, Congress stayed away. It was protesting, and many of its leaders were in prison.'},
    {who:'gul',face:'think',say:'At the second, in 1931, Mohandas Gandhi spoke for Congress. Every chair was filled, yet they could not agree on seats for each {{minority}}.'},
    {who:'danyal',face:'wow',say:'So a full table is not enough? I thought a full table fixed everything!'},
    {who:'gul',face:'think',say:'People need to be in the room, but that is only the start. At the third, in 1932, Congress stayed away again. There was still no deal.'},
    {who:'gul',face:'think',say:'So Britain decided. In 1932, before that third meeting, it said {{separate-electorates}} would stay: some voters choose their own members. In 1935 came a law.'},
    {who:'zoya',face:'think',say:'From 1937 the provinces had elected governments. But the {{viceroy}} kept great power, so this was not {{independence}}.'},
    {who:'narrator',say:'Zoya reads the red letter on the card: I. She adds it to her list.'},
    {who:'gul',face:'cheer',say:'Three meetings, the Congress chair empty at two of them, and no deal. So Britain decided.'}
  ],
  why:[
    {q:'But WHY did Congress stay away from the first meeting?',a:'It was protesting against British rule at the time, and many of its leaders were in prison.'},
    {q:'But WHY did the second meeting end with no deal?',a:'The people there wanted different things. They could not agree on how many seats each minority should have.'},
    {q:'But WHY did Britain get to decide?',a:'Britain still ruled India. The people at the meetings had not agreed on a plan, so the British government made the choice.'}
  ],
  turn:[
    {type:'teach',c:'london-chairs',q:'Mithu squawks: "Everybody came to every meeting in London!" What do you tell him?',opts:[{t:'Yes: Congress came to all three of them',m:'london-everyone'},'No: Congress came just to the second one',{t:'No: there was just one meeting in London',m:'london-one'}],a:1,why:'There were three meetings, and Congress came only to the second. Gandhi spoke for it there.',hint:'Think of the bottom chair at each meeting.'},
    {type:'order',c:'london-act',q:'Put these in order, earliest first.',items:['First meeting: Congress stays away','Second meeting: Gandhi comes','Third meeting: Congress stays away','Britain makes a new law for India'],why:'The meetings ran from 1930 to 1932, and the new law came after them, in 1935.',hint:'The law came after the talking was over.'},
    {c:'london-chairs',q:'Where were the three Round Table Conferences held?',opts:[{t:'In Delhi, in British India',m:'london-delhi'},{t:'In Lahore, in the Punjab',m:'london-delhi'},'In London, the capital of Britain'],a:2,why:'All three meetings were in London, in Britain.',hint:'Think of the ticket Danyal made.'},
    {c:'london-act',q:'What did the law of 1935 do?',opts:['It gave the provinces their own elected governments',{t:'It made India a free country that year',m:'london-free1935'},{t:'It was a plan that every group agreed to',m:'london-agreed'}],a:0,why:'The provinces got their own elected governments. The Viceroy kept great power, so India was not yet free.',hint:'Think about who still had great power.'},
    {type:'num',c:'london-act',q:'The first meeting began in 1930. The new law came in 1935. How many years apart are they?',a:5,unit:'years',min:0,max:20,step:1,why:'1935 − 1930 = 5 years.',hint:'Count up from 1930 to 1935.'},
    {c:'london-act',q:'Why does an empty chair matter at talks?',opts:[{t:'It makes a deal far easier to reach',m:'london-emptyok'},'That side has not agreed to anything',{t:'It shows that all sides have said yes',m:'london-agreed'}],a:1,why:'A side that is not there cannot put its view or say yes. A deal made without it may not hold.',hint:'Can you promise something for a friend who is away?'},
    {c:'london-act',transfer:true,q:'Four flatmates plan who cleans the kitchen, but one does not come. What is the trouble?',opts:['The missing one has not said yes',{t:'None: three can agree more easily',m:'london-emptyok'},{t:'None: all four have now agreed',m:'london-agreed'}],a:0,why:'The flatmate who stayed away has not agreed to anything, so the plan may not work.',hint:'Who never had a say?'}
  ],
  more:[
    {c:'london-chairs',q:'In 1931 Mohandas Gandhi went to the second Round Table Conference. Where did he go?',opts:[{t:'To Delhi, in British India',m:'london-delhi'},'To London, across the sea',{t:'To Lahore, in the Punjab',m:'london-delhi'}],a:1,why:'The talks were about India, but all three conferences were held in London, in Britain.'},
    {c:'london-chairs',q:'A pen friend writes that Congress went to every Round Table Conference. What is right?',opts:[{t:'Yes: it went to all three of those meetings',m:'london-everyone'},{t:'Yes: there was one meeting and it was there',m:'london-one'},'No: it went to one of the three, which was the second'],a:2,why:'There were three conferences, and Congress came only to the second, in 1931.'},
    {c:'london-act',q:'A club reads about the 1935 law. One child says India was now free. What is true?',opts:['No: the Viceroy still kept very great power over India',{t:'Yes: British rule ended in that same year',m:'london-free1935'},{t:'Yes: all sides had agreed it should be free',m:'london-agreed'}],a:0,why:'The law gave provinces elected governments, but the Viceroy kept great power. It was not independence.'},
    {c:'london-act',q:'The London talks brought no agreed plan. How were things settled?',opts:[{t:'All the groups signed one shared plan',m:'london-agreed'},'Britain decided, and later made a law',{t:'India became a free country in 1935',m:'london-free1935'}],a:1,why:'Britain still ruled India. It decided about votes in 1932, and in 1935 it made a law.'}
  ],
  recall:[
    {c:'points-papers',q:'What did the Nehru Report of 1928 and the Fourteen Points of 1929 say about votes?',opts:['One wanted shared votes, one separate ones',{t:'Both of them wanted one shared vote for all',m:'points-same'},{t:'Both of them wanted all separate votes to stay',m:'points-same'}],a:0,why:'The Nehru Report wanted one shared vote. The Fourteen Points wanted separate votes for Muslims to stay.',hint:'The two papers did not agree about this.'},
    {c:'points-minority',q:'Why does a minority, a smaller group, want its voice kept safe?',opts:[{t:'It does not: small groups do not matter',m:'points-small'},'A bigger group can easily outvote it',{t:'It has more people than any other group',m:'points-small'}],a:1,why:'In a vote, a smaller group can lose every time unless there is some way to keep its voice heard.',hint:'Think of three votes against nine.'},
    {c:'name-dream',q:'It is the winter of 1930. Which newspaper headline fits Iqbal’s idea?',opts:[{t:'Bengal to join a new homeland',m:'name-bengal'},'One homeland in the north-west',{t:'Homeland idea is only for Bengal',m:'name-bengal'}],a:1,why:'Iqbal spoke of joining north-western provinces where most people were Muslims. Bengal was not in his idea.',hint:'Think of which side of India he meant.'}
  ],
  gadget:{id:'round-table-ticket',name:'Round-Table Ticket',line:'A ticket for three meetings. Mithu had it stamped at all of them.'},
  next:{beats:[
    {who:'zoya',face:'think',say:'So from 1937 the provinces chose their own governments. Did that make everybody happy?'},
    {who:'gul',face:'think',holds:{gul:'lantern'},say:'It depends on whom you ask. That is why envelope eight has two cards in it, not one.'},
    {who:'mithu',face:'cheer',say:'No buzz! No buzz!'},
    {who:'danyal',face:'happy',say:'Have a seed, Mithu. We go back to the print shop tomorrow.'}
  ],to:'w4-views',teaser:'Two Views of Two Years'}
});
})();
