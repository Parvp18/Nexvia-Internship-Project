import { PrismaClient, Role, VendorStatus, ProductStatus } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash('ChangeMe-2026!', 12)
  const admin = await prisma.user.upsert({ where: { email: 'admin@marketora.demo' }, update: {}, create: { email: 'admin@marketora.demo', name: 'Parv Patel', role: Role.ADMIN, passwordHash, emailVerifiedAt: new Date() } })
  const customer = await prisma.user.upsert({ where: { email: 'customer@marketora.demo' }, update: {}, create: { email: 'customer@marketora.demo', name: 'Aarav Mehta', role: Role.CUSTOMER, passwordHash, emailVerifiedAt: new Date(), customerProfile: { create: {} }, cart: { create: {} }, wishlist: { create: {} } } })
  const vendorUser = await prisma.user.upsert({ where: { email: 'vendor@marketora.demo' }, update: {}, create: { email: 'vendor@marketora.demo', name: 'Maya from Mori', role: Role.VENDOR, passwordHash, emailVerifiedAt: new Date() } })
  const vendor = await prisma.vendorProfile.upsert({ where: { userId: vendorUser.id }, update: { status: VendorStatus.APPROVED }, create: { userId: vendorUser.id, storeName: 'Mori Objects', slug: 'mori-objects', description: 'Useful objects, made slowly.', status: VendorStatus.APPROVED, approvedAt: new Date() } })
  const category = await prisma.category.upsert({ where: { slug: 'home-objects' }, update: {}, create: { name: 'Home objects', slug: 'home-objects', description: 'Useful, tactile pieces for slower spaces.' } })
  await prisma.product.upsert({ where: { slug: 'terrazzo-side-table' }, update: {}, create: { vendorId: vendor.id, categoryId: category.id, name: 'Terrazzo side table', slug: 'terrazzo-side-table', description: 'A compact, hand-finished side table.', priceMinor: 4850, compareAtMinor: 5600, status: ProductStatus.ACTIVE, featured: true, inventory: { create: { quantity: 12 } }, images: { create: [{ storageKey: 'demo/terrazzo-side-table.jpg', url: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=90', altText: 'Terrazzo side table' }] } } })
  console.log({ admin: admin.email, customer: customer.email, vendor: vendorUser.email })
}

main().finally(() => prisma.$disconnect())
