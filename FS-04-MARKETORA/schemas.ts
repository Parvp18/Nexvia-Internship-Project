import { z } from 'zod'

export const emailSchema = z.string().trim().email('Enter a valid email address.')
export const newsletterSchema = z.object({ email: emailSchema })
export const loginSchema = z.object({ email: emailSchema, password: z.string().min(6, 'Use at least 6 characters.') })
export const registerSchema = z.object({ name: z.string().trim().min(2, 'Tell us your name.'), email: emailSchema, password: z.string().min(8, 'Use at least 8 characters.') })
