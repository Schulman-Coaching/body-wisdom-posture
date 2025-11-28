'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users,
  Building2,
  TrendingUp,
  DollarSign,
  Activity,
  Globe,
  BarChart3,
  Settings,
  Shield,
  Database,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Zap,
} from 'lucide-react'

interface AdminDashboardData {
  platformMetrics: {
    totalUsers: number
    newUsersToday: number
    dailyActiveUsers: number
    weeklyActiveUsers: number
    monthlyActiveUsers: number
    dauMauRatio: number
  }
  revenue: {
    mrr: number
    arr: number
    mrrGrowth: number
    newMrr: number
    churnedMrr: number
    avgRevenuePerUser: number
  }
  organizations: {
    total: number
    active: number
    trial: number
    enterprise: number
  }
  engagement: {
    avgSessionDuration: number
    analysesPerDay: number
    classesBooked: number
    retention7d: number
    retention30d: number
  }
  healthMetrics: {
    avgPostureScore: number
    scoreImprovement: number
    usersWithImprovement: number
  }
  topOrganizations: {
    name: string
    users: number
    mrr: number
    engagement: number
  }[]
  recentEvents: {
    type: string
    message: string
    time: string
    severity: 'info' | 'warning' | 'success' | 'error'
  }[]
  systemHealth: {
    apiUptime: number
    avgResponseTime: number
    errorRate: number
    activeConnections: number
  }
  growthChart: {
    date: string
    users: number
    revenue: number
  }[]
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [dateRange, setDateRange] = useState('30d')

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 500))

      setData({
        platformMetrics: {
          totalUsers: 12847,
          newUsersToday: 127,
          dailyActiveUsers: 3421,
          weeklyActiveUsers: 7892,
          monthlyActiveUsers: 10234,
          dauMauRatio: 33.4,
        },
        revenue: {
          mrr: 89500,
          arr: 1074000,
          mrrGrowth: 12.5,
          newMrr: 8900,
          churnedMrr: 2100,
          avgRevenuePerUser: 8.75,
        },
        organizations: {
          total: 156,
          active: 142,
          trial: 23,
          enterprise: 18,
        },
        engagement: {
          avgSessionDuration: 8.5,
          analysesPerDay: 892,
          classesBooked: 234,
          retention7d: 68,
          retention30d: 45,
        },
        healthMetrics: {
          avgPostureScore: 64,
          scoreImprovement: 8.2,
          usersWithImprovement: 72,
        },
        topOrganizations: [
          { name: 'Acme Corporation', users: 450, mrr: 4500, engagement: 78 },
          { name: 'TechStart Inc', users: 280, mrr: 2800, engagement: 82 },
          { name: 'HealthFirst Clinic', users: 120, mrr: 3600, engagement: 91 },
          { name: 'GlobalBank', users: 890, mrr: 8900, engagement: 65 },
          { name: 'University Hospital', users: 340, mrr: 5100, engagement: 74 },
        ],
        recentEvents: [
          { type: 'organization', message: 'New enterprise signup: MegaCorp', time: '5 min ago', severity: 'success' },
          { type: 'system', message: 'API latency spike detected', time: '15 min ago', severity: 'warning' },
          { type: 'user', message: 'Milestone: 10,000 analyses completed today', time: '1 hour ago', severity: 'info' },
          { type: 'billing', message: 'Payment failed for org: TestCo', time: '2 hours ago', severity: 'error' },
        ],
        systemHealth: {
          apiUptime: 99.98,
          avgResponseTime: 145,
          errorRate: 0.02,
          activeConnections: 1247,
        },
        growthChart: [
          { date: 'Week 1', users: 8500, revenue: 68000 },
          { date: 'Week 2', users: 9200, revenue: 72000 },
          { date: 'Week 3', users: 10100, revenue: 78000 },
          { date: 'Week 4', users: 11400, revenue: 84000 },
          { date: 'Week 5', users: 12847, revenue: 89500 },
        ],
      })
      setIsLoading(false)
    }

    loadData()
  }, [dateRange])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400"></div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-teal-400" />
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            </div>
            <p className="text-gray-400">Platform overview and metrics for VCs</p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-teal-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="all">All time</option>
            </select>
            <Link
              href="/admin/settings"
              className="p-2 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700"
            >
              <Settings className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Key Metrics for VCs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-6 h-6 text-green-400" />
              <span className="flex items-center text-sm text-green-400">
                <ArrowUpRight className="w-4 h-4" />
                {data.revenue.mrrGrowth}%
              </span>
            </div>
            <p className="text-3xl font-bold">${(data.revenue.mrr / 1000).toFixed(1)}k</p>
            <p className="text-sm text-gray-400">Monthly Recurring Revenue</p>
            <p className="text-xs text-gray-500 mt-1">ARR: ${(data.revenue.arr / 1000).toFixed(0)}k</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-6 h-6 text-blue-400" />
              <span className="flex items-center text-sm text-green-400">
                +{data.platformMetrics.newUsersToday}
              </span>
            </div>
            <p className="text-3xl font-bold">{data.platformMetrics.totalUsers.toLocaleString()}</p>
            <p className="text-sm text-gray-400">Total Users</p>
            <p className="text-xs text-gray-500 mt-1">DAU: {data.platformMetrics.dailyActiveUsers.toLocaleString()}</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-6 h-6 text-purple-400" />
            </div>
            <p className="text-3xl font-bold">{data.platformMetrics.dauMauRatio}%</p>
            <p className="text-sm text-gray-400">DAU/MAU Ratio</p>
            <p className="text-xs text-gray-500 mt-1">Stickiness metric</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Building2 className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-3xl font-bold">{data.organizations.active}</p>
            <p className="text-sm text-gray-400">Active Organizations</p>
            <p className="text-xs text-gray-500 mt-1">{data.organizations.enterprise} Enterprise</p>
          </div>
        </div>

        {/* Secondary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-400">7-Day Retention</p>
            <p className="text-2xl font-bold text-teal-400">{data.engagement.retention7d}%</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-400">30-Day Retention</p>
            <p className="text-2xl font-bold text-teal-400">{data.engagement.retention30d}%</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-400">ARPU</p>
            <p className="text-2xl font-bold">${data.revenue.avgRevenuePerUser}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-400">Avg Session</p>
            <p className="text-2xl font-bold">{data.engagement.avgSessionDuration} min</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-400">Analyses/Day</p>
            <p className="text-2xl font-bold">{data.engagement.analysesPerDay}</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-400">Net MRR</p>
            <p className="text-2xl font-bold text-green-400">+${((data.revenue.newMrr - data.revenue.churnedMrr) / 1000).toFixed(1)}k</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Growth Chart */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Growth Trends</h2>
                <BarChart3 className="w-5 h-5 text-gray-400" />
              </div>
              <div className="h-64 flex items-end justify-between gap-4">
                {data.growthChart.map((point, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex flex-col gap-1">
                      <div
                        className="w-full bg-teal-500 rounded-t"
                        style={{ height: `${(point.users / 15000) * 180}px` }}
                        title={`Users: ${point.users}`}
                      ></div>
                      <div
                        className="w-full bg-green-500 rounded-b"
                        style={{ height: `${(point.revenue / 100000) * 60}px` }}
                        title={`Revenue: $${point.revenue}`}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">{point.date}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-teal-500 rounded"></div>
                  <span className="text-xs text-gray-400">Users</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-xs text-gray-400">Revenue</span>
                </div>
              </div>
            </div>

            {/* Top Organizations */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Top Organizations</h2>
                <Link href="/admin/organizations" className="text-teal-400 text-sm hover:underline">
                  View All
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-400 border-b border-gray-700">
                      <th className="pb-3 font-medium">Organization</th>
                      <th className="pb-3 font-medium text-right">Users</th>
                      <th className="pb-3 font-medium text-right">MRR</th>
                      <th className="pb-3 font-medium text-right">Engagement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.topOrganizations.map((org, i) => (
                      <tr key={i} className="border-b border-gray-700/50 last:border-0">
                        <td className="py-3 font-medium">{org.name}</td>
                        <td className="py-3 text-right text-gray-300">{org.users}</td>
                        <td className="py-3 text-right text-green-400">${org.mrr.toLocaleString()}</td>
                        <td className="py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-teal-500 rounded-full"
                                style={{ width: `${org.engagement}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-400">{org.engagement}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Health Outcomes */}
            <div className="bg-gradient-to-r from-teal-900/50 to-blue-900/50 rounded-xl p-6 border border-teal-700/50">
              <h2 className="text-lg font-semibold mb-4">Clinical Outcomes (Key Differentiator)</h2>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-bold text-teal-400">{data.healthMetrics.avgPostureScore}</p>
                  <p className="text-sm text-gray-400">Avg Posture Score</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-400">+{data.healthMetrics.scoreImprovement}%</p>
                  <p className="text-sm text-gray-400">Avg Score Improvement</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-400">{data.healthMetrics.usersWithImprovement}%</p>
                  <p className="text-sm text-gray-400">Users Improved</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* System Health */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-5 h-5 text-teal-400" />
                <h2 className="text-lg font-semibold">System Health</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">API Uptime</span>
                  <span className="text-green-400 font-medium">{data.systemHealth.apiUptime}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Avg Response</span>
                  <span className="text-gray-200">{data.systemHealth.avgResponseTime}ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Error Rate</span>
                  <span className="text-green-400">{data.systemHealth.errorRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Active Connections</span>
                  <span className="text-gray-200">{data.systemHealth.activeConnections.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Recent Events */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Recent Events</h2>
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-3">
                {data.recentEvents.map((event, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-700/30 rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      event.severity === 'success' ? 'bg-green-400' :
                      event.severity === 'warning' ? 'bg-yellow-400' :
                      event.severity === 'error' ? 'bg-red-400' : 'bg-blue-400'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-200">{event.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Link
                  href="/admin/users"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition"
                >
                  <Users className="w-5 h-5 text-teal-400" />
                  <span>Manage Users</span>
                </Link>
                <Link
                  href="/admin/organizations"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition"
                >
                  <Building2 className="w-5 h-5 text-teal-400" />
                  <span>Organizations</span>
                </Link>
                <Link
                  href="/admin/analytics"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition"
                >
                  <BarChart3 className="w-5 h-5 text-teal-400" />
                  <span>Analytics Deep Dive</span>
                </Link>
                <Link
                  href="/admin/billing"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition"
                >
                  <DollarSign className="w-5 h-5 text-teal-400" />
                  <span>Billing & Revenue</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
