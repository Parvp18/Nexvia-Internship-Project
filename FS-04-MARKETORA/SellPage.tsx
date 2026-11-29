import { ArrowRight, Check, Store, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SellPage({ onboarding = false }: { onboarding?: boolean }) {
  if (onboarding) {
    return (
      <div className="container">
        <div className="page-intro">
          <span className="eyebrow">Vendor onboarding</span>
          <h1 className="serif">Start your store.</h1>
          <p>Tell us a little about your work. Our team reviews every store so the marketplace stays considered.</p>
        </div>
        <div className="workspace-grid" style={{ paddingBottom: 100 }}>
          <section className="panel">
            <div className="panel-header"><h2>Store application</h2><span>Step 1 of 3</span></div>
            {['Store name', 'What do you make?', 'City and country', 'Your website or Instagram'].map((label) => (
              <div className="form-field" key={label}><label htmlFor={label}>{label}</label><input id={label} placeholder={label === 'Store name' ? 'Mori Objects' : 'Tell us a little more'} /></div>
            ))}
            <button className="button">Save and continue <ArrowRight size={15} /></button>
          </section>
          <aside className="panel" style={{ background: '#ece8df' }}>
            <Store size={20} strokeWidth={1.5} />
            <h2 style={{ marginTop: 26 }}>A marketplace with standards.</h2>
            <p className="muted" style={{ lineHeight: 1.7, fontSize: '.82rem' }}>Approved vendors can publish products, manage orders, and see an auditable earnings ledger. Payouts are tracked transparently.</p>
            <div style={{ marginTop: 28 }}>{['Your own store page', 'Simple product management', 'Clear order and payout views'].map((item) => <p key={item} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: '.78rem' }}><Check size={14} color="var(--sage)" />{item}</p>)}</div>
          </aside>
        </div>
      </div>
    )
  }

  return (
    <>
      <section className="hero"><div className="container"><div className="hero-grid">
        <div className="hero-copy"><span className="eyebrow">For independent stores</span><h1 className="serif display">Your point of view,<br /><em>in good company.</em></h1><p>MARKETORA gives thoughtful makers a place to be discovered, with the tools to manage products, orders, and earnings without losing the human part.</p><div style={{ marginTop: 28 }}><Link className="button" to="/vendor/onboarding">Tell us about your store <ArrowRight size={15} /></Link></div></div>
        <div className="hero-art"><img src="https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1400&q=90" alt="Independent maker studio with materials" /></div>
      </div></div></section>
      <section className="section"><div className="container"><div className="section-header"><div><span className="eyebrow">Why MARKETORA</span><h2 className="section-title serif" style={{ marginTop: 18 }}>Built for the<br />work behind the work.</h2></div><p>From first listing to final payout, see the full picture of your store in one calm workspace.</p></div>
        <div className="vendor-grid">
          <div className="panel"><Store size={20} color="var(--accent)" /><h2 style={{ marginTop: 26 }}>A storefront with taste.</h2><p className="muted" style={{ lineHeight: 1.7, fontSize: '.82rem' }}>Your products sit alongside other independent stores in an edited, editorial marketplace.</p></div>
          <div className="panel"><WalletCards size={20} color="var(--accent)" /><h2 style={{ marginTop: 26 }}>A ledger you can trust.</h2><p className="muted" style={{ lineHeight: 1.7, fontSize: '.82rem' }}>See gross sales, 10% platform commission, refunds, and net earnings in one transparent view.</p></div>
          <div className="panel"><Check size={20} color="var(--accent)" /><h2 style={{ marginTop: 26 }}>A little more time.</h2><p className="muted" style={{ lineHeight: 1.7, fontSize: '.82rem' }}>Simple tools, thoughtful defaults, and less time spent wrestling with your store.</p></div>
        </div>
      </div></section>
    </>
  )
}
