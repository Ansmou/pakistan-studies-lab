/* World 1, chapter 5 (room 1.5): The Emperor's Mirror Garden. Mughal gardens are balanced (the same on both sides); what an empire is.
   Canvas toy: a garden seen from above with a water channel down the middle (the mirror line). Counter: Left n / Whole garden 2n with the mirror on. */
(function(){
PL.word({id:'empire',w:'empire',say:'EM-pire',room:'1.5',mean:'Many lands and peoples ruled together by one ruler.',ex:'The Mughal Empire ruled many lands, and Lahore was one of its big cities.',root:'From the Latin word imperium, which means the power to command.',ur:'سلطنت',formal:'An empire is a large group of lands and peoples that are ruled by one ruler or one government.'});
PL.word({id:'emperor',w:'emperor',say:'EM-per-er',room:'1.5',mean:'The ruler of an empire: the one person at the top.',ex:'Shah Jahan was a Mughal emperor, and he had Shalimar Gardens made.',root:'From the Latin word imperator, which means a commander.',ur:'شہنشاہ',formal:'An emperor is the ruler of an empire.'});

NEXT.concept({id:'mughal-empire',name:'The Mughal Empire',world:'w1',room:'1.5',
  sum:'The Mughals ruled a big empire, many lands under one emperor, from 1526 (Babur) to 1857. Akbar, Shah Jahan and Aurangzeb were three of its emperors.',
  dinner:'What is the difference between an empire and a single city? Who rules an empire?',
  home:'Find Lahore and Delhi on a map. Both were big Mughal cities.'});
NEXT.concept({id:'mughal-garden',name:'Balanced Mughal gardens',world:'w1',room:'1.5',
  sum:'The Mughals built gardens and buildings that are the same on both sides of a middle line, like a mirror: Shalimar Gardens in Lahore (1641 to 1642) and the Badshahi Mosque (1671 to 1673).',
  dinner:'Look at a butterfly, a leaf or a face. Which parts match on the left and the right?',
  home:'Fold a paper in half. Draw a garden on one side, then copy it onto the other side.'});

NEXT.misc({id:'mughal-random',c:'mughal-garden',kid:'Mughal gardens were planned, not wild. The left side matches the right, like a mirror.',parent:'A child may picture an old garden as wild or random. Mughal gardens were carefully planned and balanced.',talk:'Ask: what is the same on the left and the right of a butterfly?'});
NEXT.misc({id:'mughal-oneruler',c:'mughal-empire',kid:'No one rules for ever. Many emperors ruled one after another.',parent:'A child may think one emperor ruled the whole time. The Mughal Empire had many emperors over more than 300 years.',talk:'Ask: can you name two Mughal emperors? Why were there more than one?'});
NEXT.misc({id:'mughal-small',c:'mughal-empire',kid:'An empire is many lands under one ruler, not just one city.',parent:'A child may take empire to mean one big city or town.',talk:'Ask: how is a country with one city different from an empire with many lands?'});
NEXT.misc({id:'mughal-karachi',c:'mughal-garden',kid:'Shalimar Gardens are in Lahore, in Punjab, not in Karachi.',parent:'A child may mix up the big cities of Pakistan.',talk:'Find Lahore on a map. Is it near the sea or inland?'});
NEXT.misc({id:'mughal-swap',c:'mughal-garden',kid:'Shalimar was built in 1641. Check the digits: 1461 has the 4 and 6 swapped.',parent:'A child may swap two digits of a year (1641 and 1461).',talk:'Ask: how can you check that the digits of a year are in the right order?'});
NEXT.misc({id:'mughal-mirrorhalf',c:'mughal-garden',kid:'A mirror copies the left side onto the right. 5 on the left means 5 more on the right: 10 in all.',parent:'A child may count only the left half and forget the mirrored half.',talk:'Ask: if you hold up your left hand to a mirror, how many hands do you see? How many in all?'});
NEXT.misc({id:'mughal-akbar',c:'mughal-empire',kid:'Shah Jahan had Shalimar built. Akbar ruled many years before him.',parent:'Akbar is the best-known Mughal emperor, so children often give him credit for every building.',talk:'Ask: which Mughal emperors can you name, and who built Shalimar Gardens?'});

NEXT.episode({
  id:'w1-garden',title:'The Emperor’s Mirror Garden',world:'w1',room:'1.5',age:'8+',
  scene:'garden',concepts:['mughal-empire','mughal-garden'],words:['empire','emperor'],
  hook:[
    {who:'narrator',say:'Shalimar Gardens in Lahore. Water runs down the middle in a long channel, and terraces (wide, flat steps of land) lead down beside it.'},
    {who:'danyal',face:'wow',say:'So many fountains! One, two, three... oh no, I lost count again. The splashing keeps getting me.'},
    {who:'zoya',face:'smug',say:'Mithu, a samosa is not a mirror. The answer to my riddle is a mirror. Left is right and right is left.'},
    {who:'zoya',face:'think',say:'Detective notes. One: the ginger cat by the gate is not Billo. I checked. Two: Akbar built this garden!'},
    {who:'gul',face:'happy',say:'Good guess, Zoya, but it was Shah Jahan, in 1641. He ruled many lands. Akbar ruled many years before him.'},
    {who:'mithu',face:'cheer',say:'Mithu knows! 1461!'},
    {who:'gul',face:'smug',say:'It was 1641, Mithu. Not 1461. The digits swapped places.'},
    {who:'danyal',face:'think',say:'But Zoya, where is the mirror? I can see water, trees and fountains, but no mirror anywhere.'},
    {who:'gul',face:'happy',say:'Chalo, let us find out. Zoya says left is right and right is left. What do you think stands on the right of the water?'}
  ],
  predict:{q:'In a Mughal garden, what is on the right of the water channel?',c:'mughal-garden',truth:'same',opts:[
    {k:'same',label:'The same as the left',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#e8f5d8"/><rect x="45" y="6" width="10" height="88" fill="#5fb8e6"/><circle cx="24" cy="30" r="12" fill="#2f6b3a"/><circle cx="76" cy="30" r="12" fill="#2f6b3a"/><circle cx="24" cy="70" r="10" fill="#efe2bd" stroke="#b99a63" stroke-width="3"/><circle cx="76" cy="70" r="10" fill="#efe2bd" stroke="#b99a63" stroke-width="3"/></svg>'},
    {k:'diff',label:'Something totally different',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#e8f5d8"/><rect x="45" y="6" width="10" height="88" fill="#5fb8e6"/><circle cx="24" cy="30" r="12" fill="#2f6b3a"/><rect x="64" y="20" width="24" height="24" fill="#c8553d"/><circle cx="24" cy="70" r="10" fill="#efe2bd" stroke="#b99a63" stroke-width="3"/><path d="M76 58 L88 82 L64 82 Z" fill="#f2b63c"/></svg>',m:'mughal-random'},
    {k:'empty',label:'Nothing at all',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#e8f5d8"/><rect x="45" y="6" width="10" height="88" fill="#5fb8e6"/><circle cx="24" cy="30" r="12" fill="#2f6b3a"/><circle cx="24" cy="70" r="10" fill="#efe2bd" stroke="#b99a63" stroke-width="3"/></svg>'}]},
  toyTip:'Pick a thing, then tap a square on the left. Tap a thing again to take it away. Try the Mirror, or press the big button.',
  toy:function(api){
    var S=api.state,MAX=6,KN={fountain:'Fountain',cypress:'Cypress',pavilion:'Pavilion'},mirBtn=null,picks={};
    /* the garden: 4 columns x 5 rows on the left (x 10 to 250), the water channel at x 260, the mirror copy on the right */
    var PRE=[['cypress',0,0],['cypress',0,4],['fountain',2,1],['fountain',2,3],['pavilion',3,2],['cypress',1,2]];
    S.items=[];S.kind='fountain';S.mirror=false;S.mA=0;S.t=0;S.run=0;S.rt=0;S.idx=0;S.msg='';S.msgT=0;
    function cx(c){return 40+c*60;}
    function cy(r){return 76+r*57;}
    function snd(n){if(window.SFX&&SFX[n])SFX[n]();}
    function find(c,r){for(var i=0;i<S.items.length;i++){if(S.items[i].c===c&&S.items[i].r===r)return i;}return -1;}
    function report(){var n=S.items.length;if(S.mirror&&n>0)api.ran({left:n,total:2*n,mirror:true});}
    function setMirror(on){
      if(S.mirror===on)return;
      if(mirBtn&&typeof mirBtn.onclick==='function')mirBtn.onclick();
      S.mirror=on;
    }
    function paintPicks(){Object.keys(picks).forEach(function(k){var b=picks[k];if(b&&b.style)b.style.background=(S.kind===k)?'#ffe9a8':'';});}
    function note(m){S.msg=m;S.msgT=2.2;}
    ['fountain','cypress','pavilion'].forEach(function(k){picks[k]=api.button(KN[k],function(){S.kind=k;paintPicks();},'sm');});
    mirBtn=api.toggle('Mirror',function(on){S.mirror=on;if(on&&!S.run)report();});
    api.button('Make a Mughal garden ▶',function(){
      S.items=[];setMirror(false);S.mA=0;S.run=1;S.rt=0;S.idx=0;S.msgT=0;
    },'go big');
    api.button('Start again',function(){
      S.run=0;S.items=[];S.kind='fountain';S.msgT=0;setMirror(false);paintPicks();
    });
    paintPicks();
    api.onPointer({down:function(x,y){
      if(S.run)return;
      if(y<48||y>333||x<10||x>510)return;
      if(x>=270){note('Tap the left side. The mirror does the right.');return;}
      if(x>250)return;
      var c=Math.min(3,Math.floor((x-10)/60)),r=Math.max(0,Math.min(4,Math.floor((y-48)/57))),k=find(c,r);
      if(k>=0){S.items.splice(k,1);snd('pop');report();return;}
      if(S.items.length>=MAX){note('Six is the most. Tap one to take it away.');return;}
      S.items.push({kind:S.kind,c:c,r:r,t:S.t});snd('pop');report();
    }});
    api.onTick(function(dt){
      S.t+=dt;S.mA+=((S.mirror?1:0)-S.mA)*Math.min(1,dt*6);
      if(S.msgT>0)S.msgT-=dt;
      if(S.run===1){
        S.rt+=dt;
        while(S.idx<PRE.length&&S.rt>=(S.idx+1)*.5){var p=PRE[S.idx++];S.items.push({kind:p[0],c:p[1],r:p[2],t:S.t});snd('pop');}
        if(S.idx>=PRE.length&&S.rt>=PRE.length*.5+.6){S.run=2;S.rt=0;setMirror(true);snd('sparkle');}
      }else if(S.run===2){
        S.rt+=dt;
        if(S.rt>=1){
          S.run=0;setMirror(true);
          var m=S.items.length;
          api.ran({left:m,total:2*m,mirror:true});
          api.say('The mirror copied all '+m+' things from the left, so the whole garden has '+(2*m)+'.','gul');
        }
      }
    });
    function thing(kind,x,y,sc,flip,tm){
      ctx.save();ctx.translate(x,y);ctx.scale((flip?-1:1)*sc,sc);
      if(kind==='fountain'){
        circ(0,0,22,'#efe2bd','#b99a63',3);circ(0,0,16,'#5fb8e6');
        for(var k=0;k<5;k++){var a=tm*2+k*1.256;dot(Math.cos(a)*9,Math.sin(a)*9,3,'rgba(255,255,255,.9)');}
        circ(0,0,5,'#ffffff');
      }else if(kind==='cypress'){
        circ(0,0,20,'#2f6b3a');circ(-3,-3,14,'#3f8a4c');circ(-6,-6,6,'#5aa467');
      }else{
        rr2(-22,-22,44,44,6);ctx.fillStyle='#c8553d';ctx.fill();ctx.strokeStyle='#8c3a28';ctx.lineWidth=3;ctx.stroke();
        line2(-22,-22,22,22,'#e0765d',2);line2(22,-22,-22,22,'#e0765d',2);circ(0,0,7,'#f2b63c');
        ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(-19,-19);ctx.lineTo(-6,-14);ctx.lineTo(-19,-9);ctx.closePath();ctx.fill();
      }
      ctx.restore();
    }
    api.onDraw(function(){
      var i,c,r,k,y,it,x,s,n=S.items.length;
      ctx.fillStyle='#f4e6c4';ctx.fillRect(0,0,520,340);
      txt('Left: '+n+'   Whole garden: '+(S.mirror?2*n:n),12,30,20,'#17395c','left','800');
      txt(S.run?'Building...':'Placing: '+KN[S.kind],508,30,18,'#8a5a00','right','800');
      rr2(6,44,508,293,10);ctx.fillStyle='#b9895a';ctx.fill();
      rr2(10,48,500,285,8);ctx.fillStyle='#8cc57a';ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.1)';
      for(c=0;c<4;c++){for(r=0;r<5;r++){if((c+r)%2===0){ctx.fillRect(10+c*60,48+r*57,60,57);ctx.fillRect(450-c*60,48+r*57,60,57);}}}
      ctx.fillStyle='#e9d3a6';ctx.fillRect(250,48,20,285);
      ctx.fillStyle='#5fb8e6';ctx.fillRect(254,48,12,285);
      ctx.fillStyle='rgba(255,255,255,.65)';
      for(k=0;k<10;k++){y=48+((k*30+S.t*35)%285);if(y<322)ctx.fillRect(256+(k%2)*4,y,4,10);}
      if(S.mA>.02){ctx.globalAlpha=S.mA;line2(260,48,260,333,'#f2b63c',3,[8,6]);ctx.globalAlpha=1;}
      if(!n&&!S.run){
        s=.6+.4*Math.sin(S.t*3);
        txt('Tap a square',130,180,22,'rgba(23,57,92,'+s.toFixed(2)+')','center','800');
        txt('to place a '+KN[S.kind].toLowerCase(),130,208,19,'rgba(23,57,92,'+s.toFixed(2)+')','center','800');
      }
      if(n&&!S.mirror&&!S.run)txt('Empty! Try the Mirror.',390,190,19,'rgba(23,57,92,.6)','center','800');
      for(i=0;i<n;i++){
        it=S.items[i];x=cx(it.c);y=cy(it.r);s=.55+.45*Math.min(1,(S.t-it.t)/.25);
        thing(it.kind,x,y,s,false,S.t);
        if(S.mA>.02){ctx.globalAlpha=S.mA;thing(it.kind,520-x,y,s,true,S.t);ctx.globalAlpha=1;}
      }
      if(S.msgT>0){panel(25,290,470,36,'rgba(255,253,246,.96)');txt(S.msg,260,314,18,'#17395c','center','800');}
    });
  },
  reveal:[
    {who:'gul',face:'happy',say:function(E){return E.pred==='same'?'You said the same as the left. Yes! Look at the toy: with the Mirror on, the right side copies the left.':(E.pred==='diff'?'You said something totally different. Look again at the toy: with the Mirror on, the right side copies the left.':'You said nothing at all. That is how the garden looked before the Mirror. Switch it on and the right side copies the left.');}},
    {who:'danyal',face:'wow',say:'So that is Zoya’s riddle! Left is right and right is left, and nothing is wrong. A garden like a mirror!'},
    {who:'gul',face:'happy',say:'The Mughals planned gardens and buildings to be the same on both sides of a middle line. In Shalimar, the middle line is the water channel.'},
    {who:'gul',face:'think',say:'Shah Jahan was an {{emperor}}, a ruler of many lands. All his lands together were an {{empire}}: the Mughal Empire.'},
    {who:'gul',face:'happy',say:'Many emperors, mostly from one family, over more than 300 years. It began with Babur in 1526 and lasted until 1857. Akbar, Shah Jahan and Aurangzeb were three of them.'},
    {who:'gul',face:'think',say:'Lahore has another balanced Mughal building: the Badshahi Mosque, built from 1671 to 1673. Seen from outside, its left matches its right.'},
    {who:'danyal',face:'cheer',say:'If I put one samosa on the left, will the mirror make me two?'},
    {who:'zoya',face:'smug',say:'Only in a toy garden, Danyal. In a real one, you eat the samosa and it is gone.'},
    {who:'gul',face:'happy',say:'So the Mughals ruled a big empire and built gardens like Shalimar in Lahore, the same on both sides.'}
  ],
  why:[
    {q:'But WHY make both sides the same?',a:'It looks calm and balanced, and the water runs evenly down both sides of the channel.'},
    {q:'But WHY say empire, not just country?',a:'An empire joins many lands and many peoples under one emperor.'},
    {q:'But WHY were there so many emperors?',a:'No one rules for ever. When an emperor died, the next one took over, one after another, from the same family.'}
  ],
  turn:[
    {type:'teach',c:'mughal-garden',q:'Mithu squawks: "A Mughal garden is planned, so both sides match!" Danyal says it is just wild. Who is right?',opts:[{t:'Danyal: it was wild, with no plan at all',m:'mughal-random'},'Mithu: both sides match, as planned','Neither: there was no water in it'],a:1,why:'Mughal gardens were planned. The left side matches the right, like a mirror.',hint:'Think of the toy. What appeared on the right when the Mirror was on?'},
    {type:'num',c:'mughal-garden',q:'You place 5 cypress trees on the left with the Mirror on. How many cypress trees are in the whole garden?',a:10,unit:'trees',min:0,max:12,step:1,wrong:{'5':'mughal-mirrorhalf'},why:'The mirror copies all 5 trees to the right side. 5 + 5 = 10 trees.',hint:'Count the left side, then the right side.'},
    {c:'mughal-garden',q:'Where are the Shalimar Gardens?',opts:['Lahore, in Punjab',{t:'Karachi, in Sindh',m:'mughal-karachi'},'Mohenjo-daro, in Sindh'],a:0,why:'Shalimar Gardens are in Lahore, in Punjab. Mohenjo-daro is in Sindh and is much older.',hint:'Lahore is in Punjab, near Qandeelpur.'},
    {c:'mughal-empire',q:'What is an empire?',opts:['Many lands and peoples, one ruler',{t:'One big city with a high wall',m:'mughal-small'},{t:'One emperor who rules for ever',m:'mughal-oneruler'}],a:0,why:'An empire is many lands and peoples under one ruler. The Mughal Empire had many emperors, one after another.',hint:'Think of how many lands Shah Jahan ruled.'},
    {type:'fill',c:'mughal-garden',q:'Shalimar Gardens were built for Shah Jahan in ___.',bank:['1641',{t:'1461',m:'mughal-swap'},'712'],a:'1641',why:'Shalimar Gardens were built in 1641 and 1642. The year 1461 has the digits swapped.',hint:'Bibi Gul said it in the garden. Watch the order of the digits.'},
    {c:'mughal-empire',q:'Who had Shalimar Gardens built?',opts:[{t:'Emperor Akbar',m:'mughal-akbar'},'Emperor Shah Jahan',{t:'Emperor Babur'}],a:1,why:'Shah Jahan had Shalimar built. Akbar ruled many years before him.',hint:'Zoya got this one wrong, and Bibi Gul fixed it.'},
    {type:'num',c:'mughal-garden',transfer:true,q:'A butterfly’s wings have 4 spots on the left. With the same on both sides, how many spots are there in all?',a:8,unit:'spots',min:0,max:12,step:1,wrong:{'4':'mughal-mirrorhalf'},why:'The right wing matches the left wing, so it has 4 spots too. 4 + 4 = 8 spots.',hint:'Count the left wing, then the right wing.'}
  ],
  more:[
    {c:'mughal-empire',q:'One ruler has a single town. Another ruler has many lands, with many different peoples. Who has an empire?',opts:['The ruler of the many lands',{t:'The ruler of the single town',m:'mughal-small'},'Neither one of the two rulers'],a:0,why:'An empire is many lands and peoples under one ruler.'},
    {c:'mughal-empire',q:'Which of these could happen in a big empire like the Mughal Empire?',opts:[{t:'The first emperor rules for ever',m:'mughal-oneruler'},'Emperors change and the empire goes on',{t:'It is just one city with a wall',m:'mughal-small'}],a:1,why:'When one emperor died, the next one took over. The empire joined many lands.'},
    {type:'num',c:'mughal-garden',q:'A balanced garden has 18 rose bushes in all, the same number on each side of the water channel. How many are on the left side?',a:9,unit:'bushes',min:0,max:40,step:1,why:'Both sides match, so share 18 into two equal parts. 9 + 9 = 18, so there are 9 on the left.'},
    {c:'mughal-garden',q:'There is a fountain on the left of a garden’s middle line. What would make it balanced, like a Mughal garden?',opts:[{t:'A wild, thorny bush on the right',m:'mughal-random'},'Nothing at all on the right side','A matching fountain on the right'],a:2,why:'Mughal gardens are the same on both sides, like a mirror. So the right needs a matching fountain.'}
  ],
  recall:[
    {c:'indus-river',q:'How old are the Indus cities, like Mohenjo-daro?',opts:['More than 4,000 years old',{t:'Only about 400 years old',m:'indus-mughal'},'Only about 40 years old'],a:0,why:'The Indus cities are more than 4,000 years old, much older than the Mughals.',hint:'They are far older than the Mughals.'},
    {c:'sindh-712',q:'Muhammad bin Qasim reached Debal in 712. How did life in Sindh change after that?',opts:['Slowly, over hundreds of years',{t:'Everyone changed in one single day',m:'sindh-allatonce'},'It did not change at all'],a:0,why:'People in Sindh changed slowly, over hundreds of years, not all at once.',hint:'Think of the dhows and the lamp evening. Did change come fast?'},
    {c:'sufi-songs',q:'Sehwan, with the shrine of Lal Shahbaz Qalandar, is in which province?',opts:['Sindh',{t:'Punjab',m:'sufi-province'},'Balochistan'],a:0,why:'Sehwan is in Sindh, beside the Indus.',hint:'Think of the name cards on the lamp evening. Which box got Sehwan?'}
  ],
  gadget:{id:'mirror-tile',name:'Mirror Tile',line:'Put anything on the left and it appears on the right. Except samosas.'},
  next:{beats:[
    {who:'narrator',scene:'lanternHouse',say:'Back at Lantern House, a small garden tile lies on the floor under the old map chest.'},
    {who:'zoya',face:'wow',say:'It fell when someone opened a drawer. The seal is in the map chest!'},
    {who:'gul',face:'worry',say:'This chest has 40 drawers, Zoya, and each one is labelled with a year.'},
    {who:'danyal',face:'think',say:'So we need the right year. But which one?'}
  ],teaser:'The shrinking map'}
});
})();
