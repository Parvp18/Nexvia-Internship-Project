import type { NextFunction, Request, Response } from 'express'

export function securityRequestLog(request: Request, response: Response, next: NextFunction) {
  const startedAt = Date.now()
  response.on('finish', () => {
    if (request.path.startsWith('/api/auth') || response.statusCode >= 400) {
      console.info(JSON.stringify({
        event: 'http_request',
        method: request.method,
        path: request.path,
        status: response.statusCode,
        durationMs: Date.now() - startedAt,
        requestId: request.get('x-request-id') ?? undefined,
      }))
    }
  })
  next()
}
