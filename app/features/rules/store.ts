import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ApiError } from '~/utils/apiError'
import { askQuestion, fetchGameSheet, fetchQuestions } from './api'
import { getDeviceId } from './deviceId'
import { QUOTA_REACHED_CODE, type GameSearchResult, type GameSheet, type MeepyMessage } from './types'

/** Sheet being written by Meepy (202), with the moment this page first saw it pending. */
export interface PendingSheet {
  retryAfterSeconds: number
  estimatedDurationSeconds: number
  /** `Date.now()` of the first pending answer, to estimate the progress. */
  since: number
}

/** Rule sheet of a game on the website, and the questions asked to Meepy about it without an account. */
export const useRulesStore = defineStore('rules', () => {
  const { $api } = useNuxtApp()

  const gameId = ref<string | null>(null)
  const language = ref<string | null>(null)
  const sheet = ref<GameSheet | null>(null)
  const pending = ref<PendingSheet | null>(null)
  const loadError = ref<ApiError | null>(null)
  /** Games picked in the search, to name a game whose sheet is still pending (the 202 has no name). */
  const knownGames = ref<Record<string, GameSearchResult>>({})

  const messages = ref<MeepyMessage[]>([])
  /** Questions this device may still ask today; null until known. */
  const remainingToday = ref<number | null>(null)
  /** Question being answered, shown in the conversation meanwhile. */
  const askingQuestion = ref<string | null>(null)
  const askError = ref<ApiError | null>(null)
  const questionsGameId = ref<string | null>(null)

  let pollTimer: ReturnType<typeof setTimeout> | null = null
  let pollController: AbortController | null = null
  let askController: AbortController | null = null

  function remember(game: GameSearchResult) {
    knownGames.value = { ...knownGames.value, [game.id]: game }
  }

  /** Reads the sheet once; reuses it when already loaded for this game and language. */
  async function load(nextGameId: string, nextLanguage: string, signal?: AbortSignal): Promise<GameSheet | null> {
    const sameRequest = gameId.value === nextGameId && language.value === nextLanguage
    if (sameRequest && sheet.value) return sheet.value
    if (!sameRequest) {
      stopPolling()
      sheet.value = null
      pending.value = null
    }
    gameId.value = nextGameId
    language.value = nextLanguage
    loadError.value = null
    try {
      const result = await fetchGameSheet($api, nextGameId, { language: nextLanguage, deviceId: getDeviceId(), signal })
      if (result.status === 'ready') {
        sheet.value = result.sheet
        pending.value = null
      } else {
        pending.value = {
          retryAfterSeconds: result.retryAfterSeconds,
          estimatedDurationSeconds: result.estimatedDurationSeconds,
          since: pending.value?.since ?? Date.now(),
        }
      }
    } catch (error) {
      if (!signal?.aborted) loadError.value = toApiError(error)
    }
    return sheet.value
  }

  /** Calls the API again after each pending answer until the sheet is ready or fails (client only). */
  function startPolling() {
    if (!import.meta.client || pollTimer || !pending.value) return
    pollTimer = setTimeout(async () => {
      pollTimer = null
      if (!gameId.value || !language.value) return
      pollController = new AbortController()
      await load(gameId.value, language.value, pollController.signal)
      pollController = null
      if (pending.value && !loadError.value) startPolling()
    }, pending.value.retryAfterSeconds * 1000)
  }

  function stopPolling() {
    if (pollTimer) clearTimeout(pollTimer)
    pollTimer = null
    pollController?.abort()
    pollController = null
  }

  /** Reads this device's conversation about the current game (client only). */
  async function loadQuestions(signal?: AbortSignal) {
    const deviceId = getDeviceId()
    if (!deviceId || !gameId.value || !language.value) return
    if (questionsGameId.value !== gameId.value) {
      messages.value = []
      remainingToday.value = null
      askError.value = null
    }
    questionsGameId.value = gameId.value
    try {
      const result = await fetchQuestions($api, gameId.value, { language: language.value, deviceId, signal })
      messages.value = result.messages
      remainingToday.value = result.remainingToday
    } catch {
      // The conversation stays empty: asking still works and reports its own errors.
    }
  }

  /** Asks Meepy a question about the current game. Returns whether it was answered. */
  async function ask(question: string): Promise<boolean> {
    const deviceId = getDeviceId()
    const text = question.trim()
    if (!text || !gameId.value || !language.value) return false
    askController?.abort()
    askController = new AbortController()
    askingQuestion.value = text
    askError.value = null
    try {
      if (!deviceId) throw new Error('Device id unavailable')
      const result = await askQuestion($api, gameId.value, text, {
        language: language.value,
        deviceId,
        signal: askController.signal,
      })
      messages.value = [...messages.value, result.question, result.answer]
      remainingToday.value = result.remainingToday
      return true
    } catch (error) {
      askError.value = toApiError(error)
      if (askError.value.code === QUOTA_REACHED_CODE) remainingToday.value = 0
      return false
    } finally {
      askingQuestion.value = null
    }
  }

  return {
    gameId,
    sheet,
    pending,
    loadError,
    knownGames,
    messages,
    remainingToday,
    askingQuestion,
    askError,
    remember,
    load,
    startPolling,
    stopPolling,
    loadQuestions,
    ask,
  }
})
