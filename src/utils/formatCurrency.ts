export function formatCurrency(amount: number): string {
  const hasDecimals = !Number.isInteger(amount)
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`
}
