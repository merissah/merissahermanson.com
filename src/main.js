// Must come first: later imports expect a global jQuery.
import './plugins/legacy-globals.js'
// The full Vue build (with template compiler) is aliased in vite.config.js.
import Vue from 'vue'
import App from './App'
import router from './router'
import BootstrapVue from 'bootstrap-vue'
import KsVueScrollmagic from 'ks-vue-scrollmagic'
import VueHeadful from 'vue-headful'
import * as resources from './resources'
import resource from './plugins/resource'
import reveal from './plugins/reveal'

import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import './assets/sass/main.scss'
import './plugins/resource/animatescroll.js'

Vue.use(BootstrapVue)
Vue.use(KsVueScrollmagic)
Vue.use(reveal)
Vue.component('vue-headful', VueHeadful)

Vue.use(resource, {
  resources,
  endpoint: '/static/strings'
})

Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>'
})
