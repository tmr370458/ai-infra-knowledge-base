import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'

export function useBookPageKey() {
  const route = useRoute()
  const { site: siteData } = useData()

  return computed(() => {
    const base = (siteData.value.base || '/').replace(/\/+$/, '')
    let path = route.path
    if (base && path.startsWith(base)) path = path.slice(base.length)
    path = path.replace(/\.html$/, '').replace(/\/+$/, '')
    const match = path.match(/^\/?ai-infra\/book\/(.+)$/)
    return match ? match[1] : null
  })
}
