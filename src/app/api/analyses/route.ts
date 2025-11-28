import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

// GET - Fetch user's analyses
export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    const analyses = await prisma.postureAnalysis.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
      include: {
        recommendations: {
          include: {
            exercise: true,
          },
        },
      },
    })

    const total = await prisma.postureAnalysis.count({
      where: { userId: session.user.id },
    })

    return NextResponse.json({
      analyses,
      total,
      hasMore: offset + analyses.length < total,
    })
  } catch (error) {
    console.error("Failed to fetch analyses:", error)
    return NextResponse.json(
      { error: "Failed to fetch analyses" },
      { status: 500 }
    )
  }
}

// POST - Create new analysis
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const {
      imageUrl,
      overallScore,
      analysisData,
      postureIssues,
      muscleWeaknesses,
      aiAnalysis,
      viewAngle,
      analysisType,
      recommendations,
    } = body

    // Create the analysis
    const analysis = await prisma.postureAnalysis.create({
      data: {
        userId: session.user.id,
        imageUrl,
        overallScore,
        analysisData: analysisData ? JSON.stringify(analysisData) : null,
        postureIssues: postureIssues ? JSON.stringify(postureIssues) : null,
        muscleWeaknesses: muscleWeaknesses ? JSON.stringify(muscleWeaknesses) : null,
        aiAnalysis,
        viewAngle: viewAngle || 'front',
        analysisType: analysisType || 'standing',
        status: 'completed',
        organizationId: session.user.organizationId,
        recommendations: {
          create: recommendations?.map((rec: {
            type: string
            title: string
            description: string
            muscleGroup: string
            priority: number
          }) => ({
            type: rec.type,
            title: rec.title,
            description: rec.description,
            muscleGroup: rec.muscleGroup,
            priority: rec.priority,
          })) || [],
        },
      },
      include: {
        recommendations: true,
      },
    })

    // Track analytics event
    await prisma.analyticsEvent.create({
      data: {
        userId: session.user.id,
        eventType: 'analysis_completed',
        eventName: 'Posture Analysis Completed',
        eventData: JSON.stringify({
          analysisId: analysis.id,
          score: overallScore,
          issues: postureIssues,
        }),
        organizationId: session.user.organizationId,
      },
    })

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Failed to create analysis:", error)
    return NextResponse.json(
      { error: "Failed to create analysis" },
      { status: 500 }
    )
  }
}
