import { aiInfraAnnotations } from '../data/ai-infra-annotations.mts'
import { aiInfraExampleSolutions } from '../data/ai-infra-example-solutions.mts'
import { aiInfraGlossary } from '../data/ai-infra-glossary.mts'
import { aiInfraSummaries } from '../data/ai-infra-summaries.mts'

const escapeHtml = (value: string) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const normalizeText = (value: string) =>
  String(value)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, '')

const glossaryMatchers = []
const matcherSurfaces = new Set()

aiInfraGlossary.forEach((entry, termIndex) => {
  for (const candidate of [entry.term, ...(entry.aliases || [])]) {
    const surface = candidate.trim()
    if (!surface) continue
    const key = `${termIndex}:${surface.toLowerCase()}`
    if (matcherSurfaces.has(key)) continue
    matcherSurfaces.add(key)

    const source = escapeRegExp(surface).replace(/\s+/g, '\\s*')
    const startsWithAscii = /^[A-Za-z0-9]/.test(surface)
    const endsWithAscii = /[A-Za-z0-9]$/.test(surface)
    const pattern = `${startsWithAscii ? '(?<![A-Za-z])' : ''}${source}${
      endsWithAscii ? '(?![A-Za-z])' : ''
    }`

    glossaryMatchers.push({
      term: entry.term,
      termIndex,
      surface,
      regex: new RegExp(pattern, 'i'),
      priority: surface.length,
    })
  }
})

glossaryMatchers.sort((a, b) => b.priority - a.priority)

function splitTextToken(state, token, usedTerms) {
  let remaining = token.content
  if (!remaining) return [token]

  const output = []
  let changed = false

  while (remaining.length > 0) {
    let best = null

    for (const matcher of glossaryMatchers) {
      if (usedTerms.has(matcher.termIndex)) continue
      const match = matcher.regex.exec(remaining)
      if (!match) continue
      if (
        !best ||
        match.index < best.index ||
        (match.index === best.index && match[0].length > best.match.length)
      ) {
        best = { matcher, index: match.index, match: match[0] }
      }
    }

    if (!best) {
      if (changed) {
        const rest = new state.Token('text', '', 0)
        rest.content = remaining
        output.push(rest)
      }
      break
    }

    changed = true

    if (best.index > 0) {
      const before = new state.Token('text', '', 0)
      before.content = remaining.slice(0, best.index)
      output.push(before)
    }

    const term = new state.Token('html_inline', '', 0)
    term.content = `<BookTerm term="${escapeHtml(best.matcher.term)}">${escapeHtml(
      best.match
    )}</BookTerm>`
    output.push(term)

    usedTerms.add(best.matcher.termIndex)
    remaining = remaining.slice(best.index + best.match.length)
  }

  return changed ? output : [token]
}

function replaceTermsInInline(state, inline, usedTerms) {
  if (!inline.children || !inline.children.length) return

  const nextChildren = []
  let linkDepth = 0
  let htmlLinkDepth = 0
  let htmlCodeDepth = 0

  for (const child of inline.children) {
    if (child.type === 'link_open') {
      linkDepth += 1
      nextChildren.push(child)
      continue
    }
    if (child.type === 'link_close') {
      linkDepth = Math.max(0, linkDepth - 1)
      nextChildren.push(child)
      continue
    }
    if (child.type === 'html_inline') {
      const tag = child.content.trim().toLowerCase()
      if (/^<a(?:\s|>)/.test(tag)) htmlLinkDepth += 1
      else if (tag === '</a>') htmlLinkDepth = Math.max(0, htmlLinkDepth - 1)
      if (/^<code(?:\s|>)/.test(tag)) htmlCodeDepth += 1
      else if (tag === '</code>') htmlCodeDepth = Math.max(0, htmlCodeDepth - 1)
      nextChildren.push(child)
      continue
    }
    if (
      child.type === 'text' &&
      linkDepth === 0 &&
      htmlLinkDepth === 0 &&
      htmlCodeDepth === 0
    ) {
      const replaced = splitTextToken(state, child, usedTerms)
      for (const part of replaced) nextChildren.push(part)
      continue
    }
    nextChildren.push(child)
  }

  inline.children = nextChildren
}

function injectBookAnnotations(state) {
  const relativePath = String(state.env?.relativePath || '').replace(/\\/g, '/')
  const rawKey = relativePath
    .replace(/^ai-infra\/book\//, '')
    .replace(/\.md$/, '')
  if (rawKey === relativePath) return

  const pageKey = rawKey.replace(/\/index$/, '')
  if (!aiInfraAnnotations[pageKey]) return

  const tokens = state.tokens
  const headingIndex = tokens.findIndex(
    (token) => token.type === 'heading_open' && token.tag === 'h1'
  )
  if (headingIndex === -1) return

  const annotation = new state.Token('html_block', '', 0)
  annotation.content = '<BookAnnotations />\n'
  tokens.splice(headingIndex + 3, 0, annotation)
}

function injectSectionSummary(state) {
  const relativePath = String(state.env?.relativePath || '').replace(/\\/g, '/')
  const match = relativePath.match(/^ai-infra\/book\/(ch\d{2}\/s\d{2})\.md$/)
  if (!match || !aiInfraSummaries[match[1]]) return

  const summary = new state.Token('html_block', '', 0)
  summary.content = '<SectionSummary />\n'
  state.tokens.push(summary)
}

function injectExampleSolutions(state) {
  const relativePath = String(state.env?.relativePath || '').replace(/\\/g, '/')
  const match = relativePath.match(/^ai-infra\/book\/(ch\d{2}\/s\d{2})\.md$/)
  if (!match) return

  const examples = aiInfraExampleSolutions[match[1]]
  if (!examples || !examples.length) return

  const tokens = state.tokens
  let cursor = 0

  examples.forEach((example, index) => {
    const target = normalizeText(example.label)
    if (!target) return

    let insertAfter = -1
    for (let i = cursor; i < tokens.length - 2; i += 1) {
      if (
        tokens[i].type === 'paragraph_open' &&
        tokens[i + 1].type === 'inline' &&
        tokens[i + 2].type === 'paragraph_close'
      ) {
        const content = normalizeText(tokens[i + 1].content || '')
        if (content.includes(target)) {
          insertAfter = i + 2
          break
        }
      }
    }

    if (insertAfter === -1) {
      console.warn(
        `[book-augment] example label not found: ${match[1]} #${index} ${example.label}`
      )
      return
    }

    const solution = new state.Token('html_block', '', 0)
    solution.content = `<ExampleSolution :index="${index}" />\n`
    tokens.splice(insertAfter + 1, 0, solution)
    cursor = insertAfter + 2
  })
}

function injectGlossaryTerms(state) {
  const relativePath = String(state.env?.relativePath || '').replace(/\\/g, '/')
  if (!relativePath.startsWith('ai-infra/')) return

  const usedTerms = new Set()
  let headingDepth = 0

  for (const token of state.tokens) {
    if (token.type === 'heading_open') {
      headingDepth += 1
      continue
    }
    if (token.type === 'heading_close') {
      headingDepth = Math.max(0, headingDepth - 1)
      continue
    }
    if (token.type === 'inline' && headingDepth === 0) {
      replaceTermsInInline(state, token, usedTerms)
    }
  }
}

export function bookAugment(md) {
  md.core.ruler.after('inline', 'book-annotations', injectBookAnnotations)
  md.core.ruler.after('inline', 'book-example-solutions', injectExampleSolutions)
  md.core.ruler.after('inline', 'book-section-summary', injectSectionSummary)
  md.core.ruler.after('inline', 'book-glossary-terms', injectGlossaryTerms)
}
