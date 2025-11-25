'use client'

import { useState } from 'react'
import { TrendingUp, Calendar, Camera, Plus, ChevronRight } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'
import Link from 'next/link'

// Sample progress data (would come from database in production)
const sampleAnalyses = [
  {
    id: '1',
    date: '2025-01-15',
    score: 72,
    issues: ['Forward Head Posture', 'Uneven Shoulders'],
    imageUrl: null,
  },
  {
    id: '2',
    date: '2025-01-08',
    score: 68,
    issues: ['Forward Head Posture', 'Uneven Shoulders', 'Hip Imbalance'],
    imageUrl: null,
  },
  {
    id: '3',
    date: '2025-01-01',
    score: 65,
    issues: ['Forward Head Posture', 'Uneven Shoulders', 'Hip Imbalance'],
    imageUrl: null,
  },
]

const sampleNotes = [
  {
    id: '1',
    date: '2025-01-14',
    title: 'Feeling improvement',
    content: 'After a week of chin tucks, my neck feels less stiff in the mornings.',
    painLevel: 3,
    energyLevel: 7,
  },
  {
    id: '2',
    date: '2025-01-10',
    title: 'Started exercises',
    content: 'Beginning the recommended exercises today. Focusing on chin tucks and wall angels.',
    painLevel: 5,
    energyLevel: 5,
  },
]

export default function ProgressPage() {
  const [showNoteForm, setShowNoteForm] = useState(false)

  // Calculate improvement
  const latestScore = sampleAnalyses[0]?.score || 0
  const oldestScore = sampleAnalyses[sampleAnalyses.length - 1]?.score || 0
  const improvement = latestScore - oldestScore

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Your Progress
        </h1>
        <p className="text-xl text-gray-600">
          Track your posture improvement journey over time.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <p className="text-4xl font-bold text-teal-600">{latestScore}</p>
          <p className="text-gray-600 mt-1">Current Score</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <p className={`text-4xl font-bold ${improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {improvement >= 0 ? '+' : ''}{improvement}
          </p>
          <p className="text-gray-600 mt-1">Points Gained</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <p className="text-4xl font-bold text-amber-600">{sampleAnalyses.length}</p>
          <p className="text-gray-600 mt-1">Analyses</p>
        </div>
      </div>

      {/* Progress Chart Placeholder */}
      <div className="bg-white rounded-3xl p-6 shadow-sm mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="text-teal-600" />
          Score Over Time
        </h2>
        <div className="h-48 bg-gray-50 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <div className="flex items-end justify-center gap-4 mb-4">
              {sampleAnalyses.slice().reverse().map((analysis, i) => (
                <div key={analysis.id} className="text-center">
                  <div
                    className="w-16 bg-teal-500 rounded-t-lg transition-all"
                    style={{ height: `${analysis.score * 1.5}px` }}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(analysis.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-gray-500">Your posture score trend</p>
          </div>
        </div>
      </div>

      {/* Analysis History */}
      <div className="bg-white rounded-3xl p-6 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Calendar className="text-teal-600" />
            Analysis History
          </h2>
          <Link href="/analyze">
            <AccessibleButton variant="primary" size="normal" icon={<Camera size={20} />}>
              New Analysis
            </AccessibleButton>
          </Link>
        </div>

        <div className="space-y-4">
          {sampleAnalyses.map((analysis) => (
            <div
              key={analysis.id}
              className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-medium text-gray-900">
                    {new Date(analysis.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {analysis.issues.map((issue, i) => (
                      <span key={i} className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-sm">
                        {issue}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-teal-600">{analysis.score}</p>
                  <p className="text-sm text-gray-500">score</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sampleAnalyses.length === 0 && (
          <div className="text-center py-12">
            <Camera className="mx-auto mb-4 text-gray-300" size={48} />
            <p className="text-gray-500 mb-4">No analyses yet</p>
            <Link href="/analyze">
              <AccessibleButton variant="primary" icon={<Camera size={20} />}>
                Start Your First Analysis
              </AccessibleButton>
            </Link>
          </div>
        )}
      </div>

      {/* Progress Notes */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Your Notes
          </h2>
          <AccessibleButton
            variant="outline"
            size="normal"
            icon={<Plus size={20} />}
            onClick={() => setShowNoteForm(true)}
          >
            Add Note
          </AccessibleButton>
        </div>

        <p className="text-gray-600 mb-4">
          Track how you&apos;re feeling, what exercises you&apos;re doing, and any changes you notice.
        </p>

        <div className="space-y-4">
          {sampleNotes.map((note) => (
            <div key={note.id} className="border-l-4 border-teal-500 pl-4 py-2">
              <div className="flex items-center justify-between mb-1">
                <p className="font-medium text-gray-900">{note.title}</p>
                <p className="text-sm text-gray-500">
                  {new Date(note.date).toLocaleDateString()}
                </p>
              </div>
              <p className="text-gray-600">{note.content}</p>
              <div className="flex gap-4 mt-2 text-sm">
                {note.painLevel !== null && (
                  <span className="text-gray-500">
                    Pain: <span className="font-medium">{note.painLevel}/10</span>
                  </span>
                )}
                {note.energyLevel !== null && (
                  <span className="text-gray-500">
                    Energy: <span className="font-medium">{note.energyLevel}/10</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add Note Form */}
        {showNoteForm && (
          <NoteForm onClose={() => setShowNoteForm(false)} />
        )}
      </div>
    </div>
  )
}

function NoteForm({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [painLevel, setPainLevel] = useState(5)
  const [energyLevel, setEnergyLevel] = useState(5)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, would save to database
    console.log({ title, content, painLevel, energyLevel })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Add Progress Note</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500"
                placeholder="How are you feeling today?"
                required
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500"
                placeholder="What have you noticed? What exercises have you been doing?"
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Pain Level: {painLevel}/10
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={painLevel}
                onChange={(e) => setPainLevel(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>None</span>
                <span>Severe</span>
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Energy Level: {energyLevel}/10
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={energyLevel}
                onChange={(e) => setEnergyLevel(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <AccessibleButton
              type="button"
              variant="outline"
              size="large"
              fullWidth
              onClick={onClose}
            >
              Cancel
            </AccessibleButton>
            <AccessibleButton type="submit" variant="primary" size="large" fullWidth>
              Save Note
            </AccessibleButton>
          </div>
        </form>
      </div>
    </div>
  )
}
