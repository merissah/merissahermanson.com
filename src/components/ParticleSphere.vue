<template>
  <div class="particle-sphere" aria-hidden="true">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
// Slowly rotating sphere of dots. Based on the Particle Sphere component by
// AI Canvas (https://aicanvas.me/components/particle-sphere, MIT license),
// redrawn on a 2D canvas (no three.js) with round dots in the same colors
// as the DotGrid hero background.
const PARTICLE_COUNT = 1400
const SPEED = 0.0008 // radians per frame (the original turns 5x faster)
const TILT_X = 0.28
// Mouse interaction
const LEAN_YAW = 0.35 // max turn toward the cursor, left/right (radians)
const LEAN_PITCH = 0.22 // max tilt toward the cursor, up/down (radians)
const LEAN_EASE = 0.035 // how quickly the lean follows the cursor
const GLOW_RADIUS = 150 // px around the cursor where dots light up

export default {
  name: 'ParticleSphere',
  props: {
    // "r,g,b" strings, matching DotGrid
    dot: { type: String, default: '207,214,224' },
    highlight: { type: String, default: '122,106,238' }
  },
  mounted () {
    const canvas = this.$refs.canvas
    const ctx = canvas.getContext('2d')
    const [r0, g0, b0] = this.dot.split(',').map(Number)
    const [r1, g1, b1] = this.highlight.split(',').map(Number)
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
      // Upper half leans to the accent blue, lower half to the light gray dots
      const mix = Math.max(0, Math.min(1, (y / r + 1) / 2))
      pts.push({
        x, y, z,
        cr: r0 + (r1 - r0) * mix,
        cg: g0 + (g1 - g0) * mix,
        cb: b0 + (b1 - b0) * mix,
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
    const area = canvas.closest('section') || canvas.parentElement
    const updateFromClient = (clientX, clientY) => {
      const c = canvas.getBoundingClientRect()
      mouse = { x: clientX - c.left, y: clientY - c.top }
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
    const onTouchMove = e => {
      const tp = e.touches[0]
      if (tp) updateFromClient(tp.clientX, tp.clientY)
    }
    const clearPointer = () => {
      mouse = null
      targetX = 0
      targetY = 0
    }

    let t = 0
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
        const r = Math.round(p.cr + (r1 - p.cr) * p.b)
        const g = Math.round(p.cg + (g1 - p.cg) * p.b)
        const b = Math.round(p.cb + (b1 - p.cb) * p.b)
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(2)})`
        // Round dots: squares read as pixels once the sphere is large
        ctx.beginPath()
        ctx.arc(sx, sy, sz / 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const frame = () => {
      if (!alive) return
      t += SPEED
      leanX += (targetX - leanX) * LEAN_EASE
      leanY += (targetY - leanY) * LEAN_EASE
      draw()
      animId = requestAnimationFrame(frame)
    }

    resize()
    if (reduceMotion) {
      // Still sphere, no cursor effects, for people who prefer less motion
      draw()
    } else {
      window.addEventListener('mousemove', onMouseMove, { passive: true })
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
