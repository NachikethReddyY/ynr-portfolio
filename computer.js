import { installTakeover } from './src/takeover.js'

// Draw in native pixels. The front panel has a shallow slope in perspective.
const ink = '#151525', blue = '#264dff', sky = '#859bff', snow = '#fffef7'
const shell = '#eae8e0', shade = '#bbbccc', edge = '#8385a2', dark = '#484b6b'

function pixelTools(ctx) {
  function block(color, x, y, w = 1, h = 1) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
  function line(color, size, ...points) {
    for (let n = 2; n < points.length; n += 2) {
      const x = points[n-2], y = points[n-1]
      const dx = points[n] - x, dy = points[n+1] - y
      const length = Math.max(Math.abs(dx), Math.abs(dy))
      for (let i = 0; i <= length; i++)
        block(color, x + dx*i/length, y + dy*i/length, size, size)
    }
  }
  function poly(color, ...points) {
    const ys = points.filter((_, i) => i % 2)
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      const cuts = []
      for (let i = 0; i < points.length; i += 2) {
        const j = (i+2) % points.length
        const x1 = points[i], y1 = points[i+1], x2 = points[j], y2 = points[j+1]
        if ((y1 <= y) !== (y2 <= y)) cuts.push(Math.round(x1+(y-y1)*(x2-x1)/(y2-y1)))
      }
      cuts.sort((a, b) => a - b)
      for (let i = 0; i < cuts.length; i += 2) block(color, cuts[i], y, cuts[i+1]-cuts[i])
    }
  }
  function panel(color, x, y, w, h, r = 0) {
    for (let i = 0; i < w; i++) {
      const offset = Math.min(r, i, w-1-i)
      const trim = Math.round(r - Math.sqrt(r*r - (r-offset)**2))
      block(color, x+i, y+trim+Math.floor((x+i-37)/16), 1, h-trim*2)
    }
  }
  return { block, line, poly, panel }
}

function drawHardware({ block, line, panel, poly }) {
  // Dithered ground and cables
  for (let y = 98; y < 154; y++) {
    for (let x = 6; x < 181; x++) {
      const d = ((x-98)/82)**2 + ((y-124)/28)**2
      if (d < 1 && (x+y)%2 === 0 && (d < .74 || y%2)) block('#b8bdce',x,y)
    }
  }
  poly(edge, 32,108, 144,100, 169,112, 124,132, 40,126)
  line(ink, 3, 140,88, 159,90, 167,94, 171,99, 172,105, 170,110, 165,114, 155,116, 145,116, 137,118, 133,122, 133,131)
  line(ink, 3, 46,103, 28,103, 23,105, 20,109, 20,112, 24,116, 41,119, 47,125)
  // Foot
  poly(ink, 42,101, 148,94, 148,112, 120,125, 47,120, 42,117)
  poly(edge, 45,107, 117,110, 117,122, 45,117)
  poly(dark, 117,119, 145,107, 145,111, 117,122)
  // Housing, top highlights, shaded right wall
  poly(ink, 36,29, 38,24, 42,21, 66,12, 73,11, 146,15, 152,18, 155,23,
    155,102, 152,107, 124,120, 119,121, 41,116, 36,111)
  poly(shade, 40,28, 68,14, 145,18, 150,20, 152,24, 152,101, 149,104, 121,118)
  poly(edge, 124,37, 152,25, 152,101, 149,104, 122,117)
  poly(shade, 130,35, 152,25, 152,91, 130,101)
  poly(snow, 40,26, 68,14, 145,18, 149,20, 122,33)
  poly(shell, 54,24, 71,16, 142,20, 122,29)
  line(dark,1, 130,33, 130,111)
  line(snow,1, 131,34, 131,100)
  for (let i = 0; i < 6; i++) {
    line(ink,2, 135,37+i*4, 147,32+i*4)
    line(edge,1, 135,39+i*4, 148,34+i*4)
  }
  for (let i = 0; i < 4; i++) {
    block(dark,135+i*4,86-i*2,2,11)
    block(snow,137+i*4,86-i*2,1,10)
  }
  // Front casing
  panel(ink,36,21,91,95,7)
  panel(shade,39,23,86,91,5)
  panel(snow,39,23,84,88,5)
  panel(shell,41,25,81,86,4)
  panel('#dbdad7',41,84,81,3)
  panel(snow,41,85,81,2)
  // Recessed CRT, scan lines and glass reflections
  panel(edge,44,29,75,54,7)
  panel(snow,45,31,74,53,7)
  panel(dark,45,30,73,52,7)
  panel(ink,47,32,70,49,8)
  panel('#202139',49,34,66,45,7)
  for (let i = 0; i < 19; i++) panel('#252640',50,38+i*2,64,1)
  line('#3b3f5b',2, 51,47, 51,42, 53,39, 56,37, 64,38)
  line('#383a56',1, 105,82, 110,80, 112,77)
  // Blue badge, indicator and disk drive
  panel(ink,46,93,12,12,1)
  panel(blue,47,94,10,10)
  panel(snow,51,95,2,8)
  panel(snow,48,98,8,2)
  panel(snow,50,97,4,4)
  panel(snow,80,94,36,6,1)
  panel(edge,80,93,36,5,1)
  panel(ink,81,94,34,3)
  panel(dark,105,101,9,4)
  panel('#56efaf',106,102,6,2)
  // Keyboard shell and rows of keycaps
  poly(ink, 22,120, 112,126, 114,128, 114,134, 98,151, 94,152, 7,145, 5,143, 5,137)
  poly(edge, 8,138, 110,129, 111,133, 96,149, 8,143)
  poly(snow, 23,122, 111,128, 95,146, 7,139)
  poly(shade, 24,123, 108,129, 94,145, 10,139)
  const rows = [[6,6,6,6,6,6,6,6,6,6,6,6,9],[9,6,6,6,6,6,6,6,6,6,6,12],
    [12,6,6,6,6,6,6,6,6,6,15],[9,9,37,8,6,6,6]]
  rows.forEach((row,r) => {
    let x = 24 - r*4
    row.forEach((w,i) => {
      const y = 123+r*4 + Math.round((x-24+r*4)*.075)
      const accent = (!r && !i) || (r === 2 && i === row.length-1)
      poly(ink, x,y, x+w,y, x+w,y+2, x+w-3,y+5, x-3,y+5, x-3,y+3)
      poly(accent ? blue : snow, x,y, x+w-1,y, x+w-3,y+3, x-2,y+3)
      line(accent ? sky : shade,1,x-2,y+3,x+w-4,y+3)
      x += w
    })
  })
  // Two-button mouse
  poly(ink, 124,127, 128,125, 139,126, 143,130, 143,137, 136,145, 132,146, 118,145, 115,142, 115,137)
  poly(edge, 125,129, 139,129, 140,136, 134,143, 118,142, 118,137)
  poly(snow, 126,128, 138,128, 140,131, 132,140, 118,139, 118,137)
  poly(shell, 124,134, 136,135, 132,140, 119,139)
  line(ink,1, 122,133, 136,134, 140,131)
  line(ink,1, 132,128, 128,133)
}

// The heart travels in document coordinates so scrolling carries both endpoints with it.
function sendHeart(button) {
  const target = document.querySelector('.player-heart')
  const end = target.getBoundingClientRect()
  if (end.bottom <= 0) return
  const start = button.getBoundingClientRect()
  const x = start.left + start.width * .445
  const y = start.top + start.height * .36
  const dx = end.left + end.width / 2 - x
  const dy = end.top + end.height / 2 - y
  const sprite = target.cloneNode(true)
  sprite.setAttribute('class','heart-flight')
  sprite.style.left = (x + scrollX - 15) + 'px'
  sprite.style.top = (y + scrollY - 13) + 'px'
  document.body.append(sprite)
  const arc = Math.min(85,innerWidth * .14)
  const frames = Array.from({length:41}, (_,i) => {
    const t = i/40
    const travel = t*t*(3-2*t)
    const bend = Math.sin(Math.PI*travel)
    const scale = Math.min(1,t*6) * (1 + .45*bend - .5*travel)
    return {transform:`translate(${dx*travel+arc*bend}px,${dy*travel-Math.min(60,Math.abs(dy)*.24)*bend}px) scale(${scale})`}
  })
  const flight = sprite.animate(frames, {duration:760})
  flight.onfinish = () => {
    sprite.remove()
    target.animate([{scale:1},{scale:1.7,offset:.3},{scale:1}],{duration:300})
  }
  return () => { flight.cancel(); sprite.remove() }
}

// A narrow beam opens into the screen, then the eyes wake up.
function bootScreen(panel, ms) {
  const width = Math.round(3 + 55 * Math.min(ms / 165, 1))
  if (ms < 180) {
    panel('#a9deff',82-Math.floor(width/2),55,width,2)
  } else if (ms < 390) {
    const spread = Math.round(20 * (1 - (1 - (ms-180)/210)**2))
    panel('#5982b8',53,55-spread,58,1)
    panel('#5982b8',53,56+spread,58,1)
  }
}

export function initComputer(button) {
  const ctx = button.querySelector('canvas').getContext('2d')
  const tools = pixelTools(ctx)
  drawHardware(tools)
  const hardware = ctx.getImageData(0,0,184,160)
  const { panel } = tools
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let dx = 0, dy = 0, blink = false, happy = false
  let elapsed = reduced.matches ? 660 : 0
  function paint() {
    ctx.putImageData(hardware,0,0)
    if (elapsed < 390) return bootScreen(panel, elapsed)
    const face = (color, x, y, w, h) => panel(color, x+dx, y+dy, w, h)
    for (const x of [64, 93]) {
      if (happy) {
        const heart = ['01100110','11111111','11111111','01111110','00111100','00011000']
        heart.forEach((row, j) => [...row].forEach((v,i) => {
          if (v === '1') face('#ff86aa',x-5+i*2,45+j*2,2,2)
        }))
      } else if (blink || elapsed < 485) {
        face('#90cfff',x-1,53,9,2)
      } else {
        face('#68adff',x,45,7,13)
        face('#a9deff',x+1,44,5,13)
        face('#eefaff',x+1,45,3,3)
      }
    }
    face('#ff94ac',58,60,8,3)
    face('#ff94ac',98,60,8,3)
    face('#a9deff',73,60,3,4)
    face('#a9deff',76,64,12,3)
    face('#a9deff',88,60,3,4)
    if (happy) face('#ff94ac',78,68,8,3)
  }
  const start = performance.now()
  let frame, cancelHeart
  function boot(now) {
    elapsed = reduced.matches ? 660 : Math.max(0, now-start)
    paint()
    if (elapsed < 500) frame = requestAnimationFrame(boot)
  }
  boot(start)
  const events = new AbortController()
  window.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType === 'touch' || happy) return
    const bounds = button.getBoundingClientRect()
    const x = Math.round(4 * Math.tanh((event.clientX-bounds.left)/bounds.width - .45))
    const y = Math.round(3 * Math.tanh((event.clientY-bounds.top)/bounds.height - .38))
    if (x !== dx || y !== dy) { dx = x; dy = y; paint() }
  }, { passive: true, signal: events.signal })
  let blinkTimer
  const blinkInterval = setInterval(() => {
    if (document.hidden || reduced.matches || happy) return
    blink = true
    paint()
    blinkTimer = setTimeout(() => { blink = false; paint() }, 130)
  }, 4300)

  const note = button.querySelector('.note span')
  const reply = button.nextElementSibling
  const takeover = installTakeover(button, reduced)
  let timeout
  button.addEventListener('click', () => {
    clearTimeout(timeout)
    takeover.afterGreeting()
    cancelAnimationFrame(frame)
    cancelHeart?.()
    elapsed = 660
    if (!reduced.matches) cancelHeart = sendHeart(button)
    happy = true
    dx = dy = 0
    paint()
    note.textContent = 'hi there!'
    reply.textContent = 'The computer says hi with heart eyes!'
    if (!reduced.matches) button.querySelector('canvas').animate([
      { transform: 'translateY(0)' }, { transform: 'translateY(-3%)' }, { transform: 'translateY(0)' }
    ], { duration: 360, easing: 'ease-out' })
    timeout = setTimeout(() => {
      happy = false
      note.textContent = 'click me!'
      reply.textContent = ''
      paint()
    }, 650)
  }, { signal: events.signal })
  return () => {
    takeover.destroy()
    events.abort()
    cancelAnimationFrame(frame)
    cancelHeart?.()
    clearInterval(blinkInterval)
    clearTimeout(blinkTimer)
    clearTimeout(timeout)
  }
}
