import Stripe from 'stripe'

// Server-side Stripe instance - lazy initialization to avoid build errors
let stripeInstance: Stripe | null = null

export function getStripeServer(): Stripe {
  if (!stripeInstance) {
    const secretKey = process.env.STRIPE_SECRET_KEY
    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY is not configured')
    }
    stripeInstance = new Stripe(secretKey, {
      apiVersion: '2025-11-17.clover',
    })
  }
  return stripeInstance
}

// Format amount for display
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100)
}

// Convert dollars to cents
export function toCents(dollars: number): number {
  return Math.round(dollars * 100)
}
