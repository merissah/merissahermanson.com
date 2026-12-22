import { fileURLToPath, URL } from 'node:url'
import { cpSync } from 'node:fs'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue2'

const root = fileURLToPath(new URL('.', import.meta.url))

// The site's images, videos and JSON strings live in /static and are referenced
// by absolute /static/... URLs. The dev server serves them from the project root
// as-is; for production builds they are copied to dist/static (what webpack's
// CopyWebpackPlugin used to do).
const copyStaticDir = () => ({
  name: 'copy-static-dir',
  apply: 'build',
  closeBundle () {
    cpSync(`${root}static`, `${root}dist/static`, { recursive: true })
    // Some browsers and bookmark tools ask for /favicon.ico directly.
    cpSync(`${root}static/images/favicon/favicon.ico`, `${root}dist/favicon.ico`)
  }
})

export default defineConfig({
  plugins: [vue(), copyStaticDir()],
  publicDir: false,
  resolve: {
    // Exact-match (regex) aliases, so a replacement that starts with the
    // package name is not matched again.
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      // main.js mounts the app with a template string, which needs the
      // full (compiler-included) build of Vue.
      { find: /^vue$/, replacement: 'vue/dist/vue.esm.js' },
      // Its package.json "module" entry points at a file it never shipped;
      // use the prebuilt bundle (includes GSAP 1.x + ScrollMagic globals).
      { find: /^ks-vue-scrollmagic$/, replacement: 'ks-vue-scrollmagic/dist/ks-vue-scrollmagic.common.js' }
    ],
    // Components are imported without the .vue extension.
    extensions: ['.mjs', '.js', '.json', '.vue']
  },
  // Only the site's own page is an entry point; the PHP photography gallery
  // (and its hundreds of cached .html files) is not part of this app.
  optimizeDeps: {
    entries: ['index.html']
  },
  server: {
    port: 8080,
    watch: { ignored: ['**/photography/**', '**/dist/**'] }
  }
})
