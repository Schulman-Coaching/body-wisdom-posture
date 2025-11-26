'use client'

import Link from 'next/link'
import { ArrowLeft, Dumbbell, CreditCard, Bell, User, Shield, ChevronRight } from 'lucide-react'

export default function SettingsPage() {
  const settingsGroups = [
    {
      title: 'Integrations',
      items: [
        {
          href: '/settings/trainerize',
          icon: Dumbbell,
          label: 'Trainerize',
          description: 'Connect your training platform',
          color: 'bg-blue-500',
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          href: '/profile',
          icon: User,
          label: 'Profile',
          description: 'Manage your personal information',
          color: 'bg-teal-500',
        },
        {
          href: '/settings/notifications',
          icon: Bell,
          label: 'Notifications',
          description: 'Email and push notification preferences',
          color: 'bg-purple-500',
        },
      ],
    },
    {
      title: 'Billing',
      items: [
        {
          href: '/settings/billing',
          icon: CreditCard,
          label: 'Payment Methods',
          description: 'Manage cards and billing',
          color: 'bg-green-500',
        },
      ],
    },
    {
      title: 'Security',
      items: [
        {
          href: '/settings/security',
          icon: Shield,
          label: 'Privacy & Security',
          description: 'Password and account security',
          color: 'bg-red-500',
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500">Manage your account and integrations</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {settingsGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {group.title}
            </h2>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {group.items.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${
                    index > 0 ? 'border-t border-gray-100' : ''
                  }`}
                >
                  <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center`}>
                    <item.icon className="text-white" size={20} />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-gray-900">{item.label}</span>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                  <ChevronRight className="text-gray-400" size={20} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
