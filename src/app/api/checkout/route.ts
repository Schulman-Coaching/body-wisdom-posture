import { NextRequest, NextResponse } from 'next/server'
import { getStripeServer } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    const stripe = getStripeServer()
    const body = await request.json()
    const { type, itemId, email, successUrl, cancelUrl } = body

    // In production, you would:
    // 1. Validate the user is authenticated
    // 2. Look up the item (class, membership, package) from database
    // 3. Create or retrieve Stripe customer
    // 4. Create checkout session

    let lineItems: any[] = []
    let mode: 'payment' | 'subscription' = 'payment'
    let metadata: Record<string, string> = { type, itemId }

    // Sample pricing - in production this comes from database
    switch (type) {
      case 'class':
        lineItems = [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Drop-in Class',
              description: 'Single class booking',
            },
            unit_amount: 2500, // $25.00
          },
          quantity: 1,
        }]
        break

      case 'package':
        const packages: Record<string, { name: string; price: number; classes: number }> = {
          '5-pack': { name: '5-Class Pack', price: 11000, classes: 5 },
          '10-pack': { name: '10-Class Pack', price: 20000, classes: 10 },
          '20-pack': { name: '20-Class Pack', price: 36000, classes: 20 },
        }
        const pkg = packages[itemId]
        if (!pkg) {
          return NextResponse.json({ error: 'Invalid package' }, { status: 400 })
        }
        lineItems = [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: pkg.name,
              description: `${pkg.classes} classes`,
            },
            unit_amount: pkg.price,
          },
          quantity: 1,
        }]
        break

      case 'membership':
        mode = 'subscription'
        const memberships: Record<string, { name: string; price: number; interval: 'month' | 'year' }> = {
          'unlimited-monthly': { name: 'Unlimited Monthly', price: 12900, interval: 'month' },
          'virtual-monthly': { name: 'Virtual Only', price: 7900, interval: 'month' },
          'unlimited-annual': { name: 'Annual Membership', price: 119900, interval: 'year' },
        }
        const membership = memberships[itemId]
        if (!membership) {
          return NextResponse.json({ error: 'Invalid membership' }, { status: 400 })
        }
        lineItems = [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: membership.name,
            },
            unit_amount: membership.price,
            recurring: {
              interval: membership.interval,
            },
          },
          quantity: 1,
        }]
        break

      case 'private':
        const sessions: Record<string, { name: string; price: number; duration: number }> = {
          'virtual-30': { name: '30-Min Virtual Session', price: 4500, duration: 30 },
          'virtual-60': { name: '60-Min Virtual Session', price: 8500, duration: 60 },
          'inperson-60': { name: '60-Min In-Person Session', price: 11000, duration: 60 },
        }
        const session = sessions[itemId]
        if (!session) {
          return NextResponse.json({ error: 'Invalid session type' }, { status: 400 })
        }
        lineItems = [{
          price_data: {
            currency: 'usd',
            product_data: {
              name: session.name,
              description: `${session.duration}-minute private training session`,
            },
            unit_amount: session.price,
          },
          quantity: 1,
        }]
        break

      default:
        return NextResponse.json({ error: 'Invalid checkout type' }, { status: 400 })
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode,
      success_url: successUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/training/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/training`,
      customer_email: email,
      metadata,
    })

    return NextResponse.json({ sessionId: checkoutSession.id, url: checkoutSession.url })
  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
