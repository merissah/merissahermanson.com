// Older libraries in this site expect browser globals that webpack used to
// provide. This module must be imported before anything that uses them.
import jQuery from 'jquery'

// animatescroll, simplelightbox and several components use $ / jQuery
// (previously injected by webpack's ProvidePlugin).
window.$ = window.jQuery = jQuery

// Some older browser libraries look for a Node-style `global`.
window.global = window
