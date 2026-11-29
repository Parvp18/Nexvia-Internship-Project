import { Heart, Plus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types/domain'
import { discountPercent, formatINR } from '../lib/format'
import { useMarketoraStore } from '../stores/useMarketoraStore'

export function ProductCard({ product }: { product: Product }) {
  const wishlist = useMarketoraStore((state) => state.wishlist)
  const toggleWishlist = useMarketoraStore((state) => state.toggleWishlist)
  const addToCart = useMarketoraStore((state) => state.addToCart)
  const wished = wishlist.includes(product.id)
  const discount = discountPercent(product.price, product.compareAtPrice)

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}><img src={product.images[0]} alt={product.name} loading="lazy" /></Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="icon-button wishlist-button" onClick={() => toggleWishlist(product.id)} aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}><Heart size={17} strokeWidth={1.7} fill={wished ? '#E8753A' : 'none'} color={wished ? '#E8753A' : 'currentColor'} /></button>
        <button className="button small product-quick-add" onClick={() => addToCart(product.id)}><Plus size={15} /> Quick add</button>
      </div>
      <div className="product-meta">
        <span className="product-vendor">{product.vendorName}</span>
        <Link className="product-name" to={`/product/${product.slug}`}>{product.name}</Link>
        <div className="price-row"><strong>{formatINR(product.price)}</strong>{product.compareAtPrice && <span className="original">{formatINR(product.compareAtPrice)}</span>}{discount > 0 && <span className="discount">-{discount}%</span>}</div>
        <span className="rating"><Star size={12} /> {product.rating} <span className="muted">({product.reviewCount})</span></span>
      </div>
    </article>
  )
}
