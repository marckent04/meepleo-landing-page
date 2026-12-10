const STORAGE_KEY = 'meepleo:device-id'

/**
 * Anonymous identifier of this browser (`X-Device-Id`), created on first use and kept in
 * localStorage. Null on the server or when storage is unavailable (private browsing):
 * the sheet is still readable, only the questions to Meepy need it.
 */
export function getDeviceId(): string | null {
  if (!import.meta.client) return null
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return saved
    const created = crypto.randomUUID()
    localStorage.setItem(STORAGE_KEY, created)
    return created
  } catch {
    return null
  }
}
