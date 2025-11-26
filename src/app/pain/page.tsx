'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, AlertCircle, Lightbulb, Dumbbell, Activity, ChevronDown } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'

type BodyArea = 'neck' | 'shoulders' | 'upper-back' | 'lower-back' | 'hips' | 'knees' | 'ankles' | null

interface PainInfo {
  title: string
  description: string
  commonCauses: string[]
  musclesInvolved: string[]
  exercises: {
    name: string
    description: string
    duration: string
  }[]
  tips: string[]
}

const painData: Record<Exclude<BodyArea, null>, PainInfo> = {
  'neck': {
    title: 'Neck Pain',
    description: 'Neck pain is often related to posture, especially from looking down at screens or holding tension in the shoulders.',
    commonCauses: [
      'Forward head posture from screen use',
      'Sleeping in awkward positions',
      'Stress and tension holding',
      'Weak deep neck muscles',
    ],
    musclesInvolved: ['Sternocleidomastoid', 'Upper trapezius', 'Levator scapulae', 'Deep neck flexors'],
    exercises: [
      {
        name: 'Chin Tucks',
        description: 'Gently draw your chin back, creating a "double chin." Hold for 5 seconds. This strengthens deep neck muscles.',
        duration: '10 repetitions, 3 times daily'
      },
      {
        name: 'Neck Side Stretch',
        description: 'Tilt your ear toward your shoulder until you feel a gentle stretch. Hold and breathe deeply.',
        duration: '30 seconds each side'
      },
      {
        name: 'Shoulder Rolls',
        description: 'Roll shoulders up, back, and down in smooth circles. This releases tension in the upper trapezius.',
        duration: '10 rolls forward, 10 backward'
      }
    ],
    tips: [
      'Position your screen at eye level',
      'Take breaks every 30 minutes to move your neck',
      'Use a supportive pillow that keeps your spine aligned',
      'Avoid holding your phone between ear and shoulder'
    ]
  },
  'shoulders': {
    title: 'Shoulder Pain',
    description: 'Shoulder discomfort often stems from rounded posture, repetitive movements, or muscle imbalances between chest and back.',
    commonCauses: [
      'Rounded shoulders from sitting',
      'Weak rotator cuff muscles',
      'Tight chest muscles',
      'Repetitive overhead movements',
    ],
    musclesInvolved: ['Rotator cuff muscles', 'Deltoids', 'Rhomboids', 'Pectoralis major and minor'],
    exercises: [
      {
        name: 'Wall Angels',
        description: 'Stand with back against wall. Raise arms like making a snow angel while keeping contact with wall.',
        duration: '10 repetitions, hold top for 3 seconds'
      },
      {
        name: 'Doorway Stretch',
        description: 'Place forearm on doorframe with elbow at 90°. Step through gently to stretch chest.',
        duration: '30 seconds each side'
      },
      {
        name: 'External Rotation',
        description: 'With elbow at side and bent 90°, rotate forearm outward. Use light resistance if available.',
        duration: '15 repetitions each arm'
      }
    ],
    tips: [
      'Avoid carrying heavy bags on one shoulder',
      'Strengthen your upper back to counteract chest tightness',
      'Keep shoulders relaxed and away from ears',
      'Sleep on your back or non-painful side with pillow support'
    ]
  },
  'upper-back': {
    title: 'Upper Back Pain',
    description: 'Upper back pain between the shoulder blades is very common and usually relates to posture and weak back muscles.',
    commonCauses: [
      'Prolonged sitting with poor posture',
      'Weak rhomboids and middle trapezius',
      'Tight chest muscles pulling shoulders forward',
      'Stress-related muscle tension',
    ],
    musclesInvolved: ['Rhomboids', 'Middle trapezius', 'Erector spinae', 'Latissimus dorsi'],
    exercises: [
      {
        name: 'Scapular Squeezes',
        description: 'Squeeze shoulder blades together as if holding a pencil between them. Hold 5 seconds.',
        duration: '15 repetitions, 3 sets'
      },
      {
        name: 'Cat-Cow Stretch',
        description: 'On hands and knees, alternate between arching back up (cat) and dropping belly down (cow).',
        duration: '10 cycles, moving slowly'
      },
      {
        name: 'Thoracic Extension',
        description: 'Sit in chair, place hands behind head, and gently arch upper back over chair back.',
        duration: '10 repetitions'
      }
    ],
    tips: [
      'Set reminders to check your posture throughout the day',
      'Use a lumbar support to help maintain spinal curves',
      'Strengthen your back muscles with rowing exercises',
      'Take standing breaks every hour'
    ]
  },
  'lower-back': {
    title: 'Lower Back Pain',
    description: 'Lower back pain is extremely common and often relates to core weakness, tight hip flexors, or prolonged sitting.',
    commonCauses: [
      'Weak core muscles',
      'Tight hip flexors from sitting',
      'Poor lifting mechanics',
      'Sedentary lifestyle',
    ],
    musclesInvolved: ['Erector spinae', 'Quadratus lumborum', 'Multifidus', 'Transverse abdominis'],
    exercises: [
      {
        name: 'Pelvic Tilts',
        description: 'Lie on back with knees bent. Flatten lower back against floor by tightening abs. Hold 5 seconds.',
        duration: '15 repetitions'
      },
      {
        name: 'Bird Dog',
        description: 'On hands and knees, extend opposite arm and leg while keeping back flat. Alternate sides.',
        duration: '10 each side'
      },
      {
        name: 'Hip Flexor Stretch',
        description: 'Kneel on one knee, other foot forward. Tuck pelvis under and lean forward slightly.',
        duration: '30 seconds each side'
      }
    ],
    tips: [
      'Bend your knees when lifting, not your back',
      'Avoid sitting for more than 30 minutes at a time',
      'Sleep with a pillow under knees (back) or between knees (side)',
      'Strengthen your core gradually and consistently'
    ]
  },
  'hips': {
    title: 'Hip Pain',
    description: 'Hip discomfort can come from tight muscles, weak glutes, or imbalances that affect how you walk and stand.',
    commonCauses: [
      'Tight hip flexors from prolonged sitting',
      'Weak gluteal muscles',
      'Leg length differences',
      'Poor walking patterns',
    ],
    musclesInvolved: ['Hip flexors (iliopsoas)', 'Gluteus maximus, medius, minimus', 'Piriformis', 'IT band'],
    exercises: [
      {
        name: 'Clamshells',
        description: 'Lie on side with knees bent. Keep feet together and lift top knee like opening a clamshell.',
        duration: '15 repetitions each side'
      },
      {
        name: 'Figure-4 Stretch',
        description: 'Lie on back, cross ankle over opposite knee, and pull thigh toward chest.',
        duration: '30 seconds each side'
      },
      {
        name: 'Standing Hip Circles',
        description: 'Stand on one leg (hold wall for support), make circles with other leg.',
        duration: '10 circles each direction, each leg'
      }
    ],
    tips: [
      'Avoid sitting with legs crossed for long periods',
      'Stand up and walk regularly throughout the day',
      'Use a standing desk or alternate between sitting and standing',
      'Strengthen glutes to support hip function'
    ]
  },
  'knees': {
    title: 'Knee Pain',
    description: 'Knee pain often relates to weakness in surrounding muscles, particularly the quadriceps and hip stabilizers.',
    commonCauses: [
      'Weak quadriceps muscles',
      'Tight IT band or hamstrings',
      'Poor hip stability affecting knee alignment',
      'Improper footwear',
    ],
    musclesInvolved: ['Quadriceps', 'Hamstrings', 'Gluteus medius', 'Calf muscles'],
    exercises: [
      {
        name: 'Straight Leg Raises',
        description: 'Lie on back, one knee bent. Lift straight leg to height of bent knee, hold 3 seconds.',
        duration: '15 repetitions each leg'
      },
      {
        name: 'Wall Sits',
        description: 'Stand against wall, slide down until thighs are parallel to floor (or as low as comfortable).',
        duration: 'Hold 20-30 seconds, repeat 3 times'
      },
      {
        name: 'Hamstring Stretch',
        description: 'Sit on floor with one leg extended. Reach toward toes while keeping back straight.',
        duration: '30 seconds each side'
      }
    ],
    tips: [
      'Avoid deep squats or lunges if they cause pain',
      'Use supportive shoes with good cushioning',
      'Strengthen muscles around the knee, not just stretch',
      'Use handrails on stairs to reduce knee stress'
    ]
  },
  'ankles': {
    title: 'Ankle Pain & Instability',
    description: 'Ankle issues often relate to weakness, past injuries, or reduced flexibility that affects balance and walking.',
    commonCauses: [
      'Previous ankle sprains',
      'Weak ankle stabilizers',
      'Reduced flexibility',
      'Unsupportive footwear',
    ],
    musclesInvolved: ['Peroneals', 'Tibialis anterior and posterior', 'Calf muscles', 'Intrinsic foot muscles'],
    exercises: [
      {
        name: 'Ankle Circles',
        description: 'Sit with leg extended. Rotate ankle slowly in circles, making them as large as comfortable.',
        duration: '15 circles each direction, each ankle'
      },
      {
        name: 'Calf Raises',
        description: 'Stand holding wall or chair. Rise onto toes, then lower slowly. Progress to single leg.',
        duration: '15 repetitions, 2-3 sets'
      },
      {
        name: 'Balance Practice',
        description: 'Stand on one foot near a wall for support. Progress to closing eyes or unstable surface.',
        duration: '30 seconds each foot'
      }
    ],
    tips: [
      'Wear supportive shoes, especially on uneven surfaces',
      'Practice balance exercises daily',
      'Be mindful on uneven ground and stairs',
      'Consider ankle support if you have chronic instability'
    ]
  }
}

const bodyAreas: { id: Exclude<BodyArea, null>; label: string; emoji: string }[] = [
  { id: 'neck', label: 'Neck', emoji: '🔴' },
  { id: 'shoulders', label: 'Shoulders', emoji: '🔴' },
  { id: 'upper-back', label: 'Upper Back', emoji: '🔴' },
  { id: 'lower-back', label: 'Lower Back', emoji: '🔴' },
  { id: 'hips', label: 'Hips', emoji: '🔴' },
  { id: 'knees', label: 'Knees', emoji: '🔴' },
  { id: 'ankles', label: 'Ankles', emoji: '🔴' },
]

export default function PainPage() {
  const [selectedArea, setSelectedArea] = useState<BodyArea>(null)
  const [expandedSection, setExpandedSection] = useState<string | null>('exercises')

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-8">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-teal-600 mb-3 sm:mb-4 text-sm sm:text-base">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Which Part of Your Body Is Hurting?
        </h1>
        <p className="text-base sm:text-xl text-gray-600">
          Select an area to learn what might be causing your discomfort.
        </p>
      </div>

      {/* Mobile-First Body Area Selection - Button Grid */}
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 text-center">
          Tap where you feel pain
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {bodyAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => {
                setSelectedArea(area.id)
                setExpandedSection('exercises')
              }}
              className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl text-left transition-all active:scale-95 ${
                selectedArea === area.id
                  ? 'bg-rose-500 text-white shadow-lg'
                  : 'bg-gray-50 text-gray-700 hover:bg-rose-50 hover:text-rose-700 border border-gray-200'
              }`}
            >
              <span className="text-xl sm:text-2xl block mb-1">{area.emoji}</span>
              <span className="font-medium text-sm sm:text-base">{area.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pain Information Panel */}
      {selectedArea ? (
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden">
          {/* Title Section */}
          <div className="p-4 sm:p-6 border-b border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              {painData[selectedArea].title}
            </h2>
            <p className="text-sm sm:text-lg text-gray-600">
              {painData[selectedArea].description}
            </p>
          </div>

          {/* Collapsible Sections for Mobile */}
          <div className="divide-y divide-gray-100">
            {/* Common Causes - Collapsible */}
            <div>
              <button
                onClick={() => toggleSection('causes')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <AlertCircle size={20} className="text-rose-600 flex-shrink-0" />
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">Common Causes</span>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform ${expandedSection === 'causes' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedSection === 'causes' && (
                <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                  <div className="bg-rose-50 rounded-xl p-4">
                    <ul className="space-y-2">
                      {painData[selectedArea].commonCauses.map((cause, i) => (
                        <li key={i} className="text-rose-800 flex items-start gap-2 text-sm sm:text-base">
                          <span className="text-rose-400 mt-0.5">•</span>
                          {cause}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Exercises - Collapsible (Default Open) */}
            <div>
              <button
                onClick={() => toggleSection('exercises')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <Dumbbell size={20} className="text-teal-600 flex-shrink-0" />
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">Helpful Exercises</span>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform ${expandedSection === 'exercises' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedSection === 'exercises' && (
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-3 sm:space-y-4">
                  {painData[selectedArea].exercises.map((exercise, i) => (
                    <div key={i} className="bg-teal-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{exercise.name}</h4>
                      <p className="text-gray-600 mt-1 text-sm">{exercise.description}</p>
                      <p className="text-teal-600 mt-2 text-xs sm:text-sm font-medium">{exercise.duration}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Daily Tips - Collapsible */}
            <div>
              <button
                onClick={() => toggleSection('tips')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <Lightbulb size={20} className="text-amber-600 flex-shrink-0" />
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">Daily Tips</span>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform ${expandedSection === 'tips' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedSection === 'tips' && (
                <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                  <div className="bg-amber-50 rounded-xl p-4">
                    <ul className="space-y-2">
                      {painData[selectedArea].tips.map((tip, i) => (
                        <li key={i} className="text-amber-800 flex items-start gap-2 text-sm sm:text-base">
                          <span className="text-amber-400 mt-0.5">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Muscles - Collapsible */}
            <div>
              <button
                onClick={() => toggleSection('muscles')}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <Activity size={20} className="text-purple-600 flex-shrink-0" />
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">Muscles Involved</span>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform ${expandedSection === 'muscles' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedSection === 'muscles' && (
                <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                  <div className="flex flex-wrap gap-2">
                    {painData[selectedArea].musclesInvolved.map((muscle, i) => (
                      <span key={i} className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs sm:text-sm">
                        {muscle}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="p-4 sm:p-6 bg-gray-50">
            <Link href="/analyze">
              <AccessibleButton variant="primary" size="large" fullWidth icon={<ArrowRight size={20} />}>
                Analyze Your Posture
              </AccessibleButton>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-8 sm:p-12 text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
            Select a Body Area
          </h3>
          <p className="text-sm sm:text-base text-gray-500 max-w-sm mx-auto">
            Tap on any area above to learn about common causes of pain and exercises that can help.
          </p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
        <p className="text-xs sm:text-sm text-gray-600 text-center">
          <strong>Important:</strong> This information is for educational purposes only. If you have severe, persistent, or worsening pain, please consult a healthcare provider.
        </p>
      </div>
    </div>
  )
}
