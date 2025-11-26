import { NextRequest, NextResponse } from 'next/server'
import { getTrainerize } from '@/lib/trainerize'

// GET /api/trainerize/programs - List all programs
export async function GET(request: NextRequest) {
  try {
    const trainerize = getTrainerize()
    const programs = await trainerize.getPrograms()
    return NextResponse.json({ programs })
  } catch (error: any) {
    console.error('Error fetching Trainerize programs:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
