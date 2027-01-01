import Vue from 'vue'
import Router from 'vue-router'
import Home from '@/components/Home'
import Art from '@/components/Art'
import Design from '@/components/Design'
import DownDetector from '@/components/DownDetector'
import StudySummary from '@/components/StudySummary'
import Leadership from '@/components/Leadership'
import summaries from '@/summaries'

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
    { path: '/leadership', name: 'leadership', component: Leadership },
    { path: '/study/downDetector', name: 'down-detector', component: DownDetector, props: true },
    // Public summaries of the password-protected studies, which link on to /work/.
    ...Object.values(summaries).map(s => ({ path: s.route, component: StudySummary, props: { slug: s.slug } })),
    { path: '/study/caseStudies', component: toWork('') },
    { path: '/study/cellAnalytics', component: toWork('') },
    { path: '/work', component: toWork('') },
    { path: '/work/*', component: toWork('') },
    { path: '/design/:post', name: 'design', component: Design, props: true }
  ]
})
