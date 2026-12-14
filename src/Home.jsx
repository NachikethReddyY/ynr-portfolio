import { useContext, useEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Mail } from 'lucide-react'
import { profiles } from './profiles'
import { Explorer } from './Navigation'
import { initComputer } from '../computer.js'
import { Harbour } from './Harbour'
import { Background, CoreStack } from './About'
import './home.css'
import { Bio } from './Contact'

function Connectors() {
  return <div className="connectors" role="group" aria-label="Connect">
    {profiles.map(({ name, href, brand }) => {
      const [width, height,,, path] = brand?.icon || []
      return <a className={'connector app-' + name} key={name} aria-label={name} href={href}
        target={brand ? '_blank' : undefined} rel="noopener noreferrer">
        {brand ? <svg viewBox={`0 0 ${width} ${height}`} fill="currentColor" aria-hidden="true"><path d={path}/></svg> : <Mail />}
        <span aria-hidden="true">{name}</span>
      </a>
    })}
  </div>
}

function Computer() {
  const button = useRef(null)
  const crowned = useContext(Explorer)
  useEffect(() => initComputer(button.current), [])
  return <div className="drawing">
    <button className="computer" ref={button} type="button">
      <span className="rig" aria-hidden="true">
        <canvas width="184" height="160" />
        <canvas className="interference" width="396" height="270" hidden />
      </span>
      {crowned && <svg aria-hidden="true" className="crown" viewBox="0 0 26 18" shapeRendering="crispEdges">
        <path fill="#18162c" d="M0 4h4v2h3v2h2V5h2V1h4v4h2v3h2V6h3V4h4v5h-2v9H2V9H0z"/>
        <path fill="#ffbd26" d="M2 6h1v2h3v2h5V6h1V4h2v2h1v4h5V8h3V6h1v2h-2v8H4V8H2z"/>
        <path fill="#ffe694" d="M4 13h18v1H4z"/>
        <path fill="#f75067" d="M12 9h2v3h-2z"/>
      </svg>}
      <span className="speech" aria-hidden="true"/>
      <span className="note"><span>click me!</span>
        <svg aria-hidden="true" viewBox="0 0 86 60"><path d="M79 7C78 39 24 48 31 23C39 3 69 43 7 52m8-12L5 53l16 3"/></svg>
      </span>
      <span className="sr-only">Say hello and replay the computer takeover with sound</span>
    </button>
    <span className="sr-only" role="status" />
    {['a','b','c','d','e'].map(name => <span key={name} className={'star ' + name}/>)}
  </div>
}

export function Home() {
  return <>
    <section className="hero-screen" aria-label="Introduction">
      <div className="hero">
      <div className="intro">
        <p className="status"><span/>Available for work</p>
        <h1>Nachiketh <br/><span className="surname">Reddy</span><span className="period">.</span></h1>
        <p className="description">Frontend developer &amp; aspiring <strong>AI engineer<svg aria-hidden="true" viewBox="0 0 132 12" preserveAspectRatio="none"><path d="M2 9Q42 0 130 5Q67 4 32 10" /></svg></strong> <br className="wide"/>building small tools for everyday problems.</p>
        <div className="actions">
          <Link className="pill primary" to="/work">View work <ArrowUpRight /></Link>
          <Connectors />
        </div>
      </div>
      <Computer />
      </div>
      <Harbour />
    </section>
    <Bio />
    <div className="wrap home-profile">
      <Background />
      <CoreStack />
    </div>
  </>
}
