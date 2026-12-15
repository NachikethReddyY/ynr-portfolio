import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Grid2X2, List, Monitor, Search, X } from 'lucide-react'
import './profile.css'

const folders = [
  {
    name: 'Daily tools',
    items: [
      ['VS Code', 'apps/vscode', 'Editing code across web and Python projects.'],
      ['Ghostty', 'apps/ghostty', 'Running commands in a native terminal.'],
      ['T3 Code', 'apps/t3-code', 'Working with coding agents across projects.'],
      ['Codex', 'apps/codex', 'Implementing changes and reviewing code.'],
      ['Xcode', 'apps/xcode', 'Building and debugging native apps.'],
      ['LM Studio', 'apps/lmstudio', 'Trying different language models on my Mac.'],
      ['OrbStack', 'apps/orbstack', 'Running Linux containers on macOS.'],
      ['Git', 'git', 'Tracking changes and collaborating on branches.'],
    ],
  },
  {
    name: 'Frontend',
    items: [
      ['TypeScript', 'typescript', 'Sharing types between a web app and its API.'],
      ['React', 'react', 'Building interfaces, including this portfolio.'],
      ['TanStack', 'tanstack', 'Routing between pages on this site.'],
      ['Tailwind CSS', 'tailwindcss', 'Styling responsive layouts.'],
      ['Vite', 'vite', 'Running the development server and bundling this site.'],
      ['Next.js', 'nextdotjs', 'Rendering React pages on the server.'],
      ['JavaScript', 'javascript', 'Making web pages respond to keyboard and pointer input.'],
      ['Expo', 'expo', 'Prototyping mobile apps with React Native.'],
    ],
  },
  {
    name: 'Backend',
    items: [
      ['Node.js', 'nodedotjs', 'Running JavaScript on the server.'],
      ['Express', 'express', 'Building HTTP APIs.'],
      ['PostgreSQL', 'postgresql', 'Storing application data in relational tables.'],
      ['Drizzle', 'drizzle', 'Writing SQL queries in TypeScript.'],
      ['Prisma', 'prisma', 'Managing database schemas and migrations.'],
      ['Supabase', 'supabase', 'Setting up hosted Postgres and authentication.'],
      ['MySQL', 'mysql', 'Querying relational data.'],
      ['Docker', 'docker', 'Running services in containers.'],
    ],
  },
  {
    name: 'AI & Apple',
    items: [
      ['Python', 'python', 'Preparing training data and running model experiments.'],
      ['MLX', 'apps/mlx', 'Fine-tuning language models on Apple silicon.'],
      ['Ollama', 'ollama', 'Running models locally from the terminal.'],
      ['Core ML', 'apps/coreml', 'Teaching image classification in a student workshop.'],
      ['Swift', 'swift', 'Building native apps for macOS and iOS.'],
      ['SwiftUI', 'apps/swiftui', 'Designing interfaces for Apple devices.'],
      ['Foundation Models', 'apps/foundationmodels', 'Exploring on-device text generation.'],
      ['Claude Code', 'claudecode', 'Working with a coding agent in the terminal.'],
    ],
  },
]

const background = [
  {
    title: 'Experience',
    items: [
      {
        title: 'Apple Developer Society', role: 'President',
        detail: 'I organise hands-on workshops at Singapore Polytechnic and teach students to build apps in Swift and SwiftUI.',
        href: 'https://github.com/NachikethReddyY/CoreML-Workshop',
      },
      {
        title: 'Agni Bot', role: 'Team project',
        detail: 'I built streaming replies and shared tasks for a self-hosted AI chat app, then worked on how agents recall past conversations.',
        to: '/work/agni-bot',
      },
      {
        title: 'Ultra Mac', role: 'Personal project',
        detail: 'I built a Mac menu bar app for dictation, voice editing and searching text in screenshots.',
        href: 'https://github.com/NachikethReddyY/Ultra-Mac',
      },
      {
        title: 'aReview', role: 'GitHub contribution',
        detail: 'I built a code review pipeline that checks for evidence before flagging a bug.',
        href: 'https://github.com/AgniAnt/aReview/pull/1',
      },
    ],
  },
  {
    title: 'Education',
    items: [
      {
        title: 'Singapore Polytechnic', role: 'Year 2',
        detail: 'Diploma in Information Technology, specialising in cloud computing and cybersecurity.',
        href: 'https://www.sp.edu.sg/',
      },
    ],
  },
  {
    title: 'Hackathons',
    items: [
      {
        title: 'Autodesk Singapore Hackathon', role: '2026',
        detail: 'My team, The Partner Agents, built alongside Autodesk engineers and won the People’s Choice Award.',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7445478517342937088/',
      },
      {
        title: 'Aston Martin F1 · Make A Mark', role: '2026',
        detail: 'I led the presentation and built the iOS experience for a fan app that rewards lower-emission travel to races.',
        href: 'https://github.com/NachikethReddyY/AMR-Fan-App',
      },
    ],
  },
]

const tools = folders.flatMap(folder => folder.items.map(([name, icon, description]) => ({
  name, description, category:folder.name,
  src:'/icons/' + icon + (icon.startsWith('apps/') ? '-small.webp' : '.svg'),
})))

export function Background() {
  const [active, setActive] = useState(0)
  const tabs = useRef(null)
  function changeTab(event) {
    const last = background.length - 1
    const next = {
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowRight: active === last ? 0 : active + 1,
      Home: 0, End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabs.current.children[next].focus()
  }
  return <section className="background" aria-labelledby="background-heading">
    <div className="history-heading">
      <h2 id="background-heading">My background</h2>
      <div className="history-tabs" role="tablist" aria-labelledby="background-heading" ref={tabs} onKeyDown={changeTab}>
        {background.map(({title},i) =>
          <button key={title} role="tab" type="button" id={'tab-'+i} aria-controls={'panel-'+i}
            aria-selected={active===i} tabIndex={active===i ? 0 : -1} onClick={()=>setActive(i)}>
            {title}
          </button>)}
      </div>
    </div>
    {background.map(({title,items},i) =>
      <div className="history-group" key={title} role="tabpanel" id={'panel-'+i} aria-labelledby={'tab-'+i} hidden={i!==active}>
        <ul>{items.map(({title,role,detail,href,to}) => {
          const content = <>
            <span>{role}</span>
            <div><h3>{title}</h3><p>{detail}</p></div>
            {to ? <ArrowRight size={19}/> : <ArrowUpRight size={19}/>}
          </>
          return <li key={title}>{to ? <Link to={to}>{content}</Link>
            : <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>}</li>
        })}</ul>
        {title==='Education' &&
          <a className="profile-ai" href="https://www.linkedin.com/in/nachikethreddyy/details/certifications/" target="_blank" rel="noopener noreferrer">
            Certifications on LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>}
      </div>)}
  </section>
}

export function CoreStack() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState(null)
  const [list, setList] = useState(false)
  const input = useRef(null)
  const results = useRef(null)
  const status = useRef(null)
  useEffect(() => {
    if (selection && !list) status.current.scrollIntoView({block:'nearest'})
  }, [selection, list])
  const term = query.toLowerCase().trim()
  const matches = tools.filter(tool =>
    (category === 'All' || tool.category === category) &&
    [tool.name, tool.category, tool.description].some(text => text.toLowerCase().includes(term))
  )

  function filter(value, group) {
    setQuery(value)
    setCategory(group)
    setSelection(null)
    results.current.scrollTop = 0
  }
  function clear(group = category) {
    filter('', group)
    input.current.focus()
  }

  return <section className="core-stack" aria-labelledby="stack-title">
    <h2 id="stack-title">Core stack</h2>
    <div className="stack-launcher">
      <div className="stack-search">
        <Search aria-hidden="true" size={23}/>
        <input type="search" aria-label="Search stack" placeholder="Stack" ref={input} value={query}
          onChange={e=>filter(e.target.value,category)}
          onKeyDown={e=>{
            if (e.key==='Escape') { e.preventDefault(); clear() }
            if (e.key==='Enter' && matches.length) results.current.querySelector('button')?.focus()
          }}/>
        {query && <button type="button" onClick={()=>clear()} aria-label="Clear search"><X size={18}/></button>}
        <button type="button" aria-label={list ? 'Show grid' : 'Show list'} title={list ? 'Show grid' : 'Show list'}
          onClick={()=>{setList(!list); results.current.scrollTop=0}}>
          {list ? <Grid2X2 size={20}/> : <List size={21}/>}
        </button>
      </div>
      <div className="toolbox">
        <div className="toolbox-folders" role="group" aria-label="Stack categories">
          {['All', ...folders.map(folder=>folder.name)].map(name =>
            <button key={name} type="button" aria-pressed={category===name} onClick={()=>filter(query,name)}>{name}</button>)}
        </div>
        <div className="toolbox-body" ref={results}>
          {matches.length ? <ul className={list ? 'toolbox-list' : 'toolbox-grid'} aria-label="Stack results">
            {matches.map((item,i) =>
              <li key={item.name} style={{'--order':Math.min(i,7)}}>
                <button type="button" aria-pressed={selection===item} onClick={()=>setSelection(selection===item ? null : item)}>
                  <img alt="" className={item.src.endsWith('.webp') ? 'tool-app' : 'tool-brand'} src={item.src} loading="lazy"/>
                  <span>{item.name}</span>
                  {list && <small>{item.description}</small>}
                </button>
              </li>)}
          </ul> : <div className="toolbox-empty">No tools found. <button type="button" onClick={()=>clear('All')}>Show all tools</button></div>}
        </div>
        <div className="toolbox-status" ref={status} role="status">
          {selection ? <span><b>{selection.name}</b> · {selection.description}</span> :
            <span>{matches.length} {matches.length===1 ? 'tool' : 'tools'}{matches.length>0 && !list && ' · Select a tool to see how I use it'}</span>}
        </div>
      </div>
    </div>
  </section>
}

export function AboutPage() {
  return (
    <div className="wrap page">
      <div className="page-heading">
        <h1>About me</h1>
        <p>I’m Nachiketh, a frontend developer and IT student in Singapore. I started with web apps. These days I’m building small tools for my Mac and learning how to run AI models on it.</p>
      </div>
      <Background />
      <CoreStack />
      <Link to="/ai" className="profile-ai"><Monitor aria-hidden="true" />My experiments with local AI <ArrowRight aria-hidden="true" /></Link>
      <section className="profile-offline">
        <h2>Off the clock</h2>
        <p>I run, play badminton and cheer for Mercedes on Formula 1 weekends.</p>
      </section>
    </div>
  )
}
