import type { ErrorRequestHandler, RequestHandler } from 'express'
import { ZodError } from 'zod'

export const notFound: RequestHandler = (_request, response) => response.status(404).json({ error: { code: 'NOT_FOUND', message: 'The requested resource was not found.' } })

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof ZodError) return response.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Some fields need your attention.', details: error.flatten() } })
  console.error(JSON.stringify({ event: 'internal_error', name: error instanceof Error ? error.name : 'UnknownError' }))
  return response.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' } })
}
