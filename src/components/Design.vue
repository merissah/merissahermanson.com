<template>
  <div class="design-page page-dark" :id="post">
    <vue-headful
      image="/static/images/og-home.jpg"
      :title="title + ' | Merissa Hermanson'"
    />
    <nav-bar dark />
      <article v-if="post" >
        <header class="study-hero">
          <b-container>
            <project-nav :current="post" />
            <p class="study-hero__eyebrow">Design<template v-if="company"> · {{ company }}</template></p>
            <h1>{{ title }}</h1>
            <div class="study-hero__lede" v-html="content"></div>
            <p class="study-hero__note">Earlier work, from before I moved into design leadership.</p>
            <dl class="study-hero__details">
              <div>
                <dt>Product</dt>
                <dd>{{ product }}</dd>
              </div>
              <div>
                <dt>Ship date</dt>
                <dd v-html="date"></dd>
              </div>
              <div>
                <dt>My role</dt>
                <dd>{{ role }}</dd>
              </div>
            </dl>
            <div v-if="link || iosLink || androidLink" class="study-hero__actions">
              <b-button v-if="link" target="_blank" v-bind:href="link" variant="primary">
                View Site
              </b-button>
              <b-button v-if="iosLink" target="_blank" v-bind:href="iosLink" variant="primary">
                View on the App Store
              </b-button>
              <b-button v-if="androidLink" target="_blank" v-bind:href="androidLink" variant="primary">
                View on Google Play
              </b-button>
            </div>
            <div v-if="image" class="study-cover">
              <img :src="image" :alt="title" />
            </div>
          </b-container>
        </header>
        <section v-if="videosrcs" class="port-section video">
          <b-container>
            <b-row class="video-container">
              <div v-if="type === 'web'" class="video-web web">
                <video-temp v-for="videosrc in videosrcs" v-bind:videosrc="videosrc"></video-temp>
              </div>
              <b-col v-else v-for="videosrc in videosrcs" class="video-app">
                <video-temp v-bind:videosrc="videosrc"></video-temp>
              </b-col>
            </b-row>
          </b-container>
        </section>
        <section class="port-section" v-bind:class="type">
          <b-container>
            <b-row>
              <div v-if="type === 'apps'" v-bind:class="size" v-for="portImg in portImgs">
                <b-img fluid v-bind:src="portImg"/>
              </div>
              <div v-if="!size" class="pic" v-for="portImg in portImgs">
                <b-img fluid v-bind:src="portImg"/>
              </div>
            </b-row>
          </b-container>
        </section>
      </article>
      <b-container>
        <project-nav :current="post" placement="bottom" />
      </b-container>
    <main-footer dark />
  </div>
</template>
<script>
import NavBar from './NavBar'
import MainFooter from './MainFooter'
import VideoTemp from './VideoTemp'
import ProjectNav from './ProjectNav'
  export default {
    name: 'design',
    resource: 'Design',
    components: { NavBar, MainFooter, VideoTemp, ProjectNav },
    props: { 
      post: String,
      videosrc: String,
      portImg: String
    },
    data() {
      return {
        title: '',
        company: '',
        id: '',
        type: 'apps',
        size: '',
        content: '',
        image: '',
        portImgs: [],
        videosrcs: [],
        link: '',
        androidLink: '',
        iosLink: '',
        prototype: '',
        product: '',
        date: '',
        role: ''
      }
    },
    mounted () {
      this.$revealAll('.study-hero h1, .study-hero p, .study-hero dl > div, .study-hero .btn, .port-section h2, .port-section h3, .port-section h4, .port-section h5, .port-section p, .port-section li, .port-section img, .port-section video, .port-section .btn, .large-numbers')
    },
    // Post content arrives after mount, so pick up the new elements too
    updated () {
      this.$revealAll('.study-hero h1, .study-hero p, .study-hero dl > div, .study-hero .btn, .port-section h2, .port-section h3, .port-section h4, .port-section h5, .port-section p, .port-section li, .port-section img, .port-section video, .port-section .btn, .large-numbers')
    },
    beforeMount() {
      if (!this.post) return;
      this.$getResource('post', this.post)
    }
  }
</script>
<style lang="scss" scoped>
  h2, p {
    text-align: left;
  }
  h2 {
    padding-top: 26px;
  }
  h3 {
    padding-bottom: 0px;
  }

  .video-container {
    .col {
      font-size:0;
    }
  }

  .painting-bkg {
    width: 100%;
    height: 300px;
    background-position: center top;
    background-attachment: fixed;
    margin-bottom: 40px;
    text-align: center;
    background-repeat: no-repeat;
  }
  #animations {
    background-image: url(/static/images/bnr-animations.jpg);
    background-size: 900px;
  }

  #sensorly-apps .video {
    background-color: transparent;
    padding-top:30px;
  }

  #signalinsights {
    .col-lg-4 {
      max-height:730px;
    }
  }

  .port-section.video {
    padding-bottom: 0;
  }

  .port-section {
    background-color:#edf2f7;
    padding-bottom:50px;
    img {
      margin:50px auto 0;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12), 0 3px 3px rgba(0, 0, 0, 0.14);
    }
    h4 {
      display:none;
    }
  }
  .web {
    margin:auto;
    img, video {
      background: url(/static/images/browser.svg) no-repeat top center;
      background-size: 101.5%;
      max-width:819px;
      width:100%;
      padding-top:50px;
    }
    video {
      box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
    }
    .pic, .video-container {
      margin:auto;
      text-align: center;
    }
  }
 .video-container {
    align-items: flex-end;
    justify-content: flex-end;
  }
  .video-app video {
    width: 100%;
    max-width: 300px;
  }
  .video-web {
    margin-top:50px;
  }

  .port-button {
    text-align: center;
  }
  @media screen and (min-width: 992px) and (max-width: 1199px) {
    .port-section {
      .col-lg-4 {
        max-height: 540px;
      }
    }
  }
  @media screen and (min-width: 768px) and (max-width: 991px) {
    .port-section {
      &.apps.before {
        .col-md-6:nth-child(3n - 2) {
          -ms-flex: 0 0 100%;
          flex: 0 0 100%;
          max-width: 100%;
        }
        h4 {
          margin-top:80px;
        }
        .compare {
          margin-top:10px;
        }
      }
    }
  }
  @media screen and (max-width: 767px) {
    .port-section {
      &.apps.before {
        h4 {
          margin-top:70px;
        }
        p{
          margin-bottom:0;
        }
        .compare {
          margin-top:20px;
        }
      }
      .col-lg-4 {
        max-height:100%;
      }
      .col-md-6 {
        text-align:center;
      }
    }

  }
</style>