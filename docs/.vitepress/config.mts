import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { aiInfraBook, aiInfraBookSidebar } from './data/ai-infra-book.mts'

const rawBase = process.env.DOCS_BASE || '/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
const siteUrl = process.env.SITE_URL || ''
const hostname = siteUrl ? (siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`) : ''
const ogImagePath = `${base}og-image.png`
const ogImage = siteUrl ? new URL(ogImagePath, siteUrl).toString() : ogImagePath
const siteBase = siteUrl ? (siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`) : ''

const SITE_NAME = 'AI Infra 知识库'
const SITE_DESC =
  '《深入理解 AI Infra：量化分析与系统设计》的在线知识库，覆盖模型负载、芯片系统、推理优化、分布式训练与端边云协同'

const transformHead = ({ pageData, siteData }) => {
  const fm = pageData.frontmatter || {}
  const title = pageData.title || siteData.title
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`
  const desc = fm.description || SITE_DESC
  const pagePath = pageData.relativePath
    .replace(/\.md$/, '')
    .replace(/(^|\/)index$/, '$1')
  const url = siteBase ? `${siteBase}${pagePath}` : ''

  const tags = [
    ['meta', { name: 'description', content: desc }],
    [
      'meta',
      {
        name: 'robots',
        content:
          pageData.isNotFound || pageData.relativePath === '404.md'
            ? 'noindex'
            : 'index,follow',
      },
    ],
    ['meta', { property: 'og:title', content: fullTitle }],
    ['meta', { property: 'og:description', content: desc }],
    ['meta', { name: 'twitter:title', content: fullTitle }],
    ['meta', { name: 'twitter:description', content: desc }],
  ]

  if (pageData.isNotFound || pageData.relativePath === '404.md') return tags

  if (url) {
    tags.push(['meta', { property: 'og:url', content: url }])
    tags.push(['link', { rel: 'canonical', href: url }])
    tags.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description: desc,
        inLanguage: 'zh-CN',
        url,
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: siteBase,
        },
      }),
    ])
  }

  return tags
}

const mermaidFence = (md) => {
  const fallback = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    if (token.info.trim() === 'mermaid' || token.info.trim() === 'mmd') {
      const graph = encodeURIComponent(token.content)
      return `<Mermaid graph="${graph}" />\n`
    }
    return fallback(tokens, idx, options, env, self)
  }
}

const bookAnnotations = (md) => {
  md.core.ruler.after('inline', 'book-annotations', (state) => {
    const env = state.env || {}
    const relativePath = (env.relativePath || '').replace(/\\/g, '/')
    if (!relativePath.startsWith('ai-infra/book/')) return
    const tokens = state.tokens
    const headingIndex = tokens.findIndex(
      (token) => token.type === 'heading_open' && token.tag === 'h1'
    )
    if (headingIndex === -1) return
    const annotation = new state.Token('html_block', '', 0)
    annotation.content = '<BookAnnotations />\n'
    tokens.splice(headingIndex + 3, 0, annotation)
  })
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  description: SITE_DESC,
  base,
  transformHead,
  head: [
    ['meta', { name: 'theme-color', content: '#0e7490' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}logo.svg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: ogImage }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: ogImage }],
    ['meta', { name: 'author', content: aiInfraBook.author }],
  ],
  sitemap: hostname
    ? {
        hostname,
        transformItems: (items) => items.filter((item) => !item.url.startsWith('404')),
      }
    : undefined,
  buildEnd(siteConfig) {
    const outDir = siteConfig.outDir
    const sitemapUrl = hostname ? `${hostname}sitemap.xml` : ''
    const robots = ['User-agent: *', 'Allow: /', '']
    if (sitemapUrl) robots.push(`Sitemap: ${sitemapUrl}`, '')
    fs.writeFileSync(path.join(outDir, 'robots.txt'), robots.join('\n'), 'utf-8')
  },
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    math: false,
    lineNumbers: true,
    languages: ['c', 'cpp', 'asm', 'bash', 'cmake', 'yaml', 'mermaid', 'ini', 'python'],
    config: (md) => {
      mermaidFence(md)
      bookAnnotations(md)
    },
  },
  vite: {
    optimizeDeps: {
      include: ['fastdom'],
    },
    resolve: {
      dedupe: ['mermaid'],
    },
  },
  themeConfig: {
    editLink: {
      pattern: 'https://github.com/tmr370458/ai-infra-knowledge-base/edit/master/docs/:path',
      text: '在 GitHub 上编辑此页',
    },
    lastUpdated: {
      text: '更新于',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' },
    },
    logo: '/logo.svg',
    outline: { level: [2, 3], label: '本页目录' },
    nav: [
      { text: '知识库', link: '/ai-infra/book/' },
      { text: '阅读路径', link: '/ai-infra/book/#reading-paths' },
      { text: '关键数字', link: '/ai-infra/book/ch01/s02' },
      { text: '补充讲义', link: '/ai-infra/' },
    ],
    sidebar: {
      '/ai-infra/book/': aiInfraBookSidebar,
      '/ai-infra/': [
        {
          text: 'AI Infra 知识库',
          items: [
            { text: '学习路径与章节目录', link: '/ai-infra/book/' },
            { text: '前言：这本书怎么读', link: '/ai-infra/book/preface/' },
          ],
        },
        {
          text: '实战补充讲义',
          items: [
            { text: '补充讲义总览', link: '/ai-infra/' },
            { text: 'GPU 架构与 CUDA', link: '/ai-infra/gpu' },
            { text: '算子开发与优化', link: '/ai-infra/operators' },
            { text: '分布式训练与通信', link: '/ai-infra/training' },
            { text: '推理引擎与服务', link: '/ai-infra/inference' },
          ],
        },
      ],
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/tmr370458/ai-infra-knowledge-base',
      },
    ],
    footer: {
      message: `基于${aiInfraBook.author}《${aiInfraBook.title}》v1.0 结构化整理；原书版权归作者所有`,
      copyright: '知识库仅用于学习、检索与阅读',
    },
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    docFooter: { prev: '上一页', next: '下一页' },
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
  },
})
