import { onBeforeUnmount, onMounted, ref, toValue, type MaybeRefOrGetter } from 'vue'

/**
 * How much of `target` has been read, 0–100: 0 while its top is below the top of the viewport, 100
 * once its bottom reaches the bottom of the viewport. Client only.
 */
export function useReadingProgress(target: MaybeRefOrGetter<HTMLElement | null | undefined>) {
  const percent = ref(0)
  let frame: number | null = null

  function measure() {
    frame = null
    const element = toValue(target)
    if (!element) return
    const rect = element.getBoundingClientRect()
    const scrollable = rect.height - window.innerHeight
    const ratio = scrollable > 0 ? -rect.top / scrollable : rect.top <= 0 ? 1 : 0
    percent.value = Math.round(Math.min(1, Math.max(0, ratio)) * 100)
  }

  function schedule() {
    if (frame === null) frame = requestAnimationFrame(measure)
  }

  onMounted(() => {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    schedule()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    if (frame !== null) cancelAnimationFrame(frame)
  })

  return { percent }
}
