// Entry for the password-protected case studies served under /work/.
// It is built separately (vite build --mode work) into dist/work/, so none of
// this text ends up in the public site bundle.
import '../plugins/legacy-globals.js'
import Vue from 'vue'
import App from '../App'
import router from './router'
import BootstrapVue from 'bootstrap-vue'
import VueHeadful from 'vue-headful'
import reveal from '../plugins/reveal'

import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import '../assets/sass/main.scss'
import '../plugins/resource/animatescroll.js'

Vue.use(BootstrapVue)
Vue.use(reveal)
Vue.component('vue-headful', VueHeadful)

Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>'
})
