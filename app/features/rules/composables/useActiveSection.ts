import { onBeforeUnmount, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'

/**
 * Id of the section being read among `ids` (the last one whose top passed the upper third of the
 * viewport), for the table of contents. Client only; null until a section is reached.
 */
export function useActiveSection(ids: MaybeRefOrGetter<readonly string[]>) {
  const activeId = ref<string | null>(null)
  let observer: IntersectionObserver | null = null
  const visible = new Set<string>()

  function disconnect() {
    observer?.disconnect()
    observer = null
    visible.clear()
  }

  function observe(list: readonly string[]) {
    disconnect()
    if (!import.meta.client || typeof IntersectionObserver === 'undefined') return
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        activeId.value = list.find((id) => visible.has(id)) ?? activeId.value
      },
      { rootMargin: '0px 0px -66% 0px' },
    )
    for (const id of list) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
  }

  watch(
    () => [...toValue(ids)],
    (list) => {
      if (!import.meta.client) return
      // Wait for the sections to be rendered.
      requestAnimationFrame(() => observe(list))
    },
    { flush: 'post', immediate: true },
  )

  onBeforeUnmount(disconnect)

  return { activeId }
}
