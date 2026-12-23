<template>
  <b-row align-v="stretch" class="portfolio-section">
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

  .portfolio-item.art {
    text-align: center;
    -ms-flex: 0 0 22.6%;
    flex: 0 0 22.6%;
    max-width: 22.6%;
    img {
      padding:0;
      margin:0;
    }
  }
   @media screen and (min-width: 768px) and (max-width: 991px) {
    .portfolio-item.art {
      -ms-flex: 0 0 46.8%;
      flex: 0 0 46.8%;
      max-width: 46.8%;
    }
  }
  @media screen and (max-width: 767px) {
    .portfolio-item.art {
      -ms-flex: 0 0 45.85%;
      flex: 0 0 45.85%;
      max-width: 45.85%;
    }
  }

</style>
