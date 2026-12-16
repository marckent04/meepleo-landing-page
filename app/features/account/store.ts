import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ApiError } from '~/utils/apiError'
import { deleteCurrentUser, signIn, signOut } from './api'
import type { AccountDeletionStep, AuthTokens, Credentials } from './types'

/**
 * Account deletion from the website, without the app: sign in with an e-mail and a password,
 * confirm, then delete. The session tokens stay in memory only (never persisted, never exposed
 * as store state) and are dropped as soon as the account is deleted or the user cancels.
 */
export const useAccountDeletionStore = defineStore('accountDeletion', () => {
  const { $api } = useNuxtApp()

  const step = ref<AccountDeletionStep>('signIn')
  /** E-mail of the signed-in account, shown on the confirmation step. */
  const email = ref<string | null>(null)
  const submitting = ref(false)
  const error = ref<ApiError | null>(null)
  /** The session ended before the deletion was confirmed: the user must sign in again. */
  const sessionExpired = ref(false)

  let session: AuthTokens | null = null
  let controller: AbortController | null = null

  function startRequest(): AbortSignal {
    controller?.abort()
    controller = new AbortController()
    submitting.value = true
    error.value = null
    sessionExpired.value = false
    return controller.signal
  }

  /** Opens a session for the account. Returns whether the credentials were accepted. */
  async function authenticate(credentials: Credentials): Promise<boolean> {
    const signal = startRequest()
    try {
      session = await signIn($api, { ...credentials, deviceId: crypto.randomUUID() }, { signal })
      email.value = credentials.email
      step.value = 'confirm'
      return true
    } catch (cause) {
      error.value = toApiError(cause)
      return false
    } finally {
      submitting.value = false
    }
  }

  /** Deletes the signed-in account. Returns whether it succeeded. */
  async function confirmDeletion(): Promise<boolean> {
    if (!session) {
      reset()
      return false
    }
    const signal = startRequest()
    try {
      await deleteCurrentUser($api, session.accessToken, { signal })
      session = null
      step.value = 'deleted'
      return true
    } catch (cause) {
      error.value = toApiError(cause)
      // Expired or revoked session: sign in again.
      if (error.value.status === 401) {
        session = null
        sessionExpired.value = true
        step.value = 'signIn'
      }
      return false
    } finally {
      submitting.value = false
    }
  }

  /** Keeps the account: closes the session (best effort) and goes back to the sign-in step. */
  function cancel() {
    const refreshToken = session?.refreshToken
    reset()
    if (refreshToken) signOut($api, refreshToken).catch(() => {})
  }

  function reset() {
    controller?.abort()
    controller = null
    session = null
    email.value = null
    error.value = null
    sessionExpired.value = false
    submitting.value = false
    step.value = 'signIn'
  }

  return {
    step,
    email,
    submitting,
    error,
    sessionExpired,
    authenticate,
    confirmDeletion,
    cancel,
    reset,
  }
})
