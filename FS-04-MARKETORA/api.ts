import type { Request } from 'express'
import type { Role } from '@prisma/client'

export type ApiSuccess<T> = { data: T; meta?: Record<string, unknown> }
export type ApiFailure = { error: { code: string; message: string; details?: unknown } }
export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

export type AuthenticatedUser = { id: string; email: string; role: Role; name: string }
export type AuthenticatedRequest = Request & { user?: AuthenticatedUser }
