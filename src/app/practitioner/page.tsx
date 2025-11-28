'use client'

import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users,
  Calendar,
  ClipboardList,
  FileText,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Search,
  Plus,
  Video,
  MessageSquare,
  TrendingUp,
  Stethoscope,
} from 'lucide-react'

interface PractitionerDashboardData {
  practitioner: {
    name: string
    title: string
    activePatients: number
  }
  todaySchedule: {
    id: string
    patientName: string
    type: string
    time: string
    duration: number
    isVirtual: boolean
    status: string
  }[]
  patients: {
    id: string
    name: string
    lastVisit: string
    nextAppointment?: string
    currentScore: number
    scoreChange: number
    riskLevel: 'low' | 'medium' | 'high'
    notes?: string
  }[]
  pendingAssessments: {
    id: string
    patientName: string
    type: string
    submittedAt: string
  }[]
  stats: {
    appointmentsToday: number
    assessmentsThisWeek: number
    patientsImproved: number
    avgPatientScore: number
  }
}

export default function PractitionerDashboardPage() {
  const { data: session } = useSession()
  const [data, setData] = useState<PractitionerDashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 500))

      setData({
        practitioner: {
          name: session?.user?.name || 'Dr. Smith',
          title: 'Physical Therapist, DPT',
          activePatients: 48,
        },
        todaySchedule: [
          { id: '1', patientName: 'Sarah Johnson', type: 'Follow-up', time: '9:00 AM', duration: 45, isVirtual: false, status: 'upcoming' },
          { id: '2', patientName: 'Michael Chen', type: 'Initial Assessment', time: '10:00 AM', duration: 60, isVirtual: true, status: 'in_progress' },
          { id: '3', patientName: 'Emily Davis', type: 'Progress Review', time: '11:30 AM', duration: 30, isVirtual: false, status: 'upcoming' },
          { id: '4', patientName: 'Robert Wilson', type: 'Discharge', time: '2:00 PM', duration: 45, isVirtual: true, status: 'upcoming' },
        ],
        patients: [
          { id: '1', name: 'Sarah Johnson', lastVisit: '2024-01-10', nextAppointment: '2024-01-17', currentScore: 72, scoreChange: 8, riskLevel: 'low' },
          { id: '2', name: 'Michael Chen', lastVisit: '2024-01-08', currentScore: 54, scoreChange: -2, riskLevel: 'high', notes: 'Chronic lower back pain' },
          { id: '3', name: 'Emily Davis', lastVisit: '2024-01-12', nextAppointment: '2024-01-17', currentScore: 68, scoreChange: 12, riskLevel: 'low' },
          { id: '4', name: 'Robert Wilson', lastVisit: '2024-01-05', nextAppointment: '2024-01-17', currentScore: 81, scoreChange: 15, riskLevel: 'low' },
          { id: '5', name: 'Jennifer Lee', lastVisit: '2024-01-03', currentScore: 45, scoreChange: -5, riskLevel: 'high', notes: 'Needs urgent follow-up' },
        ],
        pendingAssessments: [
          { id: '1', patientName: 'Michael Chen', type: 'Pain Assessment', submittedAt: '2 hours ago' },
          { id: '2', patientName: 'Jennifer Lee', type: 'Self-Assessment', submittedAt: '1 day ago' },
        ],
        stats: {
          appointmentsToday: 4,
          assessmentsThisWeek: 12,
          patientsImproved: 38,
          avgPatientScore: 67,
        },
      })
      setIsLoading(false)
    }

    loadData()
  }, [session])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    )
  }

  if (!data) return null

  const filteredPatients = data.patients.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <Stethoscope className="w-8 h-8 text-teal-600" />
            <h1 className="text-3xl font-bold text-gray-900">{data.practitioner.name}</h1>
          </div>
          <p className="text-gray-600">{data.practitioner.title} · {data.practitioner.activePatients} Active Patients</p>
        </div>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <Link
            href="/practitioner/patients/new"
            className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Patient
          </Link>
          <Link
            href="/practitioner/assessments/new"
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
          >
            <ClipboardList className="w-4 h-4" />
            New Assessment
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-500">Today</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{data.stats.appointmentsToday}</p>
          <p className="text-sm text-gray-500">Appointments</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardList className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-gray-500">This Week</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{data.stats.assessmentsThisWeek}</p>
          <p className="text-sm text-gray-500">Assessments</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-500">Improved</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{data.stats.patientsImproved}</p>
          <p className="text-sm text-gray-500">Patients</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-teal-600" />
            <span className="text-sm text-gray-500">Average</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{data.stats.avgPatientScore}</p>
          <p className="text-sm text-gray-500">Patient Score</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Schedule */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Today&apos;s Schedule</h2>
              <Link href="/practitioner/schedule" className="text-teal-600 text-sm font-medium hover:underline">
                Full Calendar
              </Link>
            </div>
            <div className="space-y-3">
              {data.todaySchedule.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    appointment.status === 'in_progress' ? 'bg-teal-50 border-teal-200' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="font-semibold text-gray-900">{appointment.time}</p>
                      <p className="text-xs text-gray-500">{appointment.duration} min</p>
                    </div>
                    <div className="h-10 w-px bg-gray-300"></div>
                    <div>
                      <p className="font-medium text-gray-900">{appointment.patientName}</p>
                      <p className="text-sm text-gray-500">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {appointment.isVirtual && (
                      <span className="flex items-center gap-1 text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        <Video className="w-3 h-3" />
                        Virtual
                      </span>
                    )}
                    {appointment.status === 'in_progress' ? (
                      <button className="px-3 py-1 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700">
                        Join Now
                      </button>
                    ) : (
                      <button className="px-3 py-1 border border-gray-300 text-gray-600 text-sm rounded-lg hover:bg-gray-50">
                        View
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Patient List */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Patients</h2>
              <Link href="/practitioner/patients" className="text-teal-600 text-sm font-medium hover:underline">
                View All
              </Link>
            </div>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div className="space-y-2">
              {filteredPatients.map((patient) => (
                <Link
                  key={patient.id}
                  href={`/practitioner/patients/${patient.id}`}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                      patient.riskLevel === 'high' ? 'bg-red-500' :
                      patient.riskLevel === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}>
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{patient.name}</p>
                      <p className="text-sm text-gray-500">
                        Last visit: {new Date(patient.lastVisit).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        {patient.notes && <span className="text-red-500"> · {patient.notes}</span>}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{patient.currentScore}</p>
                      <p className={`text-xs ${patient.scoreChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {patient.scoreChange >= 0 ? '+' : ''}{patient.scoreChange} pts
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Pending Reviews */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Pending Reviews</h2>
              <span className="bg-red-100 text-red-600 text-xs font-medium px-2 py-1 rounded-full">
                {data.pendingAssessments.length}
              </span>
            </div>
            {data.pendingAssessments.length > 0 ? (
              <div className="space-y-3">
                {data.pendingAssessments.map((assessment) => (
                  <Link
                    key={assessment.id}
                    href={`/practitioner/assessments/${assessment.id}`}
                    className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{assessment.patientName}</p>
                      <p className="text-sm text-gray-500">{assessment.type}</p>
                    </div>
                    <div className="text-right">
                      <Clock className="w-4 h-4 text-yellow-600 ml-auto" />
                      <p className="text-xs text-gray-500 mt-1">{assessment.submittedAt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No pending reviews</p>
            )}
          </div>

          {/* At-Risk Patients */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h2 className="text-lg font-semibold text-gray-900">At-Risk Patients</h2>
            </div>
            <div className="space-y-3">
              {data.patients.filter(p => p.riskLevel === 'high').map((patient) => (
                <Link
                  key={patient.id}
                  href={`/practitioner/patients/${patient.id}`}
                  className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition"
                >
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-medium">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{patient.name}</p>
                    <p className="text-xs text-red-600">{patient.notes}</p>
                  </div>
                </Link>
              ))}
              {data.patients.filter(p => p.riskLevel === 'high').length === 0 && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>No at-risk patients</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/practitioner/assessments/templates"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
              >
                <FileText className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700">Assessment Templates</span>
              </Link>
              <Link
                href="/practitioner/reports"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
              >
                <ClipboardList className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700">Generate Reports</span>
              </Link>
              <Link
                href="/practitioner/messages"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
              >
                <MessageSquare className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700">Patient Messages</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
