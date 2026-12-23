<template>
  <footer :class="{ dark }">
    <div class="container">
      <ul class="social-media">
        <li>
          <a href="https://www.linkedin.com/in/merissa-hermanson-8758588b/" target="_blank" rel="noopener">
            <b-img fluid :src="dark ? '/static/images/dark/linkedin.png' : '/static/images/sm_linkedin.svg'" alt="LinkedIn"/>
          </a>
        </li>
        <li>
          <a href="https://github.com/MerissaHermanson" target="_blank" rel="noopener">
            <b-img fluid :src="dark ? '/static/images/dark/github.png' : '/static/images/sm_github.svg'" alt="GitHub"/>
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'MainFooter',
  props: {
    dark: { type: Boolean, default: false }
  }
}
</script>

<style lang="scss" scoped>
  footer {
  text-align: center;
  padding-bottom: 20px;
  padding-top: 20px;
  background-color: #4D4C4C;

    &.dark {
      background-color: #000;
    }
  
    .social-media {
      padding-left: 0px;
    }
    .social-media li {
      list-style: none;
      display: inline-block;
      padding-right: 10px;
    }
    .social-media a img {
      width:40px;
      height: 40px;
    }

    .social-media a:hover {
      opacity: 0.6;
    }
  }
</style>