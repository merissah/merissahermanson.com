import { fileURLToPath, URL } from 'node:url'
import { cpSync, existsSync } from 'node:fs'
import { extname } from 'node:path'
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

// The password-protected case studies (/work/) are a second app with their own
// entry, work/index.html, built on their own (vite build --mode work) into
// dist/work/ so their text and images never land in the public bundle or in
// dist/static. Their images live in work/images and work/video; anything that
// must stay out of the public git repo goes in work/private (git-ignored).
const copyWorkDir = () => ({
  name: 'copy-work-dir',
  apply: 'build',
  closeBundle () {
    for (const dir of ['images', 'video', 'private']) {
      if (existsSync(`${root}work/${dir}`)) {
        cpSync(`${root}work/${dir}`, `${root}dist/work/${dir}`, { recursive: true })
      }
    }
    cpSync(`${root}work/.htaccess`, `${root}dist/work/.htaccess`)
    cpSync(`${root}work/login.php`, `${root}dist/work/login.php`)
  }
})

// Single-page fallback for /work/... in the dev and preview servers (on the
// live site, work/.htaccess does this): any address under /work/ without a
// file extension loads work/index.html.
const workFallback = () => {
  const rewrite = (req, res, next) => {
    const path = req.url.split('?')[0]
    if (/^\/work(\/|$)/.test(path) && !extname(path)) req.url = '/work/index.html'
    next()
  }
  return {
    name: 'work-fallback',
    configureServer (server) { server.middlewares.use(rewrite) },
    configurePreviewServer (server) { server.middlewares.use(rewrite) }
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [vue(), workFallback(), mode === 'work' ? copyWorkDir() : copyStaticDir()],
  publicDir: false,
  build: mode === 'work'
    ? {
        // Runs after the main build: keep its output, put everything in dist/work.
        emptyOutDir: false,
        assetsDir: 'work/assets',
        rollupOptions: { input: fileURLToPath(new URL('./work/index.html', import.meta.url)) }
      }
    : {},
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
    entries: ['index.html', 'work/index.html']
  },
  server: {
    port: 8080,
    watch: { ignored: ['**/photography/**', '**/dist/**'] }
  }
}))
