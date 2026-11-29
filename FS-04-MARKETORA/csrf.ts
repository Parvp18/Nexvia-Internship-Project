import crypto from 'node:crypto'
import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/env.js'

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS'])
const EXEMPT_PATHS = new Set(['/api/auth/login', '/api/auth/register', '/api/auth/refresh'])
const CSRF_COOKIE = 'marketora_csrf'

export function issueCsrfToken(response: Response) {
  const token = crypto.randomBytes(32).toString('hex')
  response.cookie(CSRF_COOKIE, token, {
    httpOnly: false,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SECURE ? 'none' : 'lax',
    path: '/',
  })
  return token
}

export function csrfProtection(request: Request, response: Response, next: NextFunction) {
  const requestPath = request.originalUrl.split('?')[0]
  if (SAFE_METHODS.has(request.method) || EXEMPT_PATHS.has(requestPath)) return next()
  const cookieToken = request.cookies?.[CSRF_COOKIE]
  const headerToken = request.get('x-csrf-token')
  if (!cookieToken || !headerToken || cookieToken.length !== headerToken.length || !crypto.timingSafeEqual(Buffer.from(cookieToken), Buffer.from(headerToken))) {
    return response.status(403).json({ error: { code: 'CSRF_INVALID', message: 'A valid CSRF token is required.' } })
  }
  return next()
}
