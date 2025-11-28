import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

// GET - Fetch user's outcome reports
export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') // weekly, monthly, quarterly

    const reports = await prisma.outcomeReport.findMany({
      where: {
        userId: session.user.id,
        ...(type && { type }),
      },
      orderBy: { periodEnd: 'desc' },
      take: 10,
    })

    return NextResponse.json(reports)
  } catch (error) {
    console.error("Failed to fetch outcome reports:", error)
    return NextResponse.json(
      { error: "Failed to fetch reports" },
      { status: 500 }
    )
  }
}

// POST - Generate outcome report
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { type, periodStart, periodEnd } = body

    const userId = session.user.id

    // Get analyses in period
    const analyses = await prisma.postureAnalysis.findMany({
      where: {
        userId,
        status: 'completed',
        createdAt: {
          gte: new Date(periodStart),
          lte: new Date(periodEnd),
        },
      },
      orderBy: { createdAt: 'asc' },
    })

    // Get baseline (first analysis)
    const baseline = await prisma.postureAnalysis.findFirst({
      where: {
        userId,
        status: 'completed',
      },
      orderBy: { createdAt: 'asc' },
    })

    // Get engagement in period
    const engagement = await prisma.userEngagement.aggregate({
      where: {
        userId,
        date: {
          gte: new Date(periodStart),
          lte: new Date(periodEnd),
        },
      },
      _sum: {
        sessionsCount: true,
        exercisesViewed: true,
        totalDuration: true,
        classesAttended: true,
      },
    })

    // Calculate changes
    const latestScore = analyses[analyses.length - 1]?.overallScore || 0
    const firstPeriodScore = analyses[0]?.overallScore || 0
    const baselineScore = baseline?.overallScore || 0

    const postureScoreChange = latestScore - firstPeriodScore

    // Get progress notes for pain tracking
    const progressNotes = await prisma.progressNote.findMany({
      where: {
        userId,
        createdAt: {
          gte: new Date(periodStart),
          lte: new Date(periodEnd),
        },
      },
      select: { painLevel: true },
    })

    const avgPain = progressNotes.length > 0
      ? progressNotes.reduce((sum, n) => sum + (n.painLevel || 0), 0) / progressNotes.length
      : null

    // Generate summary
    const achievements = []
    if (postureScoreChange >= 10) achievements.push('Improved posture score by 10+ points')
    if ((engagement._sum.exercisesViewed || 0) >= 20) achievements.push('Completed 20+ exercises')
    if ((engagement._sum.classesAttended || 0) >= 5) achievements.push('Attended 5+ classes')

    const areasOfProgress = []
    if (postureScoreChange > 0) areasOfProgress.push('Posture score improvement')
    if (avgPain && avgPain < 5) areasOfProgress.push('Pain management')

    const summary = `During this ${type} period, ${
      postureScoreChange > 0 ? `posture score improved by ${postureScoreChange} points` : 'posture score remained stable'
    }. ${engagement._sum.sessionsCount || 0} sessions completed with ${
      Math.round((engagement._sum.totalDuration || 0) / 60)
    } minutes of active engagement.`

    // Create report
    const report = await prisma.outcomeReport.create({
      data: {
        userId,
        type,
        periodStart: new Date(periodStart),
        periodEnd: new Date(periodEnd),
        assessmentIds: JSON.stringify(analyses.map(a => a.id)),
        baselineAssessmentId: baseline?.id,
        postureScoreChange,
        sessionsCompleted: engagement._sum.sessionsCount || 0,
        exercisesCompleted: engagement._sum.exercisesViewed || 0,
        totalMinutesEngaged: Math.round((engagement._sum.totalDuration || 0) / 60),
        summary,
        achievements: JSON.stringify(achievements),
        areasOfProgress: JSON.stringify(areasOfProgress),
        status: 'final',
      },
    })

    return NextResponse.json(report)
  } catch (error) {
    console.error("Failed to generate outcome report:", error)
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    )
  }
}
