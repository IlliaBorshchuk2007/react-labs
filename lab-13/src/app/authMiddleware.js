import { redirect } from 'react-router'
import { getUser } from '../shared/auth/session.js'
import { safeRedirect } from '../shared/utils/safeRedirect.js'
export function requireUser({ request }) {
  if (!getUser()) {
    const url = new URL(request.url)
    throw redirect(
      '/login?' +
        new URLSearchParams({ redirectTo: url.pathname + url.search }),
    )
  }
}
export function guestOnly({ request }) {
  if (getUser())
    throw redirect(
      safeRedirect(new URL(request.url).searchParams.get('redirectTo')),
    )
}
