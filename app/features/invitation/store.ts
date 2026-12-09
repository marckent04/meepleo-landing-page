import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ApiError } from '~/utils/apiError'
import { answerInvitation, fetchInvitation, updateInvitationAnswer } from './api'
import {
  SavedAnswerSchema,
  type Invitation,
  type InvitationAnswerForm,
  type SavedAnswer,
} from './types'

const storageKey = (token: string) => `meepleo:invitation:${token}`

/** Invitation opened from a link `/s/{token}`, answered without the app or an account. */
export const useInvitationStore = defineStore('invitation', () => {
  const { $api } = useNuxtApp()

  const token = ref<string | null>(null)
  const language = ref<string | null>(null)
  const invitation = ref<Invitation | null>(null)
  const loadError = ref<ApiError | null>(null)
  /** Answer sent from this device (kept in localStorage to edit it later). */
  const savedAnswer = ref<SavedAnswer | null>(null)
  const submitting = ref(false)
  const submitError = ref<ApiError | null>(null)

  let submitController: AbortController | null = null

  /** Loads the invitation; reuses it when already loaded for this link and language. */
  async function load(
    nextToken: string,
    nextLanguage: string,
    signal?: AbortSignal,
  ): Promise<Invitation | null> {
    if (token.value === nextToken && language.value === nextLanguage && invitation.value) {
      return invitation.value
    }
    if (token.value !== nextToken) savedAnswer.value = null
    token.value = nextToken
    language.value = nextLanguage
    invitation.value = null
    loadError.value = null
    try {
      invitation.value = await fetchInvitation($api, nextToken, { language: nextLanguage, signal })
    } catch (error) {
      loadError.value = toApiError(error)
    }
    return invitation.value
  }

  /** Reads the answer this device sent for the current link (client only). */
  function restoreAnswer() {
    if (!import.meta.client || !token.value) return
    try {
      const raw = localStorage.getItem(storageKey(token.value))
      const parsed = SavedAnswerSchema.safeParse(raw ? JSON.parse(raw) : null)
      savedAnswer.value = parsed.success ? parsed.data : null
    } catch {
      savedAnswer.value = null
    }
  }

  function persistAnswer(answer: SavedAnswer) {
    savedAnswer.value = answer
    if (!import.meta.client || !token.value) return
    try {
      localStorage.setItem(storageKey(token.value), JSON.stringify(answer))
    } catch {
      // Storage unavailable (private browsing): the answer is sent, only editing it later is lost.
    }
  }

  /** Sends the answer, or edits the one sent from this device. Returns whether it succeeded. */
  async function submit(form: InvitationAnswerForm): Promise<boolean> {
    if (!token.value || !language.value) return false
    submitController?.abort()
    submitController = new AbortController()
    const options = { language: language.value, signal: submitController.signal }
    // The API clears the vote of a guest who is not coming.
    const answer = { ...form, voteGameId: form.response === 'no' ? null : form.voteGameId }

    submitting.value = true
    submitError.value = null
    try {
      const previous = savedAnswer.value
      if (previous) {
        try {
          invitation.value = await updateInvitationAnswer($api, token.value, previous, answer, options)
          persistAnswer({ ...previous, ...answer })
          return true
        } catch (error) {
          // Response token refused (e.g. the host removed this guest): answer as a new guest.
          if (toApiError(error).status !== 403) throw error
        }
      }
      const result = await answerInvitation($api, token.value, answer, options)
      invitation.value = result.invitation
      persistAnswer({ guestId: result.guestId, responseToken: result.responseToken, ...answer })
      return true
    } catch (error) {
      submitError.value = toApiError(error)
      return false
    } finally {
      submitting.value = false
    }
  }

  return {
    token,
    invitation,
    loadError,
    savedAnswer,
    submitting,
    submitError,
    load,
    restoreAnswer,
    submit,
  }
})
