// A hint, readable by the public site, that this browser has signed in to the
// password-protected case studies (/work/). The real sign-in cookie is
// HttpOnly and scoped to /work/, so the public pages can't see it.
//
// The /work/ app sets the hint whenever it loads (it only loads for signed-in
// visitors), and work/login.php clears it whenever it shows the sign-in form.
// It only decides where links go: a stale hint just leads to the sign-in page.

const NAME = 'work_signed_in'
const THIRTY_DAYS = 30 * 24 * 3600

export function markSignedIn () {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${NAME}=1; Path=/; Max-Age=${THIRTY_DAYS}; SameSite=Lax${secure}`
}

export function isSignedIn () {
  return typeof document !== 'undefined' && document.cookie.split('; ').includes(`${NAME}=1`)
}
