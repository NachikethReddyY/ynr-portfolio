import { useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { AppWindow, ArrowLeft, ArrowRight, BrainCircuit, GitPullRequest, Globe, Search, Terminal, X } from 'lucide-react'
import '../work.css'

const folder = (<svg className="work-folder" viewBox="0 0 20 16" fill="currentColor" aria-hidden="true">
  <path d="M0 1h1V0h7v1h1v1h9v1h1v2H4v1H3v3H2v3H1v3H0zM5 6h15v3h-1v3h-1v3h-1v1H2v-1h1v-3h1V9h1z"/>
</svg>)

const arrow = (<svg className="work-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
  <path d="M5 19 19 5M5 5h14v14"/>
</svg>)

// Small illustrations of each project's main interaction, all on the same canvas.
const agni = (<>
  <defs>
    <g id="sky-cloud">
      <path fill="#aec2ff" d="M0 0v-16h16v-16h24v-16h16v-16h48v16h16v16h24v16h16V0Z"/>
      <path fill="white" d="M0-8v-8h16v-16h24v-16h16v-16h48v16h16v24h-16v8H72v-8H40v8H24v8Z"/>
    </g>
    <path id="sky-star" fill="white" d="M-3-12h6v9h9v6H3v9h-6V3h-9v-6h9Z"/>
  </defs>
  <use href="#sky-cloud" x="-44" y="256"/>
  <use href="#sky-cloud" x="450" y="102"/>
  <use href="#sky-star" x="76" y="40"/>
  <use href="#sky-star" x="531" y="282"/>
  <use href="#sky-star" transform="translate(248 296) scale(.6)"/>
  <path fill="#b7cbff" d="M169 24h6v6h-6zM24 143h6v6h-6zM549 163h7v7h-7zM74 286h5v5h-5z"/>
  <g className="work-foreground work-glass">
    <image href="/projects/agni-home.jpg" x="49" y="68" width="478" height="188"/>
    <image href="/projects/agni-express.jpg" x="328" y="123" width="165" height="171" transform="rotate(6 410 208)"/>
  </g></>)

const signal = [6, 13, 8, 19, 28, 45, 25, 12, 17, 33, 22, 14, 7, 16, 22, 42, 57, 29, 18, 12, 25, 18, 11, 6, 13, 24, 36, 23, 15, 8, 5]
const mac = (<>
  <defs>
    <linearGradient id="bloom" x1="0" x2=".75" y1=".2" y2=".85">
      <stop stopColor="#bda9ff"/><stop offset=".55" stopColor="#ecc6f2"/><stop offset="1" stopColor="#ffe5cd"/>
    </linearGradient>
    <linearGradient id="silk" x2=".38" y2="1">
      <stop stopColor="#f8efff"/><stop offset=".36" stopColor="#d6c3fc"/><stop offset="1" stopColor="#8162ed"/>
    </linearGradient>
    <linearGradient id="glass" x2=".5" y2="1">
      <stop stopColor="#fff" stopOpacity=".88"/><stop offset="1" stopColor="#fff" stopOpacity=".54"/>
    </linearGradient>
  </defs>
  <path fill="url(#bloom)" d="M0 0h576v336H0z"/>
  <path fill="url(#silk)" d="M0 13c144 0 98 228 292 225S463 47 576 95v241H0Z"/>
  <path fill="url(#silk)" d="M0 225c113 132 324 114 416 7s138-88 160-66v170H0Z"/>
  <g className="work-foreground">
    <rect x="109" y="87" width="358" height="165" rx="35" fill="url(#glass)" stroke="white" strokeWidth="1.6" className="work-glass"/>
    <g stroke="#242234" strokeWidth="2.5" fill="none" strokeLinecap="round">
      <rect x="145" y="113" width="11" height="18" rx="5.5"/>
      <path d="M140 126a10.5 10.5 0 0 0 21 0m-10.5 11v5"/>
    </g>
    <text x="174" y="135" fontSize="23" fontWeight="800">Dictation</text>
    <rect x="388" y="112" width="50" height="30" rx="15" fill="#30c46d"/>
    <circle cx="423" cy="127" r="12" fill="#fff"/>
    <rect x="137" y="159" width="302" height="69" rx="34.5" fill="#16151d"/>
    <circle cx="172" cy="193" r="10" fill="#ff575b"/>
    <g transform="translate(204 193)" fill="white">
      {signal.map((height, i) => (
        <rect key={i} className="work-signal" x={i * 5.56} y={-height * .4} width="3.8" height={height * .8} rx="1.9" style={{ animationDelay: `${-i * .13}s` }} />
      ))}
    </g>
    <path d="M403 202v-18m-8 8 8-8 8 8" fill="none" stroke="#aaa9b6" strokeWidth="2.3" strokeLinecap="round"/>
  </g></>)

const learn = (<>
  <defs>
    <pattern id="work-grid" width="25" height="25" patternUnits="userSpaceOnUse">
      <path d="M25 0H0v25" stroke="#4b9263" strokeOpacity=".28" strokeWidth="1.5" fill="none"/>
    </pattern>
  </defs>
  <path d="M0 0h576v336H0Z" fill="url(#work-grid)"/>
  <g className="work-foreground">
    <rect x="88" y="56" width="400" height="224" rx="15" fill="#1c2027" className="work-glass"/>
    <circle cx="112" cy="79" r="5.5" fill="#ff6864"/>
    <circle cx="131" cy="79" r="5.5" fill="#ffd463"/>
    <circle cx="150" cy="79" r="5.5" fill="#52d574"/>
    <text fill="#ecf3fb" x="288" y="85" textAnchor="middle" fontSize="16">functions.ts</text>
    <path d="M88 102h400" stroke="#393d46"/>
    <path d="M88 147h400v32H88z" fill="#303a38"/>
    <path d="M88 147h4v32h-4z" fill="#84dca8"/>
    <g className="work-code" fill="#f5f5fd">
      <text x="111" y="137"><tspan fill="#80858d">1</tspan><tspan x="147" fill="#d3a6fb">function</tspan> <tspan fill="#86c3fc">double</tspan>(n) {'{'}</text>
      <text x="111" y="169"><tspan fill="#80858d">2</tspan><tspan x="171" fill="#d3a6fb">return</tspan> n * <tspan fill="#ffc79a">2</tspan></text>
      <text x="111" y="201"><tspan fill="#80858d">3</tspan><tspan x="147">{'}'}</tspan></text>
    </g>
    <path d="M114 229v23l19-11.5Z" fill="#b2edbf"/>
    <path d="M151 241H460" stroke="#565863" strokeWidth="5" strokeLinecap="round"/>
    <path className="progress" d="M151 241H312" stroke="#a0ecb2" strokeWidth="5" strokeLinecap="round"/>
    <circle className="playhead" cx="312" cy="241" r="6.5" fill="#a0ecb2"/>
  </g></>)

const note = (<>
  <defs>
    <pattern id="work-dots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="10" r="1.35" fill="#b08a36" opacity=".42"/>
    </pattern>
  </defs>
  <path d="M0 0h576v336H0Z" fill="url(#work-dots)"/>
  <g className="work-foreground">
    <g transform="rotate(-4 288 168)">
      <rect x="117" y="52" width="360" height="238" rx="18" fill="#fff8db" transform="rotate(9 290 172)" className="work-glass"/>
      <rect x="108" y="49" width="360" height="238" rx="18" fill="#fff" className="work-glass"/>
      <text x="137" y="105" fontSize="29" fontWeight="800">Weekend trip</text>
      <path d="M412 87h24" stroke="#212124" strokeLinecap="round" strokeWidth="5" strokeDasharray=".25 9"/>
      <text x="137" y="149">Tickets <tspan fill="#666">$32 × 2</tspan></text>
      <text x="137" y="185">Dinner <tspan fill="#666">$18 × 2</tspan></text>
      <path d="M137 208h302" stroke="#dedbd5" strokeWidth="1.5"/>
      <text x="137" y="247" fontWeight="800">Total</text>
      <rect x="347" y="220" width="94" height="35" rx="4" fill="#ffefaa"/>
      <g textAnchor="end" className="work-code totals" fill="#9a5903">
        <text x="433" y="149">$64.00</text><text x="433" y="185">$36.00</text><text x="433" y="245">$100.00</text>
      </g>
    </g>
  </g></>)

const projects = [
  {
    name: 'Agni Bot',
    repo: 'AgniAnt/AgniBot',
    to: '/work/agni-bot',
    description: 'A self-hosted chat app for AI agents. I built streaming replies and shared tasks, and improved how agents recall past chats.',
    art: agni,
    color: '#345cfa',
  },
  {
    name: 'Ultra Mac',
    repo: 'NachikethReddyY/Ultra-Mac',
    description: 'Dictate on your Mac, edit sentences by voice and search the text in screenshots, all from one menu bar app.',
    art: mac,
    color: '#dbc8fc',
  },
  {
    name: 'LearnSlop',
    repo: 'NachikethReddyY/ay2627s2-cicdp-nachiketh',
    description: 'A coding tutor that walks you through JavaScript and TypeScript examples, then gives you fresh code to try on your own.',
    art: learn,
    color: '#c3efcf',
  },
  {
    name: 'Inteli Note',
    repo: 'NachikethReddyY/intelli-note',
    description: 'A notepad that does the math as you type. Add up trip costs, convert currencies or reuse a number from an earlier line.',
    art: note,
    color: '#ffe69f',
  },
]

function FeaturedProjects() {
  return (
    <div className="work-grid">
      {projects.map(({ name, repo, to, color, art, description }) => {
        const content = <>
          <svg className="work-art" viewBox="0 0 576 336" fill="#141418" style={{ background: color }} aria-hidden="true">
            {art}
          </svg>
          <h3>{name} {to ? <span className="case-label">Case study <ArrowRight size={16}/></span> : arrow}</h3>
          <p>{description}</p>
          {!to && <span className="sr-only">View {name} on GitHub</span>}
        </>
        return to ? <Link key={repo} className="work-card" to={to}>{content}</Link>
          : <a key={repo} className="work-card" href={`https://github.com/${repo}`} target="_blank" rel="noopener noreferrer">{content}</a>
      })}
    </div>
  )
}

export function SelectedWork() {
  return (
    <section id="work" className="wrap" aria-labelledby="work-title">
      <h2 id="work-title">{folder} Selected work</h2>
      <Link className="work-all" to="/work">All work {arrow}</Link>
      <FeaturedProjects />
    </section>
  )
}

const categories = {
  AI: BrainCircuit,
  Web: Globe,
  Apps: AppWindow,
  Tools: Terminal,
}

const archive = [
  {
    name: 'aReview', category: 'AI', stack: 'Python',
    description: 'An AI code reviewer that looks for evidence before reporting a bug.',
    repo: 'AgniAnt/aReview',
  },
  {
    name: 'VSMS', category: 'Web', stack: 'React · Express',
    description: 'Registration, queues and station tracking for community vision screenings.',
    repo: 'NachikethReddyY/vsms',
  },
  {
    name: 'AMR Fan App', category: 'Apps', stack: 'Swift',
    description: 'I built the iOS side of a hackathon app for Aston Martin F1 fans.',
    repo: 'NachikethReddyY/AMR-Fan-App',
  },
  {
    name: 'RoadRunners', category: 'Web', stack: 'Next.js · Supabase',
    description: 'A hackathon prototype that maps a career goal to coding lessons.',
    repo: 'NachikethReddyY/roadrunners',
  },
  {
    name: 'Typeflow', category: 'Apps', stack: 'Swift',
    description: 'Mac dictation with a choice of local or cloud speech models.',
    repo: 'NachikethReddyY/voxflow',
  },
  {
    name: 'YNR Stack', category: 'Tools', stack: 'JavaScript',
    description: 'A command-line tool for starting React apps and Python projects.',
    repo: 'NachikethReddyY/ynr-stack',
  },
  {
    name: 'Lumina', category: 'Web', stack: 'React · PostgreSQL',
    description: 'A help desk that uses AI to route tickets and tracks each handoff.',
    repo: 'NachikethReddyY/lumina',
  },
  {
    name: 'Keel', category: 'Tools', stack: 'Go',
    description: 'A terminal task tracker where people and agents share one Markdown file.',
    repo: 'NachikethReddyY/keel',
  },
  {
    name: 'Core ML workshop', category: 'AI', stack: 'Swift · Core ML',
    description: 'A hands-on introduction to running an image classifier on an iPhone.',
    repo: 'NachikethReddyY/CoreML-Workshop',
  },
]

const contributions = [
  {
    name: 'T3 Code', repo: 'pingdotgg/t3code/pull/9648',
    description: 'Added a Pi Agent integration with streaming replies and session resume.',
  },
  {
    name: 'Vorssaint', repo: 'vorssaint/vorssaint-utils/pull/1670',
    description: 'Built a way to hide shared content while keeping the presenter’s screen visible.',
  },
  {
    name: 'Raycast', repo: 'raycast/extensions/pull/31499',
    description: 'Built an extension to search saved developer documentation offline.',
  },
]

function RepositoryRow({ item }) {
  const { name, repo, description, category, stack } = item
  const Icon = categories[category] ?? GitPullRequest
  return (
    <li>
      <a className="work-row" href={`https://github.com/${repo}`} target="_blank" rel="noopener noreferrer">
        <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
        <strong>{name}</strong>
        <span className="work-summary">{description}</span>
        <span className="work-stack">{stack ?? `PR #${repo.split('/').at(-1)}`}</span>
        {arrow}
      </a>
    </li>
  )
}

function ProjectArchive() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const searchInput = useRef(null)

  function clearSearch() {
    setQuery('')
    searchInput.current?.focus()
  }

  const search = query.trim().toLowerCase()
  const results = archive.filter(item =>
    (category === 'All' || category === item.category) &&
    [item.name, item.stack, item.description, item.category].some(value => value.toLowerCase().includes(search))
  )

  return (
    <section id="archive" className="work-section" aria-labelledby="archive-title">
      <h2 id="archive-title">More projects</h2>
      <div className="work-window">
        <div className="work-toolbar">
          <div role="group" aria-label="Filter projects" className="work-filters">
            {['All', ...Object.keys(categories)].map(label => (
              <button
                type="button"
                key={label}
                aria-pressed={category === label}
                onClick={() => setCategory(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="work-search">
            <Search size={16} aria-hidden="true" />
            <input
              ref={searchInput}
              type="text"
              aria-label="Search projects"
              placeholder="Search projects"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={clearSearch}>
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <ul aria-label="Project results">
          {results.map(item => <RepositoryRow key={item.repo} item={item} />)}
        </ul>
        {!results.length && (
          <div className="work-empty">
            <p>No matching projects.</p>
            <button type="button" onClick={() => { setCategory('All'); clearSearch() }}>Clear filters</button>
          </div>
        )}
        <div className="work-count" role="status">{results.length} of {archive.length} projects</div>
      </div>
    </section>
  )
}

export function WorkPage() {
  return (
    <div className="wrap page" id="work-page">
      <header className="page-heading">
        <h1>Work</h1>
        <p>I build interfaces for AI agents, tools for my Mac and apps for the people around me.</p>
      </header>
      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="sr-only">Featured projects</h2>
        <FeaturedProjects />
      </section>
      <ProjectArchive />
      <section className="work-section" aria-labelledby="contributions-title">
        <h2 id="contributions-title">Open source</h2>
        <p>I proposed these changes through pull requests. Each one links to the code and discussion.</p>
        <ul className="work-window">
          {contributions.map(item => <RepositoryRow key={item.repo} item={item} />)}
        </ul>
      </section>
    </div>
  )
}

const changes = [
  {
    title: 'Streaming the first words',
    detail: 'The chat waited 800 ms before showing new text. I removed that delay on the web and Mac. If the agent switches to a tool call mid-sentence, the client clears its unfinished reply so it doesn’t look like a final answer.',
    pr: 40,
  },
  {
    title: 'Giving tasks a home outside chat',
    detail: 'A task can disappear under dozens of messages. I built a shared workspace with Today and calendar views. You can break work into subtasks, set reminders and check the activity history to see what the agent has done.',
    pr: 23,
  },
  {
    title: 'Finding the missing memories',
    detail: 'The app rejected every semantic search result. It checked for a score of 0.15 after combining ranked lists, where even the best result scored about 0.033. I moved the check before the merge and added regression tests. I also fixed a summary bug that discarded the newest messages first.',
    pr: 37,
  },
]

export function AgniBotPage() {
  const repo = 'https://github.com/AgniAnt/AgniBot'
  return <article className="wrap page agni-case">
    <Link className="case-label" to="/work"><ArrowLeft size={17}/> All work</Link>
    <header className="page-heading">
      <h1>Agni Bot</h1>
      <p>Agni Bot is a self-hosted chat app where each AI assistant has its own memory. On our team, I worked on what happens while you wait for an answer and what the assistant remembers when you come back.</p>
      <a className="pill primary" href={repo} target="_blank" rel="noopener noreferrer">View on GitHub {arrow}</a>
    </header>
    <a className="case-screen" href="/projects/agni-home.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/projects/agni-home.jpg" alt="Agni Bot’s chat window with a new assistant introducing itself and sharing a morning brief. Open full size." width="1280" height="504"/>
    </a>
    <dl className="case-meta">
      <div><dt>Project</dt><dd>Team project · 2026</dd></div>
      <div><dt>Clients</dt><dd>React, TypeScript, SwiftUI</dd></div>
      <div><dt>Server</dt><dd>Bun, WebSocket, SQLite</dd></div>
    </dl>
    <section className="case-changes">
      <h2>What I built</h2>
      <div>{changes.map(({title, detail, pr}) =>
        <section key={pr}>
          <h3>{title}</h3>
          <p>{detail}</p>
          <a className="case-label" href={repo + '/pull/' + pr} target="_blank" rel="noopener noreferrer">Pull request #{pr} {arrow}</a>
        </section>)}</div>
    </section>
    <section className="case-brief">
      <div>
        <h2>The Agni Express</h2>
        <p>I also built a demo for a daily briefing. I gave it the layout of a morning newspaper, with a masthead, the local weather and a painting to open the edition. Here, Monet’s sunrise sets the scene for a short story about the origins of Impressionism.</p>
      </div>
      <a href="/projects/agni-express.jpg" target="_blank" rel="noopener noreferrer">
        <img src="/projects/agni-express.jpg" width="1082" height="1118" loading="lazy" alt="The Agni Express morning edition featuring Monet’s Impression, Sunrise. Open full size."/>
      </a>
    </section>
    <Link className="case-label" to="/work"><ArrowLeft size={17}/> All work</Link>
  </article>
}
