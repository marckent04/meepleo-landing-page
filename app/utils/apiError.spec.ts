import { describe, expect, it } from 'vitest'
import { toApiError } from './apiError'

describe('toApiError', () => {
  it('keeps the status, code and translated message of an API error', () => {
    const error = Object.assign(new Error('404 Not Found'), {
      statusCode: 404,
      data: { code: 'INVITATION_NOT_FOUND', message: 'Invitation introuvable', correlationId: 'c1' },
    })
    expect(toApiError(error)).toEqual({ status: 404, code: 'INVITATION_NOT_FOUND', message: 'Invitation introuvable' })
  })

  it('keeps only the status when the body is not an API error', () => {
    const error = Object.assign(new Error('502'), { statusCode: 502, data: '<html>Bad gateway</html>' })
    expect(toApiError(error)).toEqual({ status: 502, code: null, message: null })
  })

  it('returns an empty error for anything else', () => {
    expect(toApiError('offline')).toEqual({ status: null, code: null, message: null })
  })
})
