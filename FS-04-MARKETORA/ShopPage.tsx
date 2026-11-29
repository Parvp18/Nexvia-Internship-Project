import { useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { categories, products } from '../data/catalog'
import { ProductCard } from '../components/ProductCard'
import { useMarketoraStore } from '../stores/useMarketoraStore'

export function ShopPage({ wishlistOnly = false }: { wishlistOnly?: boolean }) {
  const { slug } = useParams()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('q') ?? '')
  const wishlist = useMarketoraStore((state) => state.wishlist)
  const activeCategory = slug ? categories.find((category) => category.slug === slug) : undefined
  const query = searchParams.get('q') ?? ''
  const sort = searchParams.get('sort') ?? 'featured'

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesQuery = `${product.name} ${product.description} ${product.vendorName} ${product.category}`.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = !slug || product.categorySlug === slug
      const matchesWishlist = !wishlistOnly || wishlist.includes(product.id)
      return matchesQuery && matchesCategory && matchesWishlist
    })
    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [query, slug, sort, wishlist, wishlistOnly])

  const updateSearch = (event: React.FormEvent) => {
    event.preventDefault()
    setSearchParams(search.trim() ? { q: search.trim() } : {})
  }

  const title = wishlistOnly ? 'Your wishlist.' : activeCategory ? activeCategory.name : query ? `Results for “${query}”` : 'The full edit.'
  const description = wishlistOnly ? 'The pieces you saved for later. No rush.' : activeCategory?.description ?? 'A considered collection of objects, wearables, and daily rituals from independent stores.'

  return <div className="container"><div className="page-intro"><span className="eyebrow">{wishlistOnly ? 'Saved for later' : activeCategory?.eyebrow ?? 'The MARKETORA edit'}</span><h1 className="serif">{title}</h1><p>{description}</p></div><div className="shop-layout">
    <aside className="filter-panel"><div className="filter-group"><h4>Browse <ChevronDown size={14} /></h4><Link className={!slug && !wishlistOnly ? 'active' : ''} to="/shop">All products <span>{products.length}</span></Link>{categories.map((category) => <Link className={slug === category.slug ? 'active' : ''} to={`/category/${category.slug}`} key={category.slug}>{category.name} <span>{category.count}</span></Link>)}</div><div className="filter-group"><h4>Price <ChevronDown size={14} /></h4><a href="#under-2500">Under ₹2,500 <span>24</span></a><a href="#2500-5000">₹2,500–5,000 <span>46</span></a><a href="#over-5000">Over ₹5,000 <span>29</span></a></div><div className="filter-group"><h4>Rating <ChevronDown size={14} /></h4><a href="#four-plus">4 stars & up <span>88</span></a></div></aside>
    <div><div className="shop-toolbar"><form className="search-inline" onSubmit={updateSearch}><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search this edit" aria-label="Search this edit" /></form><span>{visibleProducts.length} pieces <select value={sort} onChange={(event) => setSearchParams({ ...(query ? { q: query } : {}), sort: event.target.value })} aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></span></div>{visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>Nothing here yet.</h2><p>Try clearing a filter or browse the full edit.</p><Link className="button" to="/shop">Browse all products</Link></div>}</div>
  </div></div>
}
