'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Users,
  ArrowRight,
  Check,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

type ViewMode = 'schedule' | 'memberships' | 'private'

// Sample data
const upcomingClasses = [
  {
    id: '1',
    name: 'Balance Basics',
    instructor: 'Sarah Johnson',
    date: 'Mon, Dec 2',
    time: '10:00 AM',
    duration: 45,
    isVirtual: true,
    spotsLeft: 8,
    level: 'Beginner',
    price: 25,
  },
  {
    id: '2',
    name: 'Strength & Stability',
    instructor: 'Mike Chen',
    date: 'Tue, Dec 3',
    time: '2:00 PM',
    duration: 60,
    isVirtual: true,
    isInPerson: true,
    location: 'Downtown Studio',
    spotsLeft: 5,
    level: 'Intermediate',
    price: 30,
  },
  {
    id: '3',
    name: 'Gentle Posture Flow',
    instructor: 'Sarah Johnson',
    date: 'Wed, Dec 4',
    time: '9:00 AM',
    duration: 45,
    isVirtual: true,
    spotsLeft: 12,
    level: 'All Levels',
    price: 25,
  },
  {
    id: '4',
    name: 'Core & Balance Challenge',
    instructor: 'Mike Chen',
    date: 'Thu, Dec 5',
    time: '11:00 AM',
    duration: 60,
    isInPerson: true,
    location: 'Downtown Studio',
    spotsLeft: 3,
    level: 'Advanced',
    price: 35,
  },
]

const membershipPlans = [
  {
    id: 'unlimited-monthly',
    name: 'Unlimited Monthly',
    price: 129,
    period: 'month',
    features: [
      'Unlimited virtual classes',
      'Unlimited in-person classes',
      '10% off private sessions',
      'Priority booking',
      'Cancel anytime',
    ],
    popular: true,
  },
  {
    id: 'virtual-monthly',
    name: 'Virtual Only',
    price: 79,
    period: 'month',
    features: [
      'Unlimited virtual classes',
      'Access to class recordings',
      'Cancel anytime',
    ],
    popular: false,
  },
  {
    id: 'unlimited-annual',
    name: 'Annual Membership',
    price: 1199,
    period: 'year',
    originalPrice: 1548,
    features: [
      'Unlimited virtual classes',
      'Unlimited in-person classes',
      '20% off private sessions',
      'Priority booking',
      '2 months free',
    ],
    popular: false,
  },
]

const classPackages = [
  {
    id: '5-pack',
    name: '5-Class Pack',
    classes: 5,
    price: 110,
    perClass: 22,
    validity: '60 days',
  },
  {
    id: '10-pack',
    name: '10-Class Pack',
    classes: 10,
    price: 200,
    perClass: 20,
    validity: '90 days',
    popular: true,
  },
  {
    id: '20-pack',
    name: '20-Class Pack',
    classes: 20,
    price: 360,
    perClass: 18,
    validity: '6 months',
  },
]

const privateSessions = [
  {
    id: 'virtual-30',
    name: '30-Min Virtual',
    duration: 30,
    price: 45,
    description: 'Quick focused session',
  },
  {
    id: 'virtual-60',
    name: '60-Min Virtual',
    duration: 60,
    price: 85,
    description: 'Comprehensive assessment',
    popular: true,
  },
  {
    id: 'inperson-60',
    name: '60-Min In-Person',
    duration: 60,
    price: 110,
    description: 'Hands-on guidance',
  },
]

export default function TrainingPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('schedule')
  const [expandedClass, setExpandedClass] = useState<string | null>(null)

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700'
      case 'Intermediate': return 'bg-blue-100 text-blue-700'
      case 'Advanced': return 'bg-purple-100 text-purple-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-white border-b sticky top-14 z-10">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900 mb-1">Training & Classes</h1>
          <p className="text-sm text-gray-600">Live classes & private sessions</p>
        </div>

        {/* Mobile-optimized Tabs */}
        <div className="px-4 pb-3">
          <div className="flex bg-gray-100 rounded-xl p-1">
            {[
              { id: 'schedule', label: 'Classes' },
              { id: 'memberships', label: 'Plans' },
              { id: 'private', label: '1-on-1' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setViewMode(tab.id as ViewMode)}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all active:scale-95 ${
                  viewMode === tab.id
                    ? 'bg-white text-teal-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Class Schedule View */}
        {viewMode === 'schedule' && (
          <div className="space-y-4">
            {/* Intro Offer */}
            <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-4 text-white">
              <h2 className="font-semibold mb-1">New here?</h2>
              <p className="text-sm text-white/90 mb-3">Try your first class for just $15</p>
              <button className="w-full py-2.5 bg-white text-teal-600 rounded-xl text-sm font-semibold active:scale-[0.98] transition-transform">
                Book Intro Class
              </button>
            </div>

            {/* Upcoming Classes */}
            <h2 className="text-base font-semibold text-gray-900 pt-2">Upcoming Classes</h2>

            {upcomingClasses.map((cls) => (
              <div
                key={cls.id}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedClass(expandedClass === cls.id ? null : cls.id)}
                  className="w-full p-4 text-left active:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">{cls.name}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${getLevelColor(cls.level)}`}>
                          {cls.level}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {cls.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {cls.time}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        {cls.isVirtual && (
                          <span className="flex items-center gap-1 text-xs text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">
                            <Video size={12} />
                            Virtual
                          </span>
                        )}
                        {cls.isInPerson && (
                          <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                            <MapPin size={12} />
                            Studio
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Users size={12} />
                          {cls.spotsLeft} left
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">${cls.price}</p>
                      </div>
                      {expandedClass === cls.id ? (
                        <ChevronUp className="text-gray-400" size={20} />
                      ) : (
                        <ChevronDown className="text-gray-400" size={20} />
                      )}
                    </div>
                  </div>
                </button>

                {expandedClass === cls.id && (
                  <div className="px-4 pb-4 border-t border-gray-100 pt-3">
                    <p className="text-sm text-gray-600 mb-3">
                      <span className="font-medium">Instructor:</span> {cls.instructor}
                      <br />
                      <span className="font-medium">Duration:</span> {cls.duration} minutes
                      {cls.location && (
                        <>
                          <br />
                          <span className="font-medium">Location:</span> {cls.location}
                        </>
                      )}
                    </p>
                    <button className="w-full py-3 bg-teal-600 text-white rounded-xl text-sm font-semibold active:scale-[0.98] transition-transform">
                      Book Now - ${cls.price}
                    </button>
                  </div>
                )}
              </div>
            ))}

            <Link
              href="/training/schedule"
              className="block text-center text-teal-600 text-sm font-medium py-3"
            >
              View Full Schedule →
            </Link>
          </div>
        )}

        {/* Memberships View */}
        {viewMode === 'memberships' && (
          <div className="space-y-6">
            {/* Membership Plans */}
            <div>
              <h2 className="text-base font-semibold text-gray-900 mb-3">Memberships</h2>
              <div className="space-y-3">
                {membershipPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`bg-white rounded-2xl p-4 shadow-sm border-2 ${
                      plan.popular ? 'border-teal-500' : 'border-transparent'
                    }`}
                  >
                    {plan.popular && (
                      <span className="inline-flex items-center gap-1 bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded-full mb-2">
                        <Sparkles size={12} />
                        Most Popular
                      </span>
                    )}

                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900">{plan.name}</h3>
                        {plan.originalPrice && (
                          <p className="text-xs text-green-600">
                            Save ${plan.originalPrice - plan.price}/year
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-gray-900">${plan.price}</span>
                        <span className="text-sm text-gray-500">/{plan.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {plan.features.slice(0, 3).map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check size={16} className="text-teal-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                      {plan.features.length > 3 && (
                        <li className="text-xs text-gray-400">
                          +{plan.features.length - 3} more benefits
                        </li>
                      )}
                    </ul>

                    <button className={`w-full py-3 rounded-xl text-sm font-semibold active:scale-[0.98] transition-transform ${
                      plan.popular
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      Choose Plan
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Class Packages */}
            <div>
              <h2 className="text-base font-semibold text-gray-900 mb-3">Class Packs</h2>
              <div className="grid grid-cols-3 gap-2">
                {classPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`bg-white rounded-xl p-3 text-center shadow-sm border-2 ${
                      pkg.popular ? 'border-amber-400' : 'border-transparent'
                    }`}
                  >
                    {pkg.popular && (
                      <span className="inline-block bg-amber-400 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full mb-2">
                        Best
                      </span>
                    )}
                    <div className="text-2xl font-bold text-gray-900">{pkg.classes}</div>
                    <div className="text-xs text-gray-500 mb-2">classes</div>
                    <div className="text-lg font-bold text-gray-900">${pkg.price}</div>
                    <div className="text-xs text-gray-400">${pkg.perClass}/ea</div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-3 py-3 bg-gray-100 text-gray-700 rounded-xl text-sm font-semibold active:scale-[0.98] transition-transform">
                Buy Class Pack
              </button>
            </div>
          </div>
        )}

        {/* Private Sessions View */}
        {viewMode === 'private' && (
          <div className="space-y-4">
            {/* Info Card */}
            <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-4 border border-teal-100">
              <h2 className="font-semibold text-gray-900 mb-1">Personalized Training</h2>
              <p className="text-sm text-gray-600">
                Work directly with our expert instructors for customized guidance.
              </p>
            </div>

            {/* Session Options */}
            <div className="space-y-3">
              {privateSessions.map((session) => (
                <div
                  key={session.id}
                  className={`bg-white rounded-2xl p-4 shadow-sm border-2 ${
                    session.popular ? 'border-teal-500' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      {session.popular && (
                        <span className="inline-block bg-teal-100 text-teal-700 text-xs font-bold px-2 py-0.5 rounded-full mb-1">
                          Recommended
                        </span>
                      )}
                      <h3 className="font-bold text-gray-900">{session.name}</h3>
                      <p className="text-sm text-gray-500">{session.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-bold text-gray-900">${session.price}</span>
                      <p className="text-xs text-gray-400">{session.duration} min</p>
                    </div>
                  </div>

                  <button className={`w-full py-2.5 rounded-xl text-sm font-semibold active:scale-[0.98] transition-transform ${
                    session.popular
                      ? 'bg-teal-600 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    Book Session
                  </button>
                </div>
              ))}
            </div>

            {/* Instructors */}
            <div className="pt-4">
              <h2 className="text-base font-semibold text-gray-900 mb-3">Our Instructors</h2>
              <div className="space-y-3">
                {[
                  {
                    name: 'Sarah Johnson',
                    title: 'Balance & Posture',
                    specialties: ['Balance', 'Posture'],
                  },
                  {
                    name: 'Mike Chen',
                    title: 'Strength & Mobility',
                    specialties: ['Strength', 'Core'],
                  },
                ].map((instructor) => (
                  <div key={instructor.name} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold flex-shrink-0">
                      {instructor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-sm">{instructor.name}</h3>
                      <p className="text-xs text-teal-600">{instructor.title}</p>
                      <div className="flex gap-1 mt-1">
                        {instructor.specialties.map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-6 bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-4 text-center text-white">
          <h2 className="font-semibold mb-1">Questions?</h2>
          <p className="text-sm text-white/90 mb-3">Not sure which option is right for you?</p>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-teal-600 rounded-xl text-sm font-semibold active:scale-95 transition-transform">
            Contact Us
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
