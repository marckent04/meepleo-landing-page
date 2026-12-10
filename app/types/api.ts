/** The `$api` client (or any `$fetch`-compatible function). */
export type ApiClient = typeof $fetch

export interface RequestOptions {
  signal?: AbortSignal
}
