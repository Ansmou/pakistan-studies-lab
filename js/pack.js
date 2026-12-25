/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Pakistan Studies (history first, then geography).
   Planning notes (outside git): pakistan-studies-notes/PACK.md and PLAN.md. */
window.PACK={
  /* ---- identity ---- */
  subject:'Pakistan Studies',
  syllabus:'Cambridge IGCSE Pakistan Studies 0448 / O Level 2059 (2028-2030), a story-led first look from the basics',
  title:'Pakistan Studies Lab',                /* browser tab + og title (index.html <title> must match) */
  sign:['Lantern House','Pakistan Studies Lab'], /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'pkStudies_',               /* NEVER change after publishing */
  voiceLang:'en-GB',
  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/pakistan/'},  /* the way back to the hub, shown on the welcome and home screens */
  wordsLabel:'Pakistan words',
  openWorlds:true,                      /* every world's first chapter is open from the start */

  /* ---- the cast (Lantern House, a small museum in Qandeelpur, a made-up Punjab town).
     areeba, barkat, sherbaz and feroze are GUESTS: not on PACK.stage, they join chapters via episode.guest / beat who.
     feroze (Mr Feroze Daruwala, a printer, invented) is the guest of World 4.
     Real historical people are never cast: they appear as name cards, quotes (under 15 words) or silhouettes only. ---- */
  cast:{
    gul:{name:'Bibi Gul',art:'gul',color:'#bfe3c8',voice:[170,.3],hold:'lantern'},
    danyal:{name:'Danyal',art:'danyal',color:'#ffc98a',voice:[300,.4]},
    zoya:{name:'Zoya',art:'zoya',color:'#a8e3dc',voice:[280,.35],hold:'riddle'},
    mithu:{name:'Mithu',art:'mithu',color:'#c9efb4',voice:[620,.3],small:true,sfx:'coo'},
    areeba:{name:'Dr Areeba',art:'areeba',color:'#efdcae',voice:[230,.35],hold:'brush'},
    barkat:{name:'Master Barkat',art:'barkat',color:'#ead9c0',voice:[160,.35],hold:'magnifier'},
    sherbaz:{name:'Sherbaz',art:'sherbaz',color:'#f3b8b0',voice:[190,.4],hold:'binoculars'},
    feroze:{name:'Mr Feroze',art:'feroze',color:'#c9d3ea',voice:[150,.35],hold:'ink-roller'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'gul',asker:'danyal',pupil:'mithu',riddler:'zoya'},
  avatars:['danyal','zoya','mithu'],    /* buddies on the "Who is exploring?" screen */
  stage:{people:{danyal:[290,.86],gul:[395,.98],zoya:[500,.86]},small:{mithu:[558,332,.45]}},   /* all inside x 226..574: that is all a tall phone shows */
  scene:'lanternHouse',                 /* the home scene; chapters and beats move elsewhere with scene:'ruins' etc. */

  /* ---- worlds: one crate each on the bench. Stage 1 is three worlds (w1 to w3); Stage 2 starts with w4. Later worlds are added, never renumbered. ---- */
  worlds:[
    {id:'w1',name:'Bricks and Gardens',prop:'unicorn-seal',serial:'The Case of the Unicorn Seal'},
    {id:'w2',name:'Letters on the Long Road',prop:'torn-letters',serial:'The Case of the Torn Letters'},
    {id:'w3',name:'Peaks, Rivers and People',prop:'postcards',serial:'The Case of the Washed-Out Postcards'},
    {id:'w4',name:'The Long Table',prop:'index-cards',serial:'The Case of the Missing Index Card'},
    /* The Quiet Room keeps the number it has in PLAN.md (w11): worlds 5 to 10 go in above it. Its chapters are 10+ and sad: no toy scores, no cheering */
    {id:'w11',name:'The Quiet Room',prop:'quiet-lamp',serial:'The Drawer Marked 1947'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Mind the parakeet.','Ah, {name}! Chai is brewing and there is a mystery on the takht.','Mithu has already counted the lanterns. Pick a crate!'],
    soon:['That crate is still tied up with string.','Not ready yet. Mithu is sitting on the plans.'],
    riddleCrate:'Zoya’s Riddles',
    riddleIntro:['Zoya blocks the arch with her plait over one shoulder. Riddle first. Story after.','Zoya taps the doorframe. “Answer me, and then you may pass.”'],
    riddleOpen:'Zoya grins. Riddle time!',
    riddleDone:'Zoya bows like a museum guide. “Thank you, thank you.”',
    riddleStep:'Zoya steps aside. The story can begin!',
    confHint:'Good detectives always say how sure they are.',
    turnIntro:'Your turn! Choose, then tell me how sure you are.',
    gadgetTitle:'A new find for the museum shelf!',
    gadgetBtn:'Put it on the shelf ➤',
    askWho:'a grown-up'
  },

  /* ---- the home-language helper on word cards: OFF since 22 Dec 2026 (owner's decision). The ur:'...' words stay in the chapter files and are never shown.
        To show them again: helper:{label:'Urdu',dir:'rtl',note:'...'} ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'Pakistan Studies Lab is a story-led first look at the ideas behind Cambridge IGCSE Pakistan Studies (0448) and O Level (2059): history first, then the land and its people. It is an overview to build understanding and curiosity, not full exam coverage and not exam practice, and it does not replace the syllabus, past papers or a teacher. The first worlds stay with the earlier history, the road to 1947 and the land; the harder topics (Kashmir, 1971, the wars) are kept for later, with more than one account shown where accounts differ. The Quiet Room is different: its chapter, “What They Carried” (10+), is about the families who had to leave home in 1947, and it is sad. It says that many people died and many were killed, and it gives estimates, but it describes no violence. A boy of seven is lost, and then found. Please read it together. One question to talk about: “What would you want a neighbour to do for us, and what would we do for them?” If your own family lived through 1947, you will know best what to share.',links:[]},

  /* ---- the ready check before a 12+ chapter (optional; a chapter can set its own `ready`, or ready:false). Stage 1 has no 12+ chapter.
        World 4 has two (w4-khilafat, w4-london): both set ready:false, because they need no sums. Never saved ---- */
  ready:{skill:'subtracting years',qs:[
    {type:'num',q:'How many years are there from 1900 to 1947?',a:47,unit:'years',min:0,max:100,step:1,hint:'Count up from 1900 to 1940 first (40 years), then add 7 more.',why:'1947 − 1900 = 47 years.'},
    {type:'num',q:'A school started in 1875 is how old in 1900?',a:25,unit:'years',min:0,max:100,step:1,hint:'Count up from 1875 to 1900 in tens: 1885, 1895, then 5 more.',why:'1900 − 1875 = 25 years.'}]},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort','order','highlight']
};
