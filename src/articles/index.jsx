import lahConcept from './lah-concept.webp'

// Original posts from nachikethreddyy.vercel.app/writing, newest first.
export const articles = [
  {
    slug: "amr-fan-app-turning-sustainability-reporting-into-something-fans-actually-use",
    title: "AMR Fan App: Turning Sustainability Reporting Into Something Fans Actually Use",
    category: "Building",
    publishedAt: "2026-10-11T08:00:00Z",
    readMinutes: 7,
    excerpt: "Aston Martin Aramco publishes serious sustainability work under Make A Mark. Almost no fan reads it. For this hackathon I carried the iOS build of the AMR Fan App and led the presentation.",
    body: (
      <>
        <blockquote>Writing in progress — this article is still being expanded into the full build story.</blockquote>
        <blockquote>TL;DR: Aston Martin Aramco publishes serious sustainability work under Make A Mark. Almost no fan reads it. For this hackathon I carried the mobile build of the AMR Fan App — iOS (Swift, primary) + Android (Kotlin) — where fans compare lower-emission ways to make a trip, prove sustainable actions with a photo verified by Luna + Jev, and turn that into points, driver challenges, and a personal impact report. Model spend: over $10,000 during development, $0.065 for the shipped build's own calls. We shipped because we cut scope twice.</blockquote>
        <p><strong>Role:</strong> iOS Developer, Presentation Lead — Swift iOS app (primary client), travel emissions + Google Maps, AI verification pipeline</p>
        <p><strong>Context:</strong> Aston Martin Aramco F1 hackathon, Make A Mark challenge</p>
        <p><strong>Team:</strong> Cognizant mentors Joseph P K and Aleisya Fuad; Anirudh Kumar (cloud, Android); Dylan Tsai; Kaung Nyi (Darius) Hein; Briana Kong; Sachita Thasil</p>
        <p><strong>Stack:</strong> Swift (iOS main), Kotlin (Android), Supabase / PostgreSQL, Azure auth, Google Maps API, Luna + Jev, SHA-256</p>
        <p><strong>Outcome:</strong> Working prototype presented to evaluators</p>
        <h2>What I personally owned</h2>
        <ul>
          <li>Native mobile implementation (Swift main, Kotlin for Android) — navigation, camera flow, driver theming, points UI, impact report</li>
          <li>Travel emissions logic + Google Maps routing integration</li>
          <li>AI verification pipeline: image → SHA-256 duplicate check → Luna + Jev judge prompt → verdict + points</li>
          <li>Prompt rewrites when the first version judged too harshly</li>
          <li>Scope cuts that saved the demo: killing ESG auto-ingestion, admin dashboard, hotel marketplace</li>
        </ul>
        <h2>1. The brief was two jobs pulling opposite ways</h2>
        <p>Aston Martin Aramco does real sustainability work under Make A Mark — Environment, Belong, Community. But it's a 90-page report. Dense. Written for accountability, not for fans.</p>
        <p>We had two jobs:</p>
        <ol>
          <li>Convey that ESG information to fans in a way they get.</li>
          <li>Attract and engage F1 fans who didn't open the app for sustainability in the first place.</li>
        </ol>
        <p>That's the tension behind every decision. Push engagement too hard — points, streaks, rewards — and you lose credibility. Push credibility too hard — PDF charts — and nobody opens it twice.</p>
        <p>My take never changed: don't build a sustainability app with F1 stickers on it. Build a fan app where sustainable behaviour happens to earn you something.</p>
        <h2>2. What we shipped: Plan → Prove → Earn → See</h2>
        <p>We called it AMR Fan App. All-in-one fan hub. Simple loop:</p>
        <ol>
          <li><strong>Plan:</strong> pick where you're going and how you get there — public transport, cycle, walk, car — see estimated emissions side-by-side.</li>
          <li><strong>Prove:</strong> snap a photo of the action. Backend verifies it.</li>
          <li><strong>Earn:</strong> verified actions earn points. Spend points to ask drivers questions/dares, vote, unlock perks.</li>
          <li><strong>See:</strong> impact report compares your savings to something you actually understand — a real circuit.</li>
        </ol>
        <p>I built it modular on purpose. Each feature is self-contained on a shared backend. That meant we could kill a whole module without breaking the rest. We needed that.</p>
        <h2>3. Constraints that decided more than ideas did</h2>
        <p><strong>Time:</strong> Hackathon + ~2 weeks after first on-stage. After that first stage we were spread way too thin. Our Cognizant mentors Joseph P K and Aleisya Fuad carried the team and told us straight. That's when we refocused on environment-only and mobility-only for the POC.</p>
        <p><strong>Budget:</strong> Students. ~$10 total for AI/API. That ruled out training anything, ruled out big-model-on-every-call. We used existing APIs only — Luna + Jev as judges — and tuned calls to fit the budget.</p>
        <p><strong>Background:</strong> My thing was web dev. I'm president of Apple Developer Society at Singapore Poly, but I'd never shipped native mobile + backend security + AI pipeline from scratch. I'd been using AI-assisted coding for 6-7 months, so I used it to move fast. Not vibe-coding — I read, ran, and tested everything.</p>
        <p><strong>No licensed assets:</strong> No proper F1 image kit. All driver imagery public-source. Shaped the theming approach.</p>
        <h2>4. Architecture — boring on purpose</h2>
        <pre><code>{"Mobile clients (Swift iOS main, Kotlin Android)\n  ├─ Maps / routing ───────> Google Maps API\n  ├─ Auth ─────────────────> Azure auth\n  ├─ App data (REST) ──────> Supabase ──> PostgreSQL\n  └─ Image submission ─────> Backend (private server for demo, Azure-ready)\n                               ├─ SHA-256 hash → duplicate check in DB\n                               └─ Luna + Jev → verdict + reasoning → points"}</code></pre>
        <p>Supabase + Postgres holds users, points, challenges, votes, submission hashes. Fast to iterate, relational where we needed it. Azure handles auth so credentials never lived in our code — mattered a lot since securing a backend was new to me.</p>
        <p>Backend ran on a private server for the demo but structured Azure-ready. Full deploy is config, not rewrite.</p>
        <p>Honest gap: Maps, auth, and model APIs can fail. Prototype has no real fallbacks or caching. Production would need them.</p>
        <h2>5. Outcome + learnings</h2>
        <p>Shipped: route planning + AI-verified camera + points + driver theming + impact report, presented to evaluators. ~$10 spend.</p>
        <p>What stuck with me:</p>
        <ol>
          <li><strong>Scope is engineering.</strong> Cut list shipped the demo.</li>
          <li><strong>Design the weak point first.</strong> Verification/anti-cheat deserved time before UI polish.</li>
          <li><strong>Say what's estimated.</strong> Credibility <em>is</em> the product here.</li>
          <li><strong>Stretch was worth it.</strong> Web → native + backend security + AI pipelines taught me more than tutorials.</li>
        </ol>
        <p><a href="https://youtu.be/Fn2FTYSmvbQ">Watch the demo</a></p>
        <p><a href="https://github.com/NachikethReddyY/AMR-Fan-App">GitHub repository</a></p>
      </>
    ),
  },
  {
    slug: "fleet-a-working-system",
    title: "Fleet: giving my agents a way to work",
    category: "AI workflows",
    publishedAt: "2026-09-17T08:00:00Z",
    readMinutes: 4,
    excerpt: "The part I keep improving isn’t the prompt. It’s how research, implementation, and review fit together.",
    body: (
      <>
        <p>I use AI every day to build software. That makes the way I work with it part of the engineering problem. A good answer in one conversation is useful. A way to carry decisions and lessons between projects is more useful.</p>
        <p>Fleet is my shared home for agent instructions, skills, and repeatable workflows. It is not a new model. It is the working system around the models I already use.</p>
        <h2>Start with an outcome</h2>
        <p>Before an agent writes code, I want a concrete description of the result: what should change, what must keep working, and how we will know the work is finished. That gives research and implementation the same target.</p>
        <p>For a UI change, a successful build is only part of that answer. I need to open the page, use the interaction, and check what happens at the sizes people will actually use. For a backend change, the evidence should exercise the data flow or state transition that matters.</p>
        <h2>Give each agent a boundary</h2>
        <p>I use agents for research, code, reviews, and focused checks. More agents are useful when the jobs are independent: one can inspect a source while another checks a specific behavior. Sending several agents to solve the same vague problem usually creates more reconciliation work for me.</p>
        <p>The boundary matters as much as the task. I specify the source scope, the files an agent owns, the deliverable, and when it should stop. The coordinating agent still has to validate the result. A subagent saying “done” does not settle whether the whole change works.</p>
        <h2>Keep decisions with the builder</h2>
        <p>I stay responsible for the product idea, the feel of the interface, and whether the result is useful. I often start with an outcome, react to something real, and then add constraints. The workflow needs to carry those corrections forward instead of repeating an earlier mistake.</p>
        <p>This also changes how I read generated code. I need to understand the important decisions: where state lives, what an API promises, which failure cases matter, and what a test actually proves. Delegating the typing does not delegate that responsibility.</p>
        <h2>Make lessons reusable</h2>
        <p>Some corrections belong to a single change. Others belong in project guidance or in a reusable skill. Fleet gives those instructions an authoritative home so I can improve the working system without maintaining conflicting copies.</p>
        <p>I’m still iterating on the balance. Too little structure means repeated mistakes; too much makes a small change feel like an administration task. My preference is the smallest process that helps me build and verify the next useful thing.</p>
        <h2>What I’m exploring next</h2>
        <p>The local-model work in LAH raises a related set of questions: what context does an agent need, how should tools expose their results, and where should memory help? Fleet is where I work on the human–agent workflow. LAH is where my friends and I explore parts of the runtime. They inform each other, but they solve different problems.</p>
      </>
    ),
  },
  {
    slug: "planning-software-before-writing-it",
    title: "The Most Useful Thing I Built for VSMS Wasn’t Code",
    category: "Building",
    publishedAt: "2026-09-17T08:00:00Z",
    readMinutes: 3,
    excerpt: "Before our team touched the main build, I turned scattered requirements into one document we could actually work from.",
    body: (
      <>
        <p>VSMS looked like a normal full-stack school project at first: frontend, backend, database, roles. Then I started reading the requirements properly. The hard part was not choosing a framework. The event process lived across several documents and conversations, and each person had a slightly different picture of how it should work.</p>
        <h2>My first deliverable was an HTML document</h2>
        <p>Nobody asked me to make it. I collected the requirements, grouped the user stories, listed the roles, and wrote down the questions we still needed to ask the client. That document became more useful than another early dashboard mock-up because the team could finally point at the same version of the process.</p>
        <h2>I had to map five different staff views</h2>
        <p>The system has administrators, registration staff, queue staff, screening-station staff, and reviewers. They all work at the same event, but they do not need the same screen. Mapping who hands a participant to whom exposed decisions that a generic role-based dashboard would have hidden.</p>
        <h2>I wrote down what we still did not know</h2>
        <p>What happens if the connection drops between stations? Can consent be corrected later? Who moves someone back in the queue? I could have guessed and drawn a polished screen around the guess. Instead, I kept a visible list of client questions. It made the uncertainty look less impressive, but it stopped us from treating assumptions as requirements.</p>
        <h2>The event changed the design</h2>
        <p>Staff will use the app on tablets while people are waiting and moving between stations. That is why the controls are large, the status colours are calm, and each role sees only what it needs. The design came from the room the software will be used in, not from a dashboard trend.</p>
        <h2>What I would repeat</h2>
        <p>On my next client project, I would do the same thing earlier: make one shared description of the process, mark every unanswered question, and only then decide what the first screen should be. The document was not a delay before development. It was the first useful part of the development.</p>
      </>
    ),
  },
  {
    slug: "ai-without-giving-up-code-ownership",
    title: "I Use AI Every Day. I Still Own the Code.",
    category: "AI workflows",
    publishedAt: "2026-09-17T08:00:00Z",
    readMinutes: 3,
    excerpt: "I am not interested in pretending I code without AI. I am interested in knowing when its answer is wrong.",
    body: (
      <>
        <p>I use AI a lot. I use it when I am learning a library, comparing approaches, tracing a bug, or trying to get a rough version working. Pretending otherwise would be dishonest. The important question for me is not whether AI touched the code. It is whether I can explain the code after it did.</p>
        <h2>My rule is simple</h2>
        <p>If an AI gives me code that I cannot debug when it breaks, I do not own it yet. I read the dependency documentation, follow the state changes, run the code, and check the failure cases. Sometimes the suggestion survives. Sometimes the best result is deleting it and writing the smaller version myself.</p>
        <h2>LAH made this impossible to fake</h2>
        <p>In LAH, a clean answer is not enough. A streamed response can arrive in the wrong order. A tool call can fail halfway through. Context can be compacted and remove something the model still needs. Working on the harness forced me to follow the full path instead of accepting a function because it compiled.</p>
        <h2>AI did not make the stack decision for us</h2>
        <p>LAH started in Go and later moved to TypeScript. AI helped us compare options and prototype parts of both versions, but the decision came from the team: TypeScript gave us a better ecosystem for the terminal interface, schemas, and integrations we were building. The fastest-looking language on paper was not the fastest way for us to ship and maintain the project.</p>
        <h2>Where I draw the line</h2>
        <p>I use the first draft only after I can explain the important parts, test the paths that can fail, and maintain it after the demo.</p>
      </>
    ),
  },
  {
    slug: "native-terminal-selection",
    title: "Terminal Text Selection Looked Easy Until I Built It",
    category: "Notes",
    publishedAt: "2026-09-17T08:00:00Z",
    readMinutes: 3,
    excerpt: "The task sounded tiny: highlight text and copy it. Then I found two selection systems that looked identical and behaved completely differently.",
    body: (
      <>
        <p>One LAH issue sounded almost embarrassing to spend time on: text selection. A user should drag across text, copy it, and move on. The terminal already highlights text, so I assumed the application could read that selection. It could not.</p>
        <h2>The highlight belonged to the terminal, not LAH</h2>
        <p>When the host terminal highlights rendered cells, it does not send LAH a neat string containing the selected text. From the application’s point of view, nothing was selected. The terminal drew the highlight outside the state that OpenTUI and my code controlled.</p>
        <h2>OpenTUI selection is a different feature</h2>
        <p>OpenTUI can manage a selection inside the app, but then the app has to own the range, the interaction, and the copy command. Visually, it can look almost the same as native terminal selection. Architecturally, it is the opposite: one is host state and the other is application state.</p>
        <h2>The clipboard is a fallback, not a hidden API</h2>
        <p>After the user copies native terminal text, LAH can read the clipboard if the platform allows it. That still does not tell the app what is currently highlighted. Treating the clipboard as though it were live selection state would make the behaviour unreliable and different across terminals.</p>
        <h2>What I changed</h2>
        <p>I stopped looking for one event handler that would magically connect both layers. The honest options were an explicit OpenTUI-managed selection flow or clear clipboard behaviour after a native copy. The bug reminded me that before fixing an interaction, I need to ask who actually owns it.</p>
      </>
    ),
  },
  {
    slug: "currently-building-lah",
    title: "I Built an AI Agent Harness to See What Happens Under the Prompt",
    category: "Building",
    publishedAt: "2026-09-17T08:00:00Z",
    readMinutes: 3,
    excerpt: "I was using coding agents without really knowing what happened after I pressed Enter, so two friends and I started building the missing pieces ourselves.",
    body: (
      <>
        <p>I knew how to use coding agents, but not how they parsed responses, called tools, or decided what stayed in context. LAH started because I wanted to build those steps myself.</p>
        <h2>It is a team project, and it is still unfinished</h2>
        <p>Two friends and I are building LAH together. The repository is private while we are still changing the architecture. It is not production-ready and it is not trying to replace the major coding agents. Right now, we are using it to test streaming, tools, memory, and terminal behaviour.</p>
        <h2>Small local models make every wasted token obvious</h2>
        <p>On consumer hardware, I cannot pretend the context window is unlimited. If LAH sends too much, the model slows down or loses focus. If it removes the wrong detail, the plan falls apart. That turned context management from an abstract AI topic into a real product constraint.</p>
        <h2>Streaming is not just printing text slowly</h2>
        <p>A model response arrives as events that need to be parsed, displayed, and connected to tool calls. Thinking output, normal text, tool arguments, failures, and completion signals do not all behave the same way. Building the parser made me understand why an agent can feel broken even when the model itself is responding correctly.</p>
        <h2>The tool loop is where the agent becomes real</h2>
        <p>We built the first tools separately so we could see the whole loop. The model needs a clear tool description, the harness needs to validate the request, the terminal needs to show what happened, and the next model turn needs the result without filling the context with noise.</p>
        <h2>Why we moved from Go to TypeScript</h2>
        <p>The first version explored Go. We moved back to TypeScript because the ecosystem matched the TUI, validation, and provider work we were doing, and because all three of us could change and debug it faster. For this team and project, TypeScript was the more practical choice.</p>
        <h2>What I am working on next</h2>
        <p>Next I am working on better write tools, clearer streaming feedback, file indexing, more reliable memory, and tests across local model providers.</p>
      </>
    ),
  },
  {
    slug: "lah01",
    title: "Currently Building: LAH",
    category: "Building",
    publishedAt: "2026-07-04T09:00:00.000Z",
    readMinutes: 4,
    excerpt: "Why local AI coding agents struggle on consumer hardware, and why we are building a context-efficient harness for smaller models.",
    body: (
      <>
        <p>Local AI setups have a problem.</p>
        <p>Well, at least the smaller ones do.</p>
        <p>We cannot give them the context window they actually need.</p>
        <p>On consumer hardware, you realistically get anywhere from 8GB to 32GB of RAM to work with, not counting the maxed-out machines with 48GB to 128GB. <mark>I am using an M4 MacBook Air with 32GB of unified memory and 512GB of storage.</mark> With MLX, I can comfortably run models like Gemma 4 E4B, Qwen 3.6 9B, and even push into one of my favourite local coding models, Qwen 3.6 35B A3B.</p>
        <p>That sounds powerful, and it is. But it is not the same as having a giant cloud model with a massive context window and infrastructure doing the heavy lifting behind the scenes.</p>
        <p>If you are on Windows or Linux, you generally need much beefier GPU setups to get similar performance. If you are on a student budget, the gap becomes very real very quickly.</p>
        <h2>The advice everyone gives</h2>
        <p>People often say the same thing: plug your local model into OpenCode and start coding with it.</p>
        <p>So I took that advice.</p>
        <p>Guess what happened?</p>
        <p>Constant context compaction.</p>
        <p>The model thinks for two minutes, then boom: compaction. It thinks again, then compaction again. Sometimes after running it for 30 minutes, it still does not output anything useful. The model forgets things. Planning falls apart. Reasoning becomes inconsistent, even when you give it good skills, instructions, and project context.</p>
        <p><strong>The problem is not that local models are useless.</strong> They are not. If you have the hardware, they are actually pretty capable.</p>
        <p>The problem is that local agents need a different kind of harness.</p>
        <h2>Why I care about this</h2>
        <p>I do not want to keep paying for cloud models forever, especially as a student.</p>
        <p>Sure, I have access to them right now. But for how long?</p>
        <p>AI is getting more expensive, and I think a lot of us are starting to feel that. We are all vibe coding, prototyping ideas, trying random product concepts, and sometimes just trying to get something out of our heads quickly. Learning to code properly still matters. I care about that a lot. But sometimes you want to test an idea without worrying about burning through credits.</p>
        <img src={lahConcept} width="1400" height="813" alt="LAH product brief and interface concept" loading="lazy" />
        <p>The image above is from something I wanted to build: an HTML product brief created with GPT-5.5 on low reasoning using a design-ui skill I made. If the screenshot is not clear, there is a better look here: <a href="https://lnkd.in/gzGtpEs5">LAH concept preview</a>.</p>
        <p>For that kind of fast prototyping, I do not think people want to waste expensive credits every time.</p>
        <h2>What we are building</h2>
        <p>So my friends <a href="https://www.linkedin.com/in/cj-tee/">Cheng Jun Tee</a>, <a href="https://www.linkedin.com/in/chong-hao-ooi/">Chong Hao Ooi</a>, and I decided to build something.</p>
        <p>We are working on LAH, a context-efficient AI harness for local and smaller-model agent workflows.</p>
        <p>The goal is to give AI agents:</p>
        <ul>
          <li>A knowledge base</li>
          <li>Efficient context management</li>
          <li>Better planning</li>
          <li>Better prototyping</li>
          <li>Built-in design tools</li>
          <li>The ability to create custom extensions</li>
        </ul>
        <p>The whole USP is simple: better context management.</p>
        <p>Instead of expecting the model to hold everything in its context window, we want the harness to manage what matters outside the model. Project knowledge should be durable. Plans should be explicit. Transcripts should be compact and exportable. Prompts should stay visible. Tool state should not disappear just because the model had to compress the conversation again.</p>
        <h2>Why Go?</h2>
        <p>We are learning Go to build it.</p>
        <p>Why Go?</p>
        <p>Honestly, it was one of those decisions where we thought, "It seems cool. Let's learn it."</p>
        <p>Could we build the same thing in TypeScript? Probably. We might even move over eventually, especially since TypeScript itself is moving parts of its toolchain to Go. TypeScript would also make it easier for people to write custom instructions and extensions without needing to learn Go.</p>
        <p>But for now, Go gives us a reason to slow down, understand the system properly, and build the boring pieces ourselves.</p>
        <h2>The hard part</h2>
        <p>One thing makes this project harder: we cannot really vibe code it.</p>
        <p>We have to write the code by hand.</p>
        <p>That does not mean we cannot use AI. We can use AI to teach us concepts, explain Go patterns, critique design decisions, and help us understand what we are building. But the actual implementation needs to be ours, because the point is not just to ship a wrapper. The point is to learn how agent systems work when the context window is not infinite and the budget is not unlimited.</p>
        <p>Can we actually pull this off?</p>
        <p>Well.</p>
        <p>We are about to find out over the coming months.</p>
      </>
    ),
  },
]
