import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <div className="container"><div className="empty-state" style={{ margin: '90px 0 120px' }}><span className="eyebrow" style={{ justifyContent: 'center' }}>404 · Off the edit</span><h2>We couldn’t find that page.</h2><p>Try the shop instead. There’s usually something good there.</p><Link className="button" to="/shop">Back to the edit</Link></div></div>
}
