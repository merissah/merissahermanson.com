import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['dist/', 'photography/', 'static/', 'src/plugins/resource/animatescroll.js', 'src/plugins/resource/simplelightbox.js'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/vue2-essential'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, $: 'readonly', jQuery: 'readonly', TweenMax: 'readonly', TimelineMax: 'readonly', Linear: 'readonly' }
    },
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  }
]
