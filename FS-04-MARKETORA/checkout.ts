import { allocateVendorTotals, type LineForCalculation } from './commerce.js'

export type CheckoutInput = {
  customerId: string
  addressId: string
  idempotencyKey: string
  items: Array<{ productId: string; variantId?: string; quantity: number }>
  couponCode?: string
}

export type CheckoutResult = {
  orderId: string
  orderNumber: string
  totalMinor: number
  vendorOrders: Array<{ vendorId: string; grossMinor: number; commissionMinor: number; vendorNetMinor: number }>
  paymentStatus: 'CREATED'
}

export async function checkout(_input: CheckoutInput): Promise<CheckoutResult> {
  /*
   * Production implementation sequence:
   * 1. Start a PostgreSQL transaction and return the existing order for the idempotency key.
   * 2. Load product/variant prices, vendor approval, category status, and inventory with row locks.
   * 3. Reject unavailable products or insufficient stock before creating any records.
   * 4. Apply coupon rules from PostgreSQL; calculate shipping/tax/discount in integer paise.
   * 5. Create the parent Order, VendorOrder rows, OrderItems, and status history.
   * 6. Decrement/reserve inventory atomically, then create Payment and allocations.
   * 7. Create Commission and VendorTransaction ledger entries using server values.
   * 8. Commit once; provider payment verification is a separate idempotent transition.
   */
  throw new Error('Checkout persistence adapter is not connected until DATABASE_URL points to PostgreSQL.')
}

export function previewAllocations(lines: LineForCalculation[]) {
  return allocateVendorTotals(lines)
}
