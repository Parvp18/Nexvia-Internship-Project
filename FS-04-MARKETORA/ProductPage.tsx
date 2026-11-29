import { useState } from 'react'
import { ArrowLeft, ArrowRight, Heart, Minus, Plus, Star } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { getProduct, products } from '../data/catalog'
import { ProductCard } from '../components/ProductCard'
import { discountPercent, formatINR } from '../lib/format'
import { useMarketoraStore } from '../stores/useMarketoraStore'

export function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const addToCart = useMarketoraStore((state) => state.addToCart)
  const wishlist = useMarketoraStore((state) => state.wishlist)
  const toggleWishlist = useMarketoraStore((state) => state.toggleWishlist)

  if (!product) return <div className="container"><div className="empty-state" style={{ margin: '80px 0' }}><h2>That piece has moved on.</h2><p>Explore the rest of the MARKETORA edit.</p><Link className="button" to="/shop">Back to shop</Link></div></div>
  const discount = discountPercent(product.price, product.compareAtPrice)
  const related = products.filter((item) => item.categorySlug === product.categorySlug && item.id !== product.id).slice(0, 4)
  const wished = wishlist.includes(product.id)

  return <div className="container"><div className="breadcrumbs"><Link to="/shop">Shop</Link><span>/</span><Link to={`/category/${product.categorySlug}`}>{product.category}</Link><span>/</span><span>{product.name}</span></div><div className="product-detail"><div className="gallery"><div className="gallery-thumbs">{product.images.map((image, index) => <button className={`gallery-thumb ${index === activeImage ? 'active' : ''}`} key={image} onClick={() => setActiveImage(index)}><img src={image} alt="" /></button>)}</div><div className="gallery-main"><img src={product.images[activeImage]} alt={product.name} /></div></div><div className="detail-copy"><span className="eyebrow">{product.vendorName}</span><h1 className="serif">{product.name}</h1><div className="detail-row"><span className="rating"><Star size={13} /> {product.rating} · {product.reviewCount} reviews</span><span className="muted">In stock · ships in 2–4 days</span></div><p className="lead">{product.description}</p><div className="detail-price"><strong>{formatINR(product.price)}</strong>{product.compareAtPrice && <><span className="original" style={{ marginLeft: 10 }}>{formatINR(product.compareAtPrice)}</span><span className="discount" style={{ marginLeft: 10 }}>Save {discount}%</span></>}</div><div className="detail-actions"><div className="quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={14} /></button><span>{quantity}</span><button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} aria-label="Increase quantity"><Plus size={14} /></button></div><button className="button" onClick={() => { for (let i = 0; i < quantity; i += 1) addToCart(product.id) }}>Add to cart <ArrowRight size={15} /></button><button className="icon-button" onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist"><Heart size={19} fill={wished ? '#E8753A' : 'none'} color={wished ? '#E8753A' : 'currentColor'} /></button></div><div className="detail-info"><div className="detail-info-row"><span>Material</span><strong>{product.material}</strong></div><div className="detail-info-row"><span>Colour</span><strong>{product.color}</strong></div><div className="detail-info-row"><span>Delivery</span><strong>Free over ₹2,500 · Easy returns</strong></div><div className="detail-info-row"><span>From the maker</span><strong><Link to={`/shop?vendor=${product.vendorId}`}>{product.vendorName} <ArrowRight size={13} style={{ verticalAlign: '-2px' }} /></Link></strong></div></div></div></div><section className="section" style={{ borderTop: '1px solid var(--line)' }}><div className="section-header"><div><span className="eyebrow">You may also like</span><h2 className="section-title serif" style={{ marginTop: 18 }}>More from the edit.</h2></div><Link className="button ghost" to="/shop">View all <ArrowRight size={15} /></Link></div><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section></div>
}
