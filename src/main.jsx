import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { createRootRoute, createRoute, createRouter, RouterProvider, Link, Outlet, useLocation } from '@tanstack/react-router'
import '../fonts.css'
import '../style.css'
import { Home } from './Home'
import { Exploration, Refresh, LoadGlitch } from './Navigation'
import { AgniBotPage, WorkPage } from './Work'
import { AboutPage } from './About'
import { AIPage } from './AI'
import { WritingPage, ArticlePage, articles } from './Writing'
import { Contact } from './Contact'
import "./motion.css"

const titles = {
  '/work': 'Work',
  '/work/agni-bot': 'Agni Bot case study',
  '/about': 'About me',
  '/ai': 'AI lab',
  '/writing': 'Writing',
}

function Layout() {
  const path = useLocation({select: location => location.pathname.replace(/\/$/, '') || '/'})
  useEffect(() => {
    const title = titles[path] || articles.find(a => '/writing/' + a.slug === path)?.title || 'Page not found'
    document.title = path === '/' ? 'Nachiketh Reddy — Frontend Developer & Aspiring AI Engineer' : title + ' — Nachiketh Reddy'
    if (!window.location.hash) document.getElementById('main').focus({preventScroll:true})
  }, [path])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Refresh/>
    <Exploration>
    <LoadGlitch key={path}/>
    <main id="main" tabIndex={-1}>
      <Outlet />
    </main>
    <Contact />
    </Exploration>
  </>
}

function NotFound() {
  return <div className="wrap page">
    <div className="page-heading"><h1>Page not found</h1></div>
    <Link className="pill primary" to="/">Back home</Link>
  </div>
}

const root = createRootRoute({ component:Layout, notFoundComponent:NotFound })
const routes = [
  ['/', Home], ['/work', WorkPage], ['/work/agni-bot', AgniBotPage], ['/about', AboutPage],
  ['/ai', AIPage], ['/writing', WritingPage], ['/writing/$slug', ArticlePage],
].map(([path,component]) => createRoute({ getParentRoute:() => root, path, component }))
const router = createRouter({ routeTree:root.addChildren(routes), scrollRestoration:true, defaultPendingComponent:LoadGlitch })
createRoot(document.getElementById('root')).render(<RouterProvider router={router}/>)
