import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, products, vendors } from '../data/catalog'
import { ProductCard } from '../components/ProductCard'

export function HomePage() {
  const featured = products.filter((product) => product.featured).slice(0, 4)
  const bestSellers = products.filter((product) => product.bestSeller).slice(0, 4)

  return <>
    <section className="hero"><div className="container"><div className="hero-grid">
      <div className="hero-copy"><span className="eyebrow">The everyday edit · 01</span><h1 className="serif display">Good things,<br /><em>from good people.</em></h1><p>MARKETORA brings together the independent stores, considered objects, and small rituals that make a day feel like your own.</p><div style={{ marginTop: 28 }}><Link className="button" to="/shop">Explore the edit <ArrowRight size={15} /></Link></div><div className="hero-note"><span /> Curated in India · Delivered everywhere</div></div>
      <div className="hero-art"><img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=90" alt="Sunlit objects arranged on a warm table" /></div>
    </div></div></section>

    <section className="container" aria-label="Browse categories"><div className="category-strip">{categories.map((category) => <Link className="category-tile" to={`/category/${category.slug}`} key={category.slug}><img src={category.image} alt="" loading="lazy" /><div className="category-tile-content"><p>{category.eyebrow}</p><h3>{category.name}<ChevronRight size={15} style={{ marginLeft: 7, verticalAlign: '-2px' }} /></h3></div></Link>)}</div></section>

    <section className="section"><div className="container"><div className="section-header"><div><span className="eyebrow">A good place to start</span><h2 className="section-title serif" style={{ marginTop: 18 }}>The considered edit.</h2></div><p>Pieces with a point of view. Made in small batches, chosen for their ability to stay with you.</p></div><div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>

    <section className="container"><div className="editorial-banner"><div className="editorial-banner-copy"><span className="eyebrow">The slower home</span><h2 className="serif">Make room for what matters.</h2><p>From hand-thrown forms to linen that gets better with every wash, start with a few things made to last.</p><Link className="button secondary" style={{ alignSelf: 'flex-start', marginTop: 22 }} to="/category/home-objects">Shop home objects <ArrowRight size={15} /></Link></div><div className="editorial-banner-art"><img src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=90" alt="Warm minimal home interior" /></div></div></section>

    <section className="section"><div className="container"><div className="section-header"><div><span className="eyebrow">Most loved</span><h2 className="section-title serif" style={{ marginTop: 18 }}>Things people keep.</h2></div><Link className="button ghost" to="/shop">View all products <ArrowRight size={15} /></Link></div><div className="product-grid">{bestSellers.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>

    <section className="section" style={{ paddingTop: 18 }}><div className="container"><div className="section-header"><div><span className="eyebrow">The people behind it</span><h2 className="section-title serif" style={{ marginTop: 18 }}>Meet the makers.</h2></div><p>Independent labels with a clear point of view and a lot of care in the details.</p></div><div className="vendor-grid">{vendors.map((vendor) => <Link className="vendor-card" to={`/shop?vendor=${vendor.slug}`} key={vendor.id}><img src={vendor.image} alt={vendor.name} loading="lazy" /><div className="vendor-card-copy"><p>{vendor.city} · {vendor.sales}</p><h3>{vendor.name}</h3><span>{vendor.descriptor}</span></div></Link>)}</div></div></section>

    <section className="section"><div className="container"><div className="testimonial"><Sparkles size={20} color="#E8753A" strokeWidth={1.5} /><blockquote>“A marketplace that feels like someone with excellent taste let you in on a secret.”</blockquote><cite>— Rhea, MARKETORA customer</cite></div></div></section>

    <section className="container" style={{ paddingBottom: 80 }}><div className="newsletter"><div><span className="eyebrow" style={{ color: '#aaa49b' }}>A note from the market</span><h2 className="serif" style={{ fontSize: '2.4rem', margin: '18px 0 0' }}>Good finds, occasionally.</h2><p>New makers, small collections, and a little inspiration for the everyday.</p></div><form className="newsletter-form" onSubmit={(event) => event.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button type="submit">Subscribe <ArrowRight size={14} style={{ verticalAlign: '-2px' }} /></button></form></div></section>
  </>
}
