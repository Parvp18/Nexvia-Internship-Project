import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import { env } from './config/env.js'
import { csrfProtection } from './middleware/csrf.js'
import { errorHandler, notFound } from './middleware/errors.js'
import { securityRequestLog } from './middleware/security-logging.js'
import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many authentication attempts. Please try again later.' } },
})

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many requests. Please try again later.' } },
})

export function createApp() {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 1)
  app.use((request, response, next) => {
    if (env.NODE_ENV === 'production' && request.get('x-forwarded-proto') === 'http') return response.redirect(308, `https://${request.get('host')}${request.originalUrl}`)
    return next()
  })
  app.use(helmet({
    contentSecurityPolicy: { directives: {
      defaultSrc: ["'self'"], baseUri: ["'self'"], objectSrc: ["'none'"], scriptSrc: ["'self'"], frameAncestors: null,
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'], fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https:'], connectSrc: ["'self'", env.FRONTEND_ORIGIN], formAction: ["'self'"],
      upgradeInsecureRequests: env.NODE_ENV === 'production' ? [] : null,
    } },
    frameguard: false,
    hsts: env.NODE_ENV === 'production' ? undefined : false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  }))
  app.use(cors({ origin: env.FRONTEND_ORIGIN, credentials: true, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] }))
  app.use(express.json({ limit: '1mb' }))
  app.use(cookieParser())
  app.use(securityRequestLog)

  app.get('/health', (_request, response) => response.json({ data: { status: 'ok', service: 'marketora-api' } }))
  app.get('/api/health', (_request, response) => response.json({ data: { status: 'ok', version: 'phase-3' } }))
  app.use('/api', apiLimiter)
  app.use('/api/auth', authLimiter, csrfProtection, authRoutes)
  app.use('/api/products', csrfProtection, productRoutes)

  app.use(notFound)
  app.use(errorHandler)
  return app
}
