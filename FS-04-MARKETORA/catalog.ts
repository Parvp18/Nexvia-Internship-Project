import type { Category, Product, Vendor } from '../types/domain'

export const categories: Category[] = [
  {
    slug: 'home-objects', name: 'Home objects', eyebrow: 'For slower spaces',
    description: 'Useful, tactile pieces for the rooms you return to.', count: 86,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'wearables', name: 'Wearables', eyebrow: 'Made to be lived in',
    description: 'Quietly considered clothing and accessories from small labels.', count: 142,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'daily-rituals', name: 'Daily rituals', eyebrow: 'Small daily pleasures',
    description: 'Coffee, scent, and objects that make an ordinary day feel composed.', count: 64,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'carry-and-go', name: 'Carry & go', eyebrow: 'Built for elsewhere',
    description: 'Thoughtful companions for commutes, weekends, and the in-between.', count: 58,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
  },
]

export const vendors: Vendor[] = [
  {
    id: 'v1', name: 'Mori Objects', slug: 'mori-objects', descriptor: 'Useful objects, made slowly.', city: 'Jaipur',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85',
    accent: '#E6D6C9', verified: true, products: 24, sales: '2.4k orders',
  },
  {
    id: 'v2', name: 'Field Notes Studio', slug: 'field-notes-studio', descriptor: 'Everyday carry, considered.', city: 'Bengaluru',
    image: 'https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1000&q=85',
    accent: '#D8DED2', verified: true, products: 18, sales: '1.8k orders',
  },
  {
    id: 'v3', name: 'Aster & Loom', slug: 'aster-and-loom', descriptor: 'Soft forms for modern living.', city: 'Kochi',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85',
    accent: '#D8D1D4', verified: true, products: 31, sales: '3.1k orders',
  },
]

export const products: Product[] = [
  {
    id: 'p1', slug: 'terrazzo-side-table', name: 'Terrazzo side table', description: 'A compact, hand-finished side table with a quiet graphic surface. Designed to move easily from bedside to reading corner.',
    price: 4850, compareAtPrice: 5600, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=90'],
    category: 'Home objects', categorySlug: 'home-objects', vendorId: 'v1', vendorName: 'Mori Objects', rating: 4.8, reviewCount: 48, stock: 12, badge: 'Editor’s pick', material: 'Terrazzo + powder-coated steel', color: 'Sand', featured: true, bestSeller: true,
  },
  {
    id: 'p2', slug: 'everyday-canvas-tote', name: 'Everyday canvas tote', description: 'A generous, structured tote in heavyweight organic canvas. It holds the day without announcing itself.',
    price: 1850, compareAtPrice: 2200, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=90'],
    category: 'Carry & go', categorySlug: 'carry-and-go', vendorId: 'v2', vendorName: 'Field Notes Studio', rating: 4.7, reviewCount: 92, stock: 31, badge: 'Bestseller', material: '14oz organic cotton canvas', color: 'Natural', bestSeller: true,
  },
  {
    id: 'p3', slug: 'daily-cotton-shirt', name: 'Daily cotton shirt', description: 'A relaxed, breathable shirt with a softly curved hem and a little room to move. Cut and sewn in small batches.',
    price: 3200, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=90'],
    category: 'Wearables', categorySlug: 'wearables', vendorId: 'v3', vendorName: 'Aster & Loom', rating: 4.6, reviewCount: 28, stock: 18, badge: 'New', material: '100% long-staple cotton', color: 'Chalk', newArrival: true, featured: true,
  },
  {
    id: 'p4', slug: 'stoneware-mug-set', name: 'Stoneware mug set', description: 'Two hand-thrown mugs with a warm, thumb-friendly handle and a satin glaze that changes gently in the light.',
    price: 2100, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=90'],
    category: 'Daily rituals', categorySlug: 'daily-rituals', vendorId: 'v1', vendorName: 'Mori Objects', rating: 4.9, reviewCount: 71, stock: 42, badge: 'Bestseller', material: 'Wheel-thrown stoneware', color: 'Oat', bestSeller: true,
  },
  {
    id: 'p5', slug: 'linen-market-jacket', name: 'Linen market jacket', description: 'A lightly structured linen layer for cool mornings and warm evenings, with pockets placed exactly where you want them.',
    price: 6400, compareAtPrice: 7200, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=90'],
    category: 'Wearables', categorySlug: 'wearables', vendorId: 'v3', vendorName: 'Aster & Loom', rating: 4.5, reviewCount: 19, stock: 9, badge: 'New', material: 'Washed linen', color: 'Olive', newArrival: true,
  },
  {
    id: 'p6', slug: 'cedar-and-tea-candle', name: 'Cedar & tea candle', description: 'A low, resinous scent with black tea and a dry cedar finish. Poured by hand in a reusable amber glass.',
    price: 1450, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1602874801006-e26d6c6ab3a9?auto=format&fit=crop&w=1000&q=90'],
    category: 'Daily rituals', categorySlug: 'daily-rituals', vendorId: 'v1', vendorName: 'Mori Objects', rating: 4.8, reviewCount: 36, stock: 26, material: 'Soy wax + cotton wick', color: 'Amber', featured: true,
  },
  {
    id: 'p7', slug: 'leather-weekender', name: 'Leather weekender', description: 'An unlined, vegetable-tanned leather bag that softens with time and keeps the essentials close for two easy nights away.',
    price: 8900, compareAtPrice: 9800, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=90'],
    category: 'Carry & go', categorySlug: 'carry-and-go', vendorId: 'v2', vendorName: 'Field Notes Studio', rating: 4.9, reviewCount: 14, stock: 6, badge: 'Limited', material: 'Vegetable-tanned leather', color: 'Cognac', newArrival: true,
  },
  {
    id: 'p8', slug: 'wool-check-throw', name: 'Wool check throw', description: 'A soft, lightly brushed throw woven in a tonal check. Fold it over a chair, or keep it close for the first cool evening.',
    price: 3950, currency: 'INR',
    images: ['https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=90', 'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=1000&q=90'],
    category: 'Home objects', categorySlug: 'home-objects', vendorId: 'v3', vendorName: 'Aster & Loom', rating: 4.7, reviewCount: 22, stock: 17, material: 'Merino wool blend', color: 'Moss check', featured: true,
  },
]

export const getProduct = (slug: string) => products.find((product) => product.slug === slug)
export const getProductById = (id: string) => products.find((product) => product.id === id)
