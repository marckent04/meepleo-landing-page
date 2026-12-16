import { z } from 'zod'

/** `POST /v1/auth/login`: the session opened to delete the account. */
export const AuthTokensSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
})
export type AuthTokens = z.infer<typeof AuthTokensSchema>

export interface Credentials {
  email: string
  password: string
}

/** Steps of the deletion page: sign in, confirm, done. */
export type AccountDeletionStep = 'signIn' | 'confirm' | 'deleted'
