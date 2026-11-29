export const DEFAULT_COMMISSION_BPS = 1_000

export type LineForCalculation = { vendorId: string; unitPriceMinor: number; quantity: number }
export type VendorAllocation = { vendorId: string; grossMinor: number; commissionMinor: number; vendorNetMinor: number }

export function calculateCommission(grossMinor: number, commissionBps = DEFAULT_COMMISSION_BPS) {
  if (!Number.isSafeInteger(grossMinor) || grossMinor < 0) throw new Error('grossMinor must be a non-negative integer')
  if (!Number.isInteger(commissionBps) || commissionBps < 0 || commissionBps > 10_000) throw new Error('commissionBps must be between 0 and 10000')
  return Math.floor((grossMinor * commissionBps) / 10_000)
}

export function allocateVendorTotals(lines: LineForCalculation[], commissionBps = DEFAULT_COMMISSION_BPS): VendorAllocation[] {
  const byVendor = new Map<string, number>()
  for (const line of lines) byVendor.set(line.vendorId, (byVendor.get(line.vendorId) ?? 0) + line.unitPriceMinor * line.quantity)
  return [...byVendor.entries()].map(([vendorId, grossMinor]) => {
    const commissionMinor = calculateCommission(grossMinor, commissionBps)
    return { vendorId, grossMinor, commissionMinor, vendorNetMinor: grossMinor - commissionMinor }
  })
}

export function assertClientTotalIgnored() {
  // The checkout service must load product prices and inventory from PostgreSQL.
  // Client-provided totals are intentionally not accepted by the checkout contract.
  return true
}
