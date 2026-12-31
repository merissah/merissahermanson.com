<template>
  <div id="app">
    <transition name="fade" mode="out-in" appear>
      <router-view :key="$route.fullPath"/>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'App'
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
