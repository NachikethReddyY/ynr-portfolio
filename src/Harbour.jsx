import { useEffect, useState } from 'react'
import { Minimap } from './Minimap'

// A little pixel panorama of Marina Bay, drawn on a 2px grid.
function Skyline() {
  return <svg aria-hidden="true" className="skyline" viewBox="0 0 162 54" fill="currentColor" shapeRendering="crispEdges">
    <g opacity=".26">
      <path d="M6 46V35h6v-4h5v15h2V25h6v21h3V32h10v14h3V23h6v-4h2v4h4v23h4V34h9v12h6V31h7v15h9V30h8v16h2V36h5v10h12V32h9v14h2V30h4v16h3V36h7v10h5V32h5v14Z"/>
      <path d="M12 14h4v-3h4V9h7v2h4v3h4v2H12zm86-5h4V6h3V4h7v2h3v3h5v2H98z"/>
    </g>
    <g opacity=".72">
      <path d="M13 46V28h2v-3h5v3h2v18h4V20h3v-4h5v4h3v26h3V31h2v-3h6v3h2v15h4V36h5v10z"/>
      <path d="M20 26v-7h1v7zm10-10v-6h1v6zM39 11h3V8h2v3h3v2h-3v3h-2v-3h-3zM146 12h2v-2h1v2h2v1h-2v2h-1v-2h-2z"/>
    </g>
    <path d="M53 16h9v-2h33v-2h9v2h-2v2h-4v2h-3v2H58v-1h-3v-1h-2zm7 4h9v26H58v-7h1V29h1zm14 0h9v26H72v-7h1V29h1zm14 0h9v26H86v-7h1V29h1z"/>
    <path fill="var(--paper)" d="M62 21h4v21h-5V32h1zm14 0h4v21h-5V32h1zm14 0h4v21h-5V32h1z"/>
    {[0,14,28].map(x=><path key={x} transform={`translate(${x})`} opacity=".48" d="M62 23h4v1h-4zm0 4h4v1h-4zm-1 4h5v1h-5zm0 4h5v1h-5zm0 4h5v1h-5z"/>)}
    <path d="M101 37h3v2h2v-5h3v3h2v2h2v-5h3v4h3v-3h3v5h-2v2h-3v2h-1v2h-9v-2h-2v-2h-2v-2h-2z"/>
    <g fill="none" stroke="currentColor">
      <circle cx="133" cy="25" r="12" strokeWidth="1.5"/>
      <path strokeWidth="2" d="M126 46l7-21 7 21"/>
      {[0,30,60,90,120,150].map(a=><g key={a} transform={`rotate(${a} 133 25)`}>
        <path d="M133 13v24" opacity=".48"/><path strokeWidth="3" d="M133 12v2m0 22v2"/>
      </g>)}
    </g>
    <path d="M2 46h155v1H2zm14 3h17v1H16zm29 1h12v1H45zm18-1h32v1H63zm17 3h12v1H80zm22-3h8v1h-8zm16 1h23v1h-23zm30-1h12v1h-12z"/>
    <path fill="var(--paper)" opacity=".7" d="M16 31h3v1h-3zm0 4h3v1h-3zm0 4h3v1h-3zm13-15h2v15h-2zm3 0h2v15h-2zm11 9h4v2h-4zm0 4h4v2h-4z"/>
  </svg>
}

const clock = new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Singapore', hour:'2-digit', minute:'2-digit' })

export function Harbour() {
  const [time,setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 1000)
    return () => clearInterval(timer)
  },[])
  return <div className="harbour">
    <a className="map-link" href="https://www.openstreetmap.org/?mlat=1.391&amp;mlon=103.895#map=14/1.391/103.895" target="_blank" rel="noopener noreferrer" title="Open Sengkang, Singapore on OpenStreetMap">
      <span className="radar"><Minimap /></span>
      <span className="place"><span>Sengkang</span>Singapore<small><time>{time}</time> SGT</small></span>
    </a>
    <a className="explore" href="#about">
      <span>Scroll to explore</span>
      <svg viewBox="0 0 14 12" width="19" fill="currentColor" aria-hidden="true">
        <path d="M1 0h2v2h2v2h4V2h2V0h2v3h-2v2H9v2H5V5H3V3H1z"/>
        <path opacity=".45" d="M1 5h2v2h2v2h4V7h2V5h2v3h-2v2H9v2H5v-2H3V8H1z"/>
      </svg>
    </a>
    <Skyline/>
  </div>
}
