import { NextRequest, NextResponse } from 'next/server'
import { getWhatsApp, messageTemplates } from '@/lib/whatsapp'

// Verify webhook (required by Meta)
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const mode = searchParams.get('hub.mode')
  const token = searchParams.get('hub.verify_token')
  const challenge = searchParams.get('hub.challenge')

  const verifyToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('WhatsApp webhook verified')
    return new NextResponse(challenge, { status: 200 })
  }

  return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
}

// Handle incoming messages and status updates
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Process webhook events
    if (body.object === 'whatsapp_business_account') {
      for (const entry of body.entry || []) {
        for (const change of entry.changes || []) {
          const value = change.value

          // Handle incoming messages
          if (value.messages) {
            for (const message of value.messages) {
              await handleIncomingMessage(message, value.contacts?.[0])
            }
          }

          // Handle status updates (sent, delivered, read)
          if (value.statuses) {
            for (const status of value.statuses) {
              await handleStatusUpdate(status)
            }
          }
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch (error: any) {
    console.error('WhatsApp webhook error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

async function handleIncomingMessage(
  message: {
    from: string
    id: string
    timestamp: string
    type: string
    text?: { body: string }
  },
  contact?: { profile: { name: string }; wa_id: string }
) {
  const whatsapp = getWhatsApp()
  const senderName = contact?.profile?.name || 'there'
  const messageText = message.text?.body?.toLowerCase() || ''

  console.log(`Received message from ${message.from}: ${message.text?.body}`)

  // Mark message as read
  await whatsapp.markAsRead(message.id)

  // Auto-reply based on keywords
  let reply = ''

  if (messageText.includes('class') || messageText.includes('schedule')) {
    reply = `Hi ${senderName}! 📅 Our classes run Monday-Friday. Check out our full schedule at bodywisdom.com/training\n\nWould you like to book a class?`
  } else if (messageText.includes('price') || messageText.includes('cost') || messageText.includes('membership')) {
    reply = `Hi ${senderName}! 💰 Here are our options:\n\n• Drop-in: $25-35/class\n• 10-Class Pack: $200 ($20/class)\n• Unlimited Monthly: $129/month\n\nVisit bodywisdom.com/training for details!`
  } else if (messageText.includes('private') || messageText.includes('1-on-1') || messageText.includes('personal')) {
    reply = `Hi ${senderName}! 🎯 Private sessions are perfect for personalized attention!\n\n• 30-min Virtual: $45\n• 60-min Virtual: $85\n• 60-min In-Person: $110\n\nWould you like to book a session?`
  } else if (messageText.includes('help') || messageText.includes('question')) {
    reply = `Hi ${senderName}! 👋 I'm here to help!\n\nYou can ask me about:\n• Class schedules\n• Pricing & memberships\n• Private sessions\n• Balance exercises\n\nOr visit bodywisdom.com for more info!`
  } else if (messageText.includes('hello') || messageText.includes('hi') || messageText.includes('hey')) {
    reply = messageTemplates.welcomeMessage(senderName)
  } else {
    reply = `Thanks for reaching out, ${senderName}! 🙏\n\nOur team will get back to you shortly. In the meantime, check out bodywisdom.com for class schedules and booking.\n\nReply "help" for quick answers!`
  }

  // Send auto-reply
  if (reply) {
    await whatsapp.sendMessage(message.from, reply)
  }

  // TODO: Store message in database for team follow-up
  // await prisma.whatsappMessage.create({
  //   data: {
  //     messageId: message.id,
  //     from: message.from,
  //     text: message.text?.body,
  //     timestamp: new Date(parseInt(message.timestamp) * 1000),
  //   }
  // })
}

async function handleStatusUpdate(status: {
  id: string
  status: 'sent' | 'delivered' | 'read' | 'failed'
  timestamp: string
  recipient_id: string
}) {
  console.log(`Message ${status.id} status: ${status.status}`)

  // TODO: Update message status in database
  // await prisma.whatsappMessage.update({
  //   where: { messageId: status.id },
  //   data: { status: status.status }
  // })
}
