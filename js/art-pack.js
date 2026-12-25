/* Story Lab: subject art for Pakistan Studies Lab (cast, scenes and props). Loaded after art.js.
   Cast: Bibi Gul, Danyal, Zoya, Mithu the parakeet, and the guests Dr Areeba, Master Barkat, Sherbaz and Mr Feroze (World 4).
   Real historical people are never drawn as faces here: name cards and silhouettes only.
   Scenes: lanternHouse (home), ruins, garden, library, station, park, peaks, desert, mela, sea, and for World 4 press and longTable.
   Every scene ends with o.inner. World 4 art has no flags, no portraits, no map outlines and no readable political text.
   Props: 4 world crates, 5 things the cast hold, and one gadget picture per chapter (kebab-case of the gadget name). */
(function(){
'use strict';

/* ---------- the people ---------- */
ART.cast.gul={fn:ART.person({skin:'#a86a3f',hair:'bun',hairCol:'#d8d4cc',glasses:true,top:'#2f6b4f',topDark:'#24523c',bottom:'#f3efe6',shoes:'#7a4a2a',
  extra:'<path d="M42 99 Q60 110 80 98 L94 132 Q92 150 82 154 L74 122 Q60 114 48 122 L42 150 L32 148 Q30 120 42 99Z" fill="#efe3c8" stroke="#d8c8a0" stroke-width="1.4"/>'
  +'<path d="M50 126 Q60 120 70 126" fill="none" stroke="#c9a96a" stroke-width="1.6"/>'})};
ART.cast.danyal={fn:ART.person({skin:'#c68a5a',hair:'short',hairCol:'#1d1a18',top:'#f08a24',topDark:'#c86d14',bottom:'#2b3a67',shoes:'#d03a2f',
  extra:'<path d="M38 100 L84 152" stroke="#6b4a2a" stroke-width="4.5" stroke-linecap="round"/><rect x="72" y="132" width="22" height="20" rx="4" fill="#8a5a34" stroke="#6b4426" stroke-width="2"/><path d="M72 138 H94" stroke="#6b4426" stroke-width="2"/><circle cx="83" cy="145" r="2.2" fill="#e8c27a"/>'})};
ART.cast.zoya={fn:ART.person({skin:'#b97a4f',hair:'short',hairCol:'#221a16',top:'#2a9d8f',topDark:'#1f7a6f',bottom:'#f6f1e7',shoes:'#5a3b2a',
  extra:'<path d="M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z" fill="#f2b134"/><path d="M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z" fill="#f2b134"/>'
  +'<path d="M86 56 Q100 76 94 98 Q92 112 90 124" fill="none" stroke="#221a16" stroke-width="9" stroke-linecap="round"/>'
  +'<path d="M92 76 l-6 3 M95 88 l-6 3 M94 100 l-6 3 M91 112 l-6 3" stroke="#3a2c24" stroke-width="2.2" stroke-linecap="round"/><circle cx="90" cy="127" r="4.4" fill="#d9533c"/>'})};
ART.cast.areeba={fn:ART.person({skin:'#9c6a45',hair:'hijab',scarf:'#c8a96a',top:'#b5a27a',topDark:'#9a885f',bottom:'#6b5a3e',shoes:'#4a3a2a',
  extra:'<ellipse cx="60" cy="24" rx="47" ry="9" fill="#e8cf96" stroke="#b79a58" stroke-width="2.4"/><path d="M36 24 Q38 2 60 2 Q82 2 84 24Z" fill="#f0d9a2" stroke="#b79a58" stroke-width="2.4"/><path d="M36 19 Q60 27 84 19" fill="none" stroke="#c8553d" stroke-width="4"/>'
  +'<rect x="40" y="118" width="40" height="22" rx="5" fill="#8a6a3c" stroke="#6b4a24" stroke-width="2"/><path d="M40 126 H80" stroke="#6b4a24" stroke-width="2"/><rect x="56" y="124" width="8" height="6" rx="1.5" fill="#e8c27a"/>'})};
ART.cast.barkat={fn:ART.person({skin:'#b07a52',hair:'cap',capCol:'#3a3a3a',hairCol:'#efeeea',beard:true,glasses:true,top:'#e9e2d0',topDark:'#4b3b2a',bottom:'#e9e2d0',shoes:'#3a2a1a',
  extra:'<path d="M38 104 L52 100 L54 154 L30 154Z M82 104 L68 100 L66 154 L90 154Z" fill="#4b3b2a" opacity=".92"/><g fill="#e8c27a"><circle cx="44" cy="124" r="1.8"/><circle cx="44" cy="136" r="1.8"/><circle cx="76" cy="124" r="1.8"/><circle cx="76" cy="136" r="1.8"/></g>'})};
ART.cast.sherbaz={fn:ART.person({skin:'#c99a73',hair:'cap',capCol:'#7a6a5a',hairCol:'#4a3526',beard:true,top:'#d62828',topDark:'#9b1d1d',bottom:'#2f3e46',shoes:'#5a4632',
  extra:'<path d="M32 100 Q60 114 88 100 L90 112 Q60 128 30 112Z" fill="#f2c94c"/><path d="M30 112 Q34 132 40 142" fill="none" stroke="#f2c94c" stroke-width="7" stroke-linecap="round"/><path d="M36 128 l8 5 M38 118 l8 5" stroke="#c9a02a" stroke-width="2" stroke-linecap="round"/>'
  +'<path d="M30 40 Q60 28 90 40" fill="none" stroke="#5a4a3a" stroke-width="3"/><path d="M34 44 Q60 34 86 44" fill="#7a6a5a" opacity=".5"/>'})};
/* Mr Feroze Daruwala, the printer (World 4 guest, an invented person): white shirt, a dark ink apron with thumbprints,
   glasses on his nose and a second pair pushed up on his forehead (he is always looking for them), a dab of ink on his nose. */
ART.cast.feroze={fn:ART.person({skin:'#d0a07a',hair:'short',hairCol:'#9a9a9a',glasses:true,top:'#ffffff',topDark:'#1f2a44',bottom:'#3a3a3a',shoes:'#1a1a1a',
  extra:'<path d="M48 101 L45 114 M72 101 L75 114" stroke="#1f2a44" stroke-width="4" stroke-linecap="round"/>'
  +'<path d="M44 112 H76 L79 128 Q86 134 86 150 L84 172 Q60 179 36 172 L34 150 Q34 134 41 128Z" fill="#27324f" stroke="#151d33" stroke-width="1.6" stroke-linejoin="round"/>'
  +'<path d="M34 132 L41 128 M86 132 L79 128" stroke="#151d33" stroke-width="3" stroke-linecap="round"/>'
  +'<rect x="49" y="146" width="22" height="15" rx="2.5" fill="none" stroke="#8fa0c4" stroke-width="1.6"/>'
  +'<g fill="none" stroke="#9fb0d4" stroke-width="1.3"><g transform="rotate(-18 54 128)"><ellipse cx="54" cy="128" rx="4.6" ry="6"/><ellipse cx="54" cy="128" rx="2.4" ry="3.6"/></g><g transform="rotate(20 72 166)"><ellipse cx="72" cy="166" rx="4.2" ry="5.4"/><ellipse cx="72" cy="166" rx="2.1" ry="3.1"/></g></g>'
  +'<ellipse cx="26.5" cy="126" rx="2.8" ry="3.8" fill="#27324f" opacity=".7" transform="rotate(20 26.5 126)"/>'
  +'<ellipse cx="60.5" cy="67.5" rx="2.8" ry="2" fill="#27324f" opacity=".85"/>'
  +'<g stroke="#6b4a2a" stroke-width="2.2"><ellipse cx="49" cy="34.5" rx="8.6" ry="6.4" fill="#e4f1f8" fill-opacity=".8"/><ellipse cx="71" cy="34.5" rx="8.6" ry="6.4" fill="#e4f1f8" fill-opacity=".8"/><path d="M57.6 34.5 H62.4 M40.4 34.5 L33.5 40 M79.6 34.5 L86.5 40" fill="none" stroke-linecap="round"/></g>'
  +'<path d="M44 32.5 Q47 30 51 30.5 M66 32.5 Q69 30 73 30.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>'})};

/* World 1 (dig and desert-sun look): Danyal in a dig vest and sun cap, Zoya with a golden scarf over her head. Other worlds use the base looks. */
(function(){
  var baseD=ART.cast.danyal.fn,baseZ=ART.cast.zoya.fn;
  var digD=ART.person({skin:'#c68a5a',hair:'cap',capCol:'#e0c98a',hairCol:'#1d1a18',top:'#d8c58f',topDark:'#b8a46e',bottom:'#2b3a67',shoes:'#d03a2f',
    extra:'<path d="M36 102 L52 100 L54 152 L30 152Z M84 102 L68 100 L66 152 L90 152Z" fill="#6b7a4a"/><rect x="36" y="124" width="14" height="12" rx="2" fill="#5a6a3a" stroke="#4a5a2e" stroke-width="1.6"/><rect x="70" y="124" width="14" height="12" rx="2" fill="#5a6a3a" stroke="#4a5a2e" stroke-width="1.6"/><path d="M38 100 L84 152" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/>'});
  var digZ=ART.person({skin:'#b97a4f',hair:'hijab',scarf:'#f2b134',top:'#2a9d8f',topDark:'#1f7a6f',bottom:'#f6f1e7',shoes:'#5a3b2a',
    extra:'<path d="M32 108 Q60 122 88 106 L92 120 Q62 138 30 122Z" fill="#f2b134"/>'});
  /* World 2 (letters and old paper): Danyal's orange kurta under a dark-green waistcoat, Question Book satchel across the chest;
     Zoya's teal kameez under a maroon waistcoat, yellow dupatta at the neck, a soft grey shawl over the shoulders. */
  var satchel='<path d="M38 100 L84 152" stroke="#6b4a2a" stroke-width="4.5" stroke-linecap="round"/><rect x="72" y="132" width="22" height="20" rx="4" fill="#8a5a34" stroke="#6b4426" stroke-width="2"/><path d="M72 138 H94" stroke="#6b4426" stroke-width="2"/><circle cx="83" cy="145" r="2.2" fill="#e8c27a"/>';
  var letD=ART.person({skin:'#c68a5a',hair:'short',hairCol:'#1d1a18',top:'#f08a24',topDark:'#c86d14',bottom:'#2b3a67',shoes:'#d03a2f',
    extra:'<path d="M36 102 L52 100 L54 152 L30 152Z M84 102 L68 100 L66 152 L90 152Z" fill="#2f5d43" stroke="#234a34" stroke-width="1.4"/><g fill="#e8c27a"><circle cx="45" cy="118" r="1.8"/><circle cx="44" cy="132" r="1.8"/></g>'+satchel});
  var letZ=ART.person({skin:'#b97a4f',hair:'short',hairCol:'#221a16',top:'#2a9d8f',topDark:'#1f7a6f',bottom:'#f6f1e7',shoes:'#5a3b2a',
    extra:'<path d="M26 100 Q60 90 94 100 L100 136 Q60 126 20 136Z" fill="#b9bcc4" stroke="#9a9da6" stroke-width="1.6"/><path d="M30 106 Q60 116 90 106" fill="none" stroke="#a3a6ae" stroke-width="1.4"/>'
    +'<path d="M36 104 L52 102 L54 152 L32 152Z M84 104 L68 102 L66 152 L88 152Z" fill="#7a2c3c" stroke="#5e1f2d" stroke-width="1.4"/>'
    +'<path d="M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z" fill="#f2b134"/><path d="M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z" fill="#f2b134"/>'
    +'<path d="M86 56 Q100 76 94 98 Q92 112 90 124" fill="none" stroke="#221a16" stroke-width="9" stroke-linecap="round"/>'
    +'<path d="M92 76 l-6 3 M95 88 l-6 3 M94 100 l-6 3 M91 112 l-6 3" stroke="#3a2c24" stroke-width="2.2" stroke-linecap="round"/><circle cx="90" cy="127" r="4.4" fill="#d9533c"/>'});
  /* World 3 (mountains and cold air): puffy quilted down jackets and knitted caps with a pompom.
     Danyal: royal-blue jacket, orange collar showing, red-and-white cap, satchel strap. Zoya: maroon jacket, yellow dupatta, cream cap, plait. */
  var quilt=function(col){return '<path d="M30 118 Q60 124 90 118 M28 130 Q60 136 92 130 M27 142 Q60 148 93 142" fill="none" stroke="'+col+'" stroke-width="2.2" stroke-linecap="round"/>';};
  var puffy=function(fill,edge){return '<path d="M24 108 Q60 94 96 108 L100 146 Q60 156 20 146Z" fill="'+fill+'" stroke="'+edge+'" stroke-width="1.6"/>'+quilt(edge);};
  var beanie=function(crown,band,pom){return '<path d="M35 32 Q35 8 60 8 Q85 8 85 32Z" fill="'+crown+'"/><rect x="32" y="24" width="56" height="10" rx="5" fill="'+band+'"/><circle cx="60" cy="7" r="6" fill="'+pom+'"/>';};
  var coldD=ART.person({skin:'#c68a5a',hair:'short',hairCol:'#1d1a18',top:'#f08a24',topDark:'#c86d14',bottom:'#2b3a67',shoes:'#6b4426',
    extra:puffy('#2f5fc4','#234a9a')+'<path d="M48 99 Q60 114 72 99 L73 105 Q60 118 47 105Z" fill="#f08a24" stroke="#c86d14" stroke-width="1.2"/>'+satchel+beanie('#d03a2f','#f4efe6','#f4efe6')});
  var coldZ=ART.person({skin:'#b97a4f',hair:'short',hairCol:'#221a16',top:'#2a9d8f',topDark:'#1f7a6f',bottom:'#f6f1e7',shoes:'#6b4426',
    extra:puffy('#7a2c3c','#5e1f2d')+'<path d="M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z" fill="#f2b134"/><path d="M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z" fill="#f2b134"/>'
    +'<path d="M86 56 Q100 76 94 98 Q92 112 90 124" fill="none" stroke="#221a16" stroke-width="9" stroke-linecap="round"/>'
    +'<path d="M92 76 l-6 3 M95 88 l-6 3 M94 100 l-6 3 M91 112 l-6 3" stroke="#3a2c24" stroke-width="2.2" stroke-linecap="round"/><circle cx="90" cy="127" r="4.4" fill="#d9533c"/>'
    +beanie('#efe3c8','#d8c8a0','#efe3c8')});
  /* World 4 (a foggy winter at the print shop): Danyal in a mustard knitted sweater with a small ink apron tied at the waist;
     Zoya in a long dark-blue coat with brass buttons, her yellow dupatta and her plait. */
  var knit=function(col){var s='',r,c;for(r=0;r<2;r++)for(c=0;c<5;c++)s+='M'+(37+c*10+r*5)+' '+(113+r*8)+' l3 3 l3 -3 ';return '<path d="'+s+'" fill="none" stroke="'+col+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>';};
  var inkD=ART.person({skin:'#c68a5a',hair:'short',hairCol:'#1d1a18',top:'#dba52b',topDark:'#b9841a',bottom:'#2b3a67',shoes:'#d03a2f',
    extra:knit('#b9841a')+'<path d="M22.5 139.5 L32 137 M88 137 L97.5 139.5" stroke="#b9841a" stroke-width="3" stroke-linecap="round"/>'
    +'<path d="M38 130 H82 L85 158 Q60 165 35 158Z" fill="#27324f" stroke="#151d33" stroke-width="1.5" stroke-linejoin="round"/><path d="M33 130 H87" stroke="#151d33" stroke-width="3.4" stroke-linecap="round"/>'
    +'<rect x="50" y="139" width="20" height="13" rx="2.5" fill="none" stroke="#8fa0c4" stroke-width="1.6"/><g fill="none" stroke="#9fb0d4" stroke-width="1.2" transform="rotate(-15 76 150)"><ellipse cx="76" cy="150" rx="3.4" ry="4.6"/><ellipse cx="76" cy="150" rx="1.6" ry="2.6"/></g>'});
  var inkZ=ART.person({skin:'#b97a4f',hair:'short',hairCol:'#221a16',top:'#2a3d78',topDark:'#1c2a58',bottom:'#f6f1e7',shoes:'#5a3b2a',
    extra:'<path d="M29 150 L24 182 Q60 191 96 182 L91 150Z" fill="#2a3d78"/><path d="M24 182 Q60 191 96 182" fill="none" stroke="#1c2a58" stroke-width="2.4"/>'
    +'<path d="M61 112 V187" stroke="#1c2a58" stroke-width="2"/><g fill="#e8c27a"><circle cx="55" cy="132" r="2.3"/><circle cx="55" cy="147" r="2.3"/><circle cx="55" cy="162" r="2.3"/></g>'
    +'<path d="M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z" fill="#f2b134"/><path d="M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z" fill="#f2b134"/>'
    +'<path d="M86 56 Q100 76 94 98 Q92 112 90 124" fill="none" stroke="#221a16" stroke-width="9" stroke-linecap="round"/>'
    +'<path d="M92 76 l-6 3 M95 88 l-6 3 M94 100 l-6 3 M91 112 l-6 3" stroke="#3a2c24" stroke-width="2.2" stroke-linecap="round"/><circle cx="90" cy="127" r="4.4" fill="#d9533c"/>'});
  var w1=function(){return ART.ctx&&ART.ctx.world==='w1';};
  var w2=function(){return ART.ctx&&ART.ctx.world==='w2';};
  var w3=function(){return ART.ctx&&ART.ctx.world==='w3';};
  var w4=function(){return ART.ctx&&ART.ctx.world==='w4';};
  ART.cast.danyal={fn:function(f,h){return (w1()?digD:w2()?letD:w3()?coldD:w4()?inkD:baseD)(f,h);}};
  ART.cast.zoya={fn:function(f,h){return (w1()?digZ:w2()?letZ:w3()?coldZ:w4()?inkZ:baseZ)(f,h);}};
})();

/* ---------- Mithu the rose-ringed parakeet (100 x 100, small): faces happy cheer wow think smug worry ---------- */
function mithu(f){
  f=f||'happy';
  var G='#3cb043',GD='#2a8a34',GL='#8ae088',R='#d7263d',RD='#8f1727',K='#24242c',Y='#f2d03b',eyes,extra='',mouth='';
  var eye=function(x,y,r,dx,dy){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r+1.8)+'" fill="'+Y+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+K+'"/><circle cx="'+(x+1+(dx||0))+'" cy="'+(y-1.2+(dy||0))+'" r="'+(r*.34)+'" fill="#fff"/>';};
  if(f==='cheer'){
    eyes='<path d="M32 35 Q38 27 44 35 M56 35 Q62 27 68 35" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/>';
    mouth='<path d="M43 52 Q50 63 57 52 Q50 56 43 52Z" fill="#7a1420"/>';
  }else if(f==='wow'){
    eyes=eye(38,34,4.8)+eye(62,34,4.8);
    mouth='<ellipse cx="50" cy="55" rx="4" ry="5" fill="#7a1420"/>';
  }else if(f==='think'){
    eyes=eye(38,34,4,-1.8,-1.6)+eye(62,34,4,-1.8,-1.6);
    extra='<path d="M30 25 L44 29" stroke="'+K+'" stroke-width="2.8" stroke-linecap="round"/>';
  }else if(f==='smug'){
    eyes='<path d="M32 35 A6 6 0 0 0 44 35Z" fill="'+K+'"/><path d="M56 35 A6 6 0 0 0 68 35Z" fill="'+K+'"/><path d="M31 35 H45 M55 35 H69" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>';
    mouth='<path d="M55 54 Q61 55 63 51" fill="none" stroke="'+RD+'" stroke-width="2" stroke-linecap="round"/>';
  }else if(f==='worry'){
    eyes=eye(38,35,4)+eye(62,35,4);
    extra='<path d="M31 26 L44 31 M69 26 L56 31" stroke="'+K+'" stroke-width="2.6" stroke-linecap="round"/><path d="M76 22 Q80 30 76 34 Q72 30 76 22Z" fill="#8fd0f5"/>';
    mouth='<path d="M45 55 Q48 52 50 55 Q52 58 55 55" fill="none" stroke="'+RD+'" stroke-width="2" stroke-linecap="round"/>';
  }else{
    eyes=eye(38,34,4)+eye(62,34,4);
  }
  return '<g class="ch mithu"><ellipse cx="50" cy="97" rx="26" ry="3.6" fill="rgba(60,40,20,.2)"/>'
    +'<path d="M42 82 L37 100 L45 96 L50 100 L55 96 L63 100 L58 82Z" fill="#2aa5a0"/><path d="M46 84 L44 98 M54 84 L56 98" stroke="#1d7f7a" stroke-width="2"/>'
    +'<path d="M24 62 Q18 82 30 94 Q36 78 34 62Z" fill="'+GD+'"/><path d="M76 62 Q82 82 70 94 Q64 78 66 62Z" fill="'+GD+'"/>'
    +'<ellipse cx="50" cy="70" rx="23" ry="25" fill="'+G+'"/><ellipse cx="50" cy="76" rx="14" ry="18" fill="'+GL+'"/>'
    +'<path d="M38 93 v6 M62 93 v6" stroke="#c9a46a" stroke-width="3" stroke-linecap="round"/><path d="M34 99 h8 M58 99 h8" stroke="#c9a46a" stroke-width="2.6" stroke-linecap="round"/>'
    +'<circle cx="50" cy="38" r="21" fill="'+G+'"/><path d="M34 22 Q50 12 66 22 Q50 18 34 22Z" fill="'+GL+'" opacity=".6"/>'
    +'<path d="M30 48 Q50 62 70 48 L68 54 Q50 68 32 54Z" fill="#e8708a"/><path d="M31 47 Q50 58 69 47" fill="none" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>'
    +'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eyes+'</g>'+extra
    +'<path d="M42 41 Q50 34 58 41 Q59 54 50 58 Q41 54 42 41Z" fill="'+R+'"/><path d="M44 42 Q50 38 56 42" fill="none" stroke="#f26a7a" stroke-width="2" stroke-linecap="round" opacity=".8"/>'
    +'<path d="M46 50 Q50 53 54 50" fill="none" stroke="'+RD+'" stroke-width="1.8" stroke-linecap="round"/>'+mouth+'</g>';
}
ART.cast.mithu={fn:mithu,small:true};

/* ---------- small helpers for the scenes ---------- */
function archPath(cx,base,w,h){var l=cx-w/2,r=cx+w/2,t=base-h;return 'M'+l+' '+base+' V'+(t+w/2)+' A'+(w/2)+' '+(w/2)+' 0 0 1 '+r+' '+(t+w/2)+' V'+base+'Z';}
function bunting(x1,y1,x2,y2,sag,n,cols){
  var mx=(x1+x2)/2,my=(y1+y2)/2+sag*2,s='<path d="M'+x1+' '+y1+' Q'+mx+' '+my+' '+x2+' '+y2+'" fill="none" stroke="#6b4a2a" stroke-width="1.6"/>',i,t,x,y;
  for(i=1;i<=n;i++){t=i/(n+1);x=(1-t)*(1-t)*x1+2*(1-t)*t*mx+t*t*x2;y=(1-t)*(1-t)*y1+2*(1-t)*t*my+t*t*y2;
    s+='<path d="M'+(x-7)+' '+y+' L'+(x+7)+' '+y+' L'+x+' '+(y+16)+'Z" fill="'+cols[i%cols.length]+'"/>';}
  return s;
}
function tree(x,base,s,c1,c2){c1=c1||'#4f8f45';c2=c2||'#64a954';
  return '<rect x="'+(x-4*s)+'" y="'+(base-46*s)+'" width="'+(8*s)+'" height="'+(46*s)+'" fill="#6b4426"/><circle cx="'+x+'" cy="'+(base-62*s)+'" r="'+(26*s)+'" fill="'+c1+'"/><circle cx="'+(x-18*s)+'" cy="'+(base-48*s)+'" r="'+(19*s)+'" fill="'+c2+'"/><circle cx="'+(x+19*s)+'" cy="'+(base-50*s)+'" r="'+(19*s)+'" fill="'+c1+'"/>';}
function cypress(x,base,h,w){return '<rect x="'+(x-2)+'" y="'+(base-6)+'" width="4" height="8" fill="#5a3a22"/><path d="M'+x+' '+(base-h)+' Q'+(x+w)+' '+(base-h*.45)+' '+(x+w*.6)+' '+(base-4)+' L'+(x-w*.6)+' '+(base-4)+' Q'+(x-w)+' '+(base-h*.45)+' '+x+' '+(base-h)+'Z" fill="#2f6a3e"/><path d="M'+x+' '+(base-h)+' Q'+(x+w*.5)+' '+(base-h*.5)+' '+(x+w*.2)+' '+(base-4)+' L'+x+' '+(base-4)+'Z" fill="#3d8450" opacity=".7"/>';}
function lantern(x,y){return '<path d="M'+x+' 48 V'+y+'" stroke="#6b4a2a" stroke-width="1.6"/><circle cx="'+x+'" cy="'+(y+22)+'" r="30" fill="#ffd27a" opacity=".2"/><path d="M'+(x-9)+' '+y+' L'+(x+9)+' '+y+' L'+(x+6)+' '+(y+7)+' L'+(x-6)+' '+(y+7)+'Z" fill="#b8841f"/><rect x="'+(x-8)+'" y="'+(y+7)+'" width="16" height="26" rx="3" fill="#ffe08a" stroke="#b8841f" stroke-width="2.4"/><path d="M'+(x-8)+' '+(y+20)+' H'+(x+8)+' M'+x+' '+(y+7)+' V'+(y+33)+'" stroke="#b8841f" stroke-width="1.6"/><path d="M'+(x-8)+' '+(y+33)+' L'+(x+8)+' '+(y+33)+' L'+(x+5)+' '+(y+39)+' L'+(x-5)+' '+(y+39)+'Z" fill="#b8841f"/>';}

/* ---------- Lantern House (home): a museum courtyard with a neem tree, a takht, glass cases and a map table ---------- */
ART.scenes.lanternHouse=function(o){
  var h='<defs><linearGradient id="pkLhS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd6ee"/><stop offset="1" stop-color="#f7e8c9"/></linearGradient><linearGradient id="pkLhD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4430"/><stop offset="1" stop-color="#2e1c14"/></linearGradient></defs>'
    +'<rect width="800" height="70" fill="url(#pkLhS)"/><rect y="56" width="800" height="210" fill="#e3c18f"/>'
    +'<g stroke="#d3ae78" stroke-width="2" opacity=".7"><path d="M0 104 H800 M0 148 H800 M0 192 H800 M0 236 H800"/></g>'
    +'<g fill="#c98f5a"><rect y="46" width="800" height="14"/><rect x="10" y="36" width="26" height="12"/><rect x="70" y="36" width="26" height="12"/><rect x="130" y="36" width="26" height="12"/><rect x="190" y="36" width="26" height="12"/><rect x="250" y="36" width="26" height="12"/><rect x="310" y="36" width="26" height="12"/><rect x="370" y="36" width="26" height="12"/><rect x="430" y="36" width="26" height="12"/><rect x="490" y="36" width="26" height="12"/><rect x="550" y="36" width="26" height="12"/><rect x="610" y="36" width="26" height="12"/><rect x="670" y="36" width="26" height="12"/><rect x="730" y="36" width="26" height="12"/></g>'
    +'<rect y="58" width="800" height="5" fill="#a8703f" opacity=".5"/>';
  [[160,100,150],[640,100,150]].forEach(function(a){
    h+='<path d="'+archPath(a[0],266,a[1]+16,a[2]+8)+'" fill="#b98a5c"/><path d="'+archPath(a[0],266,a[1],a[2])+'" fill="url(#pkLhD)"/>'
      +'<path d="'+archPath(a[0],266,a[1]-30,a[2]-34)+'" fill="#f0c987" opacity=".32"/><path d="M'+(a[0]-18)+' 266 V210 M'+(a[0]+18)+' 266 V210" stroke="#1f120c" stroke-width="3" opacity=".5"/>';});
  h+='<g transform="translate(330 96)"><rect width="140" height="82" rx="4" fill="#7a4a28"/><rect x="7" y="7" width="126" height="68" fill="#efdcae"/>'
    +'<path d="M20 30 Q40 18 52 28 Q62 20 78 26 Q96 18 112 32 Q104 46 88 44 Q82 60 64 56 Q56 66 40 58 Q28 56 24 44Z" fill="#cfa86a" stroke="#8a6a3c" stroke-width="2"/>'
    +'<path d="M30 62 Q60 52 90 64 T124 58" fill="none" stroke="#6bb0d8" stroke-width="3"/><circle cx="86" cy="36" r="4.5" fill="#d9533c"/><path d="M86 41 V50" stroke="#d9533c" stroke-width="2"/></g>'
    +'<g><rect x="316" y="232" width="168" height="14" rx="3" fill="#9a6a3c"/><rect x="326" y="246" width="9" height="20" fill="#6b4426"/><rect x="465" y="246" width="9" height="20" fill="#6b4426"/><rect x="316" y="230" width="168" height="4" fill="#b98a5c"/>'
    +'<rect x="326" y="212" width="44" height="20" rx="8" fill="#2f6b4f"/><path d="M334 216 H362" stroke="#e8c27a" stroke-width="2"/><rect x="432" y="212" width="44" height="20" rx="8" fill="#d8553a"/><path d="M440 216 H468" stroke="#f3e0a0" stroke-width="2"/>'
    +'<rect x="378" y="198" width="44" height="34" rx="3" fill="#b98a5c" stroke="#7a4a28" stroke-width="3"/><path d="M378 212 H422 M392 198 V232 M408 198 V232" stroke="#7a4a28" stroke-width="2"/><path d="M378 222 Q400 230 422 222" fill="none" stroke="#e8c27a" stroke-width="2.4"/></g>';
  [190,270,350,450,530,610].forEach(function(x,i){h+=lantern(x,[96,112,92,92,112,96][i]);});
  h+='<g><rect x="30" y="96" width="30" height="172" rx="9" fill="#6b4426"/><path d="M44 150 Q70 120 96 112 M42 180 Q18 150 8 138" fill="none" stroke="#6b4426" stroke-width="8" stroke-linecap="round"/>'
    +'<circle cx="46" cy="64" r="38" fill="#4f8f45"/><circle cx="94" cy="86" r="30" fill="#5da34d"/><circle cx="10" cy="100" r="30" fill="#3f7d3a"/><circle cx="86" cy="52" r="26" fill="#64a954"/><circle cx="128" cy="68" r="20" fill="#4f8f45"/><circle cx="60" cy="108" r="22" fill="#5da34d"/>'
    +'<g fill="#a8d07a" opacity=".8"><circle cx="40" cy="50" r="3"/><circle cx="76" cy="70" r="3"/><circle cx="104" cy="94" r="3"/></g><ellipse cx="45" cy="268" rx="44" ry="8" fill="#b8a58a"/><rect x="2" y="258" width="86" height="10" rx="4" fill="#d3c2a6"/></g>'
    +'<g><rect x="130" y="204" width="78" height="62" rx="3" fill="#7a4a28"/><rect x="136" y="150" width="66" height="60" rx="2" fill="#cfe9f6" opacity=".55" stroke="#7a4a28" stroke-width="4"/><path d="M142 160 L152 156" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>'
    +'<rect x="150" y="190" width="30" height="20" rx="3" fill="#c98a5a"/><path d="M155 190 Q165 176 175 190" fill="#b4623c"/><rect x="186" y="198" width="12" height="12" fill="#c9a46a"/></g>'
    +'<g><rect x="606" y="212" width="64" height="54" rx="3" fill="#7a4a28"/><rect x="612" y="152" width="52" height="64" rx="2" fill="#cfe9f6" opacity=".55" stroke="#7a4a28" stroke-width="4"/>'
    +'<path d="M626 214 L638 188 L650 214Z" fill="#c9962a"/><circle cx="638" cy="180" r="6" fill="#e8c27a"/><path d="M618 162 L626 158" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>'
    +'<g><rect x="706" y="226" width="86" height="8" rx="3" fill="#8a5a34"/><rect x="714" y="234" width="8" height="32" fill="#6b4426"/><rect x="776" y="234" width="8" height="32" fill="#6b4426"/>'
    +'<path d="M710 224 L790 224 L782 210 L716 210Z" fill="#efdcae" stroke="#c9a96a" stroke-width="1.6"/><path d="M722 220 Q740 212 758 218 T780 214" fill="none" stroke="#6bb0d8" stroke-width="2.4"/><circle cx="746" cy="216" r="3" fill="#d9533c"/></g>'
    +'<g><ellipse cx="236" cy="254" rx="18" ry="5" fill="#6b4426"/><path d="M220 252 H252 M226 246 V254 M246 246 V254" stroke="#3a2a1a" stroke-width="3"/><path d="M216 224 Q214 250 236 250 Q258 250 256 224 Q254 212 244 208 L228 208 Q218 212 216 224Z" fill="#b4623c"/><rect x="226" y="198" width="20" height="12" rx="3" fill="#9a4f2e"/><path d="M222 226 Q236 232 250 226" fill="none" stroke="#8a3f22" stroke-width="2"/></g>'
    +'<rect y="266" width="800" height="74" fill="#c9a37a"/><g stroke="#b78a5c" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/><path d="M100 266 v26 M260 266 v26 M420 266 v26 M580 266 v26 M740 266 v26 M180 292 v26 M340 292 v26 M500 292 v26 M660 292 v26 M60 318 v22 M220 318 v22 M380 318 v22 M540 318 v22 M700 318 v22"/></g>'
    +'<g><rect x="236" y="298" width="328" height="38" rx="3" fill="#9c3a2c"/><rect x="244" y="304" width="312" height="26" fill="none" stroke="#e8c27a" stroke-width="2"/><g fill="#e8c27a" opacity=".85"><path d="M280 317 l8 -7 l8 7 l-8 7Z M340 317 l8 -7 l8 7 l-8 7Z M400 317 l8 -7 l8 7 l-8 7Z M460 317 l8 -7 l8 7 l-8 7Z M520 317 l6 -7 l8 7 l-8 7Z"/></g></g>'
    +'<g><path d="M606 340 V294" stroke="#7a4a28" stroke-width="5" stroke-linecap="round"/><path d="M588 292 H624" stroke="#7a4a28" stroke-width="5" stroke-linecap="round"/><rect x="626" y="300" width="42" height="14" rx="2" fill="#efdcae" stroke="#7a4a28" stroke-width="2"/><path d="M630 303 V292" stroke="#7a4a28" stroke-width="1.6"/><text x="647" y="311" font-size="8" font-weight="700" text-anchor="middle" fill="#3a2418" font-family="Quicksand,sans-serif">MITHU</text></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the dig: brick walls, a drain, string lines (Indus city) ---------- */
ART.scenes.ruins=function(o){
  var h='<defs><linearGradient id="pkRuS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#fbe8c8"/></linearGradient><pattern id="pkBrk" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#b9603f"/><path d="M0 0 H24 M0 6 H24 M0 12 H24 M6 0 V6 M18 6 V12" stroke="#8f4a30" stroke-width="1.6"/></pattern></defs>'
    +'<rect width="800" height="210" fill="url(#pkRuS)"/><circle cx="660" cy="62" r="26" fill="#fff3b0"/>'
    +'<g fill="#fff" opacity=".6"><ellipse cx="180" cy="56" rx="56" ry="13"/><ellipse cx="226" cy="44" rx="30" ry="10"/><ellipse cx="470" cy="84" rx="46" ry="11"/></g>'
    +'<path d="M0 214 Q140 170 280 200 Q360 170 480 196 Q560 148 650 190 Q730 176 800 204 V236 H0Z" fill="#d9b98a"/>'
    +'<path d="M520 176 Q580 134 640 178Z" fill="#c9a577"/><path d="M566 148 Q580 132 594 148Z" fill="#e8d4b0"/><rect x="578" y="126" width="3" height="14" fill="#6b4a2a"/>'
    +'<rect y="200" width="800" height="140" fill="#e6c896"/><g stroke="#d3b27c" stroke-width="2" fill="none"><path d="M0 232 H800 M0 268 H800 M0 306 H800"/></g>'
    +'<rect x="40" y="168" width="170" height="50" fill="url(#pkBrk)"/><rect x="36" y="162" width="178" height="8" fill="#a8523a"/>'
    +'<rect x="250" y="184" width="110" height="38" fill="url(#pkBrk)"/><rect x="246" y="178" width="118" height="7" fill="#a8523a"/>'
    +'<rect x="600" y="172" width="150" height="46" fill="url(#pkBrk)"/><rect x="596" y="166" width="158" height="7" fill="#a8523a"/>'
    +'<rect x="40" y="224" width="38" height="30" fill="url(#pkBrk)"/><rect x="132" y="224" width="38" height="30" fill="url(#pkBrk)"/><rect x="620" y="238" width="52" height="30" fill="url(#pkBrk)"/>'
    +'<path d="M0 262 H800 L800 276 H0Z" fill="#9c8a6a"/><path d="M0 266 H800" stroke="#6b5a42" stroke-width="2.4"/><g fill="#b8a688"><rect x="90" y="262" width="40" height="14" rx="2"/><rect x="330" y="262" width="40" height="14" rx="2"/><rect x="560" y="262" width="40" height="14" rx="2"/></g>'
    +'<g stroke="#f3efe6" stroke-width="1.8"><path d="M120 288 L120 336 M360 288 L360 336 M600 288 L600 336"/></g><g stroke="#e2574c" stroke-width="2.2"><path d="M120 292 H360 H600" fill="none"/></g><g fill="#e2574c"><rect x="116" y="284" width="8" height="8"/><rect x="356" y="284" width="8" height="8"/><rect x="596" y="284" width="8" height="8"/></g>'
    +'<g><path d="M700 252 V196 M780 252 V196" stroke="#6b4426" stroke-width="4"/><path d="M690 196 H790 L776 170 H704Z" fill="#f3efe6" stroke="#cfc6b0" stroke-width="2"/><path d="M704 170 L714 196 M730 170 L734 196 M756 170 L754 196" stroke="#cfc6b0" stroke-width="2"/><rect x="718" y="232" width="50" height="20" rx="3" fill="#8a5a34"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the Mughal garden: pavilion, water channel, fountains, cypress trees ---------- */
ART.scenes.garden=function(o){
  var h='<defs><linearGradient id="pkGdS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd6ee"/><stop offset="1" stop-color="#f8eed6"/></linearGradient></defs>'
    +'<rect width="800" height="200" fill="url(#pkGdS)"/><g fill="#fff" opacity=".7"><ellipse cx="150" cy="50" rx="50" ry="12"/><ellipse cx="640" cy="40" rx="44" ry="11"/></g>'
    +'<rect y="156" width="800" height="50" fill="#b8643f"/><g fill="#a8523a"><rect x="14" y="146" width="30" height="12"/><rect x="74" y="146" width="30" height="12"/><rect x="134" y="146" width="30" height="12"/><rect x="194" y="146" width="30" height="12"/><rect x="574" y="146" width="30" height="12"/><rect x="634" y="146" width="30" height="12"/><rect x="694" y="146" width="30" height="12"/><rect x="754" y="146" width="30" height="12"/></g>'
    +'<g><rect x="270" y="92" width="260" height="114" fill="#f6efe0" stroke="#d8cdb4" stroke-width="2"/><rect x="262" y="84" width="276" height="12" fill="#e9dfc6" stroke="#d8cdb4" stroke-width="2"/>'
    +'<path d="M288 206 V150 Q288 128 308 128 Q328 128 328 150 V206Z M342 206 V150 Q342 128 362 128 Q382 128 382 150 V206Z M418 206 V150 Q418 128 438 128 Q458 128 458 150 V206Z M472 206 V150 Q472 128 492 128 Q512 128 512 150 V206Z" fill="#6b4a3a"/><path d="M382 206 V138 Q400 116 418 138 V206Z" fill="#4a3228"/>'
    +'<path d="M330 84 Q400 14 470 84Z" fill="#f6efe0" stroke="#d8cdb4" stroke-width="2"/><rect x="396" y="8" width="8" height="14" fill="#c9962a"/><circle cx="400" cy="6" r="5" fill="#c9962a"/>'
    +'<g fill="#e9dfc6" stroke="#d8cdb4" stroke-width="2"><path d="M262 84 L274 60 L286 84Z M514 84 L526 60 L538 84Z"/></g></g>'
    +'<rect y="206" width="800" height="134" fill="#6fb36a"/><path d="M0 206 H800 V222 H0Z" fill="#5aa05a"/>'
    +'<path d="M356 206 H444 L520 340 H280Z" fill="#8fd0f5" stroke="#d8cdb4" stroke-width="6"/><path d="M372 214 L322 336 M400 214 V336 M428 214 L478 336" stroke="#fff" stroke-width="2" opacity=".5"/>'
    +'<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85" fill="none"><path d="M400 252 V226 M392 232 Q400 212 408 232"/><path d="M378 276 V258 M372 262 Q378 248 384 262"/><path d="M422 276 V258 M416 262 Q422 248 428 262"/></g>'
    +'<path d="M0 262 H292 M508 262 H800 M0 300 H262 M538 300 H800" stroke="#d8cdb4" stroke-width="5"/>'
    +'<g fill="#e9a8b8"><circle cx="60" cy="246" r="4"/><circle cx="100" cy="242" r="4"/><circle cx="140" cy="248" r="4"/></g><g fill="#f2c94c"><circle cx="680" cy="246" r="4"/><circle cx="720" cy="242" r="4"/><circle cx="760" cy="248" r="4"/></g>'
    +cypress(80,222,92,22)+cypress(200,214,76,18)+cypress(600,214,76,18)+cypress(720,222,92,22)
    +(o.inner||'');
  return h;
};

/* ---------- Master Barkat's library: shelves, ladder, window, globe ---------- */
ART.scenes.library=function(o){
  var h='<rect width="800" height="340" fill="#7a4a2c"/><rect y="0" width="800" height="266" fill="#8a5a38"/>'
    +'<g stroke="#6b4228" stroke-width="2" opacity=".6"><path d="M100 0 V266 M200 0 V266 M300 0 V266 M400 0 V266 M500 0 V266 M600 0 V266 M700 0 V266"/></g>',
    cols=['#b5483a','#3f6fa8','#d8a43a','#4f8a5a','#7a4fa0','#c9803a','#3a8a8a','#a85a7a','#6b4a2a','#d8d0b8'],r,i,x,w,hh;
  for(r=0;r<3;r++){
    var y=50+r*72;
    h+='<rect x="20" y="'+(y+60)+'" width="230" height="8" fill="#5a3a22"/><rect x="550" y="'+(y+60)+'" width="230" height="8" fill="#5a3a22"/>';
    [[26,222],[556,222]].forEach(function(sec,si){
      x=sec[0];
      for(i=0;i<16;i++){w=9+((i*7+r*3+si*5)%9);hh=34+((i*11+r*5)%24);if(x+w>sec[0]+sec[1])break;
        h+='<rect x="'+x+'" y="'+(y+60-hh)+'" width="'+w+'" height="'+hh+'" rx="1.5" fill="'+cols[(i*3+r+si)%cols.length]+'"/><rect x="'+x+'" y="'+(y+60-hh+6)+'" width="'+w+'" height="3" fill="#f3e6c0" opacity=".55"/>';x+=w+2;}
    });
  }
  h+='<rect x="12" y="40" width="8" height="226" fill="#5a3a22"/><rect x="250" y="40" width="8" height="226" fill="#5a3a22"/><rect x="542" y="40" width="8" height="226" fill="#5a3a22"/><rect x="780" y="40" width="8" height="226" fill="#5a3a22"/>'
    +'<g><rect x="300" y="46" width="200" height="140" rx="10" fill="#4a2e1a"/><rect x="310" y="56" width="180" height="120" rx="6" fill="#bfe3f2"/><path d="M310 56 L490 176 M310 100 L440 176" stroke="#fff6dc" stroke-width="16" opacity=".35"/><path d="M400 56 V176 M310 116 H490" stroke="#4a2e1a" stroke-width="6"/><circle cx="440" cy="92" r="14" fill="#fff3b0"/></g>'
    +'<path d="M262 186 L538 186 L560 270 L240 270Z" fill="#ffe9a8" opacity=".16"/>'
    +'<g><path d="M258 56 L240 270 M284 56 L266 270" stroke="#c9962a" stroke-width="5"/><g stroke="#c9962a" stroke-width="4"><path d="M254 90 H280 M250 130 H276 M246 170 H272 M243 210 H269 M240 250 H266"/></g></g>'
    +'<g><rect x="634" y="214" width="120" height="14" rx="4" fill="#5a3a22"/><rect x="644" y="228" width="10" height="38" fill="#4a2e1a"/><rect x="734" y="228" width="10" height="38" fill="#4a2e1a"/>'
    +'<path d="M690 214 V184 M690 184 Q676 170 684 160 H720 Q728 170 714 184" fill="#2f6b4f" stroke="#1f4a36" stroke-width="3"/><circle cx="702" cy="206" r="10" fill="#ffe27a" opacity=".5"/><rect x="662" y="208" width="26" height="6" fill="#efdcae"/></g>'
    +'<g><circle cx="110" cy="236" r="26" fill="#3f87c9" stroke="#c9962a" stroke-width="4"/><path d="M92 226 Q104 216 112 228 Q104 240 94 236Z M118 246 Q130 240 134 250 Q126 260 118 256Z" fill="#5fa84f"/><rect x="106" y="262" width="8" height="10" fill="#c9962a"/><path d="M92 272 H128" stroke="#c9962a" stroke-width="5" stroke-linecap="round"/></g>'
    +'<rect y="266" width="800" height="74" fill="#6b4228"/><g stroke="#583520" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/><path d="M110 266 v26 M290 266 v26 M470 266 v26 M650 266 v26 M200 292 v26 M380 292 v26 M560 292 v26 M740 292 v26"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the railway platform: iron pillars, canopy, station clock, a steam train waiting ---------- */
ART.scenes.station=function(o){
  var h='<defs><linearGradient id="pkStS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd9e2"/><stop offset="1" stop-color="#f2e8d6"/></linearGradient></defs>'
    +'<rect width="800" height="266" fill="url(#pkStS)"/><g fill="#fff" opacity=".6"><ellipse cx="620" cy="50" rx="56" ry="13"/><ellipse cx="160" cy="70" rx="44" ry="11"/></g>'
    +'<g><rect x="60" y="150" width="190" height="62" rx="4" fill="#2a2e36"/><rect x="250" y="172" width="64" height="40" rx="3" fill="#2a2e36"/><rect x="62" y="130" width="72" height="30" rx="3" fill="#3a3f4a"/><rect x="160" y="120" width="26" height="34" rx="3" fill="#2a2e36"/><path d="M154 120 H192 L186 108 H160Z" fill="#3a3f4a"/>'
    +'<rect x="70" y="140" width="52" height="16" fill="#cfe9f6" opacity=".6"/><rect x="90" y="156" width="40" height="10" fill="#c43a30"/><g fill="#2a2e36"><circle cx="100" cy="214" r="15"/><circle cx="150" cy="214" r="15"/><circle cx="200" cy="214" r="15"/><circle cx="276" cy="216" r="11"/></g><g fill="#c9c3c7"><circle cx="100" cy="214" r="5"/><circle cx="150" cy="214" r="5"/><circle cx="200" cy="214" r="5"/><circle cx="276" cy="216" r="4"/></g><path d="M100 214 H200" stroke="#c9c3c7" stroke-width="3"/></g>'
    +'<g fill="#f3efe6" opacity=".85"><circle cx="172" cy="96" r="12"/><circle cx="192" cy="78" r="16"/><circle cx="220" cy="62" r="20"/><circle cx="256" cy="52" r="22"/></g>'
    +'<rect x="330" y="176" width="80" height="36" rx="3" fill="#6b3a2a"/><rect x="418" y="176" width="80" height="36" rx="3" fill="#6b3a2a"/><g fill="#f2c94c"><rect x="340" y="186" width="14" height="12"/><rect x="366" y="186" width="14" height="12"/><rect x="392" y="186" width="14" height="12"/><rect x="428" y="186" width="14" height="12"/><rect x="454" y="186" width="14" height="12"/><rect x="480" y="186" width="14" height="12"/></g><g fill="#2a2e36"><circle cx="352" cy="216" r="9"/><circle cx="388" cy="216" r="9"/><circle cx="440" cy="216" r="9"/><circle cx="476" cy="216" r="9"/></g>'
    +'<rect y="212" width="800" height="12" fill="#5a5048"/><path d="M0 220 H800" stroke="#8f8578" stroke-width="3"/><g stroke="#4a4038" stroke-width="2"><path d="M20 212 v12 M80 212 v12 M140 212 v12 M200 212 v12 M260 212 v12 M320 212 v12 M380 212 v12 M440 212 v12 M500 212 v12 M560 212 v12 M620 212 v12 M680 212 v12 M740 212 v12"/></g>'
    +'<rect y="224" width="800" height="42" fill="#a89a84"/><rect y="224" width="800" height="6" fill="#d8c8a8"/>'
    +'<rect y="0" width="800" height="46" fill="#6b4a3a"/><path d="M0 46 H800 L800 58 H0Z" fill="#4a3228"/><g stroke="#5a3e30" stroke-width="2"><path d="M0 20 H800 M0 34 H800 M100 0 V46 M300 0 V46 M500 0 V46 M700 0 V46"/></g>'
    +'<g fill="#3a3f4a"><rect x="116" y="58" width="12" height="208"/><rect x="672" y="58" width="12" height="208"/><rect x="110" y="256" width="24" height="10"/><rect x="666" y="256" width="24" height="10"/><rect x="108" y="52" width="16" height="10"/><rect x="670" y="52" width="16" height="10"/></g>'
    +'<g><path d="M400 58 V80" stroke="#3a3f4a" stroke-width="4"/><circle cx="400" cy="108" r="28" fill="#fff6dc" stroke="#3a3f4a" stroke-width="5"/><g stroke="#3a3f4a" stroke-width="2.4" stroke-linecap="round"><path d="M400 84 v6 M400 126 v6 M376 108 h6 M418 108 h6"/></g><path d="M400 108 V92 M400 108 L412 114" stroke="#2a2e36" stroke-width="3.4" stroke-linecap="round"/></g>'
    +'<g><rect x="520" y="64" width="124" height="26" rx="3" fill="#2a4a7a" stroke="#f3efe6" stroke-width="2.4"/><text x="582" y="83" font-size="14" font-weight="700" text-anchor="middle" fill="#f3efe6" font-family="Quicksand,sans-serif" letter-spacing="2">JUNCTION</text></g>'
    +'<path d="M0 304 H800" stroke="#f2c94c" stroke-width="6"/><rect y="266" width="800" height="74" fill="#9a8a72"/><g stroke="#85755e" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/><path d="M90 266 v26 M270 266 v26 M450 266 v26 M630 266 v26 M180 292 v26 M360 292 v26 M540 292 v26 M720 292 v26"/></g><path d="M0 330 H800" stroke="#f2c94c" stroke-width="5"/>'
    +'<g><rect x="654" y="236" width="48" height="30" rx="4" fill="#7a4a28" stroke="#4a2e1a" stroke-width="2.4"/><path d="M654 248 H702" stroke="#4a2e1a" stroke-width="2"/><rect x="674" y="244" width="8" height="8" fill="#e8c27a"/><rect x="700" y="244" width="46" height="22" rx="3" fill="#6b4a3a" stroke="#4a2e1a" stroke-width="2.4"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the park on the day of a big meeting: wooden stage, banner, bunting, lawn ---------- */
ART.scenes.park=function(o){
  var h='<defs><linearGradient id="pkPkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd6ee"/><stop offset="1" stop-color="#eef6e4"/></linearGradient></defs>'
    +'<rect width="800" height="220" fill="url(#pkPkS)"/><g fill="#fff" opacity=".75"><ellipse cx="140" cy="46" rx="54" ry="12"/><ellipse cx="560" cy="64" rx="46" ry="11"/></g>'
    +'<path d="M0 206 Q200 176 400 200 Q600 176 800 204 V240 H0Z" fill="#5aa05a"/>'
    +'<g>'+tree(70,238,1.5,'#3f7d3a','#4f8f45')+tree(740,238,1.6,'#3f7d3a','#4f8f45')+tree(210,222,1.0)+tree(620,222,1.0)+'</g>'
    +'<g><rect x="290" y="142" width="220" height="72" fill="#9a6a3c"/><rect x="284" y="134" width="232" height="10" fill="#b98a5c"/><path d="M296 214 V174 M504 214 V174 M300 150 H500" stroke="#7a4a28" stroke-width="3"/>'
    +'<path d="M270 134 Q400 62 530 134Z" fill="#f6efe0" stroke="#d8cdb4" stroke-width="2.4"/><path d="M290 126 Q400 76 510 126" fill="none" stroke="#2f6b4f" stroke-width="7"/><g stroke="#d8cdb4" stroke-width="2"><path d="M400 62 V134 M340 82 L330 134 M460 82 L470 134"/></g>'
    +'<rect x="322" y="156" width="156" height="50" fill="#1f6b43"/><circle cx="402" cy="181" r="17" fill="#f6efe0"/><circle cx="408" cy="177" r="15" fill="#1f6b43"/><path d="M420 168 l3 8 l8 .5 l-6 5 l2 8 l-7 -4.5 l-7 4.5 l2 -8 l-6 -5 l8 -.5Z" fill="#f6efe0"/>'
    +'<path d="M322 156 V206 M478 156 V206" stroke="#7a4a28" stroke-width="3"/></g>'
    +bunting(20,92,290,110,14,8,['#d9533c','#f2c94c','#1f6b43','#f6efe0'])+bunting(510,110,780,90,14,8,['#d9533c','#f2c94c','#1f6b43','#f6efe0'])
    +'<rect y="228" width="800" height="112" fill="#6fb36a"/><path d="M0 228 H800" stroke="#4f9a54" stroke-width="3"/><g stroke="#5aa05a" stroke-width="2" opacity=".7"><path d="M60 270 l4 -8 M200 300 l4 -8 M340 280 l4 -8 M520 310 l4 -8 M680 276 l4 -8 M760 316 l4 -8"/></g>'
    +'<path d="M0 252 Q200 236 400 252 T800 246" fill="none" stroke="#e8d9a8" stroke-width="22" opacity=".55"/>'
    +'<g fill="#efe6d0" stroke="#c9bfa4" stroke-width="1.6"><path d="M0 318 H800 V324 H0Z"/><g><path d="M20 324 V298 L26 292 L32 298 V324Z M70 324 V298 L76 292 L82 298 V324Z M120 324 V298 L126 292 L132 298 V324Z M170 324 V298 L176 292 L182 298 V324Z M220 324 V298 L226 292 L232 298 V324Z M270 324 V298 L276 292 L282 298 V324Z M320 324 V298 L326 292 L332 298 V324Z M370 324 V298 L376 292 L382 298 V324Z M420 324 V298 L426 292 L432 298 V324Z M470 324 V298 L476 292 L482 298 V324Z M520 324 V298 L526 292 L532 298 V324Z M570 324 V298 L576 292 L582 298 V324Z M620 324 V298 L626 292 L632 298 V324Z M670 324 V298 L676 292 L682 298 V324Z M720 324 V298 L726 292 L732 298 V324Z M770 324 V298 L776 292 L782 298 V324Z"/></g></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the northern mountains: snowy peaks, glacier, pines, a stone village ---------- */
ART.scenes.peaks=function(o){
  var h='<defs><linearGradient id="pkPeS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9fd8"/><stop offset="1" stop-color="#d8eef8"/></linearGradient></defs>'
    +'<rect width="800" height="270" fill="url(#pkPeS)"/><g fill="#fff" opacity=".8"><ellipse cx="640" cy="52" rx="60" ry="12"/><ellipse cx="690" cy="42" rx="34" ry="10"/><ellipse cx="120" cy="70" rx="46" ry="10"/></g>'
    +'<path d="M-10 230 L150 100 L230 160 L330 60 L440 170 L530 90 L650 190 L720 130 L810 220 V270 H-10Z" fill="#9fb4c8"/>'
    +'<path d="M330 60 L300 100 L322 94 L336 112 L352 90 L372 102Z M150 100 L126 126 L148 120 L160 132 L176 116Z M530 90 L508 122 L530 116 L544 130 L560 112Z" fill="#fff"/>'
    +'<path d="M-10 250 L90 170 L190 230 L290 150 L400 236 L500 170 L610 240 L700 176 L810 250 V280 H-10Z" fill="#6f8aa0"/>'
    +'<path d="M290 150 L270 176 L288 172 L298 184 L312 168Z M700 176 L682 198 L698 194 L708 204 L720 190Z" fill="#f3f8fb"/>'
    +'<path d="M470 196 Q500 230 480 270 L560 270 Q560 230 540 196Z" fill="#dff1fb" opacity=".95"/><path d="M490 220 Q500 240 492 262 M520 214 Q530 240 526 266" stroke="#bcd8ea" stroke-width="3" fill="none"/>'
    +'<rect y="262" width="800" height="78" fill="#a89a84"/><path d="M0 262 Q200 250 400 262 T800 258 V274 H0Z" fill="#8f836f"/>'
    +'<g><path d="M60 270 L70 232 L80 270Z M82 270 L94 220 L106 270Z M40 270 L48 242 L56 270Z" fill="#2f5a3e"/><path d="M700 272 L712 230 L724 272Z M724 272 L738 218 L752 272Z M752 272 L762 238 L772 272Z" fill="#2f5a3e"/></g>'
    +'<g><rect x="610" y="244" width="40" height="26" fill="#b8a68a" stroke="#8f7f66" stroke-width="2"/><rect x="636" y="232" width="32" height="38" fill="#c9b99a" stroke="#8f7f66" stroke-width="2"/><rect x="598" y="256" width="30" height="14" fill="#a89478" stroke="#8f7f66" stroke-width="2"/><rect x="644" y="246" width="8" height="12" fill="#5a4632"/><path d="M606 244 H654 M632 232 H672" stroke="#6b5a46" stroke-width="3"/></g>'
    +'<path d="M0 322 Q160 296 320 316 T640 308 T800 318" fill="none" stroke="#8fb4d0" stroke-width="12" opacity=".8"/>'
    +'<g fill="#7a6a58"><ellipse cx="100" cy="300" rx="26" ry="9"/><ellipse cx="460" cy="326" rx="22" ry="7"/><ellipse cx="720" cy="304" rx="24" ry="8"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the desert: layered dunes, a khejri tree, a camel, a round clay hut ---------- */
ART.scenes.desert=function(o){
  var h='<defs><linearGradient id="pkDeS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4b060"/><stop offset="1" stop-color="#fbe6b8"/></linearGradient></defs>'
    +'<rect width="800" height="270" fill="url(#pkDeS)"/><circle cx="170" cy="96" r="46" fill="#ffe9a8" opacity=".9"/><circle cx="170" cy="96" r="30" fill="#fff3c4"/>'
    +'<path d="M-10 214 Q120 164 260 206 T520 196 T810 200 V280 H-10Z" fill="#e2b56c"/>'
    +'<path d="M-10 250 Q150 196 320 240 T620 228 T810 238 V290 H-10Z" fill="#d9a35a"/>'
    +'<path d="M-10 250 Q150 196 320 240 L300 252 Q150 214 -10 268Z" fill="#c8904a" opacity=".6"/>'
    +'<g><path d="M560 224 L544 164 M560 224 L576 172 M560 196 L588 182" stroke="#6b4426" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="542" cy="156" r="18" fill="#6f9a52"/><circle cx="578" cy="164" r="16" fill="#7aa85a"/><circle cx="592" cy="176" r="12" fill="#6f9a52"/><circle cx="560" cy="148" r="14" fill="#7aa85a"/></g>'
    +'<g><ellipse cx="320" cy="238" rx="48" ry="6" fill="#b88340" opacity=".6"/><path d="M286 236 L290 214 L296 236 M338 236 L342 214 L348 236" stroke="#7a5230" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M280 214 Q300 188 330 198 Q360 190 372 212 Q330 226 280 214Z" fill="#a8743a"/><path d="M372 208 Q392 184 398 160 Q412 158 410 170 Q402 176 392 214Z" fill="#a8743a"/><circle cx="406" cy="164" r="8" fill="#a8743a"/><path d="M412 164 l8 2" stroke="#7a5230" stroke-width="3" stroke-linecap="round"/><path d="M318 198 Q330 176 346 198Z" fill="#8a5a2a"/><path d="M298 206 H356" stroke="#d9533c" stroke-width="5"/></g>'
    +'<g><rect x="660" y="206" width="84" height="48" fill="#d8b888" stroke="#b8935a" stroke-width="2"/><path d="M650 208 L702 164 L754 208Z" fill="#c9a24a" stroke="#a8823a" stroke-width="2.4"/><g stroke="#a8823a" stroke-width="2"><path d="M668 204 L702 174 M684 206 L702 184 M720 206 L702 184 M738 204 L702 174"/></g><path d="M690 254 V230 Q702 218 714 230 V254Z" fill="#5a4632"/><path d="M664 222 Q676 214 688 222" fill="none" stroke="#c9533c" stroke-width="3"/><path d="M716 222 Q728 214 740 222" fill="none" stroke="#c9533c" stroke-width="3"/></g>'
    +'<rect y="266" width="800" height="74" fill="#e8c890"/><g stroke="#d3ae74" stroke-width="3" fill="none" stroke-linecap="round"><path d="M20 290 q30 -8 60 0 t60 0 M240 304 q30 -8 60 0 t60 0 M520 292 q30 -8 60 0 t60 0 M120 326 q30 -8 60 0 t60 0 M440 328 q30 -8 60 0 t60 0 M680 318 q30 -8 60 0"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the village fair: striped stalls, a big wheel, bunting, balloons, dusk ---------- */
ART.scenes.mela=function(o){
  var h='<defs><linearGradient id="pkMeS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4a9a"/><stop offset=".55" stop-color="#e88a6a"/><stop offset="1" stop-color="#ffd8a0"/></linearGradient></defs>'
    +'<rect width="800" height="270" fill="url(#pkMeS)"/><g fill="#fff8d6"><circle cx="90" cy="30" r="2"/><circle cx="260" cy="20" r="1.6"/><circle cx="480" cy="34" r="2"/><circle cx="700" cy="24" r="1.8"/><circle cx="600" cy="58" r="1.4"/></g>'
    +'<g><circle cx="150" cy="156" r="92" fill="none" stroke="#3a2a4a" stroke-width="5"/><circle cx="150" cy="156" r="52" fill="none" stroke="#3a2a4a" stroke-width="3"/><g stroke="#3a2a4a" stroke-width="3"><path d="M150 64 V248 M58 156 H242 M85 91 L215 221 M215 91 L85 221"/></g><path d="M110 270 L150 156 L190 270" fill="none" stroke="#3a2a4a" stroke-width="6" stroke-linejoin="round"/><circle cx="150" cy="156" r="9" fill="#c9962a"/>'
    +'<g><rect x="138" y="62" width="24" height="18" rx="4" fill="#e2574c"/><rect x="204" y="106" width="24" height="18" rx="4" fill="#f2c94c"/><rect x="204" y="190" width="24" height="18" rx="4" fill="#3f87c9"/><rect x="138" y="232" width="24" height="18" rx="4" fill="#5fa84f"/><rect x="72" y="190" width="24" height="18" rx="4" fill="#e2574c"/><rect x="72" y="106" width="24" height="18" rx="4" fill="#f2c94c"/></g></g>'
    +'<g><rect x="360" y="170" width="150" height="98" fill="#f3e6c8" stroke="#c9a96a" stroke-width="2"/><path d="M350 170 L510 170 L520 128 L340 128Z" fill="#d9533c"/><path d="M370 170 L376 128 M400 170 L404 128 M430 170 L432 128 M460 170 L460 128 M490 170 L488 128" stroke="#f6efe0" stroke-width="10"/><path d="M340 170 Q350 182 360 170 Q370 182 380 170 Q390 182 400 170 Q410 182 420 170 Q430 182 440 170 Q450 182 460 170 Q470 182 480 170 Q490 182 500 170 Q510 182 520 170" fill="none" stroke="#d9533c" stroke-width="6"/>'
    +'<rect x="372" y="206" width="126" height="10" fill="#9a6a3c"/><g><circle cx="394" cy="198" r="8" fill="#e8a63a"/><circle cx="418" cy="198" r="8" fill="#e8a63a"/><circle cx="442" cy="198" r="8" fill="#c9533c"/><circle cx="466" cy="198" r="8" fill="#c9533c"/></g></g>'
    +'<g><rect x="600" y="176" width="150" height="92" fill="#e9d8b0" stroke="#c9a96a" stroke-width="2"/><path d="M590 176 L760 176 L768 138 L582 138Z" fill="#2a9d8f"/><path d="M606 176 L610 138 M638 176 L640 138 M670 176 L670 138 M702 176 L700 138 M734 176 L730 138" stroke="#f6efe0" stroke-width="10"/><rect x="612" y="214" width="126" height="10" fill="#9a6a3c"/><g fill="#d9533c"><rect x="624" y="200" width="16" height="14" rx="2"/><rect x="654" y="200" width="16" height="14" rx="2"/><rect x="684" y="200" width="16" height="14" rx="2"/></g><g fill="#f2c94c"><rect x="636" y="196" width="10" height="18" rx="2"/><rect x="666" y="196" width="10" height="18" rx="2"/></g></g>'
    +bunting(0,86,360,98,18,11,['#e2574c','#f2c94c','#3f87c9','#5fa84f'])+bunting(360,98,800,84,18,14,['#e2574c','#f2c94c','#3f87c9','#5fa84f'])
    +'<g><path d="M300 118 Q296 158 300 190" stroke="#6b4a2a" stroke-width="1.4" fill="none"/><ellipse cx="300" cy="104" rx="14" ry="18" fill="#e2574c"/><path d="M544 112 Q548 150 544 184" stroke="#6b4a2a" stroke-width="1.4" fill="none"/><ellipse cx="544" cy="98" rx="14" ry="18" fill="#3f87c9"/><path d="M566 126 Q562 160 566 188" stroke="#6b4a2a" stroke-width="1.4" fill="none"/><ellipse cx="566" cy="112" rx="14" ry="18" fill="#f2c94c"/></g>'
    +'<rect y="266" width="800" height="74" fill="#c9a06e"/><g fill="#b88a58" opacity=".6"><ellipse cx="120" cy="296" rx="22" ry="5"/><ellipse cx="320" cy="320" rx="26" ry="5"/><ellipse cx="520" cy="300" rx="20" ry="5"/><ellipse cx="700" cy="322" rx="24" ry="5"/></g>'
    +'<g stroke="#b88a58" stroke-width="2" opacity=".7"><path d="M0 292 H800 M0 318 H800"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the Arabian Sea long ago, side-on: a dhow with a big triangular sail, gulls, a small port on the right (a story picture) ---------- */
ART.scenes.sea=function(o){
  var h='<defs><linearGradient id="pkSeaS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c58a"/><stop offset=".55" stop-color="#fbe6c0"/><stop offset="1" stop-color="#d8eef2"/></linearGradient><linearGradient id="pkSeaW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb3c8"/><stop offset="1" stop-color="#2f7fa8"/></linearGradient></defs>'
    +'<rect width="800" height="180" fill="url(#pkSeaS)"/><circle cx="130" cy="130" r="34" fill="#ffe9a8" opacity=".9"/><circle cx="130" cy="130" r="22" fill="#fff6d0"/>'
    +'<g fill="#fff" opacity=".7"><ellipse cx="320" cy="50" rx="56" ry="11"/><ellipse cx="366" cy="40" rx="30" ry="9"/><ellipse cx="640" cy="70" rx="48" ry="10"/></g>'
    +'<rect y="172" width="800" height="168" fill="url(#pkSeaW)"/><path d="M0 172 H800" stroke="#e8f6f8" stroke-width="3" opacity=".7"/>'
    +'<g fill="none" stroke="#e8f6f8" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M40 196 q16 -7 32 0 t32 0 t32 0"/><path d="M500 208 q16 -7 32 0 t32 0 t32 0"/><path d="M120 300 q16 -7 32 0 t32 0 t32 0"/><path d="M560 304 q16 -7 32 0 t32 0 t32 0"/><path d="M300 322 q16 -7 32 0 t32 0 t32 0"/></g>'
    +'<g><path d="M560 190 Q640 168 720 176 Q770 172 810 184 V250 H560Z" fill="#e2c28a"/><path d="M600 184 Q690 172 800 188" fill="none" stroke="#c9a46a" stroke-width="3" opacity=".7"/>'
    +'<rect x="650" y="150" width="46" height="34" fill="#e9d8b0" stroke="#c9a96a" stroke-width="2"/><rect x="700" y="160" width="38" height="24" fill="#dfc994" stroke="#c9a96a" stroke-width="2"/><rect x="738" y="142" width="34" height="42" fill="#e9d8b0" stroke="#c9a96a" stroke-width="2"/><path d="M660 150 V140 H686 V150 M744 142 V132 H766 V142" fill="#e9d8b0" stroke="#c9a96a" stroke-width="2"/><path d="M664 184 V170 Q672 162 680 170 V184Z M748 184 V166 Q756 158 764 166 V184Z" fill="#6b4a3a"/>'
    +'<path d="M570 200 H650 M580 210 H660" stroke="#8a6a3c" stroke-width="5" stroke-linecap="round"/><path d="M590 200 V222 M620 200 V222 M646 200 V222" stroke="#6b4a2a" stroke-width="4"/><path d="M760 184 V120" stroke="#6b4a2a" stroke-width="3"/><path d="M760 122 L786 130 L760 138Z" fill="#d9533c"/></g>'
    +'<g><path d="M170 232 Q200 270 290 270 L420 270 Q470 262 506 214 Q468 236 390 236 Q300 240 170 232Z" fill="#7a4a2c" stroke="#4a2e1a" stroke-width="3" stroke-linejoin="round"/><path d="M186 244 Q300 250 480 236" fill="none" stroke="#c9962a" stroke-width="3"/><path d="M506 214 Q516 204 520 190" fill="none" stroke="#4a2e1a" stroke-width="5" stroke-linecap="round"/><path d="M170 232 Q158 222 162 208" fill="none" stroke="#4a2e1a" stroke-width="5" stroke-linecap="round"/>'
    +'<path d="M336 236 V88" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/><path d="M226 224 L454 96" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/><path d="M226 224 L336 236 L454 96Z" fill="#f6efe0" stroke="#cfc6b0" stroke-width="3" stroke-linejoin="round"/><path d="M262 220 L360 176 M300 226 L400 150 M336 232 L430 124" stroke="#d8cdb4" stroke-width="2" fill="none"/>'
    +'<path d="M454 96 L460 80 L480 86 L462 92Z" fill="#d9533c"/><path d="M336 90 L520 192 M336 90 L170 224" stroke="#8a6a4a" stroke-width="1.6" fill="none"/></g>'
    +'<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M170 238 q16 6 28 0 M470 244 q18 4 30 -4" opacity=".8"/></g>'
    +'<g fill="none" stroke="#3a3a4a" stroke-width="2.4" stroke-linecap="round"><path d="M540 80 q8 -8 16 0 q8 -8 16 0"/><path d="M600 104 q6 -6 12 0 q6 -6 12 0"/><path d="M80 66 q8 -8 16 0 q8 -8 16 0"/></g>'
    +'<g opacity=".75"><path d="M470 176 L488 176 L482 158Z" fill="#f6efe0"/><path d="M466 176 H492 L488 182 H470Z" fill="#7a4a2c"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- the Daruwala print shop (World 4): a big iron press with a wheel, sheets drying on a line, a foggy window, trays of metal letters,
   and the OLD WOODEN RADIO alone on its shelf (a clue in the story: keep it easy to see). The sheets carry shapes only, no words. ---------- */
ART.scenes.press=function(o){
  var INK='#27324f',IRON='#2f3640',IRON2='#55606e',PAPER='#fbf6e8',EDGE='#cdbf9e',i,x,y;
  var h='<defs><linearGradient id="pkPrW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece3cd"/><stop offset="1" stop-color="#ddd0b4"/></linearGradient></defs>'
    +'<rect width="800" height="270" fill="url(#pkPrW)"/><rect y="206" width="800" height="60" fill="#b99c76"/><rect y="202" width="800" height="6" fill="#8f7450"/>'
    +'<g stroke="#a58962" stroke-width="2" opacity=".8"><path d="M40 208 V266 M120 208 V266 M200 208 V266 M280 208 V266 M360 208 V266 M440 208 V266 M520 208 V266 M600 208 V266 M680 208 V266 M760 208 V266"/></g>';
  /* the drying line: seven sheets, none above the radio */
  var prints=['<rect x="-10" y="8" width="20" height="5" fill="'+INK+'"/><path d="M-10 19 H10 M-10 25 H10 M-10 31 H4" stroke="#a39a8a" stroke-width="2"/>',
    '<rect x="-10" y="8" width="20" height="13" fill="#8fb4d0"/><path d="M-10 27 H10 M-10 33 H5" stroke="#a39a8a" stroke-width="2"/>',
    '<path d="M-1 8 L8 20 L-1 34 L-10 20Z" fill="#e2574c"/><path d="M2 9 L11 21 L2 35 L-7 21Z" fill="none" stroke="#3f6fa8" stroke-width="1.7"/>',
    '<path d="M-9 9 V34 M-3 9 V34 M3 9 V34 M9 9 V34" stroke="#a39a8a" stroke-width="3" stroke-dasharray="5 2"/>'];
  h+='<path d="M120 14 Q400 34 680 14" fill="none" stroke="#6b4a2a" stroke-width="1.8"/><circle cx="120" cy="14" r="3" fill="#6b4a2a"/><circle cx="680" cy="14" r="3" fill="#6b4a2a"/>';
  [[172,-4,0],[224,3,1],[276,-3,2],[328,4,3],[560,-3,1],[612,3,0],[664,-4,2]].forEach(function(s){
    var t=(s[0]-120)/560,yy=14+40*t*(1-t);
    h+='<g transform="translate('+s[0]+' '+yy.toFixed(1)+') rotate('+s[1]+')"><rect x="-15" y="2" width="30" height="38" fill="'+PAPER+'" stroke="'+EDGE+'" stroke-width="1.4"/>'+prints[s[2]]+'<rect x="-3" y="-3" width="6" height="9" rx="1.5" fill="#a8683a"/></g>';
  });
  /* the window: pale, foggy light */
  h+='<g><rect x="252" y="74" width="128" height="110" rx="4" fill="#5a4632"/><rect x="260" y="82" width="112" height="94" fill="#eef2ec"/><circle cx="342" cy="110" r="14" fill="#fff8dc" opacity=".9"/>'
    +'<g fill="#dde5df"><ellipse cx="298" cy="152" rx="44" ry="12"/><ellipse cx="346" cy="164" rx="34" ry="10"/></g>'
    +'<path d="M316 82 V176 M260 129 H372" stroke="#5a4632" stroke-width="5"/><rect x="246" y="182" width="140" height="8" rx="2" fill="#6b5238"/></g>'
    +'<path d="M260 190 L372 190 L430 266 L226 266Z" fill="#fff6dc" opacity=".14"/>';
  /* the radio shelf: an old wooden radio with a round cloth speaker, a dial and two knobs; two ink tins beside it */
  h+='<g><rect x="402" y="124" width="174" height="7" rx="2" fill="#7a5a3e"/><path d="M414 131 H428 L414 146Z M550 131 H564 V146Z" fill="#6b4c32"/><g transform="translate(8 0)">'
    +'<path d="M424 124 V94 Q424 70 448 70 H484 Q508 70 508 94 V124Z" fill="#a8683a" stroke="#5a3a22" stroke-width="3" stroke-linejoin="round"/>'
    +'<path d="M431 119 V95 Q431 77 449 77 H483 Q501 77 501 95 V119Z" fill="#c48d55"/>'
    +'<circle cx="452" cy="98" r="15" fill="#ecd9a8" stroke="#5a3a22" stroke-width="2.4"/><path d="M445 86 V110 M452 84 V112 M459 86 V110" stroke="#9a6a3c" stroke-width="2.2"/>'
    +'<path d="M474 100 A11.5 11.5 0 0 1 497 100Z" fill="#fff3c4" stroke="#5a3a22" stroke-width="2" stroke-linejoin="round"/><path d="M485.5 100 L491 92" stroke="#c43a30" stroke-width="2" stroke-linecap="round"/>'
    +'<circle cx="478" cy="111" r="3.8" fill="#3a2a1a"/><circle cx="493" cy="111" r="3.8" fill="#3a2a1a"/>'
    +'<rect x="522" y="104" width="18" height="20" rx="2" fill="#3a424e"/><rect x="522" y="110" width="18" height="6" fill="#d9533c"/><rect x="544" y="109" width="20" height="15" rx="2" fill="'+INK+'"/><rect x="544" y="113" width="20" height="5" fill="#f2c94c"/></g></g>';
  /* a sloping tray of metal letters (a type case) on the bench under the shelf */
  h+='<g><rect x="394" y="198" width="190" height="8" rx="2" fill="#7a5a3e"/><path d="M404 198 L414 166 H550 L560 198Z" fill="#a8845c" stroke="#5a3f28" stroke-width="2.2" stroke-linejoin="round"/>'
    +'<path d="M409 182 H555" stroke="#5a3f28" stroke-width="1.8"/>';
  for(i=1;i<8;i++){x=414+17*i;h+='<path d="M'+x+' 166 L'+(x-(4-i)*2.5).toFixed(1)+' 198" stroke="#5a3f28" stroke-width="1.6"/>';}
  for(i=0;i<8;i++){x=420+17*i;h+='<rect x="'+(x-(3.5-i)*.6).toFixed(1)+'" y="'+(170+(i%3))+'" width="6" height="7" rx="1" fill="'+(i%2?'#c9c3c7':'#8e9aa6')+'"/><rect x="'+(x-(3.5-i)*1.9+(i%2?2:-2)).toFixed(1)+'" y="'+(186+(i%2)*2)+'" width="7" height="7" rx="1" fill="'+(i%2?'#8e9aa6':'#c9c3c7')+'"/>';}
  h+='</g>';
  /* the big iron press: paper table, arch frame, drum, ink disc on top and a spoked wheel */
  h+='<g><rect x="30" y="186" width="58" height="8" rx="2" fill="#8a6a4a"/><rect x="36" y="170" width="46" height="16" fill="'+PAPER+'" stroke="'+EDGE+'" stroke-width="1.4"/><path d="M36 175 H82 M36 180 H82" stroke="'+EDGE+'" stroke-width="1.2"/><rect x="52" y="194" width="10" height="72" fill="#6b5238"/>'
    +'<path d="M90 266 L102 192 H120 L112 266Z M216 266 L204 192 H186 L194 266Z" fill="'+IRON+'"/><path d="M108 238 H198" stroke="'+IRON+'" stroke-width="7"/><rect x="82" y="258" width="142" height="10" rx="3" fill="#22272e"/>'
    +'<rect x="76" y="178" width="156" height="16" rx="4" fill="'+IRON+'"/><rect x="80" y="178" width="148" height="5" rx="2" fill="'+IRON2+'"/>'
    +'<path d="M96 178 V126 Q96 100 122 100 H164 Q190 100 190 126 V178" fill="none" stroke="'+IRON+'" stroke-width="12" stroke-linejoin="round"/>'
    +'<path d="M120 160 Q104 170 84 172 L84 178 H128Z" fill="'+PAPER+'" stroke="'+EDGE+'" stroke-width="1.4"/>'
    +'<circle cx="143" cy="150" r="25" fill="'+IRON2+'" stroke="#22272e" stroke-width="3"/><path d="M126 138 Q134 128 146 127" fill="none" stroke="#7d8896" stroke-width="3" stroke-linecap="round"/><circle cx="143" cy="150" r="6" fill="#c9962a"/>'
    +'<rect x="136" y="84" width="14" height="18" fill="'+IRON+'"/><ellipse cx="143" cy="82" rx="30" ry="8" fill="#22272e"/><ellipse cx="143" cy="80" rx="26" ry="6" fill="'+INK+'"/><circle cx="143" cy="80" r="3" fill="#c9962a"/>'
    +'<circle cx="204" cy="188" r="40" fill="none" stroke="#22272e" stroke-width="8"/><g stroke="'+IRON+'" stroke-width="4"><path d="M204 150 V226 M166 188 H242 M177 161 L231 215 M231 161 L177 215"/></g>'
    +'<circle cx="204" cy="188" r="8" fill="#c9962a" stroke="#8a6a1a" stroke-width="2"/><circle cx="232" cy="160" r="5" fill="#a8683a" stroke="#6b4426" stroke-width="2"/></g>';
  /* a cabinet of shallow type drawers, paper and tins on top, a shop clock */
  h+='<g><rect x="604" y="150" width="160" height="116" rx="3" fill="#7a5a3e" stroke="#5a3f28" stroke-width="2.4"/>';
  for(i=0;i<8;i++){y=157+13.4*i;h+='<rect x="611" y="'+y.toFixed(1)+'" width="146" height="10" rx="1.5" fill="#9a7a56"/><rect x="676" y="'+(y+3).toFixed(1)+'" width="16" height="4" rx="2" fill="#c9962a"/>';}
  h+='<rect x="614" y="132" width="60" height="18" fill="'+PAPER+'" stroke="'+EDGE+'" stroke-width="1.4"/><path d="M614 138 H674 M614 144 H674" stroke="'+EDGE+'" stroke-width="1.2"/>'
    +'<rect x="700" y="126" width="22" height="24" rx="3" fill="#3a424e"/><rect x="700" y="134" width="22" height="7" fill="#f2c94c"/><rect x="728" y="132" width="20" height="18" rx="3" fill="'+INK+'"/><rect x="728" y="138" width="20" height="5" fill="#8fb4d0"/>'
    +'<circle cx="716" cy="84" r="24" fill="#fff6dc" stroke="#5a4632" stroke-width="5"/><g stroke="#5a4632" stroke-width="2.4" stroke-linecap="round"><path d="M716 65 v5 M716 98 v5 M697 84 h5 M730 84 h5"/></g><path d="M716 84 V71 M716 84 L726 89" stroke="#2a2e36" stroke-width="3" stroke-linecap="round"/></g>';
  /* stone floor, a few ink spots, and the inky footprints of a small bird */
  h+='<rect y="266" width="800" height="74" fill="#918d88"/><g stroke="#7f7b76" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/><path d="M90 266 v26 M250 266 v26 M410 266 v26 M570 266 v26 M730 266 v26 M170 292 v26 M330 292 v26 M490 292 v26 M650 292 v26 M60 318 v22 M220 318 v22 M380 318 v22 M540 318 v22 M700 318 v22"/></g>'
    +'<g fill="'+INK+'" opacity=".5"><ellipse cx="128" cy="300" rx="13" ry="4"/><circle cx="150" cy="307" r="2.6"/><circle cx="112" cy="309" r="1.8"/><ellipse cx="96" cy="282" rx="6" ry="2"/></g>'
    +'<g stroke="'+INK+'" stroke-width="1.8" stroke-linecap="round" opacity=".6" fill="none">';
  [[618,304],[640,298],[662,306],[684,300],[706,308],[728,302]].forEach(function(p){h+='<path d="M'+p[0]+' '+p[1]+' l6 -4 M'+p[0]+' '+p[1]+' l7 0 M'+p[0]+' '+p[1]+' l6 4 M'+p[0]+' '+p[1]+' l-4 0"/>';});
  h+='</g>'+(o.inner||'');
  return h;
};

/* ---------- upstairs at the print shop (World 4): the very long table where pages were laid to dry, an empty chair on every side,
   a high window with pale light, two hanging lamps, nine small blank cards in a row. No people, flags or portraits. ---------- */
ART.scenes.longTable=function(o){
  var W='#8a5a34',WD='#6b4426',PAPER='#fbf6e8',EDGE='#cdbf9e',i,x;
  var h='<rect width="800" height="210" fill="#e9dcc2"/><g stroke="#decfb2" stroke-width="2"><path d="M80 12 V200 M160 12 V200 M240 12 V200 M560 12 V200 M640 12 V200 M720 12 V200"/></g><rect width="800" height="12" fill="#7a5a3e"/>'
    +'<g><rect x="304" y="24" width="192" height="76" rx="4" fill="#6b5238"/><rect x="312" y="32" width="176" height="60" fill="#eef3ee"/><g fill="#dde6e0"><ellipse cx="352" cy="82" rx="46" ry="11"/><ellipse cx="440" cy="88" rx="50" ry="9"/></g><circle cx="456" cy="54" r="11" fill="#fff8dc" opacity=".9"/>'
    +'<path d="M371 32 V92 M429 32 V92" stroke="#6b5238" stroke-width="5"/><rect x="298" y="98" width="204" height="7" rx="2" fill="#7a5f42"/></g>'
    +'<path d="M312 105 L488 105 L600 204 L200 204Z" fill="#fff8e0" opacity=".2"/>'
    /* wall shelves: paper, a bundle tied with string, boxes and a jar of brushes */
    +'<g><rect x="84" y="98" width="134" height="6" rx="2" fill="#7a5a3e"/><rect x="94" y="80" width="52" height="18" fill="'+PAPER+'" stroke="'+EDGE+'" stroke-width="1.4"/><path d="M94 86 H146 M94 92 H146" stroke="'+EDGE+'" stroke-width="1.2"/><rect x="158" y="74" width="46" height="24" rx="2" fill="#efe3c8" stroke="'+EDGE+'" stroke-width="1.4"/><path d="M158 86 H204 M181 74 V98" stroke="#c9533c" stroke-width="2"/></g>'
    +'<g><rect x="582" y="98" width="134" height="6" rx="2" fill="#7a5a3e"/><rect x="592" y="72" width="42" height="26" rx="2" fill="#b98a5c" stroke="#8a6a3c" stroke-width="1.6"/><rect x="603" y="80" width="20" height="9" rx="1.5" fill="#efdcae"/><rect x="646" y="78" width="18" height="20" rx="3" fill="#8fb4d0" opacity=".85"/><path d="M651 78 L648 60 M655 78 V58 M659 78 L663 62" stroke="#8a5a34" stroke-width="2.4" stroke-linecap="round"/><rect x="676" y="84" width="30" height="14" rx="2" fill="#27324f"/><rect x="676" y="88" width="30" height="4" fill="#f2c94c"/></g>'
    /* two hanging lamps */
    +'<g><path d="M250 12 V40 M550 12 V40" stroke="#3a2a1a" stroke-width="2"/><circle cx="250" cy="64" r="20" fill="#ffe9a8" opacity=".3"/><circle cx="550" cy="64" r="20" fill="#ffe9a8" opacity=".3"/><path d="M240 40 H260 L270 58 H230Z M540 40 H560 L570 58 H530Z" fill="#3f6a78"/><circle cx="250" cy="60" r="5" fill="#ffe08a"/><circle cx="550" cy="60" r="5" fill="#ffe08a"/></g>'
    /* the floor */
    +'<rect y="204" width="800" height="136" fill="#ab9a86"/><rect y="200" width="800" height="6" fill="#8f7450"/>'
    +'<g stroke="#97866f" stroke-width="2"><path d="M0 234 H800 M0 266 H800 M0 300 H800"/><path d="M40 206 L-86 340 M160 206 L76 340 M280 206 L238 340 M400 206 V340 M520 206 L562 340 M640 206 L724 340 M760 206 L886 340"/></g>';
  /* chairs on the far side: their backs show above the table */
  for(i=0;i<7;i++){x=160+80*i;h+='<rect x="'+(x-15)+'" y="132" width="30" height="46" rx="6" fill="#a8713f" stroke="'+WD+'" stroke-width="2.2"/><path d="M'+(x-5)+' 139 V174 M'+(x+5)+' 139 V174" stroke="'+WD+'" stroke-width="2"/>';}
  /* a chair at each end, seen from the side */
  [[0,1],[800,-1]].forEach(function(e){var X=function(v){return e[0]+e[1]*v;};
    h+='<g><path d="M'+X(30)+' 212 L'+X(28)+' 266 M'+X(58)+' 212 L'+X(60)+' 266" stroke="'+WD+'" stroke-width="5" stroke-linecap="round"/>'
      +'<path d="M'+X(25)+' 150 L'+X(30)+' 206" stroke="'+WD+'" stroke-width="11" stroke-linecap="round"/><path d="M'+X(25)+' 150 L'+X(30)+' 206" stroke="#9a6a3c" stroke-width="6.6" stroke-linecap="round"/>'
      +'<rect x="'+Math.min(X(24),X(62))+'" y="203" width="38" height="9" rx="3" fill="'+W+'" stroke="'+WD+'" stroke-width="1.8"/></g>';});
  /* the table */
  h+='<path d="M104 250 H696" stroke="#000" stroke-width="10" stroke-linecap="round" opacity=".08"/>'
    +'<rect x="112" y="212" width="9" height="36" fill="'+WD+'"/><rect x="679" y="212" width="9" height="36" fill="'+WD+'"/><rect x="396" y="212" width="9" height="36" fill="'+WD+'"/>'
    +'<path d="M96 172 H704 L730 204 H70Z" fill="#c08d57" stroke="#7a4a28" stroke-width="2.4" stroke-linejoin="round"/><path d="M130 179 H672 M110 197 H690" stroke="#a97644" stroke-width="1.6" opacity=".7"/>'
    +'<rect x="70" y="204" width="660" height="10" rx="2" fill="'+W+'" stroke="#7a4a28" stroke-width="1.6"/>'
    +'<rect x="80" y="214" width="12" height="54" rx="2" fill="'+W+'"/><rect x="708" y="214" width="12" height="54" rx="2" fill="'+W+'"/>';
  /* nine small blank cards */
  for(i=0;i<9;i++){x=144+64*i;h+='<g transform="translate('+x+' 188) rotate('+[-4,3,-2,5,0,-5,2,-3,4][i]+')"><path d="M-12.5 8 L-9.5 -4 H12.5 L15.5 8Z" fill="#000" opacity=".14"/><path d="M-14 6 L-11 -6 H11 L14 6Z" fill="#fffaf0" stroke="#b7a47c" stroke-width="1.6" stroke-linejoin="round"/></g>';}
  /* chairs on the near side, pushed in at the two ends so the middle stays clear */
  [112,176,624,688].forEach(function(cx){h+='<g><path d="M'+(cx-15)+' 240 V272 M'+(cx+15)+' 240 V272" stroke="'+WD+'" stroke-width="5" stroke-linecap="round"/><rect x="'+(cx-17)+'" y="190" width="34" height="46" rx="7" fill="#9a6a3c" stroke="'+WD+'" stroke-width="2.4"/><path d="M'+(cx-6)+' 198 V230 M'+(cx+6)+' 198 V230" stroke="'+WD+'" stroke-width="2.2"/><rect x="'+(cx-20)+'" y="234" width="40" height="8" rx="3" fill="'+W+'" stroke="'+WD+'" stroke-width="1.6"/></g>';});
  h+=(o.inner||'');
  return h;
};

/* ---------- props: the world crates, what the cast hold ---------- */
ART.props['unicorn-seal']='<rect x="10" y="12" width="80" height="80" rx="8" fill="#c98a5a" stroke="#8a5530" stroke-width="4"/><rect x="18" y="20" width="64" height="64" rx="4" fill="#d9a070"/><g fill="none" stroke="#5a2f16" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M36 58 V48 Q36 42 44 42 H64 Q70 42 70 48 V58"/><path d="M36 46 L26 52 L27 60 L34 58"/><path d="M28 51 L14 34"/><path d="M40 58 V70 M48 58 V70 M62 58 V70 M68 58 V70"/><path d="M70 46 Q76 48 74 56"/><path d="M28 74 H72"/></g><circle cx="31" cy="54" r="1.8" fill="#5a2f16"/><circle cx="50" cy="7" r="5" fill="none" stroke="#8a5530" stroke-width="3"/>';
ART.props['torn-letters']='<g transform="rotate(-8 50 52)"><path d="M12 30 H52 L46 44 L56 56 L48 70 L54 86 H12Z" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M18 42 H40 M18 52 H38 M18 62 H40 M18 72 H36" stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round"/></g><g transform="rotate(7 60 52)"><path d="M54 24 H92 V82 H60 L68 68 L58 56 L66 44 L56 34Z" fill="#efe3c8" stroke="#c9b98a" stroke-width="2.4"/><path d="M68 40 H86 M70 50 H86 M72 60 H86" stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round"/><rect x="74" y="28" width="12" height="14" fill="#d9533c" opacity=".85"/></g><path d="M46 16 q5 -8 10 0 q-5 8 -10 0Z" fill="#c9962a"/>';
ART.props.postcards='<g transform="rotate(-10 40 60)"><rect x="8" y="36" width="60" height="42" rx="3" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M12 72 L28 50 L38 62 L48 46 L64 72Z" fill="#8fb4d0"/></g><g transform="rotate(6 60 54)"><rect x="30" y="22" width="62" height="44" rx="3" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M34 60 L50 38 L60 50 L70 34 L88 60Z" fill="#6f8aa0"/><path d="M70 34 L65 42 L70 41 L74 45 L76 39Z" fill="#fff"/><rect x="74" y="26" width="14" height="12" fill="#e2574c" opacity=".85"/></g><g fill="#8fd0f5" opacity=".8"><path d="M22 84 Q18 92 22 96 Q26 92 22 84Z M50 80 Q46 90 50 94 Q54 90 50 80Z M76 78 Q72 88 76 92 Q80 88 76 78Z"/></g>';
/* World 4 crate: a wooden card box with sealed envelopes and a blank label (the index card is missing) */
ART.props['index-cards']='<g transform="rotate(-9 32 40)"><rect x="15" y="20" width="34" height="38" rx="2" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M15 22 L32 37 L49 22" fill="none" stroke="#c9b98a" stroke-width="2"/></g>'
  +'<rect x="33" y="10" width="34" height="46" rx="2" fill="#fff6dc" stroke="#c9b98a" stroke-width="2.4"/><path d="M39 10 V4 H55 V10" fill="#f2b134" stroke="#c98a22" stroke-width="2" stroke-linejoin="round"/><path d="M33 12 L50 28 L67 12" fill="none" stroke="#c9b98a" stroke-width="2"/><circle cx="50" cy="29" r="5.5" fill="#c9433a" stroke="#8f2a22" stroke-width="1.6"/>'
  +'<g transform="rotate(10 68 40)"><rect x="51" y="20" width="34" height="38" rx="2" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M51 22 L68 37 L85 22" fill="none" stroke="#c9b98a" stroke-width="2"/></g>'
  +'<path d="M8 50 H92 L87 93 H13Z" fill="#a8683a" stroke="#6b4426" stroke-width="3" stroke-linejoin="round"/><path d="M8 50 H92" stroke="#6b4426" stroke-width="5" stroke-linecap="round"/><rect x="32" y="60" width="36" height="17" rx="2.5" fill="#efdcae" stroke="#6b4426" stroke-width="2.4"/><circle cx="50" cy="85" r="3.2" fill="#e8c27a" stroke="#8a6a3c" stroke-width="1.4"/>';
ART.props.lantern='<path d="M50 8 V20" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="8" r="5" fill="none" stroke="#b8841f" stroke-width="3"/><path d="M36 22 H64 L58 34 H42Z" fill="#b8841f"/><rect x="38" y="34" width="24" height="44" rx="5" fill="#ffe08a" stroke="#b8841f" stroke-width="4"/><path d="M38 56 H62 M50 34 V78" stroke="#b8841f" stroke-width="2.6"/><path d="M36 78 H64 L58 92 H42Z" fill="#b8841f"/><circle cx="50" cy="56" r="26" fill="#ffd27a" opacity=".25"/>';
ART.props.brush='<g transform="rotate(35 50 50)"><rect x="44" y="10" width="12" height="56" rx="6" fill="#a8683a" stroke="#6b4426" stroke-width="2.4"/><rect x="42" y="60" width="16" height="10" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="2"/><path d="M42 70 H58 L62 92 Q50 98 38 92Z" fill="#e8c27a" stroke="#c9a14f" stroke-width="2"/><path d="M44 74 V90 M50 74 V94 M56 74 V90" stroke="#c9a14f" stroke-width="1.6"/></g><g fill="#c98a5a" opacity=".7"><circle cx="20" cy="82" r="3"/><circle cx="12" cy="70" r="2"/><circle cx="28" cy="90" r="2"/></g>';
ART.props.magnifier='<circle cx="40" cy="40" r="28" fill="#cfe9f6" opacity=".75" stroke="#8a5a34" stroke-width="7"/><path d="M26 30 Q32 20 44 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/><path d="M60 62 L88 90" stroke="#6b4426" stroke-width="10" stroke-linecap="round"/><path d="M60 62 L68 70" stroke="#c9962a" stroke-width="10" stroke-linecap="round"/>';
ART.props.binoculars='<g><rect x="14" y="30" width="28" height="44" rx="10" fill="#3a4a5a"/><rect x="58" y="30" width="28" height="44" rx="10" fill="#3a4a5a"/><rect x="38" y="42" width="24" height="16" rx="3" fill="#2a3644"/><rect x="18" y="72" width="20" height="14" rx="5" fill="#1f2a36"/><rect x="62" y="72" width="20" height="14" rx="5" fill="#1f2a36"/><circle cx="28" cy="78" r="6" fill="#8fd0f5"/><circle cx="72" cy="78" r="6" fill="#8fd0f5"/><path d="M20 38 Q24 34 30 36" stroke="#8e9aa6" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="22" y="22" width="12" height="10" rx="3" fill="#2a3644"/><rect x="66" y="22" width="12" height="10" rx="3" fill="#2a3644"/></g>';
/* Mr Feroze's ink roller: a rubber roller in a metal fork on a wooden handle (the handle sits in his hand) */
ART.props['ink-roller']='<path d="M12 23 H6 V46 Q6 56 16 56 H84 Q94 56 94 46 V23 H88" fill="none" stroke="#8e9aa6" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="12" y="8" width="76" height="30" rx="9" fill="#27324f" stroke="#151d33" stroke-width="3"/><path d="M22 16 H70" stroke="#6f7fa8" stroke-width="4" stroke-linecap="round"/><path d="M30 38 Q27 48 31.5 50 Q36 48 33 38Z" fill="#27324f"/>'
  +'<rect x="41" y="56" width="18" height="40" rx="8" fill="#a8683a" stroke="#6b4426" stroke-width="3"/><rect x="40" y="54" width="20" height="9" rx="2" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="2"/>';

/* ---------- gadgets: one small picture per chapter (the engine falls back to a book when one is missing) ---------- */
/* World 1: Bricks and Gardens */
ART.props['brick-gauge']='<rect x="10" y="38" width="70" height="36" rx="3" fill="#b9603f" stroke="#8f4a30" stroke-width="3"/><path d="M10 56 H80 M32 38 V56 M58 56 V74" stroke="#8f4a30" stroke-width="2.4"/><rect x="68" y="14" width="22" height="76" rx="3" fill="#efdcae" stroke="#c9a96a" stroke-width="2.4"/><g stroke="#8a6a3c" stroke-width="2.4" stroke-linecap="round"><path d="M68 24 H78 M68 34 H84 M68 44 H78 M68 54 H84 M68 64 H78 M68 74 H84"/></g><path d="M16 30 V22 M28 28 V20" stroke="#8a6a3c" stroke-width="2.4" stroke-linecap="round"/>';
ART.props['clay-stamp-pad']='<rect x="12" y="52" width="76" height="34" rx="6" fill="#c98a5a" stroke="#8a5530" stroke-width="3"/><rect x="22" y="60" width="26" height="20" rx="2" fill="#d9a070" stroke="#8a5530" stroke-width="2"/><path d="M28 76 H44 V68 Q44 64 40 64 H38 L36 58 L34 64 H30 Q26 64 26 68Z" fill="none" stroke="#6b3a1f" stroke-width="2" stroke-linejoin="round"/><rect x="58" y="60" width="22" height="20" rx="2" fill="#b4764a"/><rect x="56" y="14" width="26" height="14" rx="5" fill="#a8683a"/><rect x="63" y="26" width="12" height="28" rx="3" fill="#8a5530"/>';
ART.props['dhow-compass']='<circle cx="50" cy="54" r="38" fill="#c9962a"/><circle cx="50" cy="54" r="31" fill="#fff6dc"/><path d="M50 22 L56 54 L50 86 L44 54Z" fill="none" stroke="#c9b98a" stroke-width="2"/><path d="M30 64 H70 L64 74 H36Z" fill="#8a5a34"/><path d="M50 64 V32 M50 34 L68 60 H50Z" fill="#f6efe0" stroke="#c9b98a" stroke-width="2" stroke-linejoin="round"/><path d="M50 34 L34 58 H50Z" fill="#e8d4a0" stroke="#c9b98a" stroke-width="2" stroke-linejoin="round"/><path d="M26 80 q6 -5 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#3f87c9" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="12" r="5" fill="#c9962a"/>';
ART.props['clay-chiragh']='<path d="M14 62 Q14 80 36 82 L64 82 Q86 80 86 62Z" fill="#c9683c" stroke="#8a4524" stroke-width="3"/><path d="M14 62 Q8 56 14 52 Q24 56 30 62Z" fill="#c9683c" stroke="#8a4524" stroke-width="3" stroke-linejoin="round"/><path d="M30 62 H86" stroke="#8a4524" stroke-width="3"/><ellipse cx="58" cy="62" rx="24" ry="5" fill="#f2c94c" opacity=".7"/><path d="M12 52 Q10 40 18 34 Q20 44 18 50Z" fill="#ffb64d"/><path d="M14 50 Q14 42 18 38 Q18 46 16 50Z" fill="#fff3b0"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round" class="glow"><path d="M4 30 l6 6 M28 28 l-4 6"/></g><path d="M30 88 H70" stroke="#8a4524" stroke-width="4" stroke-linecap="round"/>';
ART.props['mirror-tile']='<rect x="12" y="14" width="76" height="76" rx="5" fill="#f6efe0" stroke="#c9b98a" stroke-width="3"/><path d="M50 14 V90" stroke="#d9533c" stroke-width="3" stroke-dasharray="6 5"/><path d="M42 80 Q24 70 28 52 Q34 40 42 30 Q40 46 46 56 Q40 64 42 80Z" fill="#2a9d8f"/><path d="M58 80 Q76 70 72 52 Q66 40 58 30 Q60 46 54 56 Q60 64 58 80Z" fill="#2a9d8f"/><circle cx="34" cy="26" r="4" fill="#f2b134"/><circle cx="66" cy="26" r="4" fill="#f2b134"/><path d="M16 84 L28 84 M72 84 L84 84" stroke="#2a4a7a" stroke-width="3" stroke-linecap="round"/>';
ART.props['year-slider']='<rect x="8" y="40" width="84" height="22" rx="11" fill="#efdcae" stroke="#8a6a3c" stroke-width="3"/><path d="M20 51 H80" stroke="#c9a96a" stroke-width="3"/><g stroke="#8a6a3c" stroke-width="2.4" stroke-linecap="round"><path d="M20 34 V40 M40 34 V40 M60 34 V40 M80 34 V40"/></g><rect x="52" y="34" width="14" height="34" rx="5" fill="#d9533c" stroke="#8f2a22" stroke-width="2.4"/><g font-family="Quicksand,Segoe UI,sans-serif" font-weight="700" font-size="10" fill="#6b4426" text-anchor="middle"><text x="20" y="28">1707</text><text x="80" y="28">1857</text></g><path d="M16 78 Q50 92 84 78" fill="none" stroke="#c9a14f" stroke-width="4" stroke-linecap="round"/>';
/* World 2: Letters on the Long Road */
ART.props['company-ledger']='<rect x="12" y="14" width="64" height="78" rx="5" fill="#7a2f2a" stroke="#4a1a16" stroke-width="3"/><rect x="20" y="14" width="56" height="78" rx="4" fill="#a8483a"/><path d="M28 36 H64 M28 48 H64 M28 60 H52" stroke="#efdcae" stroke-width="3" stroke-linecap="round"/><path d="M34 80 L52 80 L48 74 L38 74Z M43 74 V66 M43 66 L53 72 H43Z" fill="#efdcae"/><circle cx="82" cy="70" r="10" fill="#f2c94c" stroke="#c9962a" stroke-width="3"/><circle cx="72" cy="84" r="8" fill="#f2c94c" stroke="#c9962a" stroke-width="3"/>';
ART.props['before-after-viewer']='<rect x="8" y="26" width="84" height="48" rx="8" fill="#6b4426" stroke="#4a2e1a" stroke-width="3"/><rect x="14" y="32" width="34" height="36" rx="4" fill="#d8c8a0"/><rect x="52" y="32" width="34" height="36" rx="4" fill="#bfe3f2"/><path d="M20 62 V46 L26 40 L32 46 V62Z M36 62 V50 L42 46 V62Z" fill="#8a6a4a"/><path d="M58 62 V46 L64 40 L70 46 V62Z M74 62 V50 L80 46 V62Z" fill="#4f7aa8"/><path d="M44 80 V74 M56 80 V74" stroke="#4a2e1a" stroke-width="4" stroke-linecap="round"/><path d="M40 86 H60" stroke="#c9962a" stroke-width="5" stroke-linecap="round"/><g font-family="Quicksand,Segoe UI,sans-serif" font-weight="700" font-size="9" fill="#3a2418" text-anchor="middle"><text x="31" y="21">1857</text><text x="69" y="21">1858</text></g>';
ART.props['aligarh-inkpot']='<path d="M26 54 Q22 84 34 88 L66 88 Q78 84 74 54Z" fill="#2a4a7a" stroke="#17395c" stroke-width="3"/><rect x="34" y="42" width="32" height="14" rx="3" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="2.4"/><ellipse cx="50" cy="40" rx="14" ry="4" fill="#17395c"/><path d="M62 38 Q78 18 94 8 Q90 26 74 38 Q70 42 64 42Z" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><path d="M66 36 L72 44" stroke="#17395c" stroke-width="2.4" stroke-linecap="round"/><path d="M10 92 V74 Q10 66 16 66 Q22 66 22 74 V92Z" fill="#c98a5a" opacity=".8"/>';
ART.props['party-badge']='<circle cx="42" cy="50" r="32" fill="#1f6b43" stroke="#f6efe0" stroke-width="4"/><circle cx="42" cy="50" r="27" fill="none" stroke="#c9962a" stroke-width="2"/><circle cx="40" cy="50" r="15" fill="#f6efe0"/><circle cx="46" cy="47" r="13" fill="#1f6b43"/><path d="M54 36 l3 8 l8 .5 l-6 5 l2 8 l-7 -4.5 l-7 4.5 l2 -8 l-6 -5 l8 -.5Z" fill="#f6efe0" transform="translate(-4 4) scale(.9)"/><path d="M30 80 L26 98 L38 92 L44 98 L44 82Z" fill="#d9533c"/><path d="M52 82 L56 98 L62 92 L72 98 L66 78Z" fill="#c9962a"/>';
ART.props['letter-blocks']='<g font-family="Quicksand,Segoe UI,sans-serif" font-weight="700" font-size="26" text-anchor="middle"><rect x="6" y="46" width="28" height="28" rx="5" fill="#e2574c" stroke="#a83a30" stroke-width="2.4"/><text x="20" y="68" fill="#fff6dc">P</text><rect x="36" y="46" width="28" height="28" rx="5" fill="#f2b134" stroke="#c98a22" stroke-width="2.4"/><text x="50" y="68" fill="#fff6dc">A</text><rect x="66" y="46" width="28" height="28" rx="5" fill="#3f87c9" stroke="#2e6ea8" stroke-width="2.4"/><text x="80" y="68" fill="#fff6dc">K</text><rect x="21" y="16" width="28" height="28" rx="5" fill="#5fa84f" stroke="#3f7d3a" stroke-width="2.4" transform="rotate(-6 35 30)"/><text x="35" y="38" fill="#fff6dc" transform="rotate(-6 35 30)">S</text></g><path d="M10 86 H90" stroke="#c9a96a" stroke-width="4" stroke-linecap="round"/>';
ART.props['resolution-scroll']='<rect x="14" y="30" width="72" height="44" fill="#f6efe0" stroke="#c9b98a" stroke-width="2.4"/><rect x="6" y="24" width="14" height="56" rx="7" fill="#e8d4a0" stroke="#c9a96a" stroke-width="2.4"/><rect x="80" y="24" width="14" height="56" rx="7" fill="#e8d4a0" stroke="#c9a96a" stroke-width="2.4"/><path d="M28 42 H72 M28 52 H72 M28 62 H58" stroke="#8a6a4a" stroke-width="2.6" stroke-linecap="round"/><path d="M44 74 L40 94 L50 88 L60 94 L56 74Z" fill="#1f6b43"/><circle cx="50" cy="70" r="9" fill="#c9433a" stroke="#8f2a22" stroke-width="2.4"/><path d="M46 70 H54 M50 66 V74" stroke="#8f2a22" stroke-width="2" stroke-linecap="round"/>';
ART.props['calendar-strip-1947']='<rect x="6" y="28" width="88" height="48" rx="6" fill="#f6efe0" stroke="#c9b98a" stroke-width="3"/><rect x="6" y="28" width="88" height="14" rx="6" fill="#d9533c"/><g stroke="#e8d4b0" stroke-width="2"><path d="M6 56 H94 M28 42 V76 M50 42 V76 M72 42 V76"/></g><g fill="#6b4426"><circle cx="17" cy="49" r="2.2"/><circle cx="39" cy="49" r="2.2"/><circle cx="61" cy="49" r="2.2"/><circle cx="83" cy="49" r="2.2"/><circle cx="17" cy="66" r="2.2"/><circle cx="61" cy="66" r="2.2"/></g><circle cx="39" cy="66" r="8" fill="none" stroke="#1f6b43" stroke-width="3"/><circle cx="83" cy="66" r="8" fill="none" stroke="#d9533c" stroke-width="3"/><g fill="#8a6a4a"><circle cx="24" cy="24" r="3"/><circle cx="50" cy="24" r="3"/><circle cx="76" cy="24" r="3"/></g><text x="50" y="92" font-size="12" font-weight="700" text-anchor="middle" fill="#6b4426" font-family="Quicksand,Segoe UI,sans-serif">1947</text>';
/* World 3: Peaks, Rivers and People */
ART.props['compass-rose']='<circle cx="50" cy="50" r="42" fill="#fff6dc" stroke="#c9962a" stroke-width="5"/><path d="M50 8 L58 42 L92 50 L58 58 L50 92 L42 58 L8 50 L42 42Z" fill="#e8d4a0" stroke="#c9a14f" stroke-width="2"/><path d="M50 8 L58 42 L50 50 L42 42Z" fill="#d9533c"/><path d="M50 92 L42 58 L50 50 L58 58Z" fill="#3f6fa8"/><path d="M22 22 L44 44 M78 22 L56 44 M22 78 L44 56 M78 78 L56 56" stroke="#c9a14f" stroke-width="3"/><circle cx="50" cy="50" r="4" fill="#c9962a"/><g font-family="Quicksand,Segoe UI,sans-serif" font-weight="700" font-size="9" fill="#6b4426" text-anchor="middle"><text x="50" y="21">N</text><text x="50" y="86">S</text><text x="14" y="53">W</text><text x="86" y="53">E</text></g>';
ART.props['height-stick']='<rect x="40" y="8" width="20" height="86" rx="3" fill="#efdcae" stroke="#c9a96a" stroke-width="2.4"/><g stroke="#8a6a3c" stroke-width="2.4" stroke-linecap="round"><path d="M40 18 H52 M40 28 H56 M40 38 H52 M40 48 H56 M40 58 H52 M40 68 H56 M40 78 H52"/></g><path d="M6 94 L26 52 L36 68 L48 40 L72 94Z" fill="#8fa4b8"/><path d="M48 40 L40 56 L47 52 L52 60 L56 52Z" fill="#fff"/><path d="M62 94 L76 68 L86 82 L94 70 L98 94Z" fill="#6f8aa0"/><rect x="36" y="14" width="28" height="7" rx="2" fill="#d9533c"/>';
ART.props['river-map']='<path d="M10 20 L36 14 L64 22 L90 14 V80 L64 88 L36 80 L10 86Z" fill="#efe3c8" stroke="#c9b98a" stroke-width="2.6" stroke-linejoin="round"/><path d="M36 14 V80 M64 22 V88" stroke="#d8c8a0" stroke-width="2"/><path d="M24 24 Q34 36 28 48 Q22 58 36 66 Q50 72 46 82" fill="none" stroke="#3f87c9" stroke-width="4.4" stroke-linecap="round"/><path d="M12 40 Q22 44 30 46 M44 70 Q54 66 62 70 M70 30 Q60 40 50 56" fill="none" stroke="#6bb0d8" stroke-width="3" stroke-linecap="round"/><path d="M14 30 L20 22 L26 30Z M70 44 L76 34 L82 44Z" fill="#8fa4b8"/><circle cx="46" cy="84" r="3.5" fill="#d9533c"/>';
ART.props['city-badge']='<path d="M50 6 L86 18 V52 Q86 78 50 94 Q14 78 14 52 V18Z" fill="#2a4a7a" stroke="#f2c94c" stroke-width="4"/><path d="M26 66 V46 H34 V38 H42 V52 H50 V32 L56 26 L62 32 V52 H70 V44 H74 V66Z" fill="#f6efe0"/><g fill="#2a4a7a"><rect x="30" y="52" width="3" height="4"/><rect x="38" y="46" width="3" height="4"/><rect x="54" y="38" width="3" height="4"/><rect x="62" y="48" width="3" height="4"/></g><path d="M22 70 H78" stroke="#f2c94c" stroke-width="3"/><circle cx="50" cy="20" r="4" fill="#f2c94c"/>';
ART.props['word-wheel']='<circle cx="50" cy="52" r="38" fill="#fff6dc" stroke="#3a2418" stroke-width="3.4"/><path d="M50 52 L50 14 A38 38 0 0 1 83 33Z" fill="#e2574c"/><path d="M50 52 L83 33 A38 38 0 0 1 83 71Z" fill="#f2b134"/><path d="M50 52 L83 71 A38 38 0 0 1 50 90Z" fill="#5fa84f"/><path d="M50 52 L50 90 A38 38 0 0 1 17 71Z" fill="#3f87c9"/><path d="M50 52 L17 71 A38 38 0 0 1 17 33Z" fill="#7a52c7"/><path d="M50 52 L17 33 A38 38 0 0 1 50 14Z" fill="#2a9d8f"/><circle cx="50" cy="52" r="10" fill="#fff6dc" stroke="#3a2418" stroke-width="3"/><path d="M50 10 L44 2 H56Z" fill="#3a2418"/><path d="M70 6 h18 q4 0 4 4 v8 q0 4 -4 4 h-8 l-6 6 v-6 h-4 q-4 0 -4 -4 v-8 q0 -4 4 -4Z" fill="#fff" stroke="#3a2418" stroke-width="2"/>';
ART.props['mela-ticket']='<path d="M8 28 H92 V44 Q84 50 92 56 V72 H8 V56 Q16 50 8 44Z" fill="#f2b134" stroke="#c98a22" stroke-width="3"/><path d="M68 28 V72" stroke="#c98a22" stroke-width="2.4" stroke-dasharray="4 4"/><circle cx="30" cy="50" r="16" fill="none" stroke="#6b4426" stroke-width="2.6"/><path d="M30 34 V66 M14 50 H46 M19 39 L41 61 M41 39 L19 61" stroke="#6b4426" stroke-width="2"/><circle cx="30" cy="50" r="3" fill="#d9533c"/><path d="M80 36 l3 8 l8 .5 l-6 5 l2 8 l-7 -4.5 l-7 4.5 l2 -8 l-6 -5 l8 -.5Z" fill="#fff6dc" transform="translate(-8 -2) scale(.9)"/><path d="M14 80 H86" stroke="#c98a22" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 6"/>';
/* World 4: The Long Table (shapes only: no flags, no faces, no map outlines; the only writing is the year 1939) */
ART.props['reed-pen']='<g transform="rotate(38 50 50)"><rect x="44" y="2" width="12" height="70" rx="3" fill="#d6aa52" stroke="#9a7430" stroke-width="2.4"/><path d="M44 24 H56 M44 48 H56" stroke="#9a7430" stroke-width="2.6"/><path d="M47 6 V20 M47 28 V44" stroke="#f0d08a" stroke-width="2" stroke-linecap="round"/>'
  +'<path d="M44 70 H56 V78 L50.5 98 L44 86Z" fill="#ecd29a" stroke="#9a7430" stroke-width="2.4" stroke-linejoin="round"/><path d="M50.5 98 L47.6 89 H53Z" fill="#2b1d16"/><path d="M50.3 96 V82" stroke="#2b1d16" stroke-width="1.5"/></g>'
  +'<path d="M8 84 q7 -9 14 -1 t13 2" fill="none" stroke="#2b1d16" stroke-width="3.2" stroke-linecap="round"/><circle cx="40" cy="90" r="2.4" fill="#2b1d16"/>';
ART.props['cause-cards']=(function(){
  var card=function(x,y,rot,band,icon){return '<g transform="translate('+x+' '+y+') rotate('+rot+' 20 22)"><rect width="40" height="44" rx="5" fill="#fff6dc" stroke="#b79a58" stroke-width="2.4"/><path d="M1.2 11 V5 Q1.2 1.2 5 1.2 H35 Q38.8 1.2 38.8 5 V11Z" fill="'+band+'"/>'+icon+'</g>';};
  return card(6,5,-5,'#5fa84f','<rect x="9" y="18" width="22" height="18" rx="2" fill="#5fa84f"/><path d="M14.5 18 V36 M20 18 V36 M25.5 18 V36" stroke="#3f7d3a" stroke-width="1.8"/>')
    +card(54,7,4,'#e8a63a','<circle cx="20" cy="27" r="10" fill="#f2c94c" stroke="#c9962a" stroke-width="2.6"/><circle cx="20" cy="27" r="4.2" fill="none" stroke="#c9962a" stroke-width="1.8"/>')
    +card(8,52,4,'#d9533c','<path d="M20 21 Q14 16.5 7 18.5 V35.5 Q14 33.5 20 38 Q26 33.5 33 35.5 V18.5 Q26 16.5 20 21Z" fill="#fff" stroke="#b03a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 21 V38 M10.5 24 H16 M10.5 29 H16 M24 24 H29.5 M24 29 H29.5" fill="none" stroke="#b03a2a" stroke-width="1.7" stroke-linecap="round"/>')
    +card(53,50,-5,'#3f6fa8','<path d="M10 20 L20 28 L30 20 M10 29 L20 37 L30 29" fill="none" stroke="#3f6fa8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>');
})();
ART.props['ballot-box']='<g transform="rotate(-9 33 24)"><rect x="23" y="6" width="20" height="32" rx="2" fill="#fff6dc" stroke="#c9b98a" stroke-width="2"/><circle cx="33" cy="18" r="5.5" fill="#e8a63a"/></g><g transform="rotate(9 67 24)"><rect x="57" y="6" width="20" height="32" rx="2" fill="#fff6dc" stroke="#c9b98a" stroke-width="2"/><rect x="62" y="13" width="10" height="10" fill="#3f9a6a"/></g>'
  +'<path d="M14 38 H86 L92 50 H8Z" fill="#c08a52" stroke="#6b4426" stroke-width="2.6" stroke-linejoin="round"/><rect x="21" y="41.5" width="24" height="5" rx="2.5" fill="#2b1d16"/><rect x="55" y="41.5" width="24" height="5" rx="2.5" fill="#2b1d16"/>'
  +'<rect x="9" y="50" width="82" height="43" rx="4" fill="#a8683a" stroke="#6b4426" stroke-width="3"/><path d="M9 60 H91" stroke="#8a5530" stroke-width="2"/>'
  +'<path d="M44.5 67 V63 Q44.5 56 50 56 Q55.5 56 55.5 63 V67" fill="none" stroke="#8e9aa6" stroke-width="3.2"/><rect x="41" y="66" width="18" height="15" rx="3" fill="#f2c94c" stroke="#c9962a" stroke-width="2.2"/><circle cx="50" cy="73" r="2.2" fill="#6b4426"/>';
ART.props['handshake-seal']='<circle cx="50" cy="52" r="43" fill="#fff6dc" stroke="#2a4a7a" stroke-width="4.5"/><circle cx="50" cy="52" r="35.5" fill="none" stroke="#2a4a7a" stroke-width="2" stroke-dasharray="3 4.5"/>'
  +'<path d="M17 43 H31 V65 H17Z" fill="#2a4a7a"/><path d="M83 43 H69 V65 H83Z" fill="#8a3f4a"/>'
  +'<path d="M30 45 H47 Q57 45 61 52 Q64 59 57 62 H30Z" fill="#c68a5a" stroke="#7a4a2a" stroke-width="2.2" stroke-linejoin="round"/>'
  +'<path d="M70 45 H56 Q46 44 41 51 Q37 58 45 62 H70Z" fill="#e6b98f" stroke="#7a4a2a" stroke-width="2.2" stroke-linejoin="round"/>'
  +'<path d="M46 50 L50 61 M51.5 48 L55.5 61 M57 47.5 L61 61" fill="none" stroke="#7a4a2a" stroke-width="2.2" stroke-linecap="round"/>'
  +'<path d="M40 46.5 Q48 39.5 57 45" fill="none" stroke="#7a4a2a" stroke-width="8.4" stroke-linecap="round"/><path d="M40 46.5 Q48 39.5 57 45" fill="none" stroke="#c68a5a" stroke-width="4.4" stroke-linecap="round"/>'
  +'<g fill="#2a4a7a"><circle cx="50" cy="20" r="2.6"/><circle cx="50" cy="84" r="2.6"/></g>';
ART.props['telegraph-key']='<path d="M78 76 Q92 78 94 94" fill="none" stroke="#3a3a3a" stroke-width="2.6" stroke-linecap="round"/><rect x="6" y="66" width="86" height="20" rx="6" fill="#8a5a34" stroke="#5a3a22" stroke-width="3"/><path d="M12 80 H86" stroke="#6b4426" stroke-width="2" opacity=".7"/>'
  +'<rect x="54" y="46" width="12" height="21" rx="2" fill="#c9962a" stroke="#8a6a1a" stroke-width="2.2"/><rect x="12" y="57" width="12" height="10" rx="2" fill="#c9962a" stroke="#8a6a1a" stroke-width="2.2"/><rect x="77" y="56" width="9" height="11" rx="2" fill="#c9962a" stroke="#8a6a1a" stroke-width="2.2"/>'
  +'<path d="M16 45 L84 52" stroke="#8a6a1a" stroke-width="10" stroke-linecap="round"/><path d="M16 45 L84 52" stroke="#e0b040" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="49.5" r="3" fill="#8a6a1a"/>'
  +'<rect x="15" y="36" width="6" height="9" fill="#2b1d16"/><ellipse cx="18" cy="34" rx="14" ry="6.5" fill="#2b1d16"/><path d="M9 32 Q18 28 27 32" fill="none" stroke="#6b5a52" stroke-width="2" stroke-linecap="round"/>'
  +'<g stroke="#d9533c" stroke-width="5" stroke-linecap="round"><path d="M44 16 h.1 M56 16 h14 M82 16 h.1"/></g>';
ART.props['three-way-folder']=(function(){
  var s='',i,x,tabs=['#3f87c9','#d9533c','#f2c94c'];
  for(i=0;i<3;i++){x=7+29*i;
    s+='<rect x="'+x+'" y="20" width="28" height="72" rx="3" fill="#e3b86e" stroke="#a8803a" stroke-width="2.4"/>'
      +'<rect x="'+(x+4+5*i)+'" y="22" width="9" height="9" rx="2" fill="'+tabs[i]+'"/>'
      +'<rect x="'+(x+4)+'" y="28" width="20" height="44" rx="1.5" fill="#fff6dc" stroke="#c9b98a" stroke-width="1.6"/>'
      +'<path d="M'+(x+8)+' 36 H'+(x+20)+' M'+(x+8)+' 42 H'+(x+20)+' M'+(x+8)+' 48 H'+(x+16)+'" stroke="#8a6a4a" stroke-width="2" stroke-linecap="round"/>'
      +'<path d="M'+x+' 60 Q'+(x+14)+' 53 '+(x+28)+' 60 V89 Q'+(x+28)+' 92 '+(x+25)+' 92 H'+(x+3)+' Q'+x+' 92 '+x+' 89Z" fill="#cf9f4e" stroke="#a8803a" stroke-width="2.4" stroke-linejoin="round"/>';}
  return s+'<path d="M35.5 22 V90 M64.5 22 V90" stroke="#8a6a2a" stroke-width="1.6" stroke-dasharray="3 3"/>';
})();
ART.props['round-table-ticket']='<path d="M6 24 H94 V42 Q86 50 94 58 V76 H6 V58 Q14 50 6 42Z" fill="#cfe3ee" stroke="#5f8fb0" stroke-width="3" stroke-linejoin="round"/><path d="M67 24 V76" stroke="#5f8fb0" stroke-width="2.4" stroke-dasharray="4 4"/>'
  +'<rect x="30" y="28" width="14" height="8" rx="2.5" fill="#7a4a28"/><rect x="30" y="64" width="14" height="8" rx="2.5" fill="#7a4a28"/><rect x="15" y="43" width="8" height="14" rx="2.5" fill="#7a4a28"/><rect x="51" y="43" width="8" height="14" rx="2.5" fill="#fff" stroke="#7a4a28" stroke-width="1.8" stroke-dasharray="2.6 2"/>'
  +'<circle cx="37" cy="50" r="12.5" fill="#c08d57" stroke="#7a4a28" stroke-width="2.6"/><circle cx="37" cy="50" r="6" fill="none" stroke="#a97644" stroke-width="1.6"/>'
  +'<g fill="none" stroke="#c9433a" stroke-width="2.4"><circle cx="81" cy="35" r="4.6"/><circle cx="80" cy="50" r="4.6"/><circle cx="82" cy="65" r="4.6"/></g><g fill="#c9433a"><circle cx="81" cy="35" r="1.5"/><circle cx="80" cy="50" r="1.5"/><circle cx="82" cy="65" r="1.5"/></g>';
ART.props['calendar-page-1939']=(function(){
  var s='<g transform="rotate(-4 50 50)"><path d="M18 10 H82 V78 L70 92 H18Z" fill="#fbf6e8" stroke="#c9b98a" stroke-width="2.6" stroke-linejoin="round"/><path d="M82 78 H70 V92Z" fill="#e3d6b4" stroke="#c9b98a" stroke-width="2.2" stroke-linejoin="round"/>'
    +'<path d="M18 10 H82 V32 H18Z" fill="#d9533c" stroke="#b03a2a" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="10" r="3.4" fill="#fbf6e8" stroke="#8a6a4a" stroke-width="2"/><circle cx="68" cy="10" r="3.4" fill="#fbf6e8" stroke="#8a6a4a" stroke-width="2"/>'
    +'<text x="50" y="28" font-size="15" font-weight="700" text-anchor="middle" fill="#fff6dc" font-family="Quicksand,Segoe UI,sans-serif">1939</text><g fill="#8a6a4a">',i;
  for(i=0;i<31;i++)s+='<circle cx="'+(26+8*(i%7))+'" cy="'+(42+10*Math.floor(i/7))+'" r="1.9"/>';
  return s+'</g><circle cx="26" cy="72" r="5.6" fill="none" stroke="#2a4a7a" stroke-width="2.6"/></g>';
})();
ART.props['meeting-bell']='<g transform="rotate(-14 50 50)"><rect x="44.5" y="4" width="11" height="28" rx="5.5" fill="#8a5a34" stroke="#5a3a22" stroke-width="2.4"/><rect x="41" y="28" width="18" height="8" rx="2.5" fill="#c9962a" stroke="#8a6a1a" stroke-width="2"/>'
  +'<circle cx="50" cy="86" r="6.5" fill="#8a6a1a"/><path d="M50 35 Q27 39 25 67 L17 79 H83 L75 67 Q73 39 50 35Z" fill="#ecbc3e" stroke="#a8801a" stroke-width="3" stroke-linejoin="round"/>'
  +'<path d="M34 54 Q35 45 44 42" fill="none" stroke="#fff3b0" stroke-width="3.6" stroke-linecap="round"/><path d="M17 79 H83" stroke="#a8801a" stroke-width="5" stroke-linecap="round"/></g>'
  +'<g fill="none" stroke="#d9533c" stroke-width="3.2" stroke-linecap="round"><path d="M9 44 q-6 10 0 20 M91 34 q7 10 1 21"/></g>';
/* ---------- The Quiet Room (world w11): one lamp, a window at dusk, the old map chest and a long low bench. No flags, no maps, no people ---------- */
ART.scenes.quietRoom=function(o){
  var h='<rect width="800" height="266" fill="#cdb796"/><rect y="180" width="800" height="86" fill="#bda482"/><path d="M0 180 H800" stroke="#a78d6a" stroke-width="3"/>',r,c;
  h+='<g transform="translate(-74 0)"><rect x="322" y="34" width="156" height="118" rx="8" fill="#7a5a3c"/><rect x="332" y="44" width="136" height="98" rx="4" fill="#8fa3bd"/><rect x="332" y="104" width="136" height="38" fill="#d9b48c"/><path d="M400 44 V142 M332 92 H468" stroke="#7a5a3c" stroke-width="6"/><rect x="314" y="150" width="172" height="10" rx="3" fill="#6b4a30"/></g>'
    +'<g><rect x="34" y="96" width="196" height="172" rx="5" fill="#7a4a28" stroke="#4a2e1a" stroke-width="4"/>';
  for(r=0;r<5;r++)for(c=0;c<4;c++)h+='<rect x="'+(44+c*45)+'" y="'+(106+r*31)+'" width="40" height="26" rx="2" fill="'+(r===2&&c===2?'#4a2e1a':'#96623a')+'" stroke="#5a3620" stroke-width="2"/>'+(r===2&&c===2?'':'<circle cx="'+(64+c*45)+'" cy="'+(119+r*31)+'" r="3" fill="#e0bd78"/>');
  h+='</g><g transform="translate(-152 -42)"><circle cx="664" cy="120" r="96" fill="#ffe2a0" opacity=".34"/><circle cx="664" cy="120" r="58" fill="#ffe8b8" opacity=".5"/>'
    +'<g><rect x="606" y="196" width="116" height="10" rx="3" fill="#7a4a28"/><path d="M618 206 V220 L634 206Z M710 206 V220 L694 206Z" fill="#5a3620"/>'
    +'<rect x="644" y="184" width="40" height="12" rx="4" fill="#a8803a"/><path d="M650 184 Q640 150 654 126 H674 Q688 150 678 184Z" fill="#fff3cf" stroke="#c9962a" stroke-width="3"/><path d="M664 176 Q655 164 664 148 Q673 164 664 176Z" fill="#f2a63c"/></g></g>'
    +'<rect y="266" width="800" height="74" fill="#9a7a58"/><g stroke="#866848" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/></g><rect x="222" y="296" width="356" height="36" rx="4" fill="#6f7f8c"/><rect x="232" y="303" width="336" height="22" rx="2" fill="none" stroke="#c7d0d6" stroke-width="2"/>';
  return h+(o.inner||'');
};
/* The Quiet Room tells a sad, true story, so nobody cheers, no confetti falls and no emoji bubbles pop up while its world is on the stage. (The engine cheers after every right answer
   and at the end of every chapter.) The style sits inside the stage picture, so it goes away with it. The sounds are softened at the end of ep-w11-carried.js. */
(function(){
  var quiet=function(){return !!(ART.ctx&&ART.ctx.world==='w11');},hush='<style>.fxb,.sbub{display:none!important}.pl.cheering .hop{animation:none!important}</style>';
  ['gul','danyal','zoya','mithu','barkat'].forEach(function(k){
    var c=ART.cast[k],f0=c.fn;c.fn=function(f,h){return f0(quiet()&&(f==='cheer'||f==='smug')?'happy':f,h);};});
  ['quietRoom','station'].forEach(function(k){
    var s0=ART.scenes[k];ART.scenes[k]=function(o){return (o&&o.world==='w11'?hush:'')+s0(o);};});
})();
ART.props['quiet-lamp']='<circle cx="50" cy="42" r="38" fill="#ffe8b8" opacity=".7"/><path d="M38 66 Q28 40 42 18 H58 Q72 40 62 66Z" fill="#fff3cf" stroke="#c9962a" stroke-width="3.4" stroke-linejoin="round"/><path d="M50 58 Q40 46 50 28 Q60 46 50 58Z" fill="#f2a63c"/><rect x="34" y="66" width="32" height="10" rx="3" fill="#a8803a"/><rect x="24" y="76" width="52" height="14" rx="4" fill="#7a4a28" stroke="#4a2e1a" stroke-width="2.4"/>';
ART.props['kept-key']='<path d="M14 14 H86 V74 L74 86 H14Z" fill="#dfe5ea" stroke="#a9b5bf" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#6b5a3a" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="34" cy="46" r="12"/><path d="M46 46 H78 M66 46 V58 M76 46 V56"/></g><path d="M31 34 Q26 22 38 20" fill="none" stroke="#b4623c" stroke-width="2.6" stroke-linecap="round"/>';
})();
