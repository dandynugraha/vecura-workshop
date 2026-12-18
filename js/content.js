/* Slide content. Keep in step with the desktop PPTX deck. */
const REF = 'MUHAMMADDANDY-VCF26';
const CONTENT = [

{ cls: 'hero', html: `<div class="wrap">
  <img class="mascot" src="assets/image4.png" style="right:6%;top:8%;width:min(22vw,230px)">
  <img class="mascot" src="assets/image6.png" style="right:1%;bottom:0;width:min(26vw,330px);opacity:.96">
  <div class="kick f">Vecura Community Meetup in Bogor</div>
  <h1 class="f">No-Code Docking <span>with AI</span></h1>
  <p class="lead f" style="max-width:640px">How do we find a new medicine faster, and can we try it ourselves today?</p>
  <p class="small f" style="margin-top:1.2em"><i>Hosted by Muhammad Dandy Nugraha, Vecura Campus Friend 2026 (student ambassador) · Bioinformatics, IPB University</i></p>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">AGENDA</h2>
  <div class="grid g3">
    ${['A quick question','Why medicine is slow','What is docking?','How long docking really takes','Meet Vecura','Try it together + Q&amp;A']
      .map((t,k)=>`<div class="card f pop"><div class="row"><div class="num">${k+1}</div><p><b>${t}</b></p></div></div>`).join('')}
  </div>
  <p class="small center" style="margin-top:1.6em">About 90 minutes, and you leave with a working Vecura account.</p>
</div>` },

{ html: `<div class="wrap qs">
  <div class="qpanel">
    <div class="lbl">QUICK QUESTION</div>
    <h1>How long did it take to make the COVID-19 vaccine?</h1>
    <p style="margin-top:.6em"><b>Guess first. Shout it out!</b></p>
  </div>
  <div class="center" style="position:relative">
    <img src="assets/image17.png" style="width:min(26vw,200px)">
    <img src="assets/image16.png" style="width:min(34vw,280px);display:block;margin:-6% auto 0">
    <div class="f pop"><div style="font-size:clamp(26px,4.4vw,52px);font-weight:700;color:var(--teal)">About 11 months</div></div>
    <p class="small f" style="margin-top:.6em">Virus genome shared in Jan 2020 → first emergency approvals in Dec 2020</p>
  </div>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">IS THAT <span class="g">NORMAL?</span></h2>
  <div class="grid g3">
    ${[['10–15','years','for a typical new medicine, from idea to pharmacy','PhRMA'],
       ['~2.6','billion USD','estimated cost per approved drug, failures included','DiMasi et al., 2016'],
       ['9 in 10','fail','drug candidates that enter human trials never get approved','Sun et al., 2022']]
      .map(([a,b,c,d])=>`<div class="card stat f"><div class="big">${a}</div><div class="unit">${b}</div><p>${c}</p><p class="small" style="margin-top:.8em">${d}</p></div>`).join('')}
  </div>
  <p class="lead center tl f" style="margin-top:1.4em">So the vaccine was the <b>exception</b>: years of earlier research, steps run in parallel, and huge funding.</p>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">WHY DOES IT TAKE <span class="g">SO LONG?</span></h2>
  <div class="pipe">
    ${[['Find a target','Which protein causes the problem?',0],
       ['Find candidates','Which molecules could block it? Millions to check',1],
       ['Lab &amp; animal tests','Is it safe? Does it work?',0],
       ['Human trials','Phase 1, 2, 3 with real patients',0],
       ['Approval','Regulators review all the data',0]]
      .map(([h,p,hot])=>`<div class="st ${hot?'hot':''} f"><h3>${h}</h3><p>${p}</p></div>`).join('')}
  </div>
  <div class="grid g3 f" style="margin-top:1em">
    <p class="small center">Discovery + preclinical: <b>3–6 years</b></p>
    <p class="small center">Clinical trials: <b>6–7 years</b></p>
    <p class="small center">Review: <b>1–2 years</b></p>
  </div>
  <div class="card f pop" style="margin-top:1.2em;background:var(--mint2);border-color:var(--bright)">
    <p class="center">The dark box is where computers help most: <b>narrowing millions of molecules down to a few worth testing in the lab.</b></p>
  </div>
</div>` },

{ html: `<div class="wrap" style="position:relative">
  <img class="mascot" src="assets/image8.png" style="right:1%;bottom:-2%;width:min(26vw,300px)">
  <img class="mascot" src="assets/image17.png" style="right:26%;top:2%;width:min(20vw,180px)">
  <h1 class="tl" style="max-width:720px">Have you ever heard of <span class="g">molecular docking?</span></h1>
  <p class="lead f" style="margin-top:1.2em">Raise your hand if yes.<br>Keep it up if you have actually <span class="b">run one</span>.</p>
</div>` },

{ cls: 'lockkey', html: `<div class="wrap">
  <h2 class="t">DOCKING = A <span class="g">LOCK AND KEY</span> TEST</h2>
  <div class="lk">
    <div class="prot"></div><div class="pocket"></div><div class="key"></div>
    <div class="dash f"></div>
    <div style="position:absolute;left:0;top:4%;max-width:34%">
      <p class="lead"><b class="tl">Docking:</b> the computer tries the key in many positions and <span class="b">scores</span> each fit.</p>
      <div class="f" style="margin-top:1em"><p class="lead"><b class="tl">Best fit found</b><br>Score: <b>−8.4 kcal/mol</b></p>
      <p class="small">More negative = stronger predicted binding. Example numbers only.</p></div>
    </div>
    <div style="position:absolute;left:4%;bottom:0;width:22%;text-align:center">
      <p><b class="g">MOLECULE</b></p><p class="small">the key: a drug or a plant compound</p>
    </div>
    <div style="position:absolute;right:10%;bottom:4%;width:30%;text-align:center">
      <p><b class="tl">PROTEIN</b></p><p class="small">the lock, e.g. a bacterial enzyme</p>
    </div>
  </div>
</div>`, dock: true },

{ html: `<div class="wrap">
  <h2 class="t">WHAT DOCKING <span class="g">TELLS YOU</span></h2>
  <div class="step" style="align-items:center">
    <div class="grid">
      ${[['Pose','How the molecule sits in the pocket'],['Score','How strongly it might bind (kcal/mol)'],['Contacts','Which amino acids hold it in place']]
        .map(([h,p],k)=>`<div class="card f"><div class="row"><div class="num">${k+1}</div><div><p><b class="tl">${h}</b></p><p class="small" style="color:var(--ink)">${p}</p></div></div></div>`).join('')}
      <div class="card f pop" style="background:var(--mint2);border-color:var(--bright)">
        <p><b class="tl">A prediction, not proof.</b> It tells you what is worth testing in the lab.</p></div>
    </div>
    <div><img src="assets/image12.png" style="width:100%;border-radius:14px;box-shadow:0 18px 40px rgba(7,63,76,.2)">
      <p class="small center" style="margin-top:.6em">Example result: HIV-1 protease with indinavir, AutoDock Vina on Vecura</p></div>
  </div>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">NOT JUST FOR <span class="g">PHARMACY</span></h2>
  <div class="grid g3">
    ${[['Food Technology','Which compound in a local food could slow down α-glucosidase, an enzyme linked to blood sugar?'],
       ['Forestry &amp; Forest Products','Which compounds in a plant or wood extract might block a bacterial enzyme?'],
       ['Fisheries','Which natural compound could block a key protein of a fish pathogen like Aeromonas?'],
       ['Animal Nutrition','How might a feed additive interact with a digestive enzyme?'],
       ['Veterinary Medicine','Could an existing drug also bind a protein of an animal virus?'],
       ['Agriculture','Which molecule could hit a key enzyme in a pest, but not in bees?']]
      .map(([h,p])=>`<div class="card f"><p><b class="tl">${h}</b></p><p class="small" style="color:var(--ink);margin-top:.4em">${p}</p></div>`).join('')}
  </div>
  <p class="small center" style="margin-top:1.2em">Examples of questions docking can help you <span class="b">explore</span>.</p>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">HOW LONG DOES DOCKING <span class="g">REALLY TAKE?</span></h2>
  <div class="grid g3">
    ${[['A','Seconds to minutes'],['B','A few hours'],['C','Weeks']]
      .map(([a,b])=>`<div class="card w center f pop"><div style="font-size:clamp(28px,4.6vw,54px);font-weight:700;color:var(--green)">${a}</div><p>${b}</p></div>`).join('')}
  </div>
  <div class="card dark f pop" style="margin-top:1.4em">
    <p class="lead center"><b>The honest answer: <span class="b">A and C.</span></b></p>
    <p class="center" style="margin-top:.6em">One docking run usually takes seconds to minutes on a normal laptop.<br>
    Getting everything ready to run it can take a beginner <span class="b">weeks</span>.</p>
  </div>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">THE <span class="g">TRADITIONAL</span> WAY</h2>
  <div class="grid g2">
    ${['Install tools (Vina, Open Babel, PyMOL), often on Linux','Find and download the protein from the PDB',
       'Clean the protein: remove water, add hydrogens','Prepare the molecule: 3D shape, charges',
       'Draw the search box around the pocket','Run docking from the command line','Read and visualise the results']
      .map((t,k)=>`<div class="card w f"><div class="row"><div class="num">${k+1}</div><p>${t}</p></div></div>`).join('')}
  </div>
  <div class="card dark f pop" style="margin-top:1.2em"><p class="center">For most students: a <span class="b">paid course</span>, or wait until <span class="b">grad school</span>.</p></div>
</div>` },

{ html: `<div class="wrap" style="position:relative">
  <img class="mascot" src="assets/image23.png" style="left:2%;bottom:0;width:min(34vw,400px)">
  <img class="mascot" src="assets/image9.png" style="left:16%;top:4%;width:min(14vw,130px)">
  <h1 class="tl" style="max-width:660px;margin-left:auto;text-align:right">What if you could just <span class="g">describe</span> what you want, in plain English?</h1>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">WHAT IS VECURA</h2>
  <a class="video f" href="https://www.youtube.com/watch?v=7XcgUGhKd-4" target="_blank" rel="noopener">
    <img src="assets/yt1.jpg" alt="Meet Vecura video"><div class="pl"></div></a>
  <p class="small center" style="margin-top:.8em">▶ Tap to watch: Meet Vecura (YouTube)</p>
</div>` },

{ html: `<div class="wrap" style="position:relative">
  <img class="mascot" src="assets/image8.png" style="right:1%;bottom:0;width:min(26vw,300px)">
  <h2 class="t">WHAT YOU CAN DO ON VECURA</h2>
  <div class="card f" style="max-width:860px;margin:0 auto">
    <ul class="lead" style="margin:0;padding-left:1.1em;line-height:1.9">
      <li>Predict protein structures</li><li>Run molecular docking</li><li>Design antibodies</li>
      <li>Optimize molecules</li><li>Build agentic workflows with the built-in AI agent</li><li>Explore 400+ tools and models</li>
    </ul>
    <p class="small" style="margin-top:.9em"><i>For you: <span class="b">Food Tech</span> dock a food compound to a target enzyme · <span class="b">Vet &amp; Animal Science</span> predict a pathogen protein, then find binders</i></p>
  </div>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">SAME TASK, <span class="g">TWO WAYS</span></h2>
  <div class="cmp">
    <div></div><div class="h a">Traditional</div><div class="h b">With Vecura</div>
    ${[['Setup','Install 4–5 tools, often on Linux','Just a browser'],
       ['How you ask','Command line and scripts','Plain English'],
       ['Computer','Your own laptop','Cloud GPUs'],
       ['To start','Courses, tutorials, trial and error','Free plan: 50,000 tokens every 30 days']]
      .map(([k,a,b])=>`<div class="k f">${k}</div><div class="v f">${a}</div><div class="v b f">${b}</div>`).join('')}
  </div>
  <p class="lead center tl f" style="margin-top:1.2em">Still <span class="b">you</span>: you choose the question and you judge the result.</p>
  <p class="small center" style="margin-top:.6em">Verified academics can also get 6,000,000 free tokens for 3 months (vecura.com academic program).</p>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">TRY WITH YOUR RESEARCH QUESTION</h2>
  <div class="card w f" style="max-width:720px;margin:0 auto 1em">
    <p class="small"><i>Example: <span class="b">MOLECULAR DOCKING</span></i></p>
    <p class="lead">Dock HIV-1 1HSG with Indinavir using Autodock Vina</p>
  </div>
  <div class="grid g2">
    <img class="f" src="assets/image11.png" style="width:100%;border-radius:12px;box-shadow:0 14px 34px rgba(7,63,76,.18)">
    <img class="f" src="assets/image12.png" style="width:100%;border-radius:12px;box-shadow:0 14px 34px rgba(7,63,76,.18)">
  </div>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">A QUICK <span class="g">TOUR</span> OF THE PLATFORM</h2>
  <a class="video f" href="https://www.youtube.com/watch?v=-JW132Plryk" target="_blank" rel="noopener">
    <img src="assets/yt2.jpg" alt="Platform walkthrough video"><div class="pl"></div></a>
  <p class="small center" style="margin-top:.8em">▶ Tap to watch: Platform walkthrough (YouTube)</p>
</div>` },

{ html: `<div class="wrap" style="position:relative">
  <img class="mascot" src="assets/image15.png" style="right:0;bottom:2%;width:min(20vw,230px)">
  <h2 class="t">LET'S GET STARTED!</h2>
  <div class="card w f" style="max-width:820px;margin:0 auto">
    <ul class="lead" style="margin:0;padding-left:1.1em;line-height:1.8">
      <li>Sign up to Vecura with your <span class="b">school email</span> (@apps.ipb.ac.id)</li>
      <li>Chat with the AI agent using the suggested prompts</li>
      <li>Explore more tools and workflows, guided by the AI agent</li>
    </ul>
    <p style="margin-top:1em;font-family:ui-monospace,Menlo,monospace;color:var(--bright);font-weight:600;font-size:clamp(15px,2.2vw,24px)">MY REFERRAL CODE: ${REF}</p>
    <p class="small">Bonus: 50,000 extra tokens in your first month</p>
  </div>
  <p class="small center f" style="margin-top:1em">No laptop? No problem. The next steps are all on your phone.</p>
</div>` },

{ type: 'steps' },

{ html: `<div class="wrap">
  <h2 class="t">YOUR <span class="g">FIRST PROMPT</span></h2>
  <div class="grid g3">
    ${[['Food &amp; nutrition','Dock quercetin into human pancreatic alpha-amylase. Explain the result as if I am new to docking.'],
       ['Fisheries &amp; vet','Find a good protein target in Aeromonas hydrophila and dock allicin from garlic into it. Explain each step.'],
       ['Any field','Predict the 3D structure of this protein sequence and show me where a small molecule could bind: [paste sequence]']]
      .map(([h,p])=>`<div class="card w f"><p><b class="g">${h}</b></p><p style="margin-top:.5em"><i>“${p}”</i></p></div>`).join('')}
  </div>
  <div class="card f pop" style="margin-top:1.2em;border-color:var(--bright)">
    <p class="center tl">Tip: after every step, ask the agent <span class="b">“why?”</span>. That is how you actually learn the method.</p></div>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">HOW TO <span class="g">READ</span> YOUR RESULT</h2>
  <div class="grid g2">
    ${[['Look at the score','More negative (e.g. −9 vs −6 kcal/mol) = stronger predicted binding.'],
       ['Compare with a control','Dock a known drug for the same protein. Is your compound close to it?'],
       ['Check the pose','Does it sit inside the pocket, touching the key amino acids?'],
       ['Stay honest','It is a prediction. The next step is a lab test, not a conclusion.']]
      .map(([h,p],k)=>`<div class="card f"><div class="row"><div class="num">${k+1}</div><div><p><b class="tl">${h}</b></p><p class="small" style="color:var(--ink);margin-top:.3em">${p}</p></div></div></div>`).join('')}
  </div>
</div>` },

{ html: `<div class="wrap" style="position:relative">
  <img class="mascot" src="assets/image19.png" style="right:0;bottom:-2%;width:min(18vw,200px)">
  <h2 class="t">KEEP <span class="g">GOING</span></h2>
  <p class="center"><span class="pill f">Free resources from Vecura</span></p>
  <div class="grid g3" style="margin-top:1.2em">
    <a class="card center f" href="https://vecura.com/en/webinars" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">
      <p><b class="tl">Webinars</b></p><p class="small">vecura.com/en/webinars</p></a>
    <a class="card center f" href="https://ai4life.net/?utm_source=discord&utm_medium=social&utm_campaign=campusfriend" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">
      <p><b class="tl">AI4Life Bootcamp</b></p><p class="small">ai4life.net</p></a>
    <div class="card center f"><p><b class="tl">CADD Challenges</b></p><p class="small">#challenges on the Vecura Discord</p></div>
  </div>
  <p class="small center" style="margin-top:1.2em">Use cases and demos: <span class="b">vecura.com/en/use-cases</span></p>
</div>` },

{ html: `<div class="wrap">
  <h2 class="t">THREE THINGS TO <span class="g">REMEMBER</span></h2>
  <div class="grid">
    ${['Medicine is slow mostly because finding good candidates is hard.',
       'Docking narrows millions of molecules down to a few worth testing.',
       'With AI tools you can start today: no code, no install.']
      .map((t,k)=>`<div class="row f" style="align-items:center"><div class="num" style="font-size:clamp(17px,2.6vw,26px)">${k+1}</div><p class="lead">${t}</p></div>`).join('')}
  </div>
</div>` },

{ html: `<div class="wrap center" style="position:relative">
  <img class="mascot" src="assets/image6.png" style="left:50%;transform:translateX(-50%);bottom:-2%;width:min(26vw,280px);opacity:.9">
  <h1 style="font-size:clamp(36px,8vw,86px)">QUESTIONS?</h1>
  <p class="lead f" style="margin-top:.6em">Ask anything, there are no silly questions.</p>
</div>` },

{ html: `<div class="wrap" style="position:relative">
  <img class="mascot" src="assets/image4.png" style="right:8%;top:4%;width:min(26vw,300px)">
  <img class="mascot" src="assets/image6.png" style="right:2%;bottom:4%;width:min(26vw,320px)">
  <h1 class="g" style="font-size:clamp(44px,9vw,110px)">Thank you</h1>
  <p class="lead" style="margin-top:.4em"><i>from Muhammad Dandy Nugraha · Vecura Campus Friend 2026</i></p>
  <p style="margin-top:.8em;font-family:ui-monospace,Menlo,monospace;color:var(--bright);font-weight:600">Referral code: ${REF}</p>
  <p class="small" style="margin-top:.6em">@Vecura · #VecuraCampusFriends · #VecuraAmbassador</p>
</div>` },
];
