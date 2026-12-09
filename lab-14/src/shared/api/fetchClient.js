import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'
async function request(path, { method = 'GET', body, signal } = {}) {
  const token = getToken()
  let response
  try {
    response = await fetch('/api' + path, {
      method,
      signal,
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new HttpError(0, 'Сервер недоступний')
  }
  if (!response.ok) {
    const body = response.headers
      .get('Content-Type')
      ?.includes('application/json')
      ? await response.json()
      : null
    throw new HttpError(
      response.status,
      body?.message || 'Помилка ' + response.status,
      body,
    )
  }
  return response.json()
}
export const fetchClient = {
  get: (path, options) => request(path, options),
  post: (path, body, options) =>
    request(path, { ...options, method: 'POST', body }),
}
