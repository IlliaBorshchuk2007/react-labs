import axios from 'axios'
import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'
const api = axios.create({ baseURL: '/api' })
async function request(path, { method = 'GET', body, signal } = {}) {
  const token = getToken()
  try {
    const response = await api.request({
      url: path,
      method,
      data: body,
      signal,
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
      },
    })
    return response.data
  } catch (error) {
    if (signal?.aborted || axios.isCancel(error)) throw error
    if (error.response) {
      const { status, data, headers } = error.response
      const body = headers['content-type']?.includes('application/json')
        ? data
        : null
      throw new HttpError(status, body?.message || 'Помилка ' + status, body)
    }
    throw new HttpError(0, 'Сервер недоступний')
  }
}
export const axiosClient = {
  get: (path, options) => request(path, options),
  post: (path, body, options) =>
    request(path, { ...options, method: 'POST', body }),
}
