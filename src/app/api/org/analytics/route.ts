import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if user is org admin
    if (session.user.role !== 'org_admin' && session.user.role !== 'super_admin') {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const organizationId = session.user.organizationId
    if (!organizationId) {
      return NextResponse.json({ error: "No organization" }, { status: 400 })
    }

    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || '30d'

    // Calculate date range
    const endDate = new Date()
    const startDate = new Date()
    switch (period) {
      case '7d':
        startDate.setDate(endDate.getDate() - 7)
        break
      case '30d':
        startDate.setDate(endDate.getDate() - 30)
        break
      case '90d':
        startDate.setDate(endDate.getDate() - 90)
        break
      default:
        startDate.setDate(endDate.getDate() - 30)
    }

    // Get organization details
    const organization = await prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        name: true,
        plan: true,
        maxUsers: true,
      },
    })

    // Get user metrics
    const totalUsers = await prisma.user.count({
      where: { organizationId },
    })

    const activeUsers = await prisma.userEngagement.groupBy({
      by: ['userId'],
      where: {
        user: { organizationId },
        date: { gte: startDate },
      },
    })

    const newUsers = await prisma.user.count({
      where: {
        organizationId,
        createdAt: { gte: startDate },
      },
    })

    // Get analyses
    const analyses = await prisma.postureAnalysis.findMany({
      where: {
        organizationId,
        createdAt: { gte: startDate },
        status: 'completed',
      },
      select: {
        overallScore: true,
        createdAt: true,
      },
    })

    const avgScore = analyses.length > 0
      ? Math.round(analyses.reduce((sum, a) => sum + (a.overallScore || 0), 0) / analyses.length)
      : 0

    // Get engagement data
    const engagementData = await prisma.userEngagement.aggregate({
      where: {
        user: { organizationId },
        date: { gte: startDate },
      },
      _sum: {
        sessionsCount: true,
        analysesCount: true,
        exercisesViewed: true,
        classesAttended: true,
      },
      _avg: {
        totalDuration: true,
      },
    })

    // Calculate health outcomes
    const usersWithMultipleAnalyses = await prisma.user.findMany({
      where: { organizationId },
      include: {
        analyses: {
          where: { status: 'completed' },
          orderBy: { createdAt: 'asc' },
          take: 2,
          select: { overallScore: true },
        },
      },
    })

    let usersImproved = 0
    let totalImprovement = 0
    let usersWithData = 0

    usersWithMultipleAnalyses.forEach(user => {
      if (user.analyses.length >= 2) {
        const first = user.analyses[0].overallScore || 0
        const last = user.analyses[user.analyses.length - 1].overallScore || 0
        if (last > first) {
          usersImproved++
          totalImprovement += last - first
          usersWithData++
        } else if (last <= first) {
          usersWithData++
        }
      }
    })

    return NextResponse.json({
      organization: {
        ...organization,
        usersCount: totalUsers,
      },
      metrics: {
        totalUsers,
        activeUsers: activeUsers.length,
        newUsersThisMonth: newUsers,
        avgPostureScore: avgScore,
        totalAnalyses: analyses.length,
        engagementRate: totalUsers > 0 ? Math.round((activeUsers.length / totalUsers) * 100) : 0,
      },
      healthOutcomes: {
        usersImproved,
        avgImprovement: usersWithData > 0 ? Math.round(totalImprovement / usersWithData) : 0,
        usersWithImprovement: usersWithData > 0 ? Math.round((usersImproved / usersWithData) * 100) : 0,
      },
      engagement: {
        totalSessions: engagementData._sum.sessionsCount || 0,
        totalAnalyses: engagementData._sum.analysesCount || 0,
        exercisesViewed: engagementData._sum.exercisesViewed || 0,
        classesAttended: engagementData._sum.classesAttended || 0,
        avgSessionDuration: Math.round(engagementData._avg.totalDuration || 0),
      },
    })
  } catch (error) {
    console.error("Failed to fetch org analytics:", error)
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    )
  }
}
