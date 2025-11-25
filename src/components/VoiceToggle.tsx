'use client'

import { useState, useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { getVoiceGuidance } from '@/lib/speech'

interface VoiceToggleProps {
  onToggle?: (enabled: boolean) => void
  initialEnabled?: boolean
}

export default function VoiceToggle({ onToggle, initialEnabled = true }: VoiceToggleProps) {
  const [enabled, setEnabled] = useState(initialEnabled)

  useEffect(() => {
    const voice = getVoiceGuidance()
    voice.setEnabled(enabled)
  }, [enabled])

  const toggle = () => {
    const newState = !enabled
    setEnabled(newState)
    onToggle?.(newState)

    if (newState) {
      const voice = getVoiceGuidance()
      voice.speak("Voice guidance is now on")
    }
  }

  return (
    <button
      onClick={toggle}
      className={`
        flex items-center gap-2 px-4 py-3 rounded-xl text-lg font-medium transition-all
        focus:outline-none focus:ring-4 focus:ring-offset-2
        ${enabled
          ? 'bg-teal-100 text-teal-700 hover:bg-teal-200 focus:ring-teal-500'
          : 'bg-gray-100 text-gray-500 hover:bg-gray-200 focus:ring-gray-400'
        }
      `}
      aria-label={enabled ? 'Turn off voice guidance' : 'Turn on voice guidance'}
      aria-pressed={enabled}
    >
      {enabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
      <span className="hidden sm:inline">
        Voice {enabled ? 'On' : 'Off'}
      </span>
    </button>
  )
}
