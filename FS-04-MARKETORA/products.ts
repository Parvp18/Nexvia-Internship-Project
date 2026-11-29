import { Router } from 'express'
import { prisma } from '../db.js'
import { productQuerySchema } from '../validators/index.js'

const router = Router()

router.get('/', async (request, response, next) => {
  try {
    const query = productQuerySchema.parse(request.query)
    const where = { status: 'ACTIVE' as const, ...(query.category ? { category: { slug: query.category } } : {}), ...(query.vendor ? { vendor: { slug: query.vendor } } : {}), ...(query.minPrice !== undefined || query.maxPrice !== undefined ? { priceMinor: { ...(query.minPrice !== undefined ? { gte: query.minPrice } : {}), ...(query.maxPrice !== undefined ? { lte: query.maxPrice } : {}) } } : {}), ...(query.rating !== undefined ? { reviews: { some: { rating: { gte: query.rating }, status: 'PUBLISHED' as const } } } : {}), ...(query.q ? { OR: [{ name: { contains: query.q, mode: 'insensitive' as const } }, { description: { contains: query.q, mode: 'insensitive' as const } }, { searchText: { contains: query.q, mode: 'insensitive' as const } }] } : {}) }
    const orderBy = query.sort === 'price-low' ? { priceMinor: 'asc' as const } : query.sort === 'price-high' ? { priceMinor: 'desc' as const } : query.sort === 'newest' ? { createdAt: 'desc' as const } : { featured: 'desc' as const }
    const [items, total] = await prisma.$transaction([prisma.product.findMany({ where, include: { vendor: true, category: true, images: { orderBy: { sortOrder: 'asc' } }, inventory: true }, orderBy, skip: (query.page - 1) * query.pageSize, take: query.pageSize }), prisma.product.count({ where })])
    return response.json({ data: items, meta: { page: query.page, pageSize: query.pageSize, total } })
  } catch (error) { return next(error) }
})

router.get('/:id', async (request, response, next) => {
  try {
    const product = await prisma.product.findFirst({ where: { OR: [{ id: request.params.id }, { slug: request.params.id }], status: 'ACTIVE' }, include: { vendor: true, category: true, images: { orderBy: { sortOrder: 'asc' } }, variants: true, inventory: true, reviews: { where: { status: 'PUBLISHED' }, orderBy: { createdAt: 'desc' }, include: { customer: { select: { name: true } } } } } })
    if (!product) return response.status(404).json({ error: { code: 'PRODUCT_NOT_FOUND', message: 'That product is no longer available.' } })
    return response.json({ data: product })
  } catch (error) { return next(error) }
})

export default router
