<script>
let tipSequence = 0
</script>

<template>
  <span
    ref="trigger"
    class="book-term"
    tabindex="0"
    :aria-describedby="open ? tipId : undefined"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focus="show"
    @blur="hide"
    @click="onClick"
    @keydown.escape.prevent="hide"
  >
    <slot />
  </span>
  <Teleport to="body">
    <div
      v-if="open"
      :id="tipId"
      ref="tip"
      class="book-term__tip"
      role="tooltip"
      :style="tipStyle"
    >
      <span class="book-term__tip-title">{{ term }}</span>
      <span class="book-term__tip-body">{{ definition }}</span>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { aiInfraGlossaryByTerm } from '../data/ai-infra-glossary.mts'

const props = defineProps({
  term: {
    type: String,
    required: true,
  },
})

const tipId = `book-term-tip-${++tipSequence}`
const definition = computed(() => aiInfraGlossaryByTerm[props.term] || '')
const trigger = ref(null)
const tip = ref(null)
const open = ref(false)
const tipStyle = ref({ top: '0px', left: '0px', opacity: '0' })
let hideTimer = 0

function measure() {
  const el = trigger.value
  const box = tip.value
  if (!el || !box) return

  const rect = el.getBoundingClientRect()
  const tipRect = box.getBoundingClientRect()
  const margin = 12
  const gap = 10
  const width = Math.min(tipRect.width, window.innerWidth - margin * 2)
  const center = rect.left + rect.width / 2
  const left = Math.min(
    Math.max(center, margin + width / 2),
    window.innerWidth - margin - width / 2
  )
  const above = rect.top - tipRect.height - gap >= margin

  tipStyle.value = {
    left: `${Math.round(left)}px`,
    top: `${Math.round(above ? rect.top - gap : rect.bottom + gap)}px`,
    transform: above ? 'translate(-50%, -100%)' : 'translate(-50%, 0)',
    opacity: '1',
  }
}

function show() {
  if (!definition.value) return
  clearTimeout(hideTimer)
  tipStyle.value = { ...tipStyle.value, opacity: '0' }
  open.value = true
  nextTick(measure)
}

function hide() {
  clearTimeout(hideTimer)
  open.value = false
}

function scheduleHide() {
  clearTimeout(hideTimer)
  hideTimer = window.setTimeout(() => {
    open.value = false
  }, 90)
}

function onPointerEnter(event) {
  if (event.pointerType === 'touch') return
  show()
}

function onPointerLeave(event) {
  if (event.pointerType === 'touch') return
  scheduleHide()
}

function onClick(event) {
  if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return
  if (open.value) hide()
  else show()
}

function onDocumentPointerDown(event) {
  const target = event.target
  if (trigger.value?.contains(target) || tip.value?.contains(target)) return
  hide()
}

function onViewportChange() {
  if (open.value) hide()
}

function removeGlobalListeners() {
  if (typeof document === 'undefined') return
  document.removeEventListener('pointerdown', onDocumentPointerDown, true)
  window.removeEventListener('scroll', onViewportChange, true)
  window.removeEventListener('resize', onViewportChange)
}

watch(open, (isOpen) => {
  if (typeof window === 'undefined') return
  if (isOpen) {
    document.addEventListener('pointerdown', onDocumentPointerDown, true)
    window.addEventListener('scroll', onViewportChange, true)
    window.addEventListener('resize', onViewportChange)
  } else {
    removeGlobalListeners()
  }
})

onBeforeUnmount(() => {
  clearTimeout(hideTimer)
  removeGlobalListeners()
})
</script>
