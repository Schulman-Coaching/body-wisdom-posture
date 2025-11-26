'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Dumbbell,
  Calendar,
  CheckCircle,
  Clock,
  TrendingUp,
  Target,
  Flame,
  Award,
  ChevronDown,
  ChevronUp,
  Play,
  ExternalLink,
  RefreshCw,
  AlertCircle,
  MessageCircle
} from 'lucide-react'

// Types for Trainerize data
interface Workout {
  id: string
  name: string
  scheduledDate: string
  completedAt?: string
  status: 'scheduled' | 'in_progress' | 'completed' | 'skipped'
  exercises: Exercise[]
  duration?: number
}

interface Exercise {
  id: string
  name: string
  sets: number
  reps?: number
  duration?: number
  weight?: number
  notes?: string
  completed?: boolean
}

interface Program {
  id: string
  name: string
  description?: string
  progress: number
  weeksCompleted: number
  totalWeeks: number
  workoutsThisWeek: number
  workoutsCompletedThisWeek: number
}

interface Stats {
  workoutsThisWeek: number
  workoutsCompleted: number
  currentStreak: number
  totalWorkouts: number
  habitsCompleted: number
  caloriesBurned: number
}

export default function MyTrainingPage() {
  const [activeTab, setActiveTab] = useState<'workouts' | 'programs' | 'stats'>('workouts')
  const [expandedWorkout, setExpandedWorkout] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Sample data - in production this comes from Trainerize API
  const [workouts] = useState<Workout[]>([
    {
      id: '1',
      name: 'Balance & Core Foundation',
      scheduledDate: '2024-12-02',
      status: 'scheduled',
      duration: 45,
      exercises: [
        { id: 'e1', name: 'Single Leg Stand', sets: 3, duration: 30, notes: 'Hold each side' },
        { id: 'e2', name: 'Bird Dog', sets: 3, reps: 10, notes: 'Alternate sides' },
        { id: 'e3', name: 'Plank Hold', sets: 3, duration: 30 },
        { id: 'e4', name: 'Heel-to-Toe Walk', sets: 2, reps: 20, notes: 'Steps each direction' },
        { id: 'e5', name: 'Dead Bug', sets: 3, reps: 12 },
      ],
    },
    {
      id: '2',
      name: 'Lower Body Strength',
      scheduledDate: '2024-12-03',
      status: 'scheduled',
      duration: 50,
      exercises: [
        { id: 'e6', name: 'Bodyweight Squats', sets: 3, reps: 15 },
        { id: 'e7', name: 'Glute Bridges', sets: 3, reps: 12 },
        { id: 'e8', name: 'Calf Raises', sets: 3, reps: 15, notes: 'Hold wall for balance' },
        { id: 'e9', name: 'Step Ups', sets: 3, reps: 10, notes: 'Each leg' },
        { id: 'e10', name: 'Wall Sit', sets: 3, duration: 30 },
      ],
    },
    {
      id: '3',
      name: 'Posture & Mobility',
      scheduledDate: '2024-11-29',
      completedAt: '2024-11-29T10:30:00',
      status: 'completed',
      duration: 40,
      exercises: [
        { id: 'e11', name: 'Cat-Cow Stretch', sets: 2, reps: 10, completed: true },
        { id: 'e12', name: 'Thoracic Rotation', sets: 2, reps: 8, completed: true },
        { id: 'e13', name: 'Shoulder Rolls', sets: 2, reps: 10, completed: true },
        { id: 'e14', name: 'Neck Stretches', sets: 2, duration: 30, completed: true },
        { id: 'e15', name: 'Hip Flexor Stretch', sets: 2, duration: 30, completed: true },
      ],
    },
  ])

  const [programs] = useState<Program[]>([
    {
      id: 'p1',
      name: 'Balance Mastery Program',
      description: '8-week program to improve stability and reduce fall risk',
      progress: 37,
      weeksCompleted: 3,
      totalWeeks: 8,
      workoutsThisWeek: 3,
      workoutsCompletedThisWeek: 1,
    },
    {
      id: 'p2',
      name: 'Core Strength Builder',
      description: 'Build a stronger core for better posture',
      progress: 62,
      weeksCompleted: 5,
      totalWeeks: 8,
      workoutsThisWeek: 2,
      workoutsCompletedThisWeek: 2,
    },
  ])

  const [stats] = useState<Stats>({
    workoutsThisWeek: 3,
    workoutsCompleted: 1,
    currentStreak: 5,
    totalWorkouts: 24,
    habitsCompleted: 18,
    caloriesBurned: 3240,
  })

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      try {
        await new Promise(resolve => setTimeout(resolve, 800))
        setIsConnected(true)
        setIsLoading(false)
      } catch {
        setError('Unable to load training data.')
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  const refreshData = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    setIsLoading(false)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) return 'Today'
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'

    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700'
      case 'in_progress': return 'bg-blue-100 text-blue-700'
      case 'skipped': return 'bg-gray-100 text-gray-500'
      default: return 'bg-teal-100 text-teal-700'
    }
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi! I have a question about my training program.")
    window.open(`https://wa.me/?text=${message}`, '_blank')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mx-auto mb-3" />
          <p className="text-gray-600 text-sm">Loading training data...</p>
        </div>
      </div>
    )
  }

  if (!isConnected && error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center max-w-sm">
          <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Connect to Trainerize</h2>
          <p className="text-gray-600 text-sm mb-4">{error}</p>
          <Link
            href="/settings/trainerize"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium active:scale-95 transition-transform"
          >
            Set Up Connection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Mobile-optimized Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <Link
              href="/"
              className="p-2 -ml-2 text-gray-600 active:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={22} />
            </Link>
            <button
              onClick={refreshData}
              className="p-2 -mr-2 text-gray-600 active:bg-gray-100 rounded-lg transition-colors"
              title="Refresh"
            >
              <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
            </button>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <Dumbbell className="text-white" size={22} />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-gray-900">My Training</h1>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                Synced with Trainerize
              </p>
            </div>
          </div>

          {/* Mobile Tabs */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {[
              { id: 'workouts', label: 'Workouts', icon: Calendar },
              { id: 'programs', label: 'Programs', icon: Target },
              { id: 'stats', label: 'Stats', icon: TrendingUp },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-sm font-medium transition-all active:scale-95 ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Workouts Tab */}
        {activeTab === 'workouts' && (
          <div className="space-y-3">
            <h2 className="text-base font-semibold text-gray-900">This Week</h2>

            {workouts.map((workout) => (
              <div
                key={workout.id}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedWorkout(expandedWorkout === workout.id ? null : workout.id)}
                  className="w-full p-3 flex items-center gap-3 text-left active:bg-gray-50 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    workout.status === 'completed' ? 'bg-green-100' : 'bg-teal-100'
                  }`}>
                    {workout.status === 'completed' ? (
                      <CheckCircle className="text-green-600" size={20} />
                    ) : (
                      <Dumbbell className="text-teal-600" size={20} />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">{workout.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{formatDate(workout.scheduledDate)}</span>
                      {workout.duration && (
                        <span className="flex items-center gap-0.5">
                          <Clock size={12} />
                          {workout.duration}m
                        </span>
                      )}
                    </div>
                  </div>

                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ${getStatusColor(workout.status)}`}>
                    {workout.status === 'completed' ? 'Done' : 'Up Next'}
                  </span>

                  {expandedWorkout === workout.id ? (
                    <ChevronUp className="text-gray-400 flex-shrink-0" size={18} />
                  ) : (
                    <ChevronDown className="text-gray-400 flex-shrink-0" size={18} />
                  )}
                </button>

                {expandedWorkout === workout.id && (
                  <div className="border-t border-gray-100 p-3">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      {workout.exercises.length} Exercises
                    </h4>
                    <div className="space-y-2">
                      {workout.exercises.map((exercise, index) => (
                        <div
                          key={exercise.id}
                          className={`flex items-center gap-2 p-2.5 rounded-xl text-sm ${
                            exercise.completed ? 'bg-green-50' : 'bg-gray-50'
                          }`}
                        >
                          <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-xs font-medium text-gray-500 flex-shrink-0">
                            {index + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <span className="font-medium text-gray-900 block truncate">{exercise.name}</span>
                            <span className="text-xs text-gray-500">
                              {exercise.sets}×{exercise.reps ? `${exercise.reps}` : `${exercise.duration}s`}
                            </span>
                          </div>
                          {exercise.completed && (
                            <CheckCircle className="text-green-500 flex-shrink-0" size={16} />
                          )}
                        </div>
                      ))}
                    </div>

                    {workout.status !== 'completed' && (
                      <button className="mt-3 w-full flex items-center justify-center gap-2 py-3 bg-teal-600 text-white rounded-xl text-sm font-medium active:scale-[0.98] transition-transform">
                        <Play size={18} />
                        Start in Trainerize
                        <ExternalLink size={14} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Programs Tab */}
        {activeTab === 'programs' && (
          <div className="space-y-3">
            <h2 className="text-base font-semibold text-gray-900">Active Programs</h2>

            {programs.map((program) => (
              <div key={program.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Target className="text-white" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm">{program.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-2">{program.description}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-500">Progress</span>
                    <span className="font-semibold text-gray-900">{program.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full transition-all"
                      style={{ width: `${program.progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 bg-gray-50 rounded-xl text-center">
                    <div className="text-lg font-bold text-gray-900">
                      {program.weeksCompleted}/{program.totalWeeks}
                    </div>
                    <div className="text-xs text-gray-500">Weeks</div>
                  </div>
                  <div className="p-2.5 bg-gray-50 rounded-xl text-center">
                    <div className="text-lg font-bold text-gray-900">
                      {program.workoutsCompletedThisWeek}/{program.workoutsThisWeek}
                    </div>
                    <div className="text-xs text-gray-500">This Week</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-gray-900">Your Progress</h2>

            {/* Stats Grid - 2 columns on mobile */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl p-3 shadow-sm">
                <div className="w-9 h-9 bg-teal-100 rounded-xl flex items-center justify-center mb-2">
                  <Dumbbell className="text-teal-600" size={18} />
                </div>
                <div className="text-xl font-bold text-gray-900">{stats.totalWorkouts}</div>
                <div className="text-xs text-gray-500">Total Workouts</div>
              </div>

              <div className="bg-white rounded-2xl p-3 shadow-sm">
                <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center mb-2">
                  <Flame className="text-orange-600" size={18} />
                </div>
                <div className="text-xl font-bold text-gray-900">{stats.currentStreak}</div>
                <div className="text-xs text-gray-500">Day Streak</div>
              </div>

              <div className="bg-white rounded-2xl p-3 shadow-sm">
                <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center mb-2">
                  <CheckCircle className="text-green-600" size={18} />
                </div>
                <div className="text-xl font-bold text-gray-900">{stats.habitsCompleted}</div>
                <div className="text-xs text-gray-500">Habits This Month</div>
              </div>

              <div className="bg-white rounded-2xl p-3 shadow-sm">
                <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center mb-2">
                  <TrendingUp className="text-purple-600" size={18} />
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {stats.workoutsCompleted}/{stats.workoutsThisWeek}
                </div>
                <div className="text-xs text-gray-500">This Week</div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Award className="text-amber-500" size={18} />
                Recent Achievements
              </h3>
              <div className="space-y-2">
                {[
                  { title: 'First Week Complete', date: 'Nov 15' },
                  { title: '5-Day Streak', date: 'Nov 20' },
                  { title: 'Balance Master', date: 'Nov 25' },
                ].map((achievement, index) => (
                  <div key={index} className="flex items-center gap-2 p-2.5 bg-amber-50 rounded-xl">
                    <Award className="text-amber-500 flex-shrink-0" size={18} />
                    <span className="flex-1 font-medium text-gray-900 text-sm">{achievement.title}</span>
                    <span className="text-xs text-gray-400">{achievement.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Open in Trainerize Link */}
        <div className="mt-6 text-center">
          <a
            href="https://app.trainerize.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 active:text-gray-700"
          >
            Open in Trainerize
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 right-4 w-14 h-14 bg-green-500 rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-transform z-50"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="text-white" size={26} />
      </button>
    </div>
  )
}
