<template>
  <div class="coming-soon page-dark">
    <vue-headful :title="`${study.title} | Merissa Hermanson`" />
    <nav-bar dark />
    <b-container>
      <h1>{{ study.title }}</h1>
      <p>This case study is still being written. Check back soon.</p>
      <router-link class="btn btn-primary" to="/">All case studies</router-link>
    </b-container>
    <main-footer dark />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar'
import MainFooter from '@/components/MainFooter'

export default {
  name: 'coming-soon',
  components: { NavBar, MainFooter },
  props: { study: { type: Object, required: true } }
}
</script>

<style lang="scss" scoped>
.coming-soon {
  background: #0d1820;
  min-height: 100vh;
  text-align: center;
  .container { padding: 160px 15px 120px; }
  h1 { color: #fff; }
  p { color: #cfd6e0; margin-bottom: 30px; }
}
</style>
