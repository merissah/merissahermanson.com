<template>
  <div class="home home-dark">
    <vue-headful
      image="/static/images/og-home.jpg"
      title="Merissa Hermanson | Design Leader"
      description="I’m a Senior Manager of Product Design with 16+ years of experience in enterprise software, AI experiences, and design systems. I lead and grow design teams that turn ambiguous customer problems into clear, scalable experiences."
    />
    <nav-bar dark />
    <section class="hero" id="start">
      <div class="hero-glow" aria-hidden="true"></div>
      <dot-grid dot="207,214,224" highlight="122,106,238" :base-alpha="0.22" />
      <particle-sphere class="hero-sphere" />
      <div class="hero-inner">
        <div class="hero-main">
          <h1 class="hero-name">Merissa Hermanson</h1>
          <p class="hero-role">Senior Manager, Product Design</p>
          <p class="hero-intro">Product design leader with 16+ years shaping complex enterprise software, AI experiences, and design systems. Combines hands-on design expertise with strategic leadership to build strong teams, align stakeholders, and turn ambiguous customer and business problems into cohesive product strategies and scalable experiences.</p>
          <div class="hero-actions">
            <router-link class="btn btn-primary btn-filled" to="/leadership">How I lead</router-link>
            <a class="btn btn-secondary" href="/#about" @click.prevent="scrollTo('#about')">See my profile</a>
          </div>
        </div>
      </div>
    </section>
    <section id="about">
      <b-container class="container">
        <h2 v-reveal>About</h2>
        <hr class="about-rule" v-reveal:line="150" />
        <div class="about-intro" v-reveal>
          <img class="about-photo" src="/static/images/about-merissa.jpg" alt="Merissa Hermanson" width="240" height="240" />
          <div class="about-story">
            <p>I’m Merissa, a product design leader in the greater Seattle area. Product design brings together my two loves: art and psychology. I find people fascinating, and I love using visual communication to make their work easier.</p>
            <p>Art came first. I painted through high school and college, earned a Bachelor of Fine Arts, and photographed people professionally, from families and babies to portraits and a few weddings. Some of that work is below. I started my career as a graphic designer, building online training and mobile health apps, then moved into product design. For years I was the only designer on my teams, doing everything from user research to front-end code. Since then I’ve grown from principal designer to senior manager. I lead design system and cross-product teams, and design complex enterprise software, including AI experiences.</p>
          </div>
        </div>
        <div class="about-more">
        <p class="about-lead" v-reveal>I bring three habits to every team:</p>
        <b-row>
          <b-col md="4" v-reveal="0">
            <div class="title">
              <div class="about-habit">
                <img class="about-icon" src="/static/images/dark/about-leadership.svg" alt="" width="40" height="40" />
                <h3>People first</h3>
              </div>
              <p>Great work comes from teams with trust and room to grow. <router-link class="about-link" to="/leadership">How I lead</router-link></p>
            </div>
          </b-col>
          <b-col md="4" v-reveal="90">
            <div class="title">
              <div class="about-habit">
                <img class="about-icon" src="/static/images/dark/about-ai.svg" alt="" width="40" height="40" />
                <h3>AI-assisted design</h3>
              </div>
              <p>I use AI to move faster, work more closely with engineering, and raise quality.</p>
            </div>
          </b-col>
          <b-col md="4" v-reveal="180">
            <div class="title">
              <div class="about-habit">
                <img class="about-icon" src="/static/images/dark/about-data.svg" alt="" width="40" height="40" />
                <h3>Data over guessing</h3>
              </div>
              <p>Test with real people, learn and iterate.</p>
            </div>
          </b-col>
        </b-row>
        </div>
      </b-container>
    </section>
    <section id="portfolio">
      <b-container>
        <h2 v-reveal>Portfolio</h2>
          <b-row class="portfolio-section" id="case-studies">
            <b-col sm="12">
              <h3 v-reveal:label>Case studies</h3>
              <hr v-reveal:line="150" />
            </b-col>
            <img-feed img-category="study" :reveal="true" :captions="true">
              <template #default>
                <b-col sm="6" v-for="study in lockedStudies" :key="study.slug" class="portfolio-item" :style="{ order: tileOrder[study.slug] }" v-reveal:wipe="((tileOrder[study.slug] - 1) % 2) * 90">
                  <component :is="tileLink(study.slug).tag" v-bind="tileLink(study.slug).props">
                    <div class="tile-media">
                      <!-- The caption below names the tile, so the image, placeholder and hover
                           overlay stay out of the page text (labels drawn by CSS from data-text)
                           and AI tools and screen readers read the title once -->
                      <b-img v-if="tileThumb(study)" fluid :src="tileThumb(study)" alt="" @error="$set(failedThumbs, study.slug, true)" />
                      <template v-else>
                        <!-- Empty image the shape of the other thumbnails, so this tile sizes like them -->
                        <b-img fluid :src="blankThumb" alt="" />
                        <div class="coming-soon" aria-hidden="true">
                          <h4 data-text="Coming soon"></h4>
                        </div>
                      </template>
                      <!-- Signed out, the tile opens the public summary; signed in, the full study -->
                      <span v-if="!signedIn && summaries[study.slug]" class="lock-badge" data-tooltip="The full case study is password protected. Email me for the password.">Summary only</span>
                      <div class="info" aria-hidden="true">
                        <div class="info-content-wrap">
                          <div class="info-content">
                            <h3 :data-text="study.title"></h3>
                            <p :data-text="signedIn || !summaries[study.slug] ? 'Read the case study' : 'Read the summary'"></p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-if="project(study.slug)" class="tile-caption">
                      <p class="tile-company">{{ project(study.slug).company }}</p>
                      <h4 class="tile-title">{{ study.title }}</h4>
                      <p class="tile-blurb">{{ project(study.slug).blurb }}</p>
                    </div>
                  </component>
                </b-col>
              </template>
            </img-feed>
          </b-row>
          <b-row class="portfolio-section" id="web">
            <b-col col sm="12">
              <h3 v-reveal:label>Earlier design work</h3>
              <hr v-reveal:line="150" />
            </b-col>
            <img-feed img-category="design" :reveal="true" :captions="true"></img-feed>
          </b-row>
      </b-container>
    </section>
    <section id="other-works">
      <h3 v-reveal:label>Other work</h3>
      <hr v-reveal:line="150" />
      <div class="other-cards">
        <a href="/paintings" v-reveal="0">
          <img src="/static/images/dark/painting.svg" alt="" width="72" height="72" />
          <h3>Painting</h3>
        </a>
        <a href="http://www.merissahermanson.com/photography" target="_blank" v-reveal="90">
          <img src="/static/images/dark/photography.svg" alt="" width="72" height="72" />
          <h3>Photography</h3>
        </a>
      </div>
    </section>
    <section id="experience">
      <div class="container">
        <h2 v-reveal>Experience</h2>
        <hr class="experience-rule" v-reveal:line="150" />
        <div class="experience-list">
          <div v-for="job in experience" :key="job.company" class="experience-company" v-reveal>
            <div class="experience-org">
              <h3>{{ job.company }}</h3>
              <p>{{ job.note }}</p>
            </div>
            <div class="experience-roles">
              <div v-for="role in job.roles" :key="role.title" class="experience-role">
                <h4>{{ role.title }}<span v-if="role.dates"> · {{ role.dates }}</span></h4>
                <ul>
                  <li v-for="item in role.items" :key="item.text">
                    {{ item.text }}
                    <component v-if="item.link" :is="projectLink(item.link).tag" v-bind="projectLink(item.link).props" class="experience-link">{{ item.linkText || 'Case study' }} →</component>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="experience-company" v-reveal>
            <div class="experience-org">
              <h3>Education</h3>
            </div>
            <div class="experience-roles">
              <ul class="experience-education">
                <li>Bachelor of Fine Arts, Tennessee Technological University</li>
                <li>Digital Design Diploma, Art Institute of Pittsburgh</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="reading">
      <div class="container">
        <h2 v-reveal>Reading list</h2>
        <p v-reveal:label="100">Some of my favorite books.</p>
        <ul class="row">
          <template v-for="(read, i) in reads">
            <li class="col-md-3 col-sm-6 col-6" v-reveal:wipe="(i % 4) * 90">
              <b-img-lazy fluid v-bind:src="read.img" :alt="read.title"/>
            </li>
          </template>
        </ul>
      </div>
    </section>
    <section id="contact">
      <div class="container">
        <h2 v-reveal>Contact</h2>
        <p v-reveal="90">Whether you're growing a design team or want to talk about <router-link class="contact-link" to="/leadership">design leadership</router-link>, I'd be glad to connect.</p>
        <div class="contact-actions" v-reveal="180">
          <a class="btn btn-primary" href="https://www.linkedin.com/in/merissa-hermanson-8758588b/" target="_blank" rel="noopener">Connect on LinkedIn</a>
          <a class="btn btn-secondary" href="mailto:merissa.hermanson@gmail.com">Email me</a>
        </div>
      </div>
    </section>
    <main-footer dark />
  </div>
</template>
<script>
import NavBar from './NavBar'
import ImgFeed from './ImgFeed'
import MainFooter from './MainFooter'
import DotGrid from './DotGrid'
import ParticleSphere from './ParticleSphere'
// Titles and public thumbnails only; the studies themselves are in the
// separate /work/ bundle.
import studies from '../work/studies'
import summaries from '../summaries'
import { isSignedIn } from '../workSignIn'
import projects from '../projects'
  export default {
    name: 'home',
    components: { NavBar, ImgFeed, MainFooter, DotGrid, ParticleSphere },
    resource: 'Home',
    mounted () {
      this.signedIn = isSignedIn()
    },
    methods: {
      // Locked tiles open the public summary, which links on to the full study.
      // Visitors already signed in to /work/ go straight to the full study.
      tileLink (slug) {
        if (this.signedIn || !summaries[slug]) return { tag: 'a', props: { href: `/work/${slug}` } }
        return { tag: 'router-link', props: { to: summaries[slug].route } }
      },
      // Tile image: a private one for signed-in visitors, else the public one (or none)
      tileThumb (study) {
        // A stale sign-in hint makes the private image fail; fall back to "Coming soon"
        if (this.signedIn && study.privateThumb && !this.failedThumbs[study.slug]) return study.privateThumb
        return study.thumb
      },
      // Caption details for a tile, from the shared project list
      project (id) {
        return projects.find(p => p.id === id)
      },
      // Experience links: locked studies follow the tile rules; public pages link directly
      projectLink (id) {
        if (summaries[id] || id === 'navigation' || id === 'ai-framework') return this.tileLink(id)
        return { tag: 'router-link', props: { to: this.project(id).path } }
      },
      // Same smooth scroll the nav links use
      scrollTo (target) {
        $(target).animatescroll()
      }
    },
    data() {
      return {
        // A study with no public thumbnail yet shows "Coming soon" in its place
        blankThumb: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1080' height='762'/%3E",
        summaries,
        // Set after mounting: pre-rendered pages are built signed out
        signedIn: false,
        failedThumbs: {},
        lockedStudies: [
          // privateThumb: shown only to visitors signed in to /work/; the image sits behind the
          // login and stays out of the public repo until the design launches
          { slug: 'navigation', title: 'Splunk Unified Navigation', thumb: '', privateThumb: '/work/private/images/case-studies-nav.png' },
          { slug: 'ai-framework', title: 'Splunk AI Assistant Framework', thumb: '/static/images/case-studies-ai.png' },
          // Downdetector Enterprise is left off the home page
          ...studies.filter(s => s.slug !== 'dd-enterprise')
        ],
        // Homepage order of the case study tiles: the public Downdetector study is 4
        // (set in the styles below).
        tileOrder: { navigation: 1, 'ai-framework': 2, 'speedtest-intelligence': 3, 'dd-enterprise': 5 },
        // Work history, from the resume. Keep it public-safe: no unreleased
        // products, ship dates, internal metrics or notes about individuals.
        experience: [
          {
            company: 'Splunk',
            note: 'Acquired by Cisco · 2020–present',
            roles: [
              {
                title: 'Senior Manager, Product Design',
                dates: '2024–present',
                items: [
                  { text: 'Started a cross-product design team to connect siloed products and own end-to-end customer journeys.' },
                  { text: 'Led the design systems team of up to nine designers, coached two through promotions and developed my successor as manager.' },
                  { text: 'Led a refactor of about 75 components into a token-based system with Splunk and Cisco themes.' },
                  { text: 'Designed Splunk’s global navigation while managing the team.', link: 'navigation' }
                ]
              },
              {
                title: 'Principal Product Designer',
                dates: '2020–2024',
                items: [
                  { text: 'Designed a shared AI assistant framework adopted across Splunk product teams.', link: 'ai-framework' },
                  { text: 'Set the global navigation strategy with 10+ teams.' }
                ]
              }
            ]
          },
          {
            company: 'Ookla',
            note: '2018–2020',
            roles: [
              {
                title: 'Product Designer',
                items: [
                  { text: 'As the only product designer, introduced user testing and redesigned the enterprise suite.', link: 'speedtest-intelligence', linkText: 'Speedtest Intelligence' },
                  { text: 'Modernized Downdetector.com, which was nominated for a 2020 Webby Award.', link: 'downdetector' }
                ]
              }
            ]
          },
          {
            company: 'Mosaik',
            note: '2014–2018',
            roles: [
              {
                title: 'UI/UX Designer',
                items: [
                  { text: 'Brought user testing into the Agile process.' },
                  { text: 'Led design and front-end development for TowerSource and Map Elements, and the Sensorly rebrand.' }
                ]
              }
            ]
          },
          {
            company: 'ORAU',
            note: '2011–2014',
            roles: [
              {
                title: 'Graphic Designer, then Instructional Media Developer',
                items: [
                  { text: 'Designed two CDC mobile apps and an online NRC training course.' }
                ]
              }
            ]
          }
        ],
        reads: [
          {img: '/static/images/read-manager.jpg', title: 'The Making of a Manager by Julie Zhuo'},
          {img: '/static/images/read-leaders-eat-last.jpg', title: 'Leaders Eat Last by Simon Sinek'},
          {img: '/static/images/read-dare-to-lead.jpg', title: 'Dare to Lead by Brené Brown'},
          {img: '/static/images/read-multipliers.jpg', title: 'Multipliers by Liz Wiseman'},
          {img: '/static/images/read-learning-to-lead.jpg', title: 'Learning to Lead by Ron Williams'},
          {img: '/static/images/read-culture-code.jpg', title: 'The Culture Code by Daniel Coyle'},
          {img: '/static/images/read-team-one.jpg', title: 'The User Experience Team of One by Leah Buley'},
          {img: '/static/images/read-100.jpg', title: '100 Things Every Designer Needs to Know About People by Susan M. Weinschenk'},
          {img: '/static/images/read-design.jpg', title: 'The Design of Everyday Things by Don Norman'},
          {img: '/static/images/read-think.jpg', title: "Don't Make Me Think, Revisited by Steve Krug"},
          {img: '/static/images/read-lean.jpg', title: 'Lean UX by Jeff Gothelf and Josh Seiden'},
          {img: '/static/images/read-interviewing.jpg', title: 'Interviewing Users by Steve Portigal'}
        ]
      }
    }
  }
</script>

<style lang="scss" scoped>
/* Locked case study cards (link to the password-protected /work/ folder) */
/* Case study thumbnails are all 1080 x 762 so the tiles match each other */
/* The public Downdetector tile comes from img-feed; it goes fourth */
#case-studies ::v-deep .portfolio-item {
  order: 4;
}
.lock-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(13, 24, 32, 0.8);
  color: #fff;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  letter-spacing: 0.02em;
  cursor: help;
  /* Tooltip on hover, drawn from data-tooltip */
  &::after {
    content: attr(data-tooltip);
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    width: 230px;
    padding: 8px 12px;
    border: 1px solid rgba(207, 214, 224, 0.2);
    border-radius: 6px;
    background: #0d1820;
    color: #cfd6e0;
    font-family: 'Inter', -apple-system, sans-serif;
    font-size: 13px;
    line-height: 18px;
    letter-spacing: 0;
    text-align: left;
    white-space: normal;
    opacity: 0;
    transform: translateY(-4px);
    transition: opacity 0.2s ease-in-out, transform 0.2s ease-in-out;
    pointer-events: none;
  }
  &:hover::after {
    opacity: 1;
    transform: none;
  }
}
/* Splunk study tiles: text in place of a thumbnail */
.coming-soon {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: radial-gradient(ellipse at 50% 0%, rgba(122, 106, 238, 0.16), transparent 70%);
  text-align: center;
  pointer-events: none;
  h4 {
    margin: 0 0 8px;
    color: #fff;
    font-size: 22px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  p {
    margin: 0;
    color: #798a99;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
}

/* About */

#about {
  text-align: center;
  padding-top: 30px;
  background-color: #edf2f7;
  img {
    max-height: 120px;
    margin:auto;
  }
  p {
    padding-bottom: 50px;
  }
}
#reading {
  padding: 30px 0;
  margin-bottom:0;
  background-color: #edf2f7;

  ul {
    padding:0;
    margin-top:25px;

    li {
      list-style: none;
      display: inline-block;
      padding:20px;
      text-align: center;

      img {
        text-align: center;
        border: 1px solid #cfd6e0;
      }
    }
  }
}

/* Contact */

#contact {
  background-color: #7A6AEE;
  color: #FFF;
  padding-bottom: 80px;

  h2 {
    color: #fff;
    margin-bottom: 0px;
  }
  p {
    max-width: 640px;
    margin-left: auto;
    margin-right: auto;
  }
  .contact-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    margin-top: 24px;
  }
}
</style>
<style lang="scss">
@keyframes hero-rise {
  from { opacity: 0; translate: 0 18px; }
}
@keyframes hero-fade {
  from { opacity: 0; }
}

/* Dark homepage, matching the Homepage frame in Figma.
   Not scoped so it can reach the image feed, buttons and shared sections;
   everything is keyed to .home-dark so other pages keep their light style. */
$dk-bg: #0d1820;
$dk-surface: #1b2730;
$dk-text: #cfd6e0;
$dk-muted: #798a99;
$dk-accent: #7A6AEE;

#app .home-dark {
  background-color: $dk-bg;
  color: $dk-text;

  h1, h2, h3, h4, h5, h6, p {
    color: $dk-text;
  }
  hr {
    height: 2px;
    background-color: $dk-text;
    border: 0;
  }

  /* Hero: intro and quick facts on the dot grid */
  #start.hero {
    position: relative;
    overflow: hidden;
    height: auto;
    min-height: 600px;
    max-height: none;
    margin: 0;
    padding: 150px 48px 90px;
    background: $dk-bg;
    text-align: left;
    /* The sphere sits just past the end of the text column, so the gap stays
       small at every width: text column start + its width, minus the empty
       margin inside the sphere's canvas (canvas half-width 350 - radius 294),
       pulled in a little more so the dots nearly meet the text. */
    --sphere-left: calc(48px + max(0px, (100% - 1440px) / 2) + min(765px, 0.58 * min(1344px, 100% - 96px)) - 40px);

    .hero-inner {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 48px;
      max-width: 1344px;
      margin: 0 auto;
    }
    .hero-main {
      max-width: min(765px, 58%);
    }
    /* Name in Inter ExtraLight, as in the Figma hero */
    h1.hero-name {
      font-size: 48px;
      font-weight: 200;
      line-height: 57.6px;
      letter-spacing: 0;
    }
    h1 {
      margin: 0;
      font-size: 48px;
      font-weight: 600;
      line-height: 1.2;
      letter-spacing: -0.02em;
      text-align: left;
    }
    p.hero-role {
      margin: 4px 0 0;
      padding: 0;
      color: $dk-muted;
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .hero-intro {
      margin: 0;
      padding: 8px 0;
      font-size: 16px;
      font-weight: 500;
      line-height: 28px;
      letter-spacing: 0;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      padding-top: 24px;
    }
    .hero-actions .btn {
      margin: 0;
    }
    /* Spotlight glow from Figma: soft purple and blue light behind the name.
       Figma's purple is #642EF8 and the blue is the site accent, both at 21%. */
    .hero-glow {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        radial-gradient(ellipse 820px 440px at 33% 22%, rgba(100, 46, 248, 0.21), transparent 70%),
        radial-gradient(ellipse 720px 300px at 22% 40%, rgba(122, 106, 238, 0.12), transparent 70%),
        radial-gradient(ellipse 1300px 520px at 50% -10%, rgba(100, 46, 248, 0.12), transparent 70%);
    }
    /* Fade the dot grid out behind the sphere so the two blend instead of
       overlapping: clear at the sphere's center, back to full at its edge.
       The center matches .hero-sphere (its left + half of 700px, top 80px + half of 708px). */
    .dot-grid {
      --sphere-x: calc(var(--sphere-left) + 350px);
      --sphere-y: 434px;
      -webkit-mask-image: radial-gradient(circle at var(--sphere-x) var(--sphere-y), transparent 0, transparent 205px, #000 340px);
      mask-image: radial-gradient(circle at var(--sphere-x) var(--sphere-y), transparent 0, transparent 205px, #000 340px);
    }
    /* Sphere on the right, running off the bottom and right edges */
    .hero-sphere {
      position: absolute;
      top: 80px; /* keeps ~50px between the top dots and the nav */
      left: var(--sphere-left);
      width: 700px;
      height: 708px;
      pointer-events: none;
    }
  }

  /* Hero text rises in on load, one line after another; sphere fades in */
  @media (prefers-reduced-motion: no-preference) {
    #start.hero .hero-main > * {
      animation: hero-rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
    }
    #start.hero .hero-main > :nth-child(1) { animation-delay: 0.05s; }
    #start.hero .hero-main > :nth-child(2) { animation-delay: 0.16s; }
    #start.hero .hero-main > :nth-child(3) { animation-delay: 0.27s; }
    #start.hero .hero-main > :nth-child(4) { animation-delay: 0.38s; }
    #start.hero .hero-sphere {
      animation: hero-fade 1.6s ease 0.3s both;
    }
  }

  /* About: three focus areas */
  #about {
    margin-top: 0;
    padding: 46px 0 16px;
    background-color: $dk-surface;

    h2 {
      padding-top: 24px;
    }
    /* Short centered rule, like the other section titles */
    hr.about-rule {
      margin: 8px auto 0;
    }

    /* Photo centered under the title, story below it */
    .about-intro {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 32px;
      max-width: 1110px;
      margin: 32px auto 0;
      text-align: left;
    }
    .about-photo {
      flex: none;
      width: 240px;
      height: 240px;
      max-height: none;
      margin: 0;
      border-radius: 50%;
      object-fit: cover;
    }
    .about-story {
      width: 100%;
    }
    /* Laptop and up: photo back beside the story, still spanning the habits' width */
    @media (min-width: 992px) {
      .about-intro {
        flex-direction: row;
        gap: 48px;
      }
      .about-story {
        width: auto;
        flex: 1 1 auto;
      }
    }
    .about-story p {
      padding: 0;
      margin: 0 0 16px;
      &:last-child {
        margin-bottom: 0;
      }
    }
    /* Habits use the full container width, so each column fits more text */
    .about-more {
      max-width: 1110px;
      margin: 0 auto;
      text-align: center;
    }
    a.about-link {
      display: inline-block;
      color: #b7adff;
      text-decoration: underline;
      &::after {
        content: " \2192";
      }
    }
    p.about-lead {
      padding: 56px 0 0;
      margin: 0;
    }

    /* Each habit centered in its column: icon above the title and text */
    .title {
      text-align: center;
    }
    .about-habit {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      padding: 24px 0 8px;
    }
    .about-icon {
      display: block;
      flex: none;
      width: 40px;
      height: 40px;
      margin: 0;
    }
    h3 {
      margin: 0;
      padding: 0;
      font-size: 18px;
      line-height: 26px;
    }
    p {
      padding: 0 0 40px;
      margin: 0;
      font-size: 16px;
      line-height: 24px;
    }
  }

  /* Portfolio */
  #portfolio {
    background-color: $dk-bg;

    h2 {
      color: $dk-text;
    }
    .portfolio-section .portfolio-item,
    .portfolio-section .portfolio-item img {
      background-color: $dk-surface;
    }
  }

  /* Tiles: image on top, company, title and one-line description below.
     The hover overlay covers only the image. */
  /* Two tiles fill the row edge to edge, so they line up with the About text above */
  @media (min-width: 576px) {
    #portfolio .portfolio-section.align-items-stretch {
      justify-content: space-between;
    }
    #portfolio .portfolio-section .portfolio-item {
      flex: 0 0 calc(50% - 11px);
      max-width: calc(50% - 11px);
      margin: 0 0 22px;
    }
  }
  /* Below 992px the tile row runs 15px past the text on each side; pull it in to match */
  @media (min-width: 576px) and (max-width: 991px) {
    #portfolio .portfolio-section.align-items-stretch {
      margin-right: 0;
      margin-left: 0;
      padding: 0 15px;
    }
  }
  #portfolio .portfolio-section .portfolio-item {
    max-height: none;
    > a {
      display: flex;
      flex-direction: column;
      height: 100%;
      text-decoration: none;
    }
  }
  .tile-media {
    position: relative;
    overflow: hidden;
  }
  /* Overlay and placeholder labels drawn from data-text, so they aren't page text */
  .tile-media [data-text]::before {
    content: attr(data-text);
  }
  /* Earlier design work: every image box shares one shape (most of these images are
     536x429), so captions start at the same height even when an image is a different shape.
     Odd-shaped images fit inside the box, sitting on the caption. */
  #web .tile-media img {
    width: 100%;
    aspect-ratio: 536 / 429;
    object-fit: contain;
    object-position: center bottom;
  }
  /* Case study images: a thinner border than the other tiles (1.25em, was 2.5em) */
  #case-studies .tile-media img {
    width: 100%;
    max-height: none;
    padding: 1.25em 1.25em 0;
  }
  .tile-caption {
    padding: 4px 24px 24px;
    text-align: left;
    p.tile-company {
      margin: 0 0 6px;
      color: $dk-muted;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    h4.tile-title {
      margin: 0 0 6px;
      color: $dk-text;
      font-size: 18px;
      font-weight: 500;
      letter-spacing: -0.01em;
      /* Same easing as the image zoom and overlay */
      transition: color 0.5s ease-in-out;
    }
    p.tile-blurb {
      margin: 0;
      color: #9aa7b4; /* between $dk-text and $dk-muted */
      font-size: 15px;
      line-height: 22px;
    }
  }
  .portfolio-item:hover .tile-title {
    color: $dk-accent;
  }

  /* Experience: company on the left, roles on the right */
  #experience {
    padding: 46px 0 56px;
    background-color: $dk-bg;
    text-align: center;

    h2 {
      padding-top: 24px;
    }
    hr.experience-rule {
      margin: 8px auto 0;
    }
    .experience-list {
      max-width: 960px;
      margin: 32px auto 0;
      text-align: left;
    }
    .experience-company {
      display: grid;
      grid-template-columns: 220px minmax(0, 1fr);
      gap: 32px;
      padding: 28px 0;
      border-top: 1px solid rgba(207, 214, 224, 0.12);
      &:first-child {
        border-top: 0;
      }
    }
    .experience-org {
      h3 {
        margin: 0 0 4px;
        padding: 0;
        font-size: 21.6px;
      }
      p {
        margin: 0;
        padding: 0;
        color: $dk-muted;
        font-size: 14px;
      }
    }
    .experience-role + .experience-role {
      margin-top: 20px;
    }
    h4 {
      margin: 0 0 8px;
      color: #fff;
      font-size: 17px;
      font-weight: 600;
      span {
        color: $dk-muted;
        font-weight: 400;
      }
    }
    ul {
      margin: 0;
      padding-left: 18px;
    }
    li {
      margin-bottom: 6px;
      color: $dk-text;
      font-size: 16px;
      line-height: 24px;
    }
    ul.experience-education {
      padding-left: 0;
      list-style: none;
      padding-top: 4px;
    }
    .experience-link {
      color: #a89dff;
      white-space: nowrap;
      &:hover {
        color: #fff;
      }
    }
  }

  /* Other work: full-width black band */
  #other-works {
    padding: 24px 0 40px;
    background-color: #000;
    text-align: center;

    > h3 {
      margin: 0;
      font-size: 21.6px;
      font-family: 'Inter', -apple-system, sans-serif;
      text-transform: none;
      letter-spacing: -0.015em;
      font-weight: 600;
    }
    > hr {
      margin: 8px auto 36px;
    }
    .other-cards {
      display: flex;
      justify-content: center;
      gap: 30px;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 15px;
    }
    a {
      flex: 0 1 540px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 220px;
      margin: 0;
      padding: 20px;
      border: 2px solid $dk-surface;
      border-radius: 20px;
      text-decoration: none;
      transition: background-color 0.2s, border-color 0.2s;

      img {
        width: 72px;
        height: 72px;
      }
      h3 {
        margin: 0;
        padding: 0;
        font-size: 21.6px;
      }
      &:hover {
        background-color: $dk-surface;
        border-color: $dk-accent;
      }
    }
  }

  /* Reading list */
  #reading {
    background-color: $dk-surface;

    ul li img {
      border-color: transparent;
    }
  }

  /* Contact */
  #contact {
    background-color: $dk-bg;
    a.contact-link {
      color: #b7adff;
      text-decoration: underline;
    }
  }
}

@media screen and (max-width: 991px) {
  #app .home-dark #start.hero {
    padding: 120px 24px 64px;

    .hero-inner {
      flex-direction: column;
    }
    .hero-main {
      max-width: none;
    }
    .dot-grid {
      -webkit-mask-image: radial-gradient(circle at calc(100% - 70px) calc(100% - 50px), transparent 0, transparent 130px, #000 230px);
      mask-image: radial-gradient(circle at calc(100% - 70px) calc(100% - 50px), transparent 0, transparent 130px, #000 230px);
    }
    .hero-sphere {
      top: auto;
      bottom: -180px;
      left: auto;
      right: -160px;
      width: 460px;
      height: 460px;
      opacity: 0.6;
    }
  }
}

@media screen and (max-width: 767px) {
  #app .home-dark {
    #start.hero h1 {
      font-size: 36px;
    }
    #start.hero h1.hero-name {
      font-size: 38px;
      line-height: 46px;
    }
    #about .about-intro {
      flex-direction: column;
      gap: 24px;
    }
    #about .about-photo {
      width: 180px;
      height: 180px;
    }
    #experience .experience-company {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }
    /* Painting and Photography stay side by side, just more compact */
    #other-works .other-cards {
      gap: 12px;
    }
    #other-works a {
      flex: 1 1 0;
      width: auto;
      min-width: 0;
      height: 160px;
      padding: 12px;
      border-radius: 16px;

      img {
        width: 56px;
        height: 56px;
      }
    }
  }
}

/* Every section uses the hero's margins: 48px sides (24px below 992px),
   content up to 1344px wide, so edges line up all the way down the page */
#app .home-dark {
  .container {
    max-width: 1440px;
    padding-right: 48px;
    padding-left: 48px;
  }
  #other-works .other-cards {
    max-width: 1440px;
    padding: 0 48px;
    a {
      flex: 1 1 0;
    }
  }
  /* No narrower caps inside the sections */
  .portfolio-section,
  #about .about-intro,
  #about .about-more,
  #experience .experience-list {
    max-width: none;
  }
  /* Wide screens: the 4 tiles in each section sit in one row */
  @media (min-width: 1400px) {
    #portfolio .portfolio-section.align-items-stretch {
      justify-content: flex-start;
      gap: 0 22px;
    }
    #portfolio .portfolio-section .portfolio-item {
      flex: 0 0 calc((100% - 66px) / 4);
      max-width: calc((100% - 66px) / 4);
    }
  }
}
@media screen and (max-width: 991px) {
  #app .home-dark {
    .container {
      padding-right: 24px;
      padding-left: 24px;
    }
    #other-works .other-cards {
      padding: 0 24px;
    }
  }
}
</style>
