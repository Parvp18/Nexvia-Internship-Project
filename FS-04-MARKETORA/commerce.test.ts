import { describe, expect, it } from 'vitest'
import { allocateVendorTotals, calculateCommission } from './commerce.js'

describe('commerce calculations', () => {
  it('calculates the default 10 percent commission in minor units', () => {
    expect(calculateCommission(100_000)).toBe(10_000)
    expect(calculateCommission(200_000)).toBe(20_000)
  })

  it('allocates a multi-vendor order without trusting client totals', () => {
    expect(allocateVendorTotals([
      { vendorId: 'vendor-1', unitPriceMinor: 100_000, quantity: 1 },
      { vendorId: 'vendor-2', unitPriceMinor: 200_000, quantity: 1 },
    ])).toEqual([
      { vendorId: 'vendor-1', grossMinor: 100_000, commissionMinor: 10_000, vendorNetMinor: 90_000 },
      { vendorId: 'vendor-2', grossMinor: 200_000, commissionMinor: 20_000, vendorNetMinor: 180_000 },
    ])
  })

  it('rejects unsafe or out-of-range financial inputs', () => {
    expect(() => calculateCommission(-1)).toThrow()
    expect(() => calculateCommission(100, 10_001)).toThrow()
  })
})
