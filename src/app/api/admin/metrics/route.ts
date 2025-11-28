import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id || session.user.role !== 'super_admin') {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || '30d'

    // Calculate date ranges
    const now = new Date()
    const periodDays = period === '7d' ? 7 : period === '30d' ? 30 : period === '90d' ? 90 : 365
    const startDate = new Date(now.getTime() - periodDays * 24 * 60 * 60 * 1000)
    const prevStartDate = new Date(startDate.getTime() - periodDays * 24 * 60 * 60 * 1000)

    // User metrics
    const totalUsers = await prisma.user.count()
    const newUsersThisPeriod = await prisma.user.count({
      where: { createdAt: { gte: startDate } },
    })
    const newUsersPrevPeriod = await prisma.user.count({
      where: {
        createdAt: {
          gte: prevStartDate,
          lt: startDate,
        },
      },
    })

    // DAU/WAU/MAU
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    const dau = await prisma.userEngagement.groupBy({
      by: ['userId'],
      where: { date: { gte: today } },
    })

    const wau = await prisma.userEngagement.groupBy({
      by: ['userId'],
      where: { date: { gte: sevenDaysAgo } },
    })

    const mau = await prisma.userEngagement.groupBy({
      by: ['userId'],
      where: { date: { gte: thirtyDaysAgo } },
    })

    const dauCount = dau.length
    const wauCount = wau.length
    const mauCount = mau.length
    const dauMauRatio = mauCount > 0 ? Math.round((dauCount / mauCount) * 1000) / 10 : 0

    // Organization metrics
    const totalOrgs = await prisma.organization.count()
    const activeOrgs = await prisma.organization.count({
      where: { status: 'active' },
    })
    const trialOrgs = await prisma.organization.count({
      where: { trialEndsAt: { gte: now } },
    })
    const enterpriseOrgs = await prisma.organization.count({
      where: { plan: 'enterprise' },
    })

    // Engagement metrics
    const engagementAgg = await prisma.userEngagement.aggregate({
      where: { date: { gte: startDate } },
      _sum: {
        sessionsCount: true,
        totalDuration: true,
        analysesCount: true,
        classesAttended: true,
      },
      _avg: {
        totalDuration: true,
      },
    })

    // Calculate retention
    // 7-day retention: users who came back within 7 days of signup
    const usersSignedUpBefore7Days = await prisma.user.findMany({
      where: {
        createdAt: {
          gte: new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000),
          lt: sevenDaysAgo,
        },
      },
      select: { id: true },
    })

    const usersRetained7d = await prisma.userEngagement.groupBy({
      by: ['userId'],
      where: {
        userId: { in: usersSignedUpBefore7Days.map(u => u.id) },
        date: { gte: sevenDaysAgo },
      },
    })

    const retention7d = usersSignedUpBefore7Days.length > 0
      ? Math.round((usersRetained7d.length / usersSignedUpBefore7Days.length) * 100)
      : 0

    // Health outcomes
    const analyses = await prisma.postureAnalysis.findMany({
      where: {
        status: 'completed',
        createdAt: { gte: startDate },
      },
      select: { overallScore: true },
    })

    const avgPostureScore = analyses.length > 0
      ? Math.round(analyses.reduce((sum, a) => sum + (a.overallScore || 0), 0) / analyses.length)
      : 0

    // Revenue metrics (placeholder - would come from Stripe in production)
    const orgsWithPlans = await prisma.organization.groupBy({
      by: ['plan'],
      where: { status: 'active' },
      _count: true,
    })

    // Estimate MRR based on plan tiers
    const planPrices: Record<string, number> = {
      starter: 99,
      professional: 299,
      enterprise: 999,
    }

    let estimatedMrr = 0
    orgsWithPlans.forEach(org => {
      estimatedMrr += (planPrices[org.plan] || 0) * org._count
    })

    // Growth chart data
    const growthData = []
    for (let i = 4; i >= 0; i--) {
      const weekStart = new Date(now.getTime() - (i + 1) * 7 * 24 * 60 * 60 * 1000)
      const weekEnd = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000)

      const weekUsers = await prisma.user.count({
        where: { createdAt: { lte: weekEnd } },
      })

      growthData.push({
        date: `Week ${5 - i}`,
        users: weekUsers,
        revenue: estimatedMrr, // Simplified - would track actual weekly revenue
      })
    }

    return NextResponse.json({
      platformMetrics: {
        totalUsers,
        newUsersToday: newUsersThisPeriod,
        dailyActiveUsers: dauCount,
        weeklyActiveUsers: wauCount,
        monthlyActiveUsers: mauCount,
        dauMauRatio,
      },
      revenue: {
        mrr: estimatedMrr * 100, // Convert to cents
        arr: estimatedMrr * 12 * 100,
        mrrGrowth: newUsersPrevPeriod > 0
          ? Math.round(((newUsersThisPeriod - newUsersPrevPeriod) / newUsersPrevPeriod) * 100)
          : 0,
        avgRevenuePerUser: totalUsers > 0 ? Math.round((estimatedMrr / totalUsers) * 100) / 100 : 0,
      },
      organizations: {
        total: totalOrgs,
        active: activeOrgs,
        trial: trialOrgs,
        enterprise: enterpriseOrgs,
      },
      engagement: {
        avgSessionDuration: Math.round((engagementAgg._avg.totalDuration || 0) / 60),
        analysesPerDay: Math.round((engagementAgg._sum.analysesCount || 0) / periodDays),
        classesBooked: engagementAgg._sum.classesAttended || 0,
        retention7d,
      },
      healthMetrics: {
        avgPostureScore,
        totalAnalyses: analyses.length,
      },
      growthChart: growthData,
    })
  } catch (error) {
    console.error("Failed to fetch admin metrics:", error)
    return NextResponse.json(
      { error: "Failed to fetch metrics" },
      { status: 500 }
    )
  }
}
