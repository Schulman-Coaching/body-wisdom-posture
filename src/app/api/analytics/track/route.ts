import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    const body = await request.json()

    const {
      eventType,
      eventName,
      eventData,
      page,
      sessionId,
    } = body

    // Get device info from user agent
    const userAgent = request.headers.get('user-agent') || ''
    const deviceType = /mobile/i.test(userAgent) ? 'mobile' :
                      /tablet/i.test(userAgent) ? 'tablet' : 'desktop'

    // Create analytics event
    await prisma.analyticsEvent.create({
      data: {
        userId: session?.user?.id,
        eventType,
        eventName,
        eventData: eventData ? JSON.stringify(eventData) : null,
        page,
        sessionId,
        userAgent,
        deviceType,
        organizationId: session?.user?.organizationId,
      },
    })

    // Update user engagement if logged in
    if (session?.user?.id) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      await prisma.userEngagement.upsert({
        where: {
          userId_date: {
            userId: session.user.id,
            date: today,
          },
        },
        update: {
          sessionsCount: { increment: eventType === 'session_start' ? 1 : 0 },
          analysesCount: { increment: eventType === 'analysis_completed' ? 1 : 0 },
          exercisesViewed: { increment: eventType === 'exercise_viewed' ? 1 : 0 },
          articlesRead: { increment: eventType === 'article_read' ? 1 : 0 },
        },
        create: {
          userId: session.user.id,
          date: today,
          sessionsCount: eventType === 'session_start' ? 1 : 0,
          analysesCount: eventType === 'analysis_completed' ? 1 : 0,
          exercisesViewed: eventType === 'exercise_viewed' ? 1 : 0,
          articlesRead: eventType === 'article_read' ? 1 : 0,
        },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Analytics tracking error:", error)
    return NextResponse.json(
      { error: "Failed to track event" },
      { status: 500 }
    )
  }
}
