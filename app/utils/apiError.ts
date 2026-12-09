import { z } from 'zod'

/** Error returned by the API, reduced to what the UI branches on. */
export interface ApiError {
  /** HTTP status, null when the request never got a response (offline, aborted). */
  status: number | null
  /** Stable API error code (e.g. `INVITATION_NOT_FOUND`). */
  code: string | null
  /** Message already translated by the API (Accept-Language), displayable as is. */
  message: string | null
}

const FetchErrorSchema = z.object({
  statusCode: z.number().optional(),
  data: z.object({ code: z.string(), message: z.string() }).nullish().catch(null),
})

/** Narrows anything thrown by `$api` to an {@link ApiError}. */
export function toApiError(error: unknown): ApiError {
  const parsed = FetchErrorSchema.safeParse(error)
  if (!parsed.success) return { status: null, code: null, message: null }
  return {
    status: parsed.data.statusCode ?? null,
    code: parsed.data.data?.code ?? null,
    message: parsed.data.data?.message ?? null,
  }
}
