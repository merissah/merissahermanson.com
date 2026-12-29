<template>
  <div class="particle-sphere" aria-hidden="true">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
// Slowly rotating sphere of dots. Based on the Particle Sphere component by
// AI Canvas (https://aicanvas.me/components/particle-sphere, MIT license),
// redrawn on a 2D canvas (no three.js) with round dots, each a random color
// from the site palette.
const PARTICLE_COUNT = 1400
// Speeds are per 60fps frame and scaled by real frame time, so the sphere
// moves the same on 60Hz and 120Hz screens.
const SPEED = 0.0016 // idle spin, radians per frame
const TILT_X = 0.28
// Mouse interaction
const LEAN_YAW = 0.35 // max turn toward the cursor, left/right (radians)
const LEAN_PITCH = 0.22 // max tilt toward the cursor, up/down (radians)
const LEAN_EASE = 0.068 // how quickly the lean follows the cursor
const GLOW_RADIUS = 150 // px around the cursor where dots light up
// Click and drag to spin: while the mouse is pressed on the sphere, moving it
// drags the surface along with the cursor, and the spin coasts on after
// release. Hovering only leans the sphere and lights up dots. Faster moves push
// harder, so a slow drag nudges it while a fast flick (about 1500px/s) carries
// it all the way around.
const DRAG_GAIN = 0.55 // surface speed relative to a slow cursor...
const FLICK_GAIN = 1 / 1200 // ...plus this much more per px/s of cursor speed
const FRICTION = 0.97 // share of extra spin kept each frame
const MAX_SPIN = 0.18 // cap on extra spin, radians per frame

export default {
  name: 'ParticleSphere',
  props: {
    // "r,g,b" strings, matching DotGrid
    // Each dot gets one of these at random ("r,g,b"). From the Figma palette:
    // blue #009CEB, violet #7B56DB, teal #00CDAF.
    colors: { type: Array, default: () => ['0,156,235', '123,86,219', '0,205,175'] }
  },
  mounted () {
    const canvas = this.$refs.canvas
    const ctx = canvas.getContext('2d')
    const palette = this.colors.map(c => c.split(',').map(Number))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Points spread evenly over a slightly fuzzy sphere shell
    const pts = []
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const theta = Math.acos(2 * Math.random() - 1)
      const phi = 2 * Math.PI * Math.random()
      const r = 1 + (Math.random() - 0.5) * 0.1
      const x = r * Math.sin(theta) * Math.cos(phi)
      const y = r * Math.cos(theta)
      const z = r * Math.sin(theta) * Math.sin(phi)
      const [cr, cg, cb] = palette[Math.floor(Math.random() * palette.length)]
      pts.push({
        x, y, z,
        cr, cg, cb,
        b: 0 // how lit the dot is by the cursor, 0 to 1
      })
    }

    let w = 0
    let h = 0
    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // Pointer, tracked on the window like DotGrid so text on top stays usable.
    // mouse: position in canvas pixels (for lighting dots).
    // lean target: -1..1 from where the cursor sits in the hero.
    let mouse = null
    let leanX = 0
    let leanY = 0
    let targetX = 0
    let targetY = 0
    let spin = 0 // extra spin from flicks, radians per frame
    let lastX = null
    let lastTime = 0
    let dragging = false
    const area = canvas.closest('section') || canvas.parentElement
    const isOverSphere = (clientX, clientY) => {
      const c = canvas.getBoundingClientRect()
      const radius = Math.min(c.width, c.height) * 0.42
      const ddx = clientX - (c.left + c.width / 2)
      const ddy = clientY - (c.top + c.height / 2)
      return radius > 0 && ddx * ddx + ddy * ddy < radius * radius * 1.1
    }
    const setCursor = over => {
      area.style.cursor = dragging ? 'grabbing' : (over ? 'grab' : '')
    }
    const updateFromClient = (clientX, clientY) => {
      const c = canvas.getBoundingClientRect()
      mouse = { x: clientX - c.left, y: clientY - c.top }
      const radius = Math.min(c.width, c.height) * 0.42
      const now = performance.now()
      // While pressed, sideways movement drags the spin (anywhere, so a
      // flick that ends off the sphere still counts)
      if (dragging && lastX !== null && radius > 0) {
        // cursor speed as radians of sphere per 60fps frame
        const dt = Math.max(4, now - lastTime)
        const pxPerSec = ((clientX - lastX) / dt) * 1000
        const gain = DRAG_GAIN + Math.abs(pxPerSec) * FLICK_GAIN
        const w = (pxPerSec / 60) / radius * gain
        // speed it up or turn it around, but a slower move never brakes it
        if (Math.abs(w) > Math.abs(spin) || (Math.abs(w) > 0.002 && Math.sign(w) !== Math.sign(spin))) {
          spin += (w - spin) * 0.5
        }
        spin = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, spin))
      }
      lastX = clientX
      lastTime = now
      setCursor(isOverSphere(clientX, clientY))
      const a = area.getBoundingClientRect()
      const inside = clientX >= a.left && clientX <= a.right && clientY >= a.top && clientY <= a.bottom
      if (inside) {
        // lean relative to the sphere's own center
        const cx = c.left + c.width / 2
        const cy = c.top + c.height / 2
        targetX = Math.max(-1, Math.min(1, (clientX - cx) / (a.width / 2)))
        targetY = Math.max(-1, Math.min(1, (clientY - cy) / (a.height / 2)))
      } else {
        targetX = 0
        targetY = 0
      }
    }
    const onMouseMove = e => updateFromClient(e.clientX, e.clientY)
    const startDrag = (clientX, clientY) => {
      if (!isOverSphere(clientX, clientY)) return false
      dragging = true
      lastX = clientX
      lastTime = performance.now()
      setCursor(true)
      return true
    }
    const endDrag = e => {
      if (!dragging) return
      dragging = false
      setCursor(!!(e && e.clientX !== undefined && isOverSphere(e.clientX, e.clientY)))
    }
    const onMouseDown = e => {
      if (e.button !== 0 || (e.target.closest && e.target.closest('a, button'))) return
      // stop the drag from selecting text
      if (startDrag(e.clientX, e.clientY)) e.preventDefault()
    }
    const onTouchStart = e => {
      const tp = e.touches[0]
      if (tp) startDrag(tp.clientX, tp.clientY)
    }
    const onTouchMove = e => {
      const tp = e.touches[0]
      if (tp) updateFromClient(tp.clientX, tp.clientY)
    }
    const clearPointer = () => {
      mouse = null
      lastX = null
      targetX = 0
      targetY = 0
      endDrag()
    }

    let t = 0
    let lastFrame = 0
    let animId = 0
    let alive = true

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const radius = Math.min(w, h) * 0.42
      // Dots grow with the sphere so a large sphere keeps the same texture
      const dotScale = Math.max(1, Math.min(1.9, radius / 130))
      const cx = w / 2
      const cy = h / 2
      // spin plus a gentle lean toward the cursor
      const yaw = t + leanX * LEAN_YAW
      const pitch = TILT_X + leanY * LEAN_PITCH
      const cosY = Math.cos(yaw)
      const sinY = Math.sin(yaw)
      const cosX = Math.cos(pitch)
      const sinX = Math.sin(pitch)
      const mx = mouse ? mouse.x : -99999
      const my = mouse ? mouse.y : -99999
      const r2 = GLOW_RADIUS * GLOW_RADIUS
      for (const p of pts) {
        // spin around Y, then tilt around X
        const x1 = p.x * cosY + p.z * sinY
        const z1 = -p.x * sinY + p.z * cosY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = p.y * sinX + z1 * cosX
        // simple perspective; z2 is -1 (back) to 1 (front)
        const persp = 2.9 / (2.9 - z2)
        const sx = cx + x1 * radius * persp
        const sy = cy - y2 * radius * persp
        const depth = (z2 + 1) / 2

        // Light up near the cursor with the same falloff and fade as DotGrid;
        // dots on the back of the sphere light up less.
        const dx = sx - mx
        const dy = sy - my
        const dist2 = dx * dx + dy * dy
        const tgt = dist2 < r2 ? Math.pow(1 - Math.sqrt(dist2) / GLOW_RADIUS, 1.5) * (0.35 + 0.65 * depth) : 0
        p.b += (tgt > p.b ? 0.16 : 0.07) * (tgt - p.b)
        if (p.b < 0.004) p.b = 0

        const baseA = 0.18 + depth * 0.72
        const alpha = baseA + (0.95 - baseA) * p.b
        const sz = (1 + depth * 0.9) * dotScale * (1 + p.b * 0.8)
        // Lit dots brighten toward white, keeping their own color
        const lift = p.b * 0.45
        const r = Math.round(p.cr + (255 - p.cr) * lift)
        const g = Math.round(p.cg + (255 - p.cg) * lift)
        const b = Math.round(p.cb + (255 - p.cb) * lift)
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(2)})`
        // Round dots: squares read as pixels once the sphere is large
        ctx.beginPath()
        ctx.arc(sx, sy, sz / 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const frame = () => {
      if (!alive) return
      // k = frames elapsed at 60fps (0.5 on a 120Hz screen)
      const now = performance.now()
      const k = lastFrame ? Math.max(0.25, Math.min(4, (now - lastFrame) / (1000 / 60))) : 1
      lastFrame = now
      t += (SPEED + spin) * k
      spin *= Math.pow(FRICTION, k)
      if (Math.abs(spin) < 0.00005) spin = 0
      const ease = 1 - Math.pow(1 - LEAN_EASE, k)
      leanX += (targetX - leanX) * ease
      leanY += (targetY - leanY) * ease
      draw()
      animId = requestAnimationFrame(frame)
    }

    resize()
    if (reduceMotion) {
      // Still sphere, no cursor effects, for people who prefer less motion
      draw()
    } else {
      window.addEventListener('mousemove', onMouseMove, { passive: true })
      window.addEventListener('mousedown', onMouseDown)
      window.addEventListener('mouseup', endDrag)
      window.addEventListener('blur', endDrag)
      window.addEventListener('touchstart', onTouchStart, { passive: true })
      window.addEventListener('touchmove', onTouchMove, { passive: true })
      window.addEventListener('touchend', clearPointer, { passive: true })
      window.addEventListener('touchcancel', clearPointer, { passive: true })
      document.addEventListener('mouseleave', clearPointer)
      frame()
    }
    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion) draw()
    })
    ro.observe(canvas)

    this.cleanup = () => {
      alive = false
      cancelAnimationFrame(animId)
      ro.disconnect()
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', endDrag)
      window.removeEventListener('blur', endDrag)
      window.removeEventListener('touchstart', onTouchStart)
      area.style.cursor = ''
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', clearPointer)
      window.removeEventListener('touchcancel', clearPointer)
      document.removeEventListener('mouseleave', clearPointer)
    }
  },
  beforeDestroy () {
    if (this.cleanup) this.cleanup()
  }
}
</script>

<style scoped>
.particle-sphere {
  position: relative;
}
.particle-sphere canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
