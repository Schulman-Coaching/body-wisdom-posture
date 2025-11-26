'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, Target, Clock, Star, ChevronDown } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'

type BalanceLevel = 'beginner' | 'intermediate' | 'advanced' | null

interface Exercise {
  name: string
  description: string
  instructions: string[]
  duration: string
  safetyTip: string
  progression: string
}

interface BalanceProgram {
  title: string
  description: string
  exercises: Exercise[]
}

const balancePrograms: Record<Exclude<BalanceLevel, null>, BalanceProgram> = {
  'beginner': {
    title: 'Foundation Balance',
    description: 'Start here if you feel unsteady standing or walking. These exercises focus on building basic stability near a support.',
    exercises: [
      {
        name: 'Supported Standing',
        description: 'Practice standing tall with light hand support.',
        instructions: [
          'Stand next to a sturdy chair or counter',
          'Place one hand lightly on the support',
          'Stand with feet hip-width apart',
          'Focus on distributing weight evenly on both feet',
          'Stand tall, imagining a string pulling you up'
        ],
        duration: 'Hold for 30-60 seconds, repeat 3 times',
        safetyTip: 'Keep support within easy reach. Don\'t lock your knees.',
        progression: 'Try using just fingertips, then eventually no hands'
      },
      {
        name: 'Weight Shifts',
        description: 'Practice shifting weight side to side.',
        instructions: [
          'Stand with hand on support, feet hip-width apart',
          'Slowly shift weight to your right foot',
          'Hold for 3 seconds, feeling stable',
          'Slowly shift weight to your left foot',
          'Keep your body upright—don\'t lean'
        ],
        duration: '10 shifts to each side',
        safetyTip: 'Move slowly and controlled. Keep both feet on ground.',
        progression: 'Try shifting with less hand support'
      },
      {
        name: 'Marching in Place',
        description: 'Lift your knees while holding support.',
        instructions: [
          'Stand holding a support with both hands',
          'Slowly lift one knee toward hip height',
          'Hold for 2 seconds',
          'Lower and repeat with other leg',
          'Keep standing leg slightly bent, not locked'
        ],
        duration: '10 marches each leg',
        safetyTip: 'Only lift knee as high as feels stable.',
        progression: 'Try with one hand support, then lighter touch'
      },
      {
        name: 'Heel-to-Toe Standing',
        description: 'Challenge balance with a narrower stance.',
        instructions: [
          'Stand next to a wall or counter',
          'Place one foot directly in front of the other',
          'Hold this tandem stance',
          'Look straight ahead at a fixed point',
          'Breathe normally'
        ],
        duration: 'Hold for 10-30 seconds, switch feet',
        safetyTip: 'Stay close to support. Start with brief holds.',
        progression: 'Increase hold time and reduce hand support'
      }
    ]
  },
  'intermediate': {
    title: 'Building Stability',
    description: 'Progress here once you can do beginner exercises with minimal support. These challenge balance with reduced support and movement.',
    exercises: [
      {
        name: 'Single Leg Stand',
        description: 'The classic balance test—standing on one foot.',
        instructions: [
          'Stand near a support (but try not to use it)',
          'Lift one foot slightly off the ground',
          'Keep standing knee slightly bent',
          'Fix your gaze on a point at eye level',
          'Keep arms relaxed at sides or slightly out'
        ],
        duration: '30 seconds each leg, repeat 3 times',
        safetyTip: 'Touch support if you wobble. Quality over duration.',
        progression: 'Try closing eyes or standing on softer surface'
      },
      {
        name: 'Tandem Walking',
        description: 'Walk heel-to-toe in a straight line.',
        instructions: [
          'Walk along a hallway (wall nearby if needed)',
          'Place heel directly in front of toes of other foot',
          'Walk slowly in a straight line',
          'Look ahead, not at your feet',
          'Keep arms slightly out for balance'
        ],
        duration: '10-20 steps, then turn and return',
        safetyTip: 'Practice near a wall initially. Go slowly.',
        progression: 'Try walking backward or with hands on hips'
      },
      {
        name: 'Standing Leg Swings',
        description: 'Challenge balance while moving one leg.',
        instructions: [
          'Stand on one leg, holding support lightly',
          'Swing free leg forward and backward gently',
          'Keep movements controlled, not too big',
          'Keep standing leg slightly bent',
          'Maintain upright posture'
        ],
        duration: '10 swings each leg, front-to-back and side-to-side',
        safetyTip: 'Start with small movements, increase gradually.',
        progression: 'Try without hand support, then with eyes closed'
      },
      {
        name: 'Sit-to-Stand Without Hands',
        description: 'Build functional strength for daily activities.',
        instructions: [
          'Sit on a sturdy chair, feet flat on floor',
          'Cross arms over chest',
          'Lean forward slightly and stand up',
          'Control the movement as you sit back down',
          'Don\'t let yourself plop into the chair'
        ],
        duration: '10 repetitions, 2-3 sets',
        safetyTip: 'Keep support nearby. Start with hands if needed.',
        progression: 'Use a lower chair or add a pause at the bottom'
      }
    ]
  },
  'advanced': {
    title: 'Dynamic Challenge',
    description: 'For those with good basic balance who want more challenge. These involve movement, varied surfaces, and reduced visual input.',
    exercises: [
      {
        name: 'Single Leg Reach',
        description: 'Maintain balance while reaching different directions.',
        instructions: [
          'Stand on one leg near support',
          'Reach opposite arm forward, to side, then overhead',
          'Keep standing leg stable',
          'Maintain upright torso',
          'Return to center between each reach'
        ],
        duration: '8 reaches in each direction, each leg',
        safetyTip: 'Keep movements controlled. Support available if needed.',
        progression: 'Hold a light weight or close eyes'
      },
      {
        name: 'Clock Taps',
        description: 'Tap foot to imaginary clock positions.',
        instructions: [
          'Stand on one leg',
          'Imagine standing in center of a clock',
          'Tap free foot to 12 o\'clock, return to center',
          'Tap to 3 o\'clock, return to center',
          'Continue to 6 and 9 o\'clock'
        ],
        duration: '2 rounds each leg',
        safetyTip: 'Tap lightly, don\'t put weight on tapping foot.',
        progression: 'Reach further or add more clock positions'
      },
      {
        name: 'Walking with Head Turns',
        description: 'Maintain balance while moving head.',
        instructions: [
          'Walk in a straight line at normal pace',
          'Turn head to look right, then return center',
          'Turn head to look left, then return center',
          'Continue walking with alternating head turns',
          'Keep walking straight despite head movement'
        ],
        duration: '20-30 steps with head turns',
        safetyTip: 'Start slowly. Stop if dizzy.',
        progression: 'Add looking up and down, or walk faster'
      },
      {
        name: 'Obstacle Course',
        description: 'Navigate around objects for dynamic balance.',
        instructions: [
          'Set up objects to step over or around (pillows, shoes)',
          'Walk through the course stepping over obstacles',
          'Step sideways between objects',
          'Walk backward around obstacles',
          'Maintain good posture throughout'
        ],
        duration: 'Complete course 3-5 times',
        safetyTip: 'Clear area of trip hazards. Have support available.',
        progression: 'Add more obstacles or move faster'
      }
    ]
  }
}

const balanceTips = [
  {
    icon: Target,
    title: 'Focus Your Gaze',
    description: 'Pick a fixed point at eye level. Your eyes help your brain know where you are in space.'
  },
  {
    icon: Clock,
    title: 'Practice Daily',
    description: 'Even 5-10 minutes daily is more effective than longer sessions once a week.'
  },
  {
    icon: Star,
    title: 'Challenge Gradually',
    description: 'Only progress when the current level feels easy. Safety first, always.'
  }
]

export default function BalancePage() {
  const [selectedLevel, setSelectedLevel] = useState<BalanceLevel>(null)
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null)

  const levels: { id: Exclude<BalanceLevel, null>; label: string; description: string; color: string; selectedColor: string }[] = [
    {
      id: 'beginner',
      label: 'Beginner',
      description: 'I feel unsteady and need to hold onto things',
      color: 'border-green-200 hover:border-green-400',
      selectedColor: 'bg-green-500 text-white border-green-500'
    },
    {
      id: 'intermediate',
      label: 'Intermediate',
      description: 'I\'m fairly stable but want to improve',
      color: 'border-blue-200 hover:border-blue-400',
      selectedColor: 'bg-blue-500 text-white border-blue-500'
    },
    {
      id: 'advanced',
      label: 'Advanced',
      description: 'I have good balance and want more challenge',
      color: 'border-purple-200 hover:border-purple-400',
      selectedColor: 'bg-purple-500 text-white border-purple-500'
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-8">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-teal-600 mb-3 sm:mb-4 text-sm sm:text-base">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Having Difficulty Balancing?
        </h1>
        <p className="text-base sm:text-xl text-gray-600">
          Good balance is essential for confidence and preventing falls. Select your level to get started.
        </p>
      </div>

      {/* Why Balance Matters - Compact on Mobile */}
      <div className="bg-teal-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-2xl font-bold text-teal-900 mb-3 sm:mb-4">Why Balance Matters</h2>
        <div className="grid grid-cols-3 gap-2 sm:gap-6">
          <div className="text-center">
            <div className="text-2xl sm:text-4xl font-bold text-teal-600 mb-1">1 in 4</div>
            <p className="text-teal-800 text-xs sm:text-base">adults 65+ fall yearly</p>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-4xl font-bold text-teal-600 mb-1">95%</div>
            <p className="text-teal-800 text-xs sm:text-base">hip fractures from falls</p>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-4xl font-bold text-teal-600 mb-1">Preventable</div>
            <p className="text-teal-800 text-xs sm:text-base">with exercises</p>
          </div>
        </div>
      </div>

      {/* Level Selection - Stacked on Mobile */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">What&apos;s Your Balance Level?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {levels.map((level) => (
            <button
              key={level.id}
              onClick={() => {
                setSelectedLevel(level.id)
                setExpandedExercise(null)
              }}
              className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 text-left transition-all active:scale-[0.98] ${
                selectedLevel === level.id
                  ? level.selectedColor
                  : `bg-white ${level.color}`
              }`}
            >
              <h3 className={`text-base sm:text-xl font-bold mb-1 sm:mb-2 ${selectedLevel === level.id ? '' : 'text-gray-900'}`}>
                {level.label}
              </h3>
              <p className={`text-sm sm:text-base ${selectedLevel === level.id ? 'opacity-90' : 'text-gray-600'}`}>
                {level.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Exercise Program */}
      {selectedLevel && (
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden mb-6 sm:mb-8">
          <div className="p-4 sm:p-6 border-b border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              {balancePrograms[selectedLevel].title}
            </h2>
            <p className="text-sm sm:text-lg text-gray-600">
              {balancePrograms[selectedLevel].description}
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {balancePrograms[selectedLevel].exercises.map((exercise, index) => (
              <div key={index}>
                <button
                  onClick={() => setExpandedExercise(expandedExercise === index ? null : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-sm sm:text-base flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">{exercise.name}</h3>
                      <p className="text-gray-600 text-sm truncate">{exercise.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-gray-400 transition-transform flex-shrink-0 ml-2 ${expandedExercise === index ? 'rotate-180' : ''}`}
                  />
                </button>

                {expandedExercise === index && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-gray-100">
                    {/* Instructions */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">Instructions</h4>
                      <ol className="space-y-2">
                        {exercise.instructions.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 sm:gap-3 text-gray-700 text-sm">
                            <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                              {i + 1}
                            </span>
                            <span className="pt-0.5">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Duration */}
                    <div className="mb-3">
                      <span className="text-sm font-medium text-gray-900">Duration: </span>
                      <span className="text-sm text-gray-700">{exercise.duration}</span>
                    </div>

                    {/* Safety & Progression - Stack on mobile */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-amber-50 rounded-xl p-3 sm:p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <AlertTriangle size={14} className="text-amber-600" />
                          <h4 className="font-semibold text-amber-900 text-sm">Safety Tip</h4>
                        </div>
                        <p className="text-amber-800 text-xs sm:text-sm">{exercise.safetyTip}</p>
                      </div>
                      <div className="bg-green-50 rounded-xl p-3 sm:p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle size={14} className="text-green-600" />
                          <h4 className="font-semibold text-green-900 text-sm">Progression</h4>
                        </div>
                        <p className="text-green-800 text-xs sm:text-sm">{exercise.progression}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Balance Tips - Horizontal scroll on mobile */}
      <div className="mb-6 sm:mb-8">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Quick Tips</h3>
        <div className="flex gap-3 sm:gap-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3">
          {balanceTips.map((tip, index) => (
            <div key={index} className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm flex-shrink-0 w-[260px] sm:w-auto">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                <tip.icon size={20} className="text-teal-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">{tip.title}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-center text-white">
        <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4">Want a Personalized Assessment?</h2>
        <p className="text-sm sm:text-lg opacity-90 mb-4 sm:mb-6 max-w-2xl mx-auto">
          Our posture analysis can identify muscle weaknesses affecting your balance.
        </p>
        <Link href="/analyze">
          <AccessibleButton variant="secondary" size="large" icon={<ArrowRight size={20} />}>
            Try Posture Analysis
          </AccessibleButton>
        </Link>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
        <p className="text-xs sm:text-sm text-gray-600 text-center">
          <strong>Important:</strong> Always have stable support nearby when practicing balance exercises.
          Consult a healthcare provider if you have a history of falls or dizziness.
        </p>
      </div>
    </div>
  )
}
