import { useRef } from 'react'
import { X } from 'lucide-react'
import './player.css'

const health = 18

const heart = <svg className="player-heart" viewBox="0 0 15 13" shapeRendering="crispEdges" aria-hidden="true">
  <path fill="#3b2031" d="M2 0h4v1h1v1h1V1h1V0h4v1h1v1h1v4h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v-1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1z"/>
  <path fill="#ff4666" d="M2 2h1V1h3v1h1v1h1V2h1V1h3v1h1v1h1v3h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v-1H6v-1H5v-1H4V8H3V7H2V6H1V3h1z"/>
  <path fill="#fcbfc5" d="M3 2h2v1H3v2H2V3h1z"/>
  <path fill="#bc1d4b" d="M13 3h1v3h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v-2h1V9h1V8h1V7h1V6h1V5h1z"/>
</svg>

function Star() {
  return <svg viewBox="0 0 13 13" aria-hidden="true" shapeRendering="crispEdges">
    <path fill="#8b152d" d="M6 0h1v1h1v2h1v1h4v2h-1v1h-1v1h-1v2h1v3H9v-1H8v-1H5v1H4v1H2v-3h1V8H2V7H1V6H0V4h4V3h1V1h1z"/>
    <path fill="#ff354c" d="M6 2h1v2h1v1h4v1h-1v1h-1v1H9v2h1v2H9v-1H8v-1H5v1H4v1H3v-2h1V8H3V7H2V6H1V5h4V4h1z"/>
  </svg>
}

export function Player({onOpen}) {
  const viewer = useRef(null)
  function expandPhoto(event) {
    const dialog = viewer.current
    const thumb = event.currentTarget.getBoundingClientRect()
    dialog.showModal()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = dialog.getBoundingClientRect()
    const x = thumb.left + thumb.width / 2 - box.left - box.width / 2
    const y = thumb.top + thumb.height / 2 - box.top - box.height / 2
    dialog.animate([
      {transform:`translate(${x}px, ${y}px) scale(${thumb.width / box.width})`},
      {transform:'none'},
    ], {duration:320, easing:'cubic-bezier(.22,1,.36,1)'})
  }
  return <div className="player">
    <button className="stats" type="button" onClick={onOpen} aria-haspopup="dialog"
      title="Open portfolio index">
      <span className="player-stars" aria-hidden="true">
        {Array.from({length:6},(_, i) => <Star key={i}/>)}
      </span>
      <span className="health">
        {heart}
        <span className="health-value">{health}<span className="sr-only"> out of 100 health</span></span>
        <span className="health-track" aria-hidden="true"><span style={{width: health + '%'}}/></span>
      </span>
      <span className="sr-only">Open portfolio index</span>
    </button>
    <button className="player-photo" type="button" aria-haspopup="dialog" onClick={expandPhoto}
      title="View photo" aria-label="Enlarge photo of Nachiketh Reddy">
      <img src="/apple-park.jpg" alt="" width="74" height="74"/>
    </button>
    <dialog className="photo-viewer" aria-label="Apple Park photo" ref={viewer}
      onClick={event => { if (event.target === viewer.current) viewer.current.close() }}>
      <div className="photo-title">
        <button type="button" aria-label="Close photo" onClick={() => viewer.current.close()}><X size={13} strokeWidth={3}/></button>
        Apple Park
      </div>
      <img src="/apple-park.jpg" alt="Nachiketh Reddy in sunglasses and a white hoodie at Apple Park" width="460" height="460"/>
    </dialog>
  </div>
}
