import { onScopeDispose, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { searchGames } from '../api'
import type { GameSearchResult } from '../types'

/** The API searches names from 2 characters. */
export const SEARCH_MIN_LENGTH = 2
const DEBOUNCE_MS = 250

/** Searches games by name as the visitor types (debounced, previous request aborted). */
export function useGameSearch(query: MaybeRefOrGetter<string>, language: MaybeRefOrGetter<string>) {
  const { $api } = useNuxtApp()

  const results = ref<GameSearchResult[]>([])
  const searching = ref(false)
  const failed = ref(false)
  /** Query the current results answer, to tell "no result" from "not searched yet". */
  const searchedQuery = ref('')

  let timer: ReturnType<typeof setTimeout> | null = null
  let controller: AbortController | null = null

  function cancel() {
    if (timer) clearTimeout(timer)
    timer = null
    controller?.abort()
    controller = null
  }

  async function run(search: string, lang: string) {
    controller = new AbortController()
    const { signal } = controller
    searching.value = true
    failed.value = false
    try {
      results.value = await searchGames($api, search, { language: lang, signal })
      searchedQuery.value = search
    } catch {
      if (signal.aborted) return
      results.value = []
      failed.value = true
    } finally {
      if (!signal.aborted) searching.value = false
    }
  }

  watch(
    () => [toValue(query).trim(), toValue(language)] as const,
    ([search, lang]) => {
      cancel()
      if (search.length < SEARCH_MIN_LENGTH) {
        results.value = []
        searchedQuery.value = ''
        searching.value = false
        failed.value = false
        return
      }
      searching.value = true
      timer = setTimeout(() => run(search, lang), DEBOUNCE_MS)
    },
  )

  onScopeDispose(cancel)

  return { results, searching, failed, searchedQuery }
}
