import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().url().refine((value) => value.startsWith('postgresql://') || value.startsWith('postgres://'), 'DATABASE_URL must be a PostgreSQL DSN'),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  FRONTEND_ORIGIN: z.string().url().default('http://localhost:3000'),
  COOKIE_SECURE: z.coerce.boolean().default(true),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
})

const parsedEnv = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  FRONTEND_ORIGIN: process.env.FRONTEND_ORIGIN,
  COOKIE_SECURE: process.env.COOKIE_SECURE,
  NODE_ENV: process.env.NODE_ENV,
})

if (parsedEnv.JWT_ACCESS_SECRET === parsedEnv.JWT_REFRESH_SECRET) throw new Error('JWT access and refresh secrets must differ')
if (parsedEnv.NODE_ENV === 'production' && !parsedEnv.COOKIE_SECURE) throw new Error('COOKIE_SECURE must be true in production')

export const env = parsedEnv
