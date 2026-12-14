export function quote(rules, nights) {
  const discount = Math.round(
    (rules.baseRateCents * (rules.loyaltyDiscountPercent ?? 0)) / 100
  )

  const discountedRate = rules.baseRateCents - discount
  const nightlyTax = Math.round(
    (discountedRate * rules.taxPercent) / 100
  )

  return (discountedRate + nightlyTax) * nights
}