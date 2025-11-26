import { NextRequest, NextResponse } from 'next/server'
import { getTrainerize } from '@/lib/trainerize'

// POST /api/trainerize/sync - Sync a user to Trainerize
export async function POST(request: NextRequest) {
  try {
    const trainerize = getTrainerize()
    const body = await request.json()

    const { email, firstName, lastName, phone, action } = body

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    switch (action) {
      case 'create_or_update':
        // Create or update client in Trainerize
        const client = await trainerize.createClient({
          email,
          firstName: firstName || 'User',
          lastName: lastName || '',
          phone,
        })
        return NextResponse.json({ success: true, client })

      case 'subscribe_program':
        const { clientId, programId } = body
        if (!clientId || !programId) {
          return NextResponse.json(
            { error: 'clientId and programId are required' },
            { status: 400 }
          )
        }
        await trainerize.subscribeClientToProgram(clientId, programId)
        return NextResponse.json({ success: true })

      case 'send_message':
        const { targetClientId, message } = body
        if (!targetClientId || !message) {
          return NextResponse.json(
            { error: 'targetClientId and message are required' },
            { status: 400 }
          )
        }
        await trainerize.sendMessage(targetClientId, message)
        return NextResponse.json({ success: true })

      case 'add_tag':
        const { tagClientId, tag } = body
        if (!tagClientId || !tag) {
          return NextResponse.json(
            { error: 'tagClientId and tag are required' },
            { status: 400 }
          )
        }
        await trainerize.addClientTag(tagClientId, tag)
        return NextResponse.json({ success: true })

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error: any) {
    console.error('Trainerize sync error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
