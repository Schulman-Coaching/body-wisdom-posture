'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Activity,
  TrendingUp,
  Calendar,
  Target,
  Award,
  ChevronRight,
  Camera,
  BookOpen,
  Dumbbell,
  Clock,
  Flame,
  Star,
} from 'lucide-react'

interface DashboardData {
  postureScore: number
  scoreChange: number
  streak: number
  totalAnalyses: number
  exercisesCompleted: number
  minutesActive: number
  recentAnalyses: {
    id: string
    date: string
    score: number
    issues: string[]
  }[]
  upcomingClasses: {
    id: string
    name: string
    date: string
    time: string
    instructor: string
  }[]
  achievements: {
    id: string
    title: string
    description: string
    earned: boolean
    earnedDate?: string
  }[]
  weeklyProgress: {
    day: string
    score: number
    exercises: number
  }[]
}

export default function DashboardPage() {
  const { data: session } = useSession()
  const [data, setData] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading dashboard data
    const loadData = async () => {
      // In production, fetch from API
      await new Promise(resolve => setTimeout(resolve, 500))

      setData({
        postureScore: 72,
        scoreChange: 8,
        streak: 5,
        totalAnalyses: 12,
        exercisesCompleted: 34,
        minutesActive: 245,
        recentAnalyses: [
          { id: '1', date: '2024-01-15', score: 72, issues: ['Forward Head', 'Rounded Shoulders'] },
          { id: '2', date: '2024-01-10', score: 68, issues: ['Hip Imbalance', 'Forward Head'] },
          { id: '3', date: '2024-01-05', score: 64, issues: ['Forward Head', 'Rounded Shoulders', 'Hip Imbalance'] },
        ],
        upcomingClasses: [
          { id: '1', name: 'Balance Basics', date: '2024-01-18', time: '10:00 AM', instructor: 'Sarah M.' },
          { id: '2', name: 'Core Strength', date: '2024-01-20', time: '2:00 PM', instructor: 'Mike R.' },
        ],
        achievements: [
          { id: '1', title: 'First Analysis', description: 'Complete your first posture analysis', earned: true, earnedDate: '2024-01-05' },
          { id: '2', title: '5-Day Streak', description: 'Use the app 5 days in a row', earned: true, earnedDate: '2024-01-15' },
          { id: '3', title: 'Score Improver', description: 'Improve your score by 10 points', earned: false },
          { id: '4', title: 'Class Regular', description: 'Attend 10 classes', earned: false },
        ],
        weeklyProgress: [
          { day: 'Mon', score: 65, exercises: 3 },
          { day: 'Tue', score: 67, exercises: 4 },
          { day: 'Wed', score: 66, exercises: 2 },
          { day: 'Thu', score: 69, exercises: 5 },
          { day: 'Fri', score: 70, exercises: 3 },
          { day: 'Sat', score: 71, exercises: 4 },
          { day: 'Sun', score: 72, exercises: 3 },
        ],
      })
      setIsLoading(false)
    }

    loadData()
  }, [])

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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {session?.user?.name?.split(' ')[0] || 'there'}!
        </h1>
        <p className="text-gray-600 mt-1">Here&apos;s your wellness journey at a glance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8 text-teal-600" />
            <span className={`text-sm font-medium ${data.scoreChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {data.scoreChange >= 0 ? '+' : ''}{data.scoreChange}%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{data.postureScore}</p>
          <p className="text-sm text-gray-500">Posture Score</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Flame className="w-8 h-8 text-orange-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{data.streak}</p>
          <p className="text-sm text-gray-500">Day Streak</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Dumbbell className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{data.exercisesCompleted}</p>
          <p className="text-sm text-gray-500">Exercises Done</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{data.minutesActive}</p>
          <p className="text-sm text-gray-500">Minutes Active</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Progress & Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Weekly Progress Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Weekly Progress</h2>
              <TrendingUp className="w-5 h-5 text-teal-600" />
            </div>
            <div className="flex items-end justify-between h-40 gap-2">
              {data.weeklyProgress.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-teal-500 rounded-t-md transition-all"
                    style={{ height: `${(day.score / 100) * 100}%` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{day.day}</span>
                  <span className="text-xs font-medium text-gray-700">{day.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-4">
            <Link
              href="/analyze"
              className="bg-teal-600 text-white rounded-xl p-6 hover:bg-teal-700 transition group"
            >
              <Camera className="w-8 h-8 mb-3" />
              <p className="font-semibold">New Analysis</p>
              <p className="text-sm text-teal-100 mt-1">Check your posture</p>
            </Link>
            <Link
              href="/learn"
              className="bg-white border border-gray-200 rounded-xl p-6 hover:border-teal-300 hover:bg-teal-50 transition group"
            >
              <BookOpen className="w-8 h-8 mb-3 text-teal-600" />
              <p className="font-semibold text-gray-900">Learn</p>
              <p className="text-sm text-gray-500 mt-1">Exercises & tips</p>
            </Link>
            <Link
              href="/training"
              className="bg-white border border-gray-200 rounded-xl p-6 hover:border-teal-300 hover:bg-teal-50 transition group"
            >
              <Calendar className="w-8 h-8 mb-3 text-teal-600" />
              <p className="font-semibold text-gray-900">Classes</p>
              <p className="text-sm text-gray-500 mt-1">Book a session</p>
            </Link>
          </div>

          {/* Recent Analyses */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Recent Analyses</h2>
              <Link href="/progress" className="text-teal-600 text-sm font-medium hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {data.recentAnalyses.map((analysis) => (
                <Link
                  key={analysis.id}
                  href={`/analysis/${analysis.id}`}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                      analysis.score >= 70 ? 'bg-green-500' : analysis.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}>
                      {analysis.score}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {new Date(analysis.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                      <p className="text-sm text-gray-500">{analysis.issues.join(', ')}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Classes & Achievements */}
        <div className="space-y-6">
          {/* Upcoming Classes */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Upcoming Classes</h2>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            {data.upcomingClasses.length > 0 ? (
              <div className="space-y-3">
                {data.upcomingClasses.map((cls) => (
                  <div key={cls.id} className="p-4 bg-teal-50 rounded-lg border border-teal-100">
                    <p className="font-semibold text-gray-900">{cls.name}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {new Date(cls.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {cls.time}
                    </p>
                    <p className="text-sm text-teal-600 mt-1">with {cls.instructor}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-gray-500">No upcoming classes</p>
                <Link href="/training" className="text-teal-600 text-sm font-medium hover:underline mt-2 inline-block">
                  Browse classes
                </Link>
              </div>
            )}
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
              <Award className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="space-y-3">
              {data.achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-3 rounded-lg flex items-center gap-3 ${
                    achievement.earned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50 border border-gray-200'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    achievement.earned ? 'bg-yellow-400' : 'bg-gray-300'
                  }`}>
                    <Star className={`w-5 h-5 ${achievement.earned ? 'text-white' : 'text-gray-500'}`} />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${achievement.earned ? 'text-gray-900' : 'text-gray-500'}`}>
                      {achievement.title}
                    </p>
                    <p className="text-xs text-gray-500">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Goals */}
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6" />
              <h2 className="text-lg font-semibold">Your Goals</h2>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Reach score of 80</span>
                  <span>{data.postureScore}/80</span>
                </div>
                <div className="h-2 bg-teal-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{ width: `${(data.postureScore / 80) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>7-day streak</span>
                  <span>{data.streak}/7</span>
                </div>
                <div className="h-2 bg-teal-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{ width: `${(data.streak / 7) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
