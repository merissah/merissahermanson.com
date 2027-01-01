<template>
  <b-row align-v="stretch" class="portfolio-section" :class="{ 'art-grid': art }">
    <b-col sm="6" v-for="(image, i) in images" :key="image.id" class="portfolio-item" :class="art" v-reveal:wipe="reveal ? (i % 2) * 90 : false">
      <router-link v-on:click.native="scrollToTop" v-if="!art" :to="`${imgCategory}/${image.id}`">
        <div class="tile-media">
          <!-- With a caption, the caption names the tile; the image and hover overlay
               stay out of the page text (the overlay title is drawn by CSS from data-text) -->
          <b-img fluid :src="image.src" :alt="captions && caption(image) ? '' : image.title"/>
          <div class="info" :aria-hidden="captions && caption(image) ? 'true' : null">
            <div class="info-content-wrap">
              <div class="info-content">
                <h3 v-if="captions && caption(image)" :data-text="image.title"></h3>
                <h3 v-else>{{ image.title }}</h3>
              </div>
            </div>
          </div>
        </div>
        <div v-if="captions && caption(image)" class="tile-caption">
          <p class="tile-company">{{ caption(image).company }}</p>
          <h4 class="tile-title">{{ caption(image).title }}</h4>
          <p class="tile-blurb">{{ caption(image).blurb }}</p>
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
import projects from '../projects'

export default {
  name: 'img-feed',
  resource: 'ImgFeed',
  // captions: show the company, title and one-line description under each tile
  props: ['imgCategory', 'art', 'reveal', 'captions'],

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
    },
    caption(image) {
      return projects.find(p => p.path === `/${this.imgCategory}/${image.id}`)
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
