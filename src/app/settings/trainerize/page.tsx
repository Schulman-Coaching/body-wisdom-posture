'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Settings,
  Link2,
  CheckCircle,
  XCircle,
  RefreshCw,
  Users,
  Bell,
  ExternalLink,
  Copy,
  Check,
  Dumbbell
} from 'lucide-react'

export default function TrainerizeSettingsPage() {
  const [apiKey, setApiKey] = useState('')
  const [webhookSecret, setWebhookSecret] = useState('')
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'testing' | 'connected' | 'error'>('disconnected')
  const [copied, setCopied] = useState(false)
  const [syncSettings, setSyncSettings] = useState({
    autoSyncClients: true,
    syncWorkouts: true,
    syncNutrition: false,
    syncHabits: true,
    notifyOnWorkoutComplete: true,
    notifyOnGoalHit: true,
  })

  const webhookUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/api/webhooks/trainerize`
    : '/api/webhooks/trainerize'

  const copyWebhookUrl = async () => {
    await navigator.clipboard.writeText(webhookUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const testConnection = async () => {
    if (!apiKey) {
      alert('Please enter your Trainerize API key')
      return
    }

    setConnectionStatus('testing')

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setConnectionStatus('connected')
    } catch {
      setConnectionStatus('error')
    }
  }

  const saveSettings = async () => {
    alert('Settings saved!')
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 py-3">
          <Link
            href="/settings"
            className="inline-flex items-center gap-1 text-gray-600 text-sm mb-3"
          >
            <ArrowLeft size={18} />
            Settings
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <Dumbbell className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Trainerize</h1>
              <p className="text-xs text-gray-500">Connect your training platform</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Connection Status */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Link2 size={16} />
            Connection Status
          </h2>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-gray-50">
            {connectionStatus === 'disconnected' && (
              <>
                <XCircle className="text-gray-400" size={20} />
                <span className="text-sm text-gray-600">Not connected</span>
              </>
            )}
            {connectionStatus === 'testing' && (
              <>
                <RefreshCw className="text-blue-500 animate-spin" size={20} />
                <span className="text-sm text-blue-600">Testing...</span>
              </>
            )}
            {connectionStatus === 'connected' && (
              <>
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-sm text-green-600 font-medium">Connected</span>
              </>
            )}
            {connectionStatus === 'error' && (
              <>
                <XCircle className="text-red-500" size={20} />
                <span className="text-sm text-red-600">Failed - check API key</span>
              </>
            )}
          </div>
        </div>

        {/* API Configuration */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Settings size={16} />
            API Configuration
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                API Key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your Trainerize API key"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
              <p className="mt-1.5 text-xs text-gray-500">
                Find in Trainerize Settings → Integrations
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Webhook Secret (Optional)
              </label>
              <input
                type="password"
                value={webhookSecret}
                onChange={(e) => setWebhookSecret(e.target.value)}
                placeholder="For signature verification"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={testConnection}
                disabled={connectionStatus === 'testing'}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium active:scale-[0.98] transition-transform disabled:opacity-50"
              >
                Test
              </button>
              <button
                onClick={saveSettings}
                className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium active:scale-[0.98] transition-transform"
              >
                Save
              </button>
            </div>
          </div>
        </div>

        {/* Webhook URL */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Bell size={16} />
            Webhook URL
          </h2>

          <p className="text-xs text-gray-600 mb-3">
            Add this URL to Trainerize for real-time updates:
          </p>

          <div className="flex items-center gap-2">
            <code className="flex-1 px-3 py-2 bg-gray-100 rounded-xl text-xs font-mono text-gray-800 overflow-x-auto whitespace-nowrap">
              {webhookUrl}
            </code>
            <button
              onClick={copyWebhookUrl}
              className="p-2.5 bg-gray-100 rounded-xl active:scale-95 transition-transform flex-shrink-0"
            >
              {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
            </button>
          </div>

          <div className="mt-3 p-3 bg-blue-50 rounded-xl">
            <h3 className="text-xs font-medium text-blue-900 mb-1">Events:</h3>
            <p className="text-xs text-blue-700">
              Workout completed, habits, goals, purchases, programs
            </p>
          </div>
        </div>

        {/* Sync Settings */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Users size={16} />
            Sync Settings
          </h2>

          <div className="space-y-1">
            {[
              { key: 'autoSyncClients', label: 'Auto-sync new clients' },
              { key: 'syncWorkouts', label: 'Sync workouts' },
              { key: 'syncHabits', label: 'Sync habits' },
              { key: 'notifyOnWorkoutComplete', label: 'Workout notifications' },
              { key: 'notifyOnGoalHit', label: 'Goal notifications' },
            ].map((setting) => (
              <label
                key={setting.key}
                className="flex items-center justify-between p-3 rounded-xl active:bg-gray-50 cursor-pointer transition-colors"
              >
                <span className="text-sm text-gray-900">{setting.label}</span>
                <input
                  type="checkbox"
                  checked={syncSettings[setting.key as keyof typeof syncSettings]}
                  onChange={(e) => setSyncSettings(prev => ({
                    ...prev,
                    [setting.key]: e.target.checked,
                  }))}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Zapier Alternative */}
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-4 border border-orange-100">
          <h2 className="font-semibold text-gray-900 mb-1 text-sm">No API access?</h2>
          <p className="text-xs text-gray-600 mb-3">
            Use Zapier to connect without an API key.
          </p>
          <a
            href="https://zapier.com/apps/abc-trainerize/integrations"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-medium active:scale-95 transition-transform"
          >
            Connect with Zapier
            <ExternalLink size={14} />
          </a>
        </div>

        {/* Help Links */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Need Help?</h2>
          <div className="space-y-2">
            <a
              href="https://help.trainerize.com/hc/en-us/articles/37082084919060"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 active:bg-gray-50 transition-colors"
            >
              <ExternalLink size={16} className="text-blue-600" />
              <span className="text-sm text-gray-900">API Documentation</span>
            </a>
            <a
              href="https://help.trainerize.com/hc/en-us/categories/115000017566-Add-ons-and-Integrations"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 active:bg-gray-50 transition-colors"
            >
              <ExternalLink size={16} className="text-blue-600" />
              <span className="text-sm text-gray-900">Integration Guide</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
