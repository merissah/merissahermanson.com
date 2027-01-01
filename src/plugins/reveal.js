// Scroll reveal, in the spirit of pekkahartikainen.fi:
// elements fade and rise into place the first time they scroll into view.
//
//   v-reveal            fade up
//   v-reveal="90"       fade up after a 90ms delay (use to stagger a row)
//   v-reveal:wipe="90"  fade up, and images inside wipe in from the left
//   v-reveal:label      quick fade while the text decodes from random glyphs
//   v-reveal:line       a rule that draws in from the center
//   v-reveal="false"    off (lets a shared component opt out)
//
// The hidden starting state is in main.scss, under prefers-reduced-motion:
// no-preference, so people who prefer less motion see everything at once.

const GLYPHS = '!<>-_\\/[]{}=+*^?#%01'

function decode (el) {
  const text = el.textContent
  if (!text.trim() || el.children.length) return
  const start = performance.now()
  const duration = 520
  const step = now => {
    const p = Math.min(1, (now - start) / duration)
    const solved = Math.floor(p * text.length)
    let out = text.slice(0, solved)
    for (let i = solved; i < text.length; i++) {
      out += text[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    }
    el.textContent = out
    if (p < 1) requestAnimationFrame(step)
    else el.textContent = text
  }
  requestAnimationFrame(step)
}

export default {
  install (Vue) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const supported = 'IntersectionObserver' in window

    const io = supported && !reduceMotion
      ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const el = entry.target
          el.classList.add('rv-in')
          if (el.classList.contains('rv-label')) {
            const delay = parseInt(el.style.getPropertyValue('--rv-delay')) || 0
            setTimeout(() => decode(el), delay)
          }
          io.unobserve(el)
        })
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
      : null

    // this.$revealAll('h2, p, img') in a page's mounted/updated hook gives
    // every match the plain fade-up (paragraphs and list items just fade),
    // staggered within each row. Safe to call
    // again after content loads: elements already set up are skipped.
    Vue.prototype.$revealAll = function (selector) {
      if (!io || !this.$el || !this.$el.querySelectorAll) return
      const counts = new Map()
      this.$el.querySelectorAll(selector).forEach(el => {
        if (el.classList.contains('rv')) return
        const group = el.closest('.row') || el.parentElement
        const n = counts.get(group) || 0
        counts.set(group, n + 1)
        el.classList.add('rv')
        // Body text only fades: dozens of lines each sliding up on their own reads as jitter
        if (el.matches('p, li')) el.classList.add('rv-fade')
        // Stagger in order and stop at the fourth, so a later item never starts before an earlier one
        el.style.setProperty('--rv-delay', Math.min(n, 3) * 90 + 'ms')
        io.observe(el)
      })
    }

    Vue.directive('reveal', {
      inserted (el, binding) {
        if (!io || binding.value === false) return
        el.classList.add('rv')
        if (binding.arg) el.classList.add('rv-' + binding.arg)
        if (typeof binding.value === 'number') el.style.setProperty('--rv-delay', binding.value + 'ms')
        io.observe(el)
      },
      unbind (el) {
        if (io) io.unobserve(el)
      }
    })
  }
}
