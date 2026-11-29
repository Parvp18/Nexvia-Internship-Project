import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine, Role, User } from '../types/domain'

type MarketoraState = {
  cart: CartLine[]
  wishlist: string[]
  user: User | null
  searchOpen: boolean
  addToCart: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  toggleWishlist: (productId: string) => void
  setSearchOpen: (open: boolean) => void
  signInAs: (role: Role) => void
  signOut: () => void
}

export const useMarketoraStore = create<MarketoraState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: ['p3'],
      user: null,
      searchOpen: false,
      addToCart: (productId) => set((state) => {
        const existing = state.cart.find((line) => line.productId === productId)
        return { cart: existing ? state.cart.map((line) => line.productId === productId ? { ...line, quantity: line.quantity + 1 } : line) : [...state.cart, { productId, quantity: 1 }] }
      }),
      setQuantity: (productId, quantity) => set((state) => ({ cart: quantity <= 0 ? state.cart.filter((line) => line.productId !== productId) : state.cart.map((line) => line.productId === productId ? { ...line, quantity } : line) })),
      removeFromCart: (productId) => set((state) => ({ cart: state.cart.filter((line) => line.productId !== productId) })),
      toggleWishlist: (productId) => set((state) => ({ wishlist: state.wishlist.includes(productId) ? state.wishlist.filter((id) => id !== productId) : [...state.wishlist, productId] })),
      setSearchOpen: (open) => set({ searchOpen: open }),
      signInAs: (role) => set({ user: { name: role === 'customer' ? 'Aarav Mehta' : role === 'vendor' ? 'Maya from Mori' : 'Parv Patel', email: `${role}@marketora.demo`, role } }),
      signOut: () => set({ user: null }),
    }),
    { name: 'marketora-store', partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist, user: state.user }) },
  ),
)
