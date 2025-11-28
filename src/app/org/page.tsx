'use client'

import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users,
  TrendingUp,
  TrendingDown,
  Activity,
  Building2,
  Download,
  Settings,
  Calendar,
  BarChart3,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  DollarSign,
  Heart,
  Target,
} from 'lucide-react'

interface OrgDashboardData {
  organization: {
    name: string
    plan: string
    usersCount: number
    maxUsers: number
  }
  metrics: {
    totalUsers: number
    activeUsers: number
    newUsersThisMonth: number
    avgPostureScore: number
    scoreChange: number
    totalAnalyses: number
    classesAttended: number
    engagementRate: number
  }
  healthOutcomes: {
    usersImproved: number
    avgImprovement: number
    painReduction: number
    atRiskUsers: number
  }
  roi: {
    estimatedSavings: number
    productivityGain: number
    absenceReduction: number
  }
  departmentBreakdown: {
    name: string
    users: number
    avgScore: number
    engagement: number
  }[]
  monthlyTrends: {
    month: string
    activeUsers: number
    avgScore: number
    analyses: number
  }[]
  recentActivity: {
    type: string
    user: string
    action: string
    date: string
  }[]
}

export default function OrgDashboardPage() {
  const { data: session } = useSession()
  const [data, setData] = useState<OrgDashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [dateRange, setDateRange] = useState('30d')

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 500))

      setData({
        organization: {
          name: 'Acme Corporation',
          plan: 'Professional',
          usersCount: 127,
          maxUsers: 200,
        },
        metrics: {
          totalUsers: 127,
          activeUsers: 89,
          newUsersThisMonth: 12,
          avgPostureScore: 68,
          scoreChange: 5.2,
          totalAnalyses: 342,
          classesAttended: 156,
          engagementRate: 70,
        },
        healthOutcomes: {
          usersImproved: 72,
          avgImprovement: 12,
          painReduction: 34,
          atRiskUsers: 8,
        },
        roi: {
          estimatedSavings: 45000,
          productivityGain: 8.5,
          absenceReduction: 12,
        },
        departmentBreakdown: [
          { name: 'Engineering', users: 45, avgScore: 65, engagement: 78 },
          { name: 'Marketing', users: 22, avgScore: 72, engagement: 65 },
          { name: 'Sales', users: 30, avgScore: 70, engagement: 82 },
          { name: 'Operations', users: 18, avgScore: 68, engagement: 55 },
          { name: 'HR', users: 12, avgScore: 75, engagement: 90 },
        ],
        monthlyTrends: [
          { month: 'Sep', activeUsers: 45, avgScore: 58, analyses: 89 },
          { month: 'Oct', activeUsers: 62, avgScore: 61, analyses: 145 },
          { month: 'Nov', activeUsers: 78, avgScore: 64, analyses: 234 },
          { month: 'Dec', activeUsers: 85, avgScore: 66, analyses: 287 },
          { month: 'Jan', activeUsers: 89, avgScore: 68, analyses: 342 },
        ],
        recentActivity: [
          { type: 'registration', user: 'John D.', action: 'joined the program', date: '2 hours ago' },
          { type: 'analysis', user: 'Sarah M.', action: 'completed posture analysis', date: '3 hours ago' },
          { type: 'class', user: 'Mike R.', action: 'attended Balance Basics', date: '5 hours ago' },
          { type: 'milestone', user: 'Emily K.', action: 'reached 80+ posture score', date: '1 day ago' },
        ],
      })
      setIsLoading(false)
    }

    loadData()
  }, [dateRange])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-8 h-8 text-teal-600" />
            <h1 className="text-3xl font-bold text-gray-900">{data.organization.name}</h1>
          </div>
          <p className="text-gray-600">
            {data.organization.plan} Plan · {data.organization.usersCount} of {data.organization.maxUsers} users
          </p>
        </div>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="12m">Last 12 months</option>
          </select>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <Link
            href="/org/settings"
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </Link>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-6 h-6 text-blue-600" />
            <span className="text-sm text-green-600 font-medium">+{data.metrics.newUsersThisMonth}</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{data.metrics.activeUsers}</p>
          <p className="text-sm text-gray-500">Active Users</p>
          <p className="text-xs text-gray-400 mt-1">{data.metrics.engagementRate}% engagement</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-6 h-6 text-teal-600" />
            {data.metrics.scoreChange >= 0 ? (
              <TrendingUp className="w-5 h-5 text-green-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-500" />
            )}
          </div>
          <p className="text-3xl font-bold text-gray-900">{data.metrics.avgPostureScore}</p>
          <p className="text-sm text-gray-500">Avg Posture Score</p>
          <p className="text-xs text-green-600 mt-1">+{data.metrics.scoreChange}% this month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Heart className="w-6 h-6 text-red-500" />
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{data.healthOutcomes.usersImproved}</p>
          <p className="text-sm text-gray-500">Users Improved</p>
          <p className="text-xs text-gray-400 mt-1">Avg +{data.healthOutcomes.avgImprovement} pts</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">${(data.roi.estimatedSavings / 1000).toFixed(0)}k</p>
          <p className="text-sm text-gray-500">Est. Annual Savings</p>
          <p className="text-xs text-gray-400 mt-1">{data.roi.productivityGain}% productivity gain</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Trend Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Program Trends</h2>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            <div className="h-64">
              <div className="flex items-end justify-between h-48 gap-4 mb-4">
                {data.monthlyTrends.map((month, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex flex-col gap-1">
                      <div
                        className="w-full bg-teal-500 rounded-t"
                        style={{ height: `${(month.avgScore / 100) * 150}px` }}
                        title={`Score: ${month.avgScore}`}
                      ></div>
                      <div
                        className="w-full bg-blue-400 rounded-b"
                        style={{ height: `${(month.activeUsers / 100) * 50}px` }}
                        title={`Users: ${month.activeUsers}`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between">
                {data.monthlyTrends.map((month, i) => (
                  <span key={i} className="text-xs text-gray-500">{month.month}</span>
                ))}
              </div>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-teal-500 rounded"></div>
                  <span className="text-xs text-gray-600">Avg Score</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-400 rounded"></div>
                  <span className="text-xs text-gray-600">Active Users</span>
                </div>
              </div>
            </div>
          </div>

          {/* Department Breakdown */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Department Breakdown</h2>
              <Link href="/org/departments" className="text-teal-600 text-sm font-medium hover:underline">
                Manage
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b">
                    <th className="pb-3 font-medium">Department</th>
                    <th className="pb-3 font-medium text-right">Users</th>
                    <th className="pb-3 font-medium text-right">Avg Score</th>
                    <th className="pb-3 font-medium text-right">Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {data.departmentBreakdown.map((dept, i) => (
                    <tr key={i} className="border-b last:border-0">
                      <td className="py-3 font-medium text-gray-900">{dept.name}</td>
                      <td className="py-3 text-right text-gray-600">{dept.users}</td>
                      <td className="py-3 text-right">
                        <span className={`font-medium ${
                          dept.avgScore >= 70 ? 'text-green-600' : dept.avgScore >= 50 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {dept.avgScore}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-teal-500 rounded-full"
                              style={{ width: `${dept.engagement}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">{dept.engagement}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ROI Summary */}
          <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 text-white">
            <h2 className="text-lg font-semibold mb-4">Return on Investment</h2>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-bold">${(data.roi.estimatedSavings).toLocaleString()}</p>
                <p className="text-sm text-green-100">Estimated Healthcare Savings</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{data.roi.productivityGain}%</p>
                <p className="text-sm text-green-100">Productivity Improvement</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{data.roi.absenceReduction}%</p>
                <p className="text-sm text-green-100">Absence Reduction</p>
              </div>
            </div>
            <p className="text-xs text-green-200 mt-4">
              * Estimates based on industry research. Actual results may vary.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Health Outcomes */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Health Outcomes</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Pain Reduction</span>
                </div>
                <span className="font-semibold text-green-600">{data.healthOutcomes.painReduction}%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Score Improvement</span>
                </div>
                <span className="font-semibold text-blue-600">+{data.healthOutcomes.avgImprovement} pts</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-700">At-Risk Users</span>
                </div>
                <span className="font-semibold text-yellow-600">{data.healthOutcomes.atRiskUsers}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {data.recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'registration' ? 'bg-blue-100' :
                    activity.type === 'analysis' ? 'bg-teal-100' :
                    activity.type === 'class' ? 'bg-purple-100' : 'bg-yellow-100'
                  }`}>
                    {activity.type === 'registration' && <Users className="w-4 h-4 text-blue-600" />}
                    {activity.type === 'analysis' && <Activity className="w-4 h-4 text-teal-600" />}
                    {activity.type === 'class' && <Calendar className="w-4 h-4 text-purple-600" />}
                    {activity.type === 'milestone' && <Target className="w-4 h-4 text-yellow-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-gray-500">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/org/users/invite"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
              >
                <Users className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700">Invite Employees</span>
              </Link>
              <Link
                href="/org/reports"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
              >
                <FileText className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700">Generate Report</span>
              </Link>
              <Link
                href="/org/wellness-programs"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
              >
                <Heart className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700">Wellness Programs</span>
              </Link>
              <Link
                href="/org/settings"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
              >
                <Settings className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700">Organization Settings</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
