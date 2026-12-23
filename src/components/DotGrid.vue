<template>
  <canvas ref="canvas" class="dot-grid" aria-hidden="true"></canvas>
</template>

<script>
// Interactive dot grid background. Ported to Vue from the Dot Grid component
// by AI Canvas (https://aicanvas.me/components/dot-grid, MIT license).
// Dots on a regular grid light up and grow slightly near the cursor.
// The pointer is tracked on the window, so the text on top can still be selected.
const SPACING = 20 // px between dot centres
const RADIUS = 130 // hover influence radius
const PEAK_A = 0.92 // fully lit opacity

export default {
  name: 'DotGrid',
  props: {
    // "r,g,b" strings
    dot: { type: String, default: '31,42,51' },
    highlight: { type: String, default: '122,106,238' },
    // resting dot opacity
    baseAlpha: { type: Number, default: 0.25 }
  },
  mounted () {
    const canvas = this.$refs.canvas
    const ctx = canvas.getContext('2d')
    const [r0, g0, b0] = this.dot.split(',').map(Number)
    const [r1, g1, b1] = this.highlight.split(',').map(Number)
    const BASE_A = this.baseAlpha
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let dots = []
    let cw = 0
    let ch = 0
    let mouse = null
    let animId = 0
    let alive = true

    const build = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      cw = rect.width
      ch = rect.height
      if (!cw || !ch) return
      canvas.width = Math.round(cw * dpr)
      canvas.height = Math.round(ch * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      const cols = Math.floor(cw / SPACING) + 2
      const rows = Math.floor(ch / SPACING) + 2
      const ox = (cw % SPACING) / 2
      const oy = (ch % SPACING) / 2
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ x: ox + c * SPACING, y: oy + r * SPACING, b: 0 })
        }
      }
      if (reduceMotion) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, cw, ch)
      const mx = mouse ? mouse.x : -99999
      const my = mouse ? mouse.y : -99999
      const r2 = RADIUS * RADIUS
      for (const d of dots) {
        const dx = d.x - mx
        const dy = d.y - my
        const dist2 = dx * dx + dy * dy
        const tgt = dist2 < r2 ? Math.pow(1 - Math.sqrt(dist2) / RADIUS, 1.5) : 0
        d.b += (tgt > d.b ? 0.16 : 0.07) * (tgt - d.b)
        if (d.b < 0.004) d.b = 0
        const alpha = BASE_A + (PEAK_A - BASE_A) * d.b
        const sz = 1 + d.b * 1.2
        const r = Math.round(r0 + (r1 - r0) * d.b)
        const g = Math.round(g0 + (g1 - g0) * d.b)
        const b = Math.round(b0 + (b1 - b0) * d.b)
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(2)})`
        ctx.fillRect(d.x - sz / 2, d.y - sz / 2, sz, sz)
      }
    }

    const frame = () => {
      if (!alive) return
      draw()
      animId = requestAnimationFrame(frame)
    }

    const updateFromClient = (x, y) => {
      const rect = canvas.getBoundingClientRect()
      mouse = { x: x - rect.left, y: y - rect.top }
    }
    const onMouseMove = e => updateFromClient(e.clientX, e.clientY)
    const onTouchMove = e => {
      const t = e.touches[0]
      if (t) updateFromClient(t.clientX, t.clientY)
    }
    const clearPointer = () => { mouse = null }

    build()
    if (reduceMotion) {
      // Static grid for people who prefer less motion
      draw()
    } else {
      window.addEventListener('mousemove', onMouseMove, { passive: true })
      window.addEventListener('touchmove', onTouchMove, { passive: true })
      window.addEventListener('touchend', clearPointer, { passive: true })
      window.addEventListener('touchcancel', clearPointer, { passive: true })
      document.addEventListener('mouseleave', clearPointer)
      frame()
    }

    const ro = new ResizeObserver(build)
    ro.observe(canvas.parentElement)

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
.dot-grid {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
</style>
