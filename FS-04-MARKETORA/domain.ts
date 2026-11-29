export type Role = 'customer' | 'vendor' | 'admin'

export type Product = {
  id: string
  slug: string
  name: string
  description: string
  price: number
  compareAtPrice?: number
  currency: 'INR'
  images: string[]
  category: string
  categorySlug: string
  vendorId: string
  vendorName: string
  rating: number
  reviewCount: number
  stock: number
  badge?: string
  material?: string
  color?: string
  featured?: boolean
  bestSeller?: boolean
  newArrival?: boolean
}

export type Vendor = {
  id: string
  name: string
  slug: string
  descriptor: string
  city: string
  image: string
  accent: string
  verified: boolean
  products: number
  sales: string
}

export type Category = {
  slug: string
  name: string
  eyebrow: string
  description: string
  image: string
  count: number
}

export type CartLine = {
  productId: string
  quantity: number
}

export type User = {
  name: string
  email: string
  role: Role
  avatar?: string
}

export type OrderStatus = 'PLACED' | 'CONFIRMED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'

export type Order = {
  id: string
  placedAt: string
  status: OrderStatus
  total: number
  itemCount: number
  vendorCount: number
  items: CartLine[]
}

export type Metric = {
  label: string
  value: string
  change: string
  tone?: 'positive' | 'neutral' | 'warning'
}
