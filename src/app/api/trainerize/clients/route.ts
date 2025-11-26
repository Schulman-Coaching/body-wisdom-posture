import { NextRequest, NextResponse } from 'next/server'
import { getTrainerize } from '@/lib/trainerize'

// GET /api/trainerize/clients - List clients
export async function GET(request: NextRequest) {
  try {
    const trainerize = getTrainerize()
    const searchParams = request.nextUrl.searchParams

    const clients = await trainerize.getClients({
      status: searchParams.get('status') as 'active' | 'inactive' | undefined,
      trainerId: searchParams.get('trainerId') || undefined,
      limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined,
      offset: searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined,
    })

    return NextResponse.json({ clients })
  } catch (error: any) {
    console.error('Error fetching Trainerize clients:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// POST /api/trainerize/clients - Create a new client
export async function POST(request: NextRequest) {
  try {
    const trainerize = getTrainerize()
    const body = await request.json()

    const { email, firstName, lastName, phone, trainerId } = body

    if (!email || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Missing required fields: email, firstName, lastName' },
        { status: 400 }
      )
    }

    const client = await trainerize.createClient({
      email,
      firstName,
      lastName,
      phone,
      trainerId,
    })

    return NextResponse.json({ client }, { status: 201 })
  } catch (error: any) {
    console.error('Error creating Trainerize client:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
