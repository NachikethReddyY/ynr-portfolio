import { createContext, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { ArrowUpRight, BookOpen, Check, Cpu, CornerDownLeft, Folder, House, Mail, Menu, Moon, Search, Sun, UserRound, X } from 'lucide-react'
import { Player } from './Player'
import { articles } from './Writing'
import { profiles } from './profiles'
import './navigation.css'

const pages = [
  {label:'Home', to:'/', icon:House},
  {label:'Work', to:'/work', icon:Folder, terms:'projects archive open source contributions'},
  {label:'About', to:'/about', icon:UserRound, terms:'skills apps stack education events certificates certifications hackathons'},
  {label:'AI lab', to:'/ai', icon:Cpu, terms:'workflows agents models'},
  {label:'Writing', to:'/writing', icon:BookOpen},
]
const exploration = [...pages, { label:'Read an article', to:'/writing/$slug' }]
const shortcuts = [
  ...pages,
  {label:'Agni Bot case study', to:'/work/agni-bot', icon:Folder, terms:'project AI chat streaming tasks memory'},
  ...profiles.map(({name, href}) => ({label: name, href, terms: name === 'Email' ? 'contact' : '', icon: name === 'Email' ? Mail : ArrowUpRight})),
  ...articles.map(({slug,title}) => ({label:title, icon:BookOpen, to:'/writing/$slug', params:{slug}})),
]

function Index({close, visited}) {
  const dialog = useRef(null)
  const list = useRef(null)
  const [query,setQuery] = useState('')
  const [selection,setSelection] = useState(0)
  const results = shortcuts.filter(item => (item.label + ' ' + (item.terms || '')).toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(() => {
    const modal = dialog.current
    modal.showModal()
    document.body.style.overflow = 'hidden'
    return () => { modal.close(); document.body.style.overflow = '' }
  }, [])
  function keys(event) {
    if (!results.length) return
    if (event.key === 'Enter') {
      event.preventDefault()
      list.current.children[selection].click()
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const index = (selection + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
      setSelection(index)
      list.current.children[index].scrollIntoView({block:'nearest'})
    }
  }
  return <dialog className="spotlight" aria-label="Portfolio index" ref={dialog} onCancel={close} onClick={e => { if (e.target === dialog.current) close() }}>
    <div>
      <div className="spot-query"><Search/>
        <input aria-label="Search portfolio" placeholder="Search pages, writing, links…" value={query} onChange={e => { setQuery(e.target.value); setSelection(0); list.current.scrollTop = 0 }} onKeyDown={keys}/>
        <button aria-label="Close index" onClick={close}><X size={20}/></button>
      </div>
      <div className="spot-list" ref={list}>
        {results.map(({label,to,href,icon:Icon,params},i) => {
          const content = <><Icon size={18}/><span>{label}</span>{visited.includes(to) && <Check size={16}/>}<CornerDownLeft size={15}/></>
          const props = {className: i === selection ? 'chosen' : '', onMouseMove: () => setSelection(i), onClick:close}
          return href ? <a key={label} {...props} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{content}</a>
            : <Link key={label} {...props} to={to} params={params}>{content}</Link>
        })}
        {!results.length && <p>No matches. Try “work” or “AI”.</p>}
      </div>
      <div className="spot-progress">
        {exploration.map(page => <i key={page.to} className={visited.includes(page.to) ? 'visited' : ''}/>)}
        {visited.length} / {exploration.length} explored
        <span className="spot-score">Explore five pages and read an article</span>
      </div>
    </div>
  </dialog>
}

export const Explorer = createContext(false)

export function Exploration({children}) {
  const path = useLocation({select: state => state.pathname})
  const section = articles.some(({slug}) => path === '/writing/' + slug)
    ? '/writing/$slug'
    : '/' + path.split('/')[1]
  const visited = useVisited(section)
  const completed = visited.length === exploration.length
  const previous = useRef(completed)
  const [reward,setReward] = useState(false)
  useEffect(() => {
    if (completed && !previous.current) {
      previous.current = true
      setReward(true)
      const timer = setTimeout(() => setReward(false),4000)
      return () => clearTimeout(timer)
    }
  },[completed])
  return <Explorer.Provider value={completed}>
    <Header visited={visited}/>
    {reward && <div className="reward" role="status">Exploration complete. Your Mac earned a crown!</div>}
    {children}
  </Explorer.Provider>
}

function useVisited(section) {
  const [visited,setVisited] = useState(() => {
    try { return exploration.filter(page => localStorage.getItem('visited:' + page.to)).map(page => page.to) }
    catch { return [] }
  })
  useEffect(() => {
    if (!exploration.some(page => page.to === section)) return
    setVisited(current => current.includes(section) ? current : [...current, section])
    try { localStorage.setItem('visited:' + section,'1') } catch {}
  },[section])
  return visited
}

function Header({visited}) {
  const menu = useRef(null)
  const [dark,setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open,setOpen] = useState(false)
  useEffect(() => {
    const key = e => {
      if (e.target.closest?.('.photo-viewer')) return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        menu.current.hidePopover?.()
        setOpen(current => !current)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown',key)
  }, [])
  function changeTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name=theme-color]').content = dark ? '#faf9f5' : '#13141a'
    setDark(!dark)
    try { localStorage.setItem('nr-theme', theme) } catch {}
  }
  const themeLabel = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return <header className="wrap" id="top">
    <Link to="/" className="mark" aria-label="Nachiketh Reddy home"><img src="/ynr.svg" alt="YNR" width="81" height="32" /></Link>
    <nav aria-label="Main navigation">
      {pages.map(({label,to}) => <Link key={to} to={to} activeOptions={{exact:to==='/'}}>{label}</Link>)}
      <a className="talk" href="#contact">Contact <ArrowUpRight size={15}/></a>
    </nav>
    <div className="utilities">
      <div className="quick-actions">
        <button className="theme" onClick={changeTheme} aria-label={themeLabel} title={themeLabel}>{dark ? <Sun size={20}/> : <Moon size={19}/>}</button>
        <button className="index-key" title="Open index (⌘K or Ctrl+K)" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <Search size={19}/><span className="sr-only">Search index</span>
        </button>
        <button className="menu-key" popoverTarget="phone-menu" aria-label="Menu">
          <Menu size={18}/><X size={18}/>
        </button>
      </div>
      <nav id="phone-menu" popover="auto" aria-label="Portfolio" ref={menu}
        onClick={event => { if (event.target.closest('a')) menu.current.hidePopover() }}>
        {pages.map(({label,to,icon:Icon}) =>
          <Link key={to} to={to} activeOptions={{exact:to==='/'}}><Icon size={19}/>{label}</Link>
        )}
        <a href="#contact"><Mail size={19}/>Contact</a>
      </nav>
      <Player onOpen={() => setOpen(true)}/>
    </div>
    {open && <Index close={() => setOpen(false)} visited={visited}/>}
  </header>
}

export function LoadGlitch() {
  return <div className="load-glitch" aria-hidden="true"/>
}

function Orbs() {
  return <div className="orbs" aria-hidden="true"><i/><i/><i/></div>
}

// A drag can begin only at the top of the document, away from interactive controls.
export function Refresh() {
  const [pull,setPull] = useState(0)
  const [loading,setLoading] = useState(false)
  useEffect(() => {
    let start, distance = 0, timer
    const handlers = new AbortController()
    const on = (name,fn,passive=true) => window.addEventListener(name,fn,{signal:handlers.signal,passive})
    function cancel() { start = undefined; distance = 0; setPull(0) }
    function begin(event) {
      if (event.type === 'mousedown' && event.target.closest('p,h1,h2,h3,span,li,article,kbd,svg')) return
      if (timer || window.scrollY > 0 || event.target.closest('a,button,dialog,input,textarea,[role=group],select') || event.button > 0) return
      start = event.touches?.[0] ?? event
    }
    function move(event) {
      if (!start) return
      const point = event.touches?.[0] ?? event
      const y = point.clientY - start.clientY
      if (window.scrollY > 0 || event.touches?.length > 1 || y < -4 || Math.abs(point.clientX - start.clientX) > Math.abs(y) + 10) return cancel()
      if (y < 6) { distance = 0; setPull(0); return }
      if (event.cancelable) event.preventDefault()
      distance = Math.min(100, y * .55)
      setPull(distance)
    }
    function finish() {
      if (!start) return
      if (distance < 70) return cancel()
      start = undefined
      setLoading(true)
      timer = setTimeout(() => location.reload(), 540)
    }
    on('touchstart',begin); on('touchmove',move,false); on('touchend',finish); on('touchcancel',cancel)
    on('mousedown',begin); on('mousemove',move,false); on('mouseup',finish); on('blur',cancel)
    on('selectstart', event => { if (start) event.preventDefault() },false)
    return () => { handlers.abort(); clearTimeout(timer) }
  }, [])
  return <div className={'refresh' + (loading ? ' loading' : '')} style={{height:loading ? 80 : pull}}>
    {loading && <LoadGlitch/>}
    {(pull > 0 || loading) && <div><Orbs/>{loading ? 'Refreshing…' : pull >= 70 ? 'Release to refresh' : 'Pull to refresh'}</div>}
  </div>
}
