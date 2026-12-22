// Older libraries in this site expect browser globals that webpack used to
// provide. This module must be imported before anything that uses them.
import jQuery from 'jquery'

// animatescroll, simplelightbox and several components use $ / jQuery
// (previously injected by webpack's ProvidePlugin).
window.$ = window.jQuery = jQuery

// GSAP 1.x (bundled in ks-vue-scrollmagic) attaches TweenMax, TimelineMax,
// Linear etc. to `global` when it exists; Home.vue uses them as globals.
window.global = window
