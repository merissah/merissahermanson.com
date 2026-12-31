<template>
  <nav class="project-nav" :class="`project-nav--${placement}`" :aria-label="placement === 'top' ? 'Projects' : 'More projects'">
    <component :is="tag(prev)" v-bind="linkProps(prev)" class="project-nav__link project-nav__link--prev" @click.native="toTop">
      <span class="project-nav__label"><span class="project-nav__arrow" aria-hidden="true">←</span> {{ prev.home ? 'Back to' : 'Previous project' }}</span>
      <span class="project-nav__title">{{ prev.title }}</span>
    </component>
    <component :is="tag(next)" v-bind="linkProps(next)" class="project-nav__link project-nav__link--next" @click.native="toTop">
      <span class="project-nav__label">{{ next.home ? 'Back to' : 'Next project' }} <span class="project-nav__arrow" aria-hidden="true">→</span></span>
      <span class="project-nav__title">{{ next.title }}</span>
    </component>
  </nav>
</template>

<script>
import projects from '../projects'

// The first project's Previous and the last project's Next go to the home page
const home = { id: 'home', title: 'Home', path: '/', home: true }

export default {
  name: 'project-nav',
  props: {
    // The current project's id in src/projects.js
    current: { type: String, required: true },
    // top: above the page title. bottom: before the footer. Both look the same, mirrored.
    placement: { type: String, default: 'top' }
  },
  computed: {
    index () {
      return projects.findIndex(p => p.id === this.current)
    },
    prev () {
      return this.index > 0 ? projects[this.index - 1] : home
    },
    next () {
      return this.index < projects.length - 1 ? projects[this.index + 1] : home
    }
  },
  methods: {
    // The public site and the password-protected studies (/work/) are two
    // separate apps. A project in the same app opens with a router link; one in
    // the other app loads as a new page.
    inWorkApp () {
      return (this.$router.options.base || '').startsWith('/work')
    },
    // On the public site a password-protected study opens its public summary
    target (project) {
      return !this.inWorkApp() && project.summary ? project.summary : project.path
    },
    isWork (project) {
      return this.target(project).startsWith('/work/')
    },
    tag (project) {
      return this.isWork(project) === this.inWorkApp() ? 'router-link' : 'a'
    },
    linkProps (project) {
      const path = this.target(project)
      if (this.tag(project) === 'a') return { href: path }
      return { to: this.inWorkApp() ? path.slice('/work'.length) : path }
    },
    toTop () {
      window.scrollTo(0, 0)
    }
  }
}
</script>

<style lang="scss">
$dk-bg: #0d1820;
$dk-surface: #1b2730;
$dk-text: #cfd6e0;
$dk-muted: #798a99;
$accent: #7A6AEE;

#app .page-dark .project-nav {
  display: flex;
  justify-content: space-between;
  gap: 16px;

  .project-nav__link {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-width: 48%;
    color: $dk-text;
    text-decoration: none;
    &:hover .project-nav__title,
    &:focus .project-nav__title {
      color: lighten($accent, 12%);
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-thickness: 1px;
    }
    &:focus-visible {
      outline: 2px solid #b7adff;
      outline-offset: 4px;
    }
  }
  &__link--next {
    align-items: flex-end;
    text-align: right;
  }
  &__arrow {
    display: inline-block;
    transition: transform 0.2s;
  }
  &__link--prev:hover .project-nav__arrow { transform: translateX(-3px); }
  &__link--next:hover .project-nav__arrow { transform: translateX(3px); }
  &__label {
    color: $dk-muted;
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  &__title {
    color: #fff;
    font-size: 20px;
    font-weight: 300;
    line-height: 28px;
    transition: color 0.2s;
  }

  // Top sits above the page title, bottom above the footer; a rule separates each from the page
  &--top {
    margin-bottom: 40px;
    padding-bottom: 24px;
    border-bottom: 1px solid rgba(207, 214, 224, 0.15);
  }
  &--bottom {
    padding: 32px 0 48px;
    border-top: 1px solid rgba(207, 214, 224, 0.15);
  }
}

@media (max-width: 767px) {
  #app .page-dark .project-nav__title {
    font-size: 17px;
    line-height: 24px;
  }
}
</style>
