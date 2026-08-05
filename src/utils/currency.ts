// Currency utility for Indian E-Commerce Marketplace (₹ INR)

export const USD_TO_INR_RATE = 85;

export function formatINR(amountInUSD: number): string {
  const amountInINR = Math.round(amountInUSD * USD_TO_INR_RATE);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amountInINR);
}

export function formatPrice(amountInUSD: number, currency: 'INR' | 'USD' = 'INR'): string {
  if (currency === 'INR') {
    return formatINR(amountInUSD);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amountInUSD);
}
