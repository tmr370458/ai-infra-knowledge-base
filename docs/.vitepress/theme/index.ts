import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import Mermaid from './Mermaid.vue'
import LearnerProfile from './LearnerProfile.vue'
import BookAnnotations from './BookAnnotations.vue'
import PageMeta from './PageMeta.vue'
import VisitStats from './VisitStats.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Mermaid', Mermaid)
    app.component('LearnerProfile', LearnerProfile)
    app.component('BookAnnotations', BookAnnotations)
  },
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-before': () => h(PageMeta),
      'layout-bottom': () => h(VisitStats),
    }),
}
