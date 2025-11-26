import { NextRequest, NextResponse } from 'next/server'
import { getTrainerize } from '@/lib/trainerize'

interface RouteParams {
  params: Promise<{ clientId: string }>
}

// GET /api/trainerize/clients/[clientId]/workouts - Get client's workouts
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { clientId } = await params
    const trainerize = getTrainerize()
    const searchParams = request.nextUrl.searchParams

    const workouts = await trainerize.getClientWorkouts(clientId, {
      status: searchParams.get('status') as 'scheduled' | 'completed' | undefined,
      from: searchParams.get('from') || undefined,
      to: searchParams.get('to') || undefined,
    })

    return NextResponse.json({ workouts })
  } catch (error: any) {
    console.error('Error fetching client workouts:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
