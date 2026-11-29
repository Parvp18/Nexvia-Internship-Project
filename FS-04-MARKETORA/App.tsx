import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteShell } from './SiteShell'
import { HomePage } from './HomePage'
import { ShopPage } from './ShopPage'
import { ProductPage } from './ProductPage'
import { CartPage } from './CartPage'
import { AuthPage } from './AuthPage'
import { SellPage } from './SellPage'
import { AccountPage } from './AccountPage'
import { VendorDashboard } from './VendorDashboard'
import { AdminDashboard } from './AdminDashboard'
import { NotFoundPage } from './NotFoundPage'

export default function App() {
  return <SiteShell><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/shop" element={<ShopPage />} />
    <Route path="/search" element={<ShopPage />} />
    <Route path="/category/:slug" element={<ShopPage />} />
    <Route path="/product/:slug" element={<ProductPage />} />
    <Route path="/wishlist" element={<ShopPage wishlistOnly />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/checkout" element={<CartPage checkout />} />
    <Route path="/auth/:mode" element={<AuthPage />} />
    <Route path="/account/*" element={<AccountPage />} />
    <Route path="/sell" element={<SellPage />} />
    <Route path="/vendor/onboarding" element={<SellPage onboarding />} />
    <Route path="/vendor/*" element={<VendorDashboard />} />
    <Route path="/admin/*" element={<AdminDashboard />} />
    <Route path="/home" element={<Navigate to="/" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></SiteShell>
}
