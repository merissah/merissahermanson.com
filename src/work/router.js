import Vue from 'vue'
import Router from 'vue-router'
import WorkIndex from './WorkIndex'
import ComingSoon from './ComingSoon'
import studies from './allStudies'

Vue.use(Router)

// Pages for studies that must never reach the public git repo live in
// src/work/private/ (git-ignored). A file there named after a study's slug in
// PascalCase (navigation -> Navigation.vue) replaces its "in progress" page.
const privatePages = import.meta.glob('./private/*.vue')
const pascal = slug => slug.replace(/(^|-)(\w)/g, (m, d, c) => c.toUpperCase())

const builtIn = {
  'speedtest-intelligence': () => import('./pages/SpeedtestIntelligence.vue'),
  'dd-enterprise': () => import('./pages/DDEnterprise.vue')
}

const studyRoutes = studies.map(study => ({
  path: `/${study.slug}`,
  name: study.slug,
  component: privatePages[`./private/${pascal(study.slug)}.vue`] || builtIn[study.slug] || ComingSoon,
  props: { study }
}))

export default new Router({
  mode: 'history',
  base: '/work/',
  linkActiveClass: 'active',
  scrollBehavior: () => ({ x: 0, y: 0 }),
  routes: [
    { path: '/', name: 'work', component: WorkIndex },
    ...studyRoutes,
    { path: '*', redirect: '/' }
  ]
})
