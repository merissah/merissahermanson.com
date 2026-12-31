<template>
  <div id="app">
    <transition name="fade" mode="out-in" :appear="!prerendered">
      <router-view :key="$route.fullPath"/>
    </transition>
  </div>
</template>

<script>
// A pre-rendered page (scripts/prerender.mjs) is already on screen when the
// app starts, so skip the first fade-in instead of flashing it out and back.
const prerendered = document.getElementById('app')?.hasAttribute('data-prerendered')

export default {
  name: 'App',
  data: () => ({ prerendered })
}
</script>

<style>
#app {
  font-family: 'Inter', -apple-system, sans-serif;
  font-weight: 500;
  color: #4a5763;
  position: relative;
  overflow-x: hidden;
}
</style>
