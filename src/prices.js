// RAWFORM Indian D2C streetwear pricing
export const prices = {
  oversizedTee: 899,
  oversizedTeePremium: 1199,
  heavyweightHoodie: 2199,
  utilityCargos: 1899,
  adaptiveCoords: 2799,
}

export const bundleDiscount = 0.10 // 10% off bundles

export function totals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  // Match the highest-value pieces first, without discounting unpaired units.
  const groups = ['tee', 'layer'].map(group =>
    cart.filter(item => item.group === group).sort((a, b) => b.price - a.price))
  const units = items => items.reduce((sum, item) => sum + item.quantity, 0)
  const pairs = Math.min(...groups.map(units))
  let eligible = 0
  for (const items of groups) {
    let remaining = pairs
    for (const item of items) {
      const matched = Math.min(remaining, item.quantity)
      eligible += matched * item.price
      remaining -= matched
    }
  }
  const discount = Math.round(eligible * bundleDiscount)
  const net = subtotal - discount
  const shipping = net && net < 1499 ? 79 : 0
  const prepaid = Math.round(net * .05)
  return { subtotal, discount, net, shipping, prepaid, payable: net + shipping - prepaid }
}

export const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format
