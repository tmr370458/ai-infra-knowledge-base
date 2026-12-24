import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import Mermaid from './Mermaid.vue'
import LearnerProfile from './LearnerProfile.vue'
import BookAnnotations from './BookAnnotations.vue'
import BookTerm from './BookTerm.vue'
import ExampleSolution from './ExampleSolution.vue'
import PageMeta from './PageMeta.vue'
import SectionSummary from './SectionSummary.vue'
import VisitStats from './VisitStats.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Mermaid', Mermaid)
    app.component('LearnerProfile', LearnerProfile)
    app.component('BookAnnotations', BookAnnotations)
    app.component('BookTerm', BookTerm)
    app.component('ExampleSolution', ExampleSolution)
    app.component('SectionSummary', SectionSummary)
  },
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-before': () => h(PageMeta),
      'layout-bottom': () => h(VisitStats),
    }),
}
