import { onBeforeUnmount, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

/** Whether `target` is at least partly in the viewport. True until measured (and on the server). */
export function useInView(target: MaybeRefOrGetter<HTMLElement | null | undefined>) {
  const inView = ref(true)
  let observer: IntersectionObserver | null = null

  function disconnect() {
    observer?.disconnect()
    observer = null
  }

  watch(
    () => toValue(target),
    (element) => {
      disconnect()
      if (!element || typeof IntersectionObserver === 'undefined') return
      observer = new IntersectionObserver(([entry]) => {
        if (entry) inView.value = entry.isIntersecting
      })
      observer.observe(element)
    },
    { immediate: true, flush: 'post' },
  )

  onBeforeUnmount(disconnect)

  return { inView }
}
