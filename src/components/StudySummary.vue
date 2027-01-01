<template>
  <div class="study-page page-dark study-text study-summary">
    <vue-headful
      image="/static/images/og-home.jpg"
      :title="`${summary.title} Case Study Summary | Merissa Hermanson`"
      :description="summary.description"
    />
    <nav-bar dark />
    <article>
      <header class="study-hero">
        <b-container>
          <project-nav :current="summary.slug" />
          <div class="study-summary__notice" role="note">
            <p>
              <strong>This is a short summary.</strong> The full case study, with the research, design iterations and
              final screens, is password protected.
            </p>
            <div class="study-summary__actions">
              <a class="btn btn-primary btn-filled" :href="`/work/${summary.slug}`"><span class="btn-lock" aria-hidden="true"></span>Read the full case study</a>
              <a class="btn btn-secondary" href="mailto:merissa.hermanson@gmail.com">Email me for the password</a>
            </div>
          </div>
          <p class="study-hero__eyebrow">Case study summary · {{ summary.company }}</p>
          <h1>{{ summary.title }}</h1>
          <p class="study-hero__lede">{{ summary.lede }}</p>
          <small v-if="summary.note" class="study-hero__note">{{ summary.note }}</small>
          <dl class="study-hero__details">
            <div v-for="d in summary.details" :key="d.label">
              <dt>{{ d.label }}</dt>
              <dd>{{ d.value }}</dd>
            </div>
          </dl>
          <ul v-if="summary.stats" class="study-stats">
            <li v-for="s in summary.stats" :key="s.label">
              <span class="study-stats__num">{{ s.num }}</span><span>{{ s.label }}</span>
            </li>
          </ul>
          <div v-if="summary.image" class="study-cover">
            <img :src="summary.image" :alt="summary.imageAlt" />
          </div>
        </b-container>
      </header>

      <section v-for="s in summary.sections" :key="s.heading" class="port-section">
        <b-container>
          <h2>{{ s.heading }}</h2>
          <p v-for="(p, i) in s.paragraphs" :key="i">{{ p }}</p>
          <ul v-if="s.stats" class="study-stats">
            <li v-for="st in s.stats" :key="st.label">
              <span class="study-stats__num">{{ st.num }}</span><span>{{ st.label }}</span>
            </li>
          </ul>
          <ol v-if="s.grid" class="study-summary__grid">
            <li v-for="g in s.grid" :key="g.title">
              <span class="study-summary__grid-label">{{ g.label }}</span>
              <strong>{{ g.title }}</strong>
              <span>{{ g.text }}</span>
            </li>
          </ol>
          <ul v-if="s.bullets">
            <li v-for="(b, i) in s.bullets" :key="i">
              <template v-if="b.lead"><strong>{{ b.lead }}</strong> {{ b.text }}</template>
              <template v-else>{{ b }}</template>
            </li>
          </ul>
        </b-container>
      </section>

      <section class="port-section study-summary__more">
        <b-container>
          <h2>Read the full case study</h2>
          <p>
            The full case study, with the research, design iterations and final screens, is password protected.
            If you'd like the password, email me.
          </p>
          <div class="study-summary__actions">
            <a class="btn btn-primary btn-filled" :href="`/work/${summary.slug}`"><span class="btn-lock" aria-hidden="true"></span>Read the full case study</a>
            <a class="btn btn-secondary" href="mailto:merissa.hermanson@gmail.com">Email me for the password</a>
          </div>
        </b-container>
      </section>
    </article>
    <b-container>
      <project-nav :current="summary.slug" placement="bottom" />
    </b-container>
    <main-footer dark />
  </div>
</template>

<script>
import NavBar from './NavBar'
import MainFooter from './MainFooter'
import ProjectNav from './ProjectNav'
import summaries from '../summaries'

// Public summary of a password-protected case study (/work/...), so people and
// AI tools that can't sign in still get the story. The text lives in
// src/summaries.js.
export default {
  name: 'study-summary',
  components: { NavBar, MainFooter, ProjectNav },
  props: {
    slug: { type: String, required: true }
  },
  // Opened from a home page tile, start at the top rather than the tile's scroll position
  mounted () {
    window.scrollTo(0, 0)
  },
  computed: {
    summary () {
      return summaries[this.slug]
    }
  }
}
</script>

<style lang="scss">
// Not scoped: these override the shared study page styles in main.scss.
#app .study-summary {
  // A summary is short, so its sections sit closer together than a full study's.
  // (.page-dark repeated to outrank main.scss's study-text rule.)
  &.page-dark.study-text .port-section {
    padding-bottom: 16px;
    h2 {
      padding-top: 16px;
    }
  }
  &.page-dark.study-text .study-hero + .port-section h2 {
    padding-top: 48px;
  }
  // "Read the full case study": filled violet with a lock, the page's main action
  .btn-filled {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    &,
    &.btn-primary {
      background-color: #7a6aee;
      border-color: #7a6aee;
      color: #fff;
    }
    &.btn-primary:hover,
    &.btn-primary:focus,
    &.btn-primary:active,
    &.btn-primary:not(:disabled):not(.disabled):active {
      background-color: #6552e6;
      border-color: #6552e6;
      color: #fff;
    }
  }
  // Lock drawn in CSS, the same shape as the home page tiles used
  .btn-lock {
    position: relative;
    flex: none;
    width: 10px;
    height: 8px;
    margin-top: 4px;
    border-radius: 2px;
    background: currentColor;
    &::before {
      content: '';
      position: absolute;
      left: 2px;
      top: -5px;
      width: 6px;
      height: 7px;
      border: 1.5px solid currentColor;
      border-bottom: 0;
      border-radius: 3px 3px 0 0;
    }
  }
  // Between the previous / next links and the title
  .study-summary__notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    margin: 8px 0 32px;
    padding: 16px 20px;
    border: 1px solid rgba(207, 214, 224, 0.15);
    border-left: 3px solid #7a6aee;
    border-radius: 6px;
    background: rgba(122, 106, 238, 0.08);
    .study-summary__actions {
      margin-top: 0;
    }
    // Text and buttons share one line when there's room
    p {
      flex: 1 1 480px;
      margin: 0;
      color: #cfd6e0;
      font-size: 16px;
      line-height: 24px;
    }
    strong {
      color: #fff;
      font-weight: 600;
    }
  }
  // Bold lead-ins on bullets
  .port-section li strong {
    color: #fff;
    font-weight: 600;
  }
  .port-section .study-stats {
    margin: 8px 0 24px;
  }
  // Outranks study-text's list item padding
  &.page-dark.study-text .port-section .study-summary__grid li {
    padding: 16px;
  }
  // Research rounds side by side
  .study-summary__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin: 8px 0 16px;
    padding: 0;
    list-style: none;
    li {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 16px;
      border: 1px solid rgba(207, 214, 224, 0.15);
      border-radius: 6px;
      color: #cfd6e0;
      font-size: 14px;
      line-height: 20px;
    }
    strong {
      color: #fff;
      font-size: 16px;
      line-height: 22px;
    }
  }
  .study-summary__grid-label {
    color: #798a99;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  @media (max-width: 991px) {
    .study-summary__grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media (max-width: 575px) {
    .study-summary__grid {
      grid-template-columns: 1fr;
    }
  }
  .study-summary__more p {
    max-width: 820px;
  }
  .study-summary__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 16px;
  }
}
</style>
