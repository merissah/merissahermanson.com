import Vue from 'vue'
import Router from 'vue-router'
import Home from '@/components/Home'
import Art from '@/components/Art'
import Design from '@/components/Design'
import DownDetector from '@/components/DownDetector'

Vue.use(Router)

// Studies that moved behind the password on /work/. A full page load (not a
// router change) so the browser asks for the password.
const toWork = path => ({
  render: () => null,
  created () { window.location.replace(`/work/${path}`) }
})

export default new Router({
  mode: 'history',
  linkActiveClass: 'active',
  routes: [
    { path: '*', redirect: '/' },
    { path: '/', name: 'home', component: Home },
    { path: '/index', name: 'index', component: Home },
    { path: '/paintings', name: 'art', component: Art },
    { path: '/study/downDetector', name: 'down-detector', component: DownDetector, props: true },
    { path: '/study/ddEnterprise', component: toWork('dd-enterprise') },
    { path: '/study/caseStudies', component: toWork('') },
    { path: '/study/speedtestIntelligence', component: toWork('speedtest-intelligence') },
    { path: '/study/cellAnalytics', component: toWork('') },
    { path: '/work', component: toWork('') },
    { path: '/work/*', component: toWork('') },
    { path: '/design/:post', name: 'design', component: Design, props: true }
  ]
})
