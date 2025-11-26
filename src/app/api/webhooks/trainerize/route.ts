import { NextRequest, NextResponse } from 'next/server'
import { verifyTrainerizeWebhook, parseTrainerizeWebhook, TrainerizeWebhookEvent } from '@/lib/trainerize'

// Webhook event handlers
const eventHandlers: Record<TrainerizeWebhookEvent, (data: Record<string, any>) => Promise<void>> = {
  'client.created': async (data) => {
    console.log('New Trainerize client created:', data)
    // TODO: Sync client to local database
    // await prisma.user.upsert({
    //   where: { email: data.email },
    //   create: { email: data.email, name: `${data.firstName} ${data.lastName}` },
    //   update: { trainerizeClientId: data.id }
    // })
  },

  'client.updated': async (data) => {
    console.log('Trainerize client updated:', data)
    // TODO: Update local user record
  },

  'client.tag_added': async (data) => {
    console.log('Tag added to client:', data)
    // Use tags to track client status, programs, etc.
  },

  'workout.completed': async (data) => {
    console.log('Workout completed:', data)
    // TODO: Update user progress, award points, send congratulations
    // Could trigger achievements or progress updates
  },

  'cardio.completed': async (data) => {
    console.log('Cardio completed:', data)
    // TODO: Log cardio activity to user progress
  },

  'habit.completed': async (data) => {
    console.log('Habit completed:', data)
    // TODO: Track habit streaks, update progress
  },

  'nutrition.goal_hit': async (data) => {
    console.log('Nutrition goal hit:', data)
    // TODO: Update nutrition progress, award achievements
  },

  'weight.goal_hit': async (data) => {
    console.log('Weight goal hit:', data)
    // TODO: Major achievement - notify, update profile
  },

  'purchase.new': async (data) => {
    console.log('New purchase in Trainerize:', data)
    // TODO: Sync purchase with local records
  },

  'product.started': async (data) => {
    console.log('Product/program started:', data)
    // TODO: Update user's active programs
  },

  'product.ended': async (data) => {
    console.log('Product/program ended:', data)
    // TODO: Handle program completion or cancellation
  },

  'subscription.cancelled': async (data) => {
    console.log('Subscription cancelled:', data)
    // TODO: Update user membership status
  },
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('x-trainerize-signature') || ''

    // Verify webhook signature if secret is configured
    const webhookSecret = process.env.TRAINERIZE_WEBHOOK_SECRET
    if (webhookSecret && signature) {
      const isValid = verifyTrainerizeWebhook(body, signature, webhookSecret)
      if (!isValid) {
        console.error('Invalid Trainerize webhook signature')
        return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
      }
    }

    // Parse the webhook payload
    const payload = parseTrainerizeWebhook(body)
    console.log(`Received Trainerize webhook: ${payload.event}`)

    // Handle the event
    const handler = eventHandlers[payload.event]
    if (handler) {
      await handler(payload.data)
    } else {
      console.log(`Unhandled Trainerize event: ${payload.event}`)
    }

    return NextResponse.json({ received: true })
  } catch (error: any) {
    console.error('Trainerize webhook error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// Trainerize may send GET requests to verify the webhook endpoint
export async function GET(request: NextRequest) {
  const challenge = request.nextUrl.searchParams.get('challenge')
  if (challenge) {
    return NextResponse.json({ challenge })
  }
  return NextResponse.json({ status: 'Trainerize webhook endpoint active' })
}
