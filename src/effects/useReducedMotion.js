// prefers-reduced-motion 守卫
// - prefersReducedMotion(): 给非 Vue 模块（效果引擎）用的即时判断
// - usePrefersReducedMotion(): 给 Vue 组件用的响应式 ref，系统设置变化时自动更新

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

import { ref, onMounted, onUnmounted } from 'vue'

export function usePrefersReducedMotion() {
  const reduced = ref(prefersReducedMotion())
  let mq = null
  const handler = (e) => {
    reduced.value = !!e.matches
  }

  onMounted(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = mq.matches
    if (mq.addEventListener) mq.addEventListener('change', handler)
    else if (mq.addListener) mq.addListener(handler)
  })

  onUnmounted(() => {
    if (!mq) return
    if (mq.removeEventListener) mq.removeEventListener('change', handler)
    else if (mq.removeListener) mq.removeListener(handler)
    mq = null
  })

  return reduced
}
