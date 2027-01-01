<template>
  <b-navbar toggleable="lg" type="light" id="navbar" fixed="top" class="navbar-default" :class="{ 'navbar-dark-theme': dark }">
      <b-navbar-brand>
        <a href="/" class="logo" aria-label="Merissa Hermanson, Design Leader, home">
          <img class="logo-mark" :src="dark ? '/static/images/logo-mark-outline.svg' : '/static/images/logo-mark-outline-dark.svg'" alt="" />
          <span class="logo-text">
            <span class="logo-name">Merissa Hermanson</span>
            <span class="logo-role">Design Leader</span>
          </span>
        </a>
      </b-navbar-brand>
      <b-navbar-toggle target="navbar-toggle-collapse"></b-navbar-toggle>
      <b-collapse is-nav id="navbar-toggle-collapse">
       <b-navbar-nav class="ml-auto">
          <b-nav-item id="startLink" v-on:click="scroll('#start')" href="/#start">Start</b-nav-item>
          <b-nav-item id="aboutLink" v-on:click="scroll('#about')" href="/#about">About</b-nav-item>
          <b-nav-item id="leadershipLink" to="/leadership">Leadership</b-nav-item>
          <b-nav-item id="portfolioLink" v-on:click="scroll('#portfolio')" href="/#portfolio">Portfolio</b-nav-item>
          <b-nav-item id="readsLink" v-on:click="scroll('#reading')" href="/#reading">Reading</b-nav-item>
          <b-nav-item id="contactLink" v-on:click="scroll('#contact')" href="/#contact">Contact</b-nav-item>
        </b-navbar-nav>
      </b-collapse>
  </b-navbar>
</template>
<script type="text/javascript">
export default {
  props: {
    // Light text on a dark, translucent bar (homepage)
    dark: { type: Boolean, default: false }
  },
  methods: {
    scroll: function (message) {
      $(message).animatescroll()
    }
  }
}
</script>

<style lang="scss" scoped>

  #navbar {
    min-height: 70px;
    padding:0 1rem;
    z-index:1000;

    &.navbar-default {
      background-color: rgba(255, 255, 255, 0.92);
      -webkit-backdrop-filter: blur(8px);
      backdrop-filter: blur(8px);
      border: 1px solid transparent;
      border-color: #cfd6e0;

      li a {
        font-size: 14px;
        padding-top: 25px;
        padding-bottom: 25px;
        color:#798a99;

        &:hover {
          background-color: #7A6AEE;
          color: white;
        }
      }
    }
    .navbar-brand {
      padding: 5px 15px;
    }
  }

  /* Text logo: two lines, 60px tall, same space the old logo image used */
  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: 'Inter', -apple-system, sans-serif;
    color: #1f2a33;
    white-space: nowrap;
    text-decoration: none;

    &:hover {
      color: #1f2a33;
      text-decoration: none;
    }
    .logo-mark {
      width: 47px;
      height: 47px;
      flex-shrink: 0;
    }
    .logo-text {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .logo-name {
      font-weight: 400;
      font-size: 27px;
      line-height: 1;
    }
    .logo-role {
      font-weight: 400;
      font-size: 13px;
      letter-spacing: 5px;
      line-height: 1;
      color: #4a5763;
      margin-top: 7px;
      padding-left: 2px;
    }
  }

  .navbar-default .navbar-nav li a:hover, .navbar-default .navbar-nav .active a, 
  .navbar-default .navbar-nav .active a:hover, .navbar-default .navbar-nav .active a:focus {
    background-color: #7A6AEE;
    color: white;
  }

  /* Dark theme: translucent bar with light text, used over the dark homepage */
  #navbar.navbar-default.navbar-dark-theme {
    background-color: rgba(13, 24, 32, 0.6);
    border-color: rgba(207, 214, 224, 0.12);

    .logo,
    .logo:hover,
    .logo-role {
      color: #f5f5f5;
    }
    li a {
      color: #cfd6e0;
    }
    .navbar-toggler {
      border-color: rgba(207, 214, 224, 0.4);
    }
    ::v-deep .navbar-toggler-icon {
      filter: invert(1);
    }
    @media screen and (max-width: 991px) {
      .navbar-collapse {
        background-color: #0d1820;
      }
    }
  }

  @media screen and (max-width: 767px) {
    #navbar .navbar-brand {
      padding-right:0;
      margin-right:0;
    }
    .logo {
      gap: 9px;
    }
    .logo .logo-mark {
      width: 38px;
      height: 38px;
    }
    .logo .logo-name {
      font-size: 21px;
    }
    .logo .logo-role {
      font-size: 11px;
      letter-spacing: 3.5px;
    }
    #navbar.navbar-default li a {
        padding:20px 15px;
    }

    .navbar-default .navbar-collapse, 
    .navbar-default .navbar-form {
      background-color: #fff;
      margin:0 -15px;
    }
  }

</style>

