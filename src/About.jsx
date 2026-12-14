import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { AppWindow, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Database, Grid2X2, List, Monitor } from 'lucide-react'
import './profile.css'

const folders = [
  {
    name: 'Frontend', icon: Code2,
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
    name: 'Backend', icon: Database,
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
    name: 'AI & Apple', icon: BrainCircuit,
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
  {
    name: 'Daily tools', icon: AppWindow,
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
        href: 'https://github.com/AgniAnt/AgniBot',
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

const stack = [
  { area: 'Web apps', tools: ['TypeScript','React','Node.js','PostgreSQL'], project: 'LearnSlop', href:'https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh' },
  { area: 'Local AI', tools: ['Python','MLX','LM Studio','Ollama'], project: 'Qwen fine-tuning', href:'https://github.com/NachikethReddyY/qwen3-distill' },
  { area: 'Apple apps', tools: ['Swift','SwiftUI','Core ML','Xcode'], project: 'Core ML workshop', href:'https://github.com/NachikethReddyY/CoreML-Workshop' },
]
const toolsByName = new Map(folders.flatMap(folder => folder.items.map(([name, icon]) => [name, icon])))

function toolIcon(icon) {
  return '/icons/' + icon + (icon.startsWith('apps/') ? '-small.webp' : '.svg')
}

export function Background() {
  return <section className="background" aria-labelledby="background-heading">
    <h2 id="background-heading">My background</h2>
    {background.map(group => <section key={group.title} className="history-group">
      <h3>{group.title}</h3>
      <ul>{group.items.map(({title,role,detail,href}) => <li key={title}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          <div><h4>{title}</h4><span>{role}</span></div>
          <p>{detail}</p>
          <ArrowUpRight aria-hidden="true" size={19}/>
        </a>
      </li>)}</ul>
    </section>)}
    <a className="profile-ai" href="https://www.linkedin.com/in/nachikethreddyy/details/certifications/" target="_blank" rel="noopener noreferrer">
      Certifications on LinkedIn <ArrowUpRight aria-hidden="true" />
    </a>
  </section>
}

export function CoreStack() {
  return <section className="core-stack" aria-labelledby="stack-title">
    <h2 id="stack-title">Core stack</h2>
    {stack.map(({area,tools,project,href}) => <div className="stack-row" key={area}>
      <h3>{area}</h3>
      <ul>
        {tools.map(name => <li key={name}>
          <img src={toolIcon(toolsByName.get(name))} alt="" width="26" height="26" loading="lazy" />{name}
        </li>)}
      </ul>
      <a href={href} target="_blank" rel="noopener noreferrer">{project} <ArrowUpRight aria-hidden="true" size={16}/></a>
    </div>)}
    <details className="all-tools">
      <summary>Explore my full toolkit <span aria-hidden="true"/></summary>
      <Toolbox />
    </details>
  </section>
}

function Toolbox() {
  const [folder, setFolder] = useState(folders[0])
  const [list, setList] = useState(false)
  const [selection, setSelection] = useState(null)

  return (
    <section className="toolbox" aria-labelledby="toolbox-title">
      <div className="toolbox-bar">
        <span className="toolbox-lights" aria-hidden="true"><i /><i /><i /></span>
        <h2 id="toolbox-title">My toolkit</h2>
        <div role="group" aria-label="View options">
          <button type="button" aria-pressed={!list} onClick={() => setList(false)} aria-label="Icon view"><Grid2X2 /></button>
          <button type="button" aria-pressed={list} onClick={() => setList(true)} aria-label="List view"><List /></button>
        </div>
      </div>
      <div className="toolbox-body">
        <div className="toolbox-folders" role="group" aria-label="Tool categories">
          {folders.map((item) => (
            <button key={item.name} type="button" aria-pressed={folder === item}
              onClick={() => { setFolder(item); setSelection(null) }}>
              <item.icon aria-hidden="true" />{item.name}
            </button>
          ))}
        </div>
        <ul className={list ? 'toolbox-list' : 'toolbox-grid'} aria-label={folder.name}>
          {folder.items.map((item, index) => {
            const [name, icon, description] = item
            const appIcon = icon.startsWith('apps/')
            return (
              <li key={icon} style={{ '--order': index }}>
                <button type="button" aria-pressed={selection === item}
                  onClick={() => setSelection(selection === item ? null : item)}>
                  <img className={appIcon ? 'tool-app' : 'tool-brand'} alt=""
                    src={toolIcon(icon)} />
                  <span>{name}</span>
                  {list && <small>{description}</small>}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="toolbox-status" role="status">
        {selection ? <span><b>{selection[0]}</b> · {selection[2]}</span> :
          <span>{folder.name} · {folder.items.length} items{!list && ' · Select an icon to see how I use it'}</span>}
      </div>
    </section>
  )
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
