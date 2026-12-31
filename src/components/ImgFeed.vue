<template>
  <b-row align-v="stretch" class="portfolio-section" :class="{ 'art-grid': art }">
    <b-col sm="6" v-for="(image, i) in images" :key="image.id" class="portfolio-item" :class="art" v-reveal:wipe="reveal ? (i % 2) * 90 : false">
      <router-link v-on:click.native="scrollToTop" v-if="!art" :to="`${imgCategory}/${image.id}`">
        <b-img fluid :src="image.src" :alt="image.title"/>
        <div class="info">
          <div class="info-content-wrap">
            <div class="info-content">
              <h3>{{ image.title }}</h3>
            </div>
          </div>
        </div>
      </router-link>
      <a v-if="art" :href="image.src.replace('-sm','')">
        <b-img fluid :src="image.src" :alt="image.title"/>
        <div class="info">
          <div class="info-content-wrap">
            <div class="info-content">
              <h3>{{ image.title }}</h3>
              <p>{{ image.size }}</p>
            </div>
          </div>
        </div>
      </a>
    </b-col>
    <!-- Extra tiles in the same grid (the homepage's locked case studies) -->
    <slot :count="images.length"></slot>
  </b-row>
</template>

<script>
import '../plugins/resource/simplelightbox.js'

export default {
  name: 'img-feed',
  resource: 'ImgFeed',
  props: ['imgCategory', 'art', 'reveal'],

  data() {
    return {
      images: []
    }
  },
  beforeMount() {
    this.$getResource(this.imgCategory)
      .then(images => {
        this.images = images
        // The lightbox has to attach after the images are on the page,
        // otherwise clicking a painting opens the raw image file instead.
        if (this.art) {
          this.$nextTick(() => {
            this.lightbox = $(this.$el).find('a').simpleLightbox()
          })
        }
      })
  },
  beforeDestroy() {
    if (this.lightbox) this.lightbox.destroy()
  },
  methods: { 
           scrollToTop() {
                window.scrollTo(0,0);
           }
        }
}
</script>
<style lang="scss" scoped>

@import '../assets/sass/simplelightbox.scss';

  /* Paintings: a centered grid that always fills the row,
     4 columns on large screens, 3 on medium, 2 on small */
  .art-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
    max-width: 1110px;
    margin: 0 auto 20px;
    padding: 0;
  }
  .art-grid .portfolio-item.art {
    flex: none;
    width: 100%;
    max-width: none;
    margin: 0;
    text-align: center;
    img {
      padding: 0;
      margin: 0;
      width: 100%;
    }
  }
  @media screen and (max-width: 1199px) {
    .art-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  @media screen and (max-width: 767px) {
    .art-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
  }

</style>
