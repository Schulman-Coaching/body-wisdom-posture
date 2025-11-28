import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

// GET - Fetch user's progress data
export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userId = session.user.id

    // Get analyses for score history
    const analyses = await prisma.postureAnalysis.findMany({
      where: { userId, status: 'completed' },
      orderBy: { createdAt: 'desc' },
      take: 30,
      select: {
        id: true,
        overallScore: true,
        postureIssues: true,
        createdAt: true,
      },
    })

    // Get progress notes
    const progressNotes = await prisma.progressNote.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 10,
    })

    // Get engagement metrics
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const engagement = await prisma.userEngagement.findMany({
      where: {
        userId,
        date: { gte: thirtyDaysAgo },
      },
      orderBy: { date: 'asc' },
    })

    // Calculate stats
    const latestScore = analyses[0]?.overallScore || 0
    const firstScore = analyses[analyses.length - 1]?.overallScore || 0
    const scoreChange = latestScore - firstScore

    const totalAnalyses = analyses.length
    const totalExercises = engagement.reduce((sum, e) => sum + e.exercisesViewed, 0)
    const currentStreak = engagement.length > 0 ? engagement[engagement.length - 1].currentStreak : 0

    // Calculate weekly data
    const weeklyData = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      date.setHours(0, 0, 0, 0)

      const dayEngagement = engagement.find(
        e => new Date(e.date).toDateString() === date.toDateString()
      )
      const dayAnalysis = analyses.find(
        a => new Date(a.createdAt).toDateString() === date.toDateString()
      )

      weeklyData.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        score: dayAnalysis?.overallScore || null,
        exercises: dayEngagement?.exercisesViewed || 0,
      })
    }

    return NextResponse.json({
      currentScore: latestScore,
      scoreChange,
      totalAnalyses,
      totalExercises,
      currentStreak,
      analyses: analyses.map(a => ({
        id: a.id,
        score: a.overallScore,
        issues: a.postureIssues ? JSON.parse(a.postureIssues) : [],
        date: a.createdAt,
      })),
      progressNotes,
      weeklyData,
    })
  } catch (error) {
    console.error("Failed to fetch progress:", error)
    return NextResponse.json(
      { error: "Failed to fetch progress" },
      { status: 500 }
    )
  }
}

// POST - Create progress note
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { title, content, painLevel, energyLevel } = body

    const note = await prisma.progressNote.create({
      data: {
        userId: session.user.id,
        title,
        content,
        painLevel,
        energyLevel,
      },
    })

    return NextResponse.json(note)
  } catch (error) {
    console.error("Failed to create progress note:", error)
    return NextResponse.json(
      { error: "Failed to create progress note" },
      { status: 500 }
    )
  }
}
