import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { useMarketoraStore } from '../stores/useMarketoraStore'

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const cart = useMarketoraStore((state) => state.cart)
  const wishlist = useMarketoraStore((state) => state.wishlist)
  const user = useMarketoraStore((state) => state.user)
  const totalItems = cart.reduce((sum, line) => sum + line.quantity, 0)

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault()
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search')
    setMenuOpen(false)
  }

  return (
    <div className="page-shell">
      <div className="announcement">Complimentary delivery on orders over ₹2,500 · Meet the makers</div>
      <header className="site-header">
        <div className="container nav">
          <div className="nav-left">
            <Link className="brand" to="/" aria-label="MARKETORA home"><span className="brand-mark" /> MARKETORA</Link>
          </div>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            <NavLink onClick={() => setMenuOpen(false)} to="/shop">Shop</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/category/home-objects">Home objects</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/category/wearables">Wearables</NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/sell">Sell on MARKETORA</NavLink>
          </nav>
          <div className="nav-actions">
            <form className="desktop-search" onSubmit={submitSearch}>
              <Search size={16} strokeWidth={1.7} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" aria-label="Search products" />
            </form>
            <Link className="icon-button account-link" to={user ? (user.role === 'admin' ? '/admin' : user.role === 'vendor' ? '/vendor' : '/account') : '/auth/login'} aria-label="Account"><UserRound size={18} strokeWidth={1.7} /></Link>
            <Link className="icon-button" to="/wishlist" aria-label="Wishlist"><Heart size={18} strokeWidth={1.7} /><span className="cart-count">{wishlist.length}</span></Link>
            <Link className="icon-button cart-button" to="/cart" aria-label="Cart"><ShoppingBag size={18} strokeWidth={1.7} />{totalItems > 0 && <span className="cart-count">{totalItems}</span>}</Link>
            <button className="icon-button menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div><Link className="brand" to="/"><span className="brand-mark" /> MARKETORA</Link><p style={{ marginTop: 18 }}>An edited marketplace for finding well-made things from independent stores.</p></div>
          <div><h4>Explore</h4><Link to="/shop">All products</Link><Link to="/category/home-objects">Home objects</Link><Link to="/category/wearables">Wearables</Link><Link to="/category/daily-rituals">Daily rituals</Link></div>
          <div><h4>For you</h4><Link to="/wishlist">Wishlist</Link><Link to="/account/orders">Your orders</Link><Link to="/account/addresses">Addresses</Link><Link to="/auth/login">Account</Link></div>
          <div><h4>For makers</h4><Link to="/sell">Sell on MARKETORA</Link><Link to="/vendor/onboarding">Start a store</Link><Link to="/vendor">Vendor sign in</Link><Link to="/admin">Admin</Link></div>
        </div>
        <div className="footer-bottom"><span>© 2026 MARKETORA. Built with care.</span><span>Privacy · Terms · Shipping & returns</span></div>
      </div>
    </footer>
  )
}
