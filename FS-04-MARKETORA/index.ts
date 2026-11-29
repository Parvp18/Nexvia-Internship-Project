import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(180),
  password: z.string().min(8).max(128),
})

export const loginSchema = z.object({ email: z.string().trim().email(), password: z.string().min(1).max(128) })
export const refreshSchema = z.object({ refreshToken: z.string().min(20) })
export const passwordResetRequestSchema = z.object({ email: z.string().trim().email().max(180) })
export const passwordResetSchema = z.object({ token: z.string().min(40).max(128), password: z.string().min(8).max(128) })
export const productQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.string().trim().max(80).optional(),
  vendor: z.string().trim().max(80).optional(),
  minPrice: z.coerce.number().int().nonnegative().optional(),
  maxPrice: z.coerce.number().int().nonnegative().optional(),
  rating: z.coerce.number().min(0).max(5).optional(),
  sort: z.enum(['featured', 'price-low', 'price-high', 'newest', 'rating']).default('featured'),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(24),
})

export const checkoutSchema = z.object({
  addressId: z.string().cuid(),
  couponCode: z.string().trim().toUpperCase().max(40).optional(),
  items: z.array(z.object({ productId: z.string().cuid(), variantId: z.string().cuid().optional(), quantity: z.number().int().positive().max(99) })).min(1),
  idempotencyKey: z.string().min(16).max(128),
})

export const statusUpdateSchema = z.object({ status: z.enum(['CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED']), trackingNumber: z.string().trim().max(120).optional(), carrier: z.string().trim().max(80).optional() })
