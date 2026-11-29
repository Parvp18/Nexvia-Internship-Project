import crypto from 'node:crypto'
import { Router } from 'express'
import { env } from '../config/env.js'
import { prisma } from '../db.js'
import { issueCsrfToken } from '../middleware/csrf.js'
import { requireAuth } from '../middleware/auth.js'
import { hashPassword, signAccessToken, signRefreshToken, verifyPassword, verifyRefreshToken } from '../services/auth.js'
import type { AuthenticatedRequest } from '../types/api.js'
import { loginSchema, passwordResetRequestSchema, passwordResetSchema, refreshSchema, registerSchema } from '../validators/index.js'

const router = Router()
const cookieOptions = { httpOnly: true, secure: env.COOKIE_SECURE, sameSite: env.COOKIE_SECURE ? 'none' as const : 'lax' as const, path: '/' }
const refreshCookieOptions = { ...cookieOptions, path: '/api/auth/refresh', maxAge: 30 * 24 * 60 * 60 * 1000 }
const hashToken = (token: string) => crypto.createHash('sha256').update(token).digest('hex')
const auditFailedLogin = (email: string, request: { ip?: string }) => void prisma.auditLog.create({ data: { action: 'LOGIN_FAILED', entityType: 'AUTH', metadata: { emailHash: hashToken(email.toLowerCase()), ip: request.ip ?? 'unknown' } } }).catch(() => undefined)

router.get('/csrf', (_request, response) => response.json({ data: { csrfToken: issueCsrfToken(response) } }))

router.post('/register', async (request, response, next) => {
  try {
    const input = registerSchema.parse(request.body)
    const email = input.email.toLowerCase()
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) return response.status(409).json({ error: { code: 'EMAIL_IN_USE', message: 'An account already exists for that email.' } })
    const user = await prisma.user.create({ data: { name: input.name, email, passwordHash: await hashPassword(input.password), customerProfile: { create: {} }, cart: { create: {} }, wishlist: { create: {} } } })
    const sessionUser = { id: user.id, name: user.name, email: user.email, role: user.role }
    const accessToken = signAccessToken(sessionUser)
    const refreshToken = signRefreshToken(user.id)
    await prisma.refreshToken.create({ data: { userId: user.id, tokenHash: hashToken(refreshToken), expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) } })
    response.cookie('marketora_session', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 })
    response.cookie('marketora_refresh', refreshToken, refreshCookieOptions)
    return response.status(201).json({ data: { user: sessionUser } })
  } catch (error) { return next(error) }
})

router.post('/login', async (request, response, next) => {
  try {
    const input = loginSchema.parse(request.body)
    const user = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } })
    if (!user?.passwordHash || !(await verifyPassword(input.password, user.passwordHash))) {
      auditFailedLogin(input.email, request)
      return response.status(401).json({ error: { code: 'INVALID_CREDENTIALS', message: 'Email or password is incorrect.' } })
    }
    const sessionUser = { id: user.id, name: user.name, email: user.email, role: user.role }
    const accessToken = signAccessToken(sessionUser)
    const refreshToken = signRefreshToken(user.id)
    await prisma.refreshToken.create({ data: { userId: user.id, tokenHash: hashToken(refreshToken), expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) } })
    response.cookie('marketora_session', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 })
    response.cookie('marketora_refresh', refreshToken, refreshCookieOptions)
    return response.json({ data: { user: sessionUser } })
  } catch (error) { return next(error) }
})

router.post('/refresh', async (request, response, next) => {
  try {
    const supplied = request.cookies?.marketora_refresh ?? (typeof request.body?.refreshToken === 'string' ? request.body.refreshToken : undefined)
    const { refreshToken } = refreshSchema.parse({ refreshToken: supplied })
    const userId = verifyRefreshToken(refreshToken)
    const stored = await prisma.refreshToken.findFirst({ where: { userId, tokenHash: hashToken(refreshToken), revokedAt: null, expiresAt: { gt: new Date() } }, include: { user: true } })
    if (!stored) return response.status(401).json({ error: { code: 'INVALID_REFRESH_TOKEN', message: 'Your session has expired. Please sign in again.' } })
    await prisma.refreshToken.update({ where: { id: stored.id }, data: { revokedAt: new Date() } })
    const sessionUser = { id: stored.user.id, name: stored.user.name, email: stored.user.email, role: stored.user.role }
    const accessToken = signAccessToken(sessionUser)
    const rotatedToken = signRefreshToken(stored.user.id)
    await prisma.refreshToken.create({ data: { userId: stored.user.id, tokenHash: hashToken(rotatedToken), expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) } })
    response.cookie('marketora_session', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 })
    response.cookie('marketora_refresh', rotatedToken, refreshCookieOptions)
    return response.json({ data: { user: sessionUser } })
  } catch (error) { return next(error) }
})

router.post('/password-reset/request', async (request, response, next) => {
  try {
    const { email } = passwordResetRequestSchema.parse(request.body)
    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } })
    if (user) {
      const token = crypto.randomBytes(32).toString('hex')
      await prisma.passwordResetToken.create({ data: { userId: user.id, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + 15 * 60 * 1000) } })
    }
    return response.status(202).json({ data: { message: 'If an account exists, a password reset link will be sent shortly.' } })
  } catch (error) { return next(error) }
})

router.post('/password-reset/confirm', async (request, response, next) => {
  try {
    const { token, password } = passwordResetSchema.parse(request.body)
    const reset = await prisma.passwordResetToken.findFirst({ where: { tokenHash: hashToken(token), usedAt: null, expiresAt: { gt: new Date() } } })
    if (!reset) return response.status(400).json({ error: { code: 'INVALID_RESET_TOKEN', message: 'This password reset link is invalid or expired.' } })
    await prisma.$transaction([
      prisma.user.update({ where: { id: reset.userId }, data: { passwordHash: await hashPassword(password) } }),
      prisma.passwordResetToken.update({ where: { id: reset.id }, data: { usedAt: new Date() } }),
      prisma.refreshToken.updateMany({ where: { userId: reset.userId, revokedAt: null }, data: { revokedAt: new Date() } }),
    ])
    return response.status(204).send()
  } catch (error) { return next(error) }
})

router.post('/logout', requireAuth, async (request: AuthenticatedRequest, response) => {
  response.clearCookie('marketora_session', cookieOptions)
  response.clearCookie('marketora_refresh', refreshCookieOptions)
  if (request.user) await prisma.refreshToken.updateMany({ where: { userId: request.user.id, revokedAt: null }, data: { revokedAt: new Date() } })
  return response.status(204).send()
})

router.get('/me', requireAuth, (request: AuthenticatedRequest, response) => response.json({ data: { user: request.user } }))

export default router
