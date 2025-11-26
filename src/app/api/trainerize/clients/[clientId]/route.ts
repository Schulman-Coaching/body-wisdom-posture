import { NextRequest, NextResponse } from 'next/server'
import { getTrainerize } from '@/lib/trainerize'

interface RouteParams {
  params: Promise<{ clientId: string }>
}

// GET /api/trainerize/clients/[clientId] - Get a specific client
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { clientId } = await params
    const trainerize = getTrainerize()
    const client = await trainerize.getClient(clientId)
    return NextResponse.json({ client })
  } catch (error: any) {
    console.error('Error fetching Trainerize client:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// PATCH /api/trainerize/clients/[clientId] - Update a client
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const { clientId } = await params
    const trainerize = getTrainerize()
    const body = await request.json()

    const client = await trainerize.updateClient(clientId, body)
    return NextResponse.json({ client })
  } catch (error: any) {
    console.error('Error updating Trainerize client:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
