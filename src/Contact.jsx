import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, ArrowUp, Check, Copy } from 'lucide-react'
import { profiles, email } from './profiles'
import '../about.css'

const portrait = <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges">
  <path d="M6 0h4v1h2v2h1v5h-2v2h2v1h2v2h1v3H0v-3h1v-2h2v-1h2V8H3V3h1V1h2z"/>
  <path fill="var(--paper)" d="M5 4h6v4h-1v1H6V8H5zM5 11h1v1h4v-1h1v1h2v2H3v-2h2z"/>
  <path d="M6 5h1v2H6zm3 0h1v2H9z"/>
</svg>

const letter = <svg className="contact-letter" aria-hidden="true" viewBox="0 0 54 42" shapeRendering="crispEdges">
  <g fill="var(--blue)">
    <path d="M10 18h2v-2h3v-2h3v-2h3v-2h3V8h6v2h3v2h3v2h3v2h3v2h2v19H10z"/>
    <g className="contact-note">
      <path d="M14 6h26v22H14z"/>
      <path fill="var(--paper)" d="M16 8h22v18H16z"/>
      <path d="M22 12h1v-1h3v1h2v-1h3v1h1v4h-1v1h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-1h-1z"/>
    </g>
    <path d="M10 18h4v2h3v2h3v2h3v2h8v-2h3v-2h3v-2h3v-2h4v20H10z"/>
    <path fill="#b5c4ff" d="M12 20h2v2h3v2h3v2h3v2h-3v2h-3v2h-3v2h-2zm30 0h-2v2h-3v2h-3v2h-3v2h3v2h3v2h3v2h2z"/>
    <path fill="#e3e9ff" d="M14 36v-2h3v-2h3v-2h3v-2h8v2h3v2h3v2h3v2z"/>
    <path d="M4 7h2v3h3v2H6v3H4v-3H1v-2h3zm43 16h2v2h2v2h-2v2h-2v-2h-2v-2h2zM45 2h2v2h2v2h-2v2h-2V6h-2V4h2zM2 30h2v2H2z"/>
  </g>
</svg>

export function Bio() {
  return <section className="wrap" id="about" aria-labelledby="about-title">
    <figure className="profile-print">
      <img src="/nachiketh-reddy.jpg" alt="Nachiketh in a dark suit and red tie" width="690" height="920" loading="lazy" />
      <figcaption>Nachiketh Reddy</figcaption>
    </figure>
    <div className="about-copy">
      <h2 id="about-title">{portrait}About me</h2>
      <p>I’m Nachiketh, an IT student at Singapore Polytechnic. I started with web apps. These days I build little tools for my Mac and experiment with AI models that can run on it.</p>
      <p>At school, I lead the Apple Developer Society and teach Swift and SwiftUI. Away from the keyboard, you’ll find me running, playing badminton or cheering for Mercedes on an F1 weekend.</p>
      <div className="bio-links">
        <Link to="/about">More about me <ArrowUpRight /></Link>
        <Link to="/ai">How I use AI <ArrowUpRight /></Link>
      </div>
    </div>
  </section>
}

export function Contact() {
  const [message, setMessage] = useState('')
  const timer = useRef(null)
  const address = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email copied!')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(address.current.firstChild)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setMessage('Email selected. Copy to clipboard.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 3000)
  }
  return <>
    <section className="wrap" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Let’s talk<span>.</span></h2>
        <p>I’m based in Singapore and looking for internships in AI and forward-deployed engineering.</p>
        <div className="email-row">
          <a ref={address} href={'mailto:' + email}>{email}<ArrowUpRight /></a>
          <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
            {message.startsWith('Email copied') ? <Check size={17}/> : <Copy size={17}/>}
          </button>
          <span role="status">{message}</span>
        </div>
      </div>
      {letter}
    </section>
    <footer className="wrap" id="site-footer">
      <small>© {new Date().getFullYear()} Nachiketh Reddy</small>
      {profiles.slice(0,3).map(({name, href}) => <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={16}/></a>)}
      <a href="#top">Back to top<ArrowUp size={16}/></a>
    </footer>
  </>
}
