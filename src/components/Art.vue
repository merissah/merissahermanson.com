<template>
  <div class="art-page page-dark">
    <vue-headful title="Paintings | Merissa Hermanson" />
    <nav-bar dark />
      <div class="jumbotron painting-bkg">
      </div>
      <b-container class="portfolio-content">
        <b-row class="portfolio-section">
          <b-col col sm="12">
            <h3 v-reveal:label>Oil & Acrylic</h3>
            <hr v-reveal:line="150" />
          </b-col>
        </b-row>
        <img-feed art="art" img-category="paintings" :reveal="true"></img-feed>
        <b-row class="portfolio-section">
          <b-col col sm="12">
            <h3 v-reveal:label>Watercolor</h3>
            <hr v-reveal:line="150" />
          </b-col>
        </b-row>
        <img-feed art="art" img-category="watercolors" :reveal="true"></img-feed>
        <b-row class="portfolio-section">
          <b-col col sm="12">
            <h3 v-reveal:label>Charcoal</h3>
            <hr v-reveal:line="150" />
          </b-col>
        </b-row>
       <img-feed art="art" img-category="charcoal" :reveal="true"></img-feed>
      </b-container>
    <main-footer dark />
  </div>
</template>
<script>
import NavBar from './NavBar'
import MainFooter from './MainFooter'
import ImgFeed from './ImgFeed'

  export default {
    name: 'art',
    resource: 'art',
    components: { NavBar, ImgFeed, MainFooter},
    props: { 
      post: String
    }
  }
</script>
<style lang="scss" scoped>
  .painting-bkg {
    background-image: url(/static/images/bnr-painting.jpg);
    background-size: contain;
    max-width: 100%;
    height: 300px;
    background-position: center top;
    background-attachment: fixed;
    margin-bottom: 40px;
    text-align: center;
    background-repeat: no-repeat;
  }
  .art-page {
    text-align:center;
  }
  @media screen and (max-width: 1199px) {
    .painting-bkg {
      background-size: 1180px auto;
    }
  }
</style>
<style lang="scss" src="../assets/sass/simplelightbox.scss"></style>