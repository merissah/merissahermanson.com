<template>
  <div class="work-index page-dark">
    <vue-headful title="Case studies | Merissa Hermanson" />
    <nav-bar dark />
    <section class="work-hero">
      <b-container>
        <h1>Case studies</h1>
        <p>Thanks for taking a look. These studies cover work that is not public, so please don't share them.</p>
      </b-container>
    </section>
    <section class="work-list">
      <b-container>
        <b-row class="portfolio-section">
          <b-col sm="6" v-for="study in studies" :key="study.slug" class="portfolio-item">
            <router-link :to="`/${study.slug}`">
              <b-img v-if="study.thumb" fluid :src="study.thumb" :alt="study.title" />
              <div v-else class="thumb-placeholder" aria-hidden="true"></div>
              <div class="info">
                <div class="info-content-wrap">
                  <div class="info-content">
                    <h3>{{ study.title }}</h3>
                    <p v-if="study.upcoming">In progress</p>
                  </div>
                </div>
              </div>
            </router-link>
          </b-col>
        </b-row>
      </b-container>
    </section>
    <main-footer dark />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar'
import MainFooter from '@/components/MainFooter'
import studies from './allStudies'

export default {
  name: 'work-index',
  components: { NavBar, MainFooter },
  data () {
    // Ready studies first, then the ones still being written
    return { studies: [...studies.filter(s => !s.upcoming), ...studies.filter(s => s.upcoming)] }
  }
}
</script>

<style lang="scss" scoped>
.work-index {
  background: #0d1820;
  min-height: 100vh;
}
.work-hero {
  padding: 140px 0 30px;
  text-align: center;
  h1 { color: #fff; }
  p { color: #cfd6e0; max-width: 560px; margin: 0 auto; }
}
.work-list {
  padding-bottom: 60px;
  .portfolio-section { margin: 0 auto; justify-content: center; }
}
.thumb-placeholder {
  width: 100%;
  padding-top: 62%;
  background: repeating-linear-gradient(135deg, #1b2834 0 12px, #16222c 12px 24px);
}
</style>
