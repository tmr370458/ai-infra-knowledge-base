<template>
  <aside v-if="item" class="example-solution" aria-label="例题解答">
    <header class="example-solution__head">
      <div class="example-solution__heading">
        <span class="example-solution__kicker">编者解答</span>
        <span class="example-solution__hint">依据原书推导整理</span>
      </div>
      <span class="example-solution__badge">SOLUTION</span>
    </header>

    <p class="example-solution__answer">
      <strong>答案</strong>
      <span>{{ item.answer }}</span>
    </p>

    <ol v-if="item.steps && item.steps.length" class="example-solution__steps">
      <li v-for="(step, index) in item.steps" :key="index">
        <span class="example-solution__num">{{ index + 1 }}</span>
        <span>{{ step }}</span>
      </li>
    </ol>

    <p class="example-solution__result">
      <strong>结论</strong>
      <span>{{ item.result }}</span>
    </p>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { aiInfraExampleSolutions } from '../data/ai-infra-example-solutions.mts'
import { useBookPageKey } from './bookPageKey'

const props = defineProps({
  index: {
    type: [Number, String],
    required: true,
  },
})

const pageKey = useBookPageKey()
const item = computed(() => {
  const key = pageKey.value
  const list = key ? aiInfraExampleSolutions[key] : null
  if (!list) return null
  const position = Number(props.index)
  return Number.isInteger(position) ? list[position] || null : null
})
</script>
