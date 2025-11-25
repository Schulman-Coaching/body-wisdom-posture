'use client'

import { useState } from 'react'
import { User, Settings, Bell, Shield, LogOut, ChevronRight, Volume2 } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'

export default function ProfilePage() {
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('large')
  const [highContrast, setHighContrast] = useState(false)

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <User size={48} className="text-teal-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Profile</h1>
        <p className="text-lg text-gray-600">Manage your account and preferences</p>
      </div>

      {/* Account Section */}
      <div className="bg-white rounded-3xl shadow-sm mb-6">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <User className="text-teal-600" size={24} />
            Account
          </h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-lg font-medium text-gray-900">Email</p>
              <p className="text-gray-600">guest@example.com</p>
            </div>
            <ChevronRight className="text-gray-400" size={24} />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-lg font-medium text-gray-900">Name</p>
              <p className="text-gray-600">Guest User</p>
            </div>
            <ChevronRight className="text-gray-400" size={24} />
          </div>
          <div className="pt-4">
            <AccessibleButton variant="outline" size="large" fullWidth>
              Create Account to Save Progress
            </AccessibleButton>
          </div>
        </div>
      </div>

      {/* Accessibility Settings */}
      <div className="bg-white rounded-3xl shadow-sm mb-6">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Settings className="text-teal-600" size={24} />
            Accessibility Settings
          </h2>
        </div>
        <div className="p-6 space-y-6">
          {/* Voice Guidance */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Volume2 className="text-gray-600" size={24} />
              <div>
                <p className="text-lg font-medium text-gray-900">Voice Guidance</p>
                <p className="text-gray-600">Audio instructions and feedback</p>
              </div>
            </div>
            <button
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`
                relative w-14 h-8 rounded-full transition-colors
                ${voiceEnabled ? 'bg-teal-600' : 'bg-gray-300'}
              `}
              role="switch"
              aria-checked={voiceEnabled}
            >
              <span
                className={`
                  absolute top-1 w-6 h-6 bg-white rounded-full transition-transform shadow
                  ${voiceEnabled ? 'left-7' : 'left-1'}
                `}
              />
            </button>
          </div>

          {/* Font Size */}
          <div>
            <p className="text-lg font-medium text-gray-900 mb-3">Text Size</p>
            <div className="flex gap-3">
              {(['normal', 'large', 'xlarge'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={`
                    flex-1 py-3 rounded-xl font-medium transition-colors
                    ${fontSize === size
                      ? 'bg-teal-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  {size === 'normal' && 'Normal'}
                  {size === 'large' && 'Large'}
                  {size === 'xlarge' && 'Extra Large'}
                </button>
              ))}
            </div>
          </div>

          {/* High Contrast */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-medium text-gray-900">High Contrast</p>
              <p className="text-gray-600">Increase visual contrast</p>
            </div>
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`
                relative w-14 h-8 rounded-full transition-colors
                ${highContrast ? 'bg-teal-600' : 'bg-gray-300'}
              `}
              role="switch"
              aria-checked={highContrast}
            >
              <span
                className={`
                  absolute top-1 w-6 h-6 bg-white rounded-full transition-transform shadow
                  ${highContrast ? 'left-7' : 'left-1'}
                `}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-3xl shadow-sm mb-6">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Bell className="text-teal-600" size={24} />
            Reminders
          </h2>
        </div>
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Get gentle reminders to do your exercises and check your posture.
          </p>
          <AccessibleButton variant="outline" size="large" fullWidth>
            Set Up Reminders
          </AccessibleButton>
        </div>
      </div>

      {/* Privacy */}
      <div className="bg-white rounded-3xl shadow-sm mb-6">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Shield className="text-teal-600" size={24} />
            Privacy
          </h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 rounded-xl px-2 -mx-2">
            <p className="text-lg text-gray-900">Privacy Policy</p>
            <ChevronRight className="text-gray-400" size={24} />
          </div>
          <div className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 rounded-xl px-2 -mx-2">
            <p className="text-lg text-gray-900">Delete My Data</p>
            <ChevronRight className="text-gray-400" size={24} />
          </div>
        </div>
      </div>

      {/* About */}
      <div className="text-center py-8">
        <p className="text-gray-500 mb-2">Body Wisdom v1.0</p>
        <p className="text-gray-400 text-sm">
          Your body is your greatest teacher.
        </p>
      </div>
    </div>
  )
}
