// One clock drives the glass, the case shake, and both lines of dialogue.
const W = 396, H = 270
const runeAt = 120, revealAt = 720, helloAt = 920, jokeAt = 2130, restoreAt = 4030, endAt = 4300
const noise = seed => {
  const n = Math.sin(seed * 70.637 + 2.19) * 10319
  return n - Math.floor(n)
}

// The broken uprights form two bolts. Leave the diagonal uninterrupted so
// the N stays readable even on the smallest version of the monitor.
const bolt = new Path2D('M111 228 135 147 118 154 148 53 222 148 231 113 218 119 243 64 284 42 260 123 277 116 247 217 173 122 164 157 177 151 152 206Z')
const frame = new Path2D(`
  M106 184 71 149 71 105 133 43 172 43 198 17 224 43 244 43
  M290 86 325 121 325 165 263 227 224 227 198 253 172 227 152 227
  M82 94 48 94 17 135 48 176 82 176 123 135 95 107 67 135 82 150
  M314 176 348 176 379 135 348 94 314 94 273 135 301 163 329 135 314 120
  M166 50 198 82 230 50 198 17Z M166 220 198 188 230 220 198 253Z
`)
const engraving = new Path2D(`
  M55 135 116 135 M280 135 341 135
  M93 90 132 51 106 113 M303 180 264 219 290 157
  M198 33V70 M181 51H215 M198 200V237 M181 219H215
  M105 63 85 63 41 107 M291 207 311 207 355 163
`)

function drawRune(ctx, ms) {
  ctx.fillStyle = '#011c15'
  ctx.fillRect(0,0,W,H)
  ctx.save()
  ctx.shadowColor = '#18ff83'
  ctx.shadowBlur = 9
  ctx.strokeStyle = '#24c977'
  ctx.lineWidth = 5
  ctx.stroke(frame)
  ctx.strokeStyle = '#73ffae'
  ctx.lineWidth = 3
  ctx.stroke(engraving)
  ctx.fillStyle = '#80ffad'
  ctx.shadowBlur = 16
  ctx.fill(bolt)
  ctx.strokeStyle = '#dbffe4'
  ctx.lineWidth = 2
  ctx.stroke(bolt)
  if (ms > 520) {
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.moveTo(298,0)
    for (let y=0; y<Math.min(H+12, (ms-520)*2.4); y+=9) {
      ctx.lineTo(298-y*.8 + (noise(y + Math.floor(ms/60))-.5)*31, y)
    }
    ctx.stroke()
  }
  ctx.restore()
}

function staticBands(ctx, strength, ms) {
  const frame = Math.floor(ms/45)
  for (let i=0; i<14; i++) {
    const seed = frame*53 + i*3
    const y = Math.floor(noise(seed)*252)
    const h = Math.floor(noise(seed+1)*15) + 2
    const shift = Math.round((noise(seed+2)-.5)*128*strength)
    ctx.drawImage(ctx.canvas,0,y,W,h,shift,y,W,h)
  }
  ctx.globalAlpha = strength
  ctx.fillStyle = '#10ff6b38'
  ctx.fillRect(0,0,W,H)
  for (let i=0; i<150; i++) {
    const seed = frame*151 + i
    const y = (ms*.18 + (i%3)*91 + noise(seed)*23) % H
    ctx.fillStyle = i%3 ? '#20ff817d' : '#acffcfcc'
    ctx.fillRect(noise(seed+153)*W, Math.floor(y), noise(seed+321)*85, 1 + i%3)
  }
  ctx.globalAlpha = 1
}

function drawFace(ctx, base) {
  ctx.imageSmoothingEnabled = false
  // Remove the slope when sampling the face. The overlay restores it.
  for (let x=0; x<66; x++) {
    ctx.drawImage(base,49+x,34+Math.floor((x+12)/16),1,45,x*6,0,6,H)
  }
  ctx.imageSmoothingEnabled = true
}

function render(ctx, base, photo, ms) {
  if (ms < runeAt || ms >= restoreAt) {
    drawFace(ctx,base)
    staticBands(ctx,ms < runeAt ? .35+.65*ms/runeAt : (endAt-ms)/(endAt-restoreAt), ms)
  } else if (ms < helloAt) {
    drawRune(ctx,ms)
    staticBands(ctx, Math.max(.07,1-(ms-runeAt)/125,1-Math.abs(ms-revealAt)/160), ms)
  }
  // Reveal the unfiltered photo over the interference, never through it.
  if (ms >= revealAt && ms < restoreAt) {
    const visible = Math.min(1,(ms-revealAt)/(helloAt-revealAt))
    const w = photo.naturalWidth * .66
    const h = w * H / W
    ctx.drawImage(photo, (photo.naturalWidth - w) * .52, (photo.naturalHeight - h) * .32,
      w, h*visible, 0, 0, W, H*visible)
    if (visible < 1) {
      ctx.fillStyle = '#78ffac'
      ctx.fillRect(0, H*visible, W, 4)
    }
  }
  ctx.fillStyle = '#09132b1a'
  for (let y=0; y<H; y+=6) ctx.fillRect(0,y,W,2)
}

export function installTakeover(button, reduced) {
  const rig = button.querySelector('.rig')
  const base = rig.querySelector('canvas')
  const layer = rig.querySelector('.interference')
  const ctx = layer.getContext('2d')
  const bubble = button.querySelector('.speech')
  const photo = new Image()
  photo.src = '/apple-park.jpg'
  const voice = new Audio('/mac-hello.mp3')
  let visible = false, timer, frame, shake

  function clear() {
    clearTimeout(timer)
    cancelAnimationFrame(frame)
    shake?.cancel()
    voice.pause()
    layer.hidden = true
    bubble.textContent = ''
  }
  function schedule(delay) {
    clear()
    if (visible && !document.hidden && !reduced.matches) timer = setTimeout(start, delay)
  }
  function start() {
    if (!photo.naturalWidth) return schedule(1000)
    const startTime = performance.now()
    layer.hidden = false
    shake = rig.animate([
      'none','translate(1%, -1%)','translate(-1%, .4%)','none','none','none','none',
      'translate(-1.6%, 1%) rotate(-1.2deg)','translate(1.5%, -1%) rotate(.8deg)',
      'translate(-1.2%, -.6%)','translate(1%, .4%)','translate(-.4%, -.3%)','none',
    ].map(transform => ({transform})),{duration:helloAt,easing:'steps(24,end)'})
    let lastTick = -1
    function tick(now) {
      const ms = Math.max(0,now-startTime)
      if (ms >= endAt) return schedule(6000)
      if (ms >= helloAt && ms < restoreAt) {
        render(ctx,base,photo,ms)
        bubble.textContent = ms < jokeAt ? 'Hello!' : 'Lol, you got hacked!'
        const next = ms < jokeAt ? jokeAt : restoreAt
        timer = setTimeout(() => { frame = requestAnimationFrame(tick) },next-ms)
        return
      }
      const step = Math.floor(ms/33)
      if (step !== lastTick) {
        if (bubble.textContent) bubble.textContent = ''
        render(ctx,base,photo,ms)
        lastTick = step
      }
      frame = requestAnimationFrame(tick)
    }
    tick(startTime)
  }
  const resume = () => schedule(1100)
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .5
    resume()
  }, {threshold:.5})
  observer.observe(button)
  document.addEventListener('visibilitychange',resume)
  reduced.addEventListener('change',resume)
  return {
    afterGreeting() {
      // A deliberate click plays the chime and voice. Automatic loops stay silent.
      schedule(690)
      if (!visible || document.hidden || reduced.matches) return
      voice.currentTime = 0
      voice.play().catch(() => {}) // The captions still work if audio is blocked.
    },
    destroy() {
      clear()
      observer.disconnect()
      document.removeEventListener('visibilitychange',resume)
      reduced.removeEventListener('change',resume)
    },
  }
}
