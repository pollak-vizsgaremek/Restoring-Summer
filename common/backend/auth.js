import jwt from 'jsonwebtoken'

export const authCookieName = 'auth_token'

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET

  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 bytes.')
  }

  return secret
}

export function createAuthToken(user) {
  return jwt.sign(
    { username: user.username },
    getJwtSecret(),
    {
      algorithm: 'HS256',
      expiresIn: '1d',
      issuer: 'restoring-summer',
      subject: String(user.id),
    },
  )
}

export function getAuthCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000,
    path: '/',
  }
}

export function clearAuthCookie(res) {
  const { maxAge, ...options } = getAuthCookieOptions()
  res.clearCookie(authCookieName, options)
}

export function requireAuth(req, res, next) {
  const cookie = (req.headers.cookie || '')
    .split(';')
    .map((value) => value.trim())
    .find((value) => value.startsWith(`${authCookieName}=`))
  const token = cookie?.slice(authCookieName.length + 1)

  if (!token) {
    return res.status(401).json({ message: 'Authentication required.' })
  }

  try {
    const claims = jwt.verify(token, getJwtSecret(), {
      algorithms: ['HS256'],
      issuer: 'restoring-summer',
    })

    if (typeof claims === 'string' || typeof claims.sub !== 'string') {
      return res.status(401).json({ message: 'Authentication required.' })
    }

    req.auth = { userId: claims.sub }
    return next()
  } catch {
    return res.status(401).json({ message: 'Authentication required.' })
  }
}
