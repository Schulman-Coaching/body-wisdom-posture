'use client'

import { useState } from 'react'
import { BookOpen, Play, ChevronRight, Search, Filter } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'

interface Exercise {
  id: string
  name: string
  description: string
  muscleGroups: string[]
  difficulty: string
  duration: string
  category: string
  instructions: string[]
  tips: string[]
}

interface Article {
  id: string
  title: string
  summary: string
  category: string
  readingTime: number
  content: string
}

// Sample exercises data
const exercises: Exercise[] = [
  {
    id: 'chin_tucks',
    name: 'Chin Tucks',
    description: 'A gentle exercise to strengthen the deep neck flexors and correct forward head posture.',
    muscleGroups: ['Deep Neck Flexors', 'Upper Trapezius'],
    difficulty: 'Beginner',
    duration: '1-2 minutes',
    category: 'strengthening',
    instructions: [
      'Sit or stand with good posture, shoulders relaxed.',
      'Keeping your eyes level, gently draw your chin straight back as if making a "double chin."',
      'Hold for 5-10 seconds, feeling a gentle stretch at the base of your skull.',
      'Release and repeat 10 times.',
      'Do this exercise 2-3 times throughout the day.',
    ],
    tips: [
      'Keep the movement small and controlled.',
      'Do not tilt your head up or down.',
      'If you feel pain, reduce the intensity.',
    ],
  },
  {
    id: 'wall_angels',
    name: 'Wall Angels',
    description: 'Improve shoulder mobility and strengthen upper back muscles to correct rounded shoulders.',
    muscleGroups: ['Rhomboids', 'Lower Trapezius', 'Rotator Cuff'],
    difficulty: 'Beginner',
    duration: '2-3 minutes',
    category: 'mobility',
    instructions: [
      'Stand with your back flat against a wall, feet about 6 inches away.',
      'Press your lower back, upper back, and head against the wall.',
      'Raise your arms to shoulder height, bent at 90 degrees like a goalpost.',
      'Slowly slide your arms up the wall, keeping contact, then back down.',
      'Repeat 10-15 times.',
    ],
    tips: [
      'If your lower back arches, bend your knees slightly.',
      'Keep your core engaged throughout.',
      'Move slowly and with control.',
    ],
  },
  {
    id: 'hip_hike',
    name: 'Hip Hike',
    description: 'Strengthen the gluteus medius to help stabilize your pelvis and correct hip imbalances.',
    muscleGroups: ['Gluteus Medius', 'Quadratus Lumborum'],
    difficulty: 'Beginner',
    duration: '2-3 minutes',
    category: 'strengthening',
    instructions: [
      'Stand on a step or sturdy platform with one foot hanging off the edge.',
      'Keep both legs straight.',
      'Let the hanging hip drop down, then lift it up by hiking the hip.',
      'Hold at the top for 2 seconds.',
      'Repeat 15 times on each side.',
    ],
    tips: [
      'Hold onto something for balance if needed.',
      'Keep your standing leg straight but not locked.',
      'Focus on using your hip muscles, not your back.',
    ],
  },
  {
    id: 'clamshells',
    name: 'Clamshell Exercise',
    description: 'A classic hip-strengthening exercise that targets the gluteus medius without stressing the back.',
    muscleGroups: ['Gluteus Medius', 'Hip External Rotators'],
    difficulty: 'Beginner',
    duration: '3-4 minutes',
    category: 'strengthening',
    instructions: [
      'Lie on your side with knees bent at 45 degrees, feet together.',
      'Keep your hips stacked and core engaged.',
      'Keeping your feet together, lift your top knee as high as you can.',
      'Hold for 2 seconds, then slowly lower.',
      'Repeat 15-20 times on each side.',
    ],
    tips: [
      'Don\'t let your hips roll backward.',
      'Keep the movement controlled—no swinging.',
      'Add a resistance band for more challenge.',
    ],
  },
  {
    id: 'chest_opener',
    name: 'Doorway Chest Stretch',
    description: 'Open up tight chest muscles that contribute to rounded shoulders and forward head posture.',
    muscleGroups: ['Pectoralis Major', 'Pectoralis Minor', 'Anterior Deltoid'],
    difficulty: 'Beginner',
    duration: '1-2 minutes',
    category: 'stretching',
    instructions: [
      'Stand in a doorway with your arm bent at 90 degrees against the frame.',
      'Step forward with one foot until you feel a stretch across your chest.',
      'Hold for 30 seconds.',
      'Repeat on the other side.',
      'Do 2-3 times on each side.',
    ],
    tips: [
      'Keep your back straight—don\'t arch your lower back.',
      'Try different arm heights to stretch different fibers.',
      'Breathe deeply into the stretch.',
    ],
  },
]

// Sample articles data
const articles: Article[] = [
  {
    id: 'body-wisdom-intro',
    title: 'Your Body Speaks: Learning to Listen',
    summary: 'An introduction to the concept of body wisdom and why your posture tells a story about your health.',
    category: 'body-awareness',
    readingTime: 5,
    content: 'Your body is constantly communicating with you...',
  },
  {
    id: 'forward-head-posture',
    title: 'Understanding Forward Head Posture',
    summary: 'Why your head might be drifting forward and what this means for your neck and shoulders.',
    category: 'posture-basics',
    readingTime: 7,
    content: 'Forward head posture is one of the most common postural issues...',
  },
  {
    id: 'glutes-importance',
    title: 'The Mighty Glutes: Your Body\'s Foundation',
    summary: 'Learn why your gluteal muscles are crucial for posture, balance, and everyday movement.',
    category: 'muscle-education',
    readingTime: 6,
    content: 'The gluteal muscles are some of the largest and most powerful in your body...',
  },
  {
    id: 'sitting-posture',
    title: 'The Art of Sitting Well',
    summary: 'Practical tips for maintaining good posture while sitting, especially for those who work at desks.',
    category: 'posture-basics',
    readingTime: 8,
    content: 'We spend a significant portion of our lives sitting...',
  },
]

type TabType = 'exercises' | 'articles'
type CategoryFilter = 'all' | 'strengthening' | 'stretching' | 'mobility' | 'body-awareness' | 'posture-basics' | 'muscle-education'

export default function LearnPage() {
  const [activeTab, setActiveTab] = useState<TabType>('exercises')
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredExercises = exercises.filter((ex) => {
    const matchesCategory = categoryFilter === 'all' || ex.category === categoryFilter
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.muscleGroups.some((m) => m.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = categoryFilter === 'all' || article.category === categoryFilter
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Learn & Improve
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Explore exercises and educational content to help you understand
          your body and improve your posture.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 rounded-xl p-1 flex gap-1">
          <button
            onClick={() => setActiveTab('exercises')}
            className={`
              px-6 py-3 rounded-lg text-lg font-medium transition-colors
              ${activeTab === 'exercises' ? 'bg-white text-teal-600 shadow' : 'text-gray-600 hover:text-gray-900'}
            `}
          >
            Exercises
          </button>
          <button
            onClick={() => setActiveTab('articles')}
            className={`
              px-6 py-3 rounded-lg text-lg font-medium transition-colors
              ${activeTab === 'articles' ? 'bg-white text-teal-600 shadow' : 'text-gray-600 hover:text-gray-900'}
            `}
          >
            Articles
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
          className="px-4 py-3 text-lg border border-gray-200 rounded-xl focus:outline-none focus:border-teal-500 bg-white"
        >
          <option value="all">All Categories</option>
          {activeTab === 'exercises' ? (
            <>
              <option value="strengthening">Strengthening</option>
              <option value="stretching">Stretching</option>
              <option value="mobility">Mobility</option>
            </>
          ) : (
            <>
              <option value="body-awareness">Body Awareness</option>
              <option value="posture-basics">Posture Basics</option>
              <option value="muscle-education">Muscle Education</option>
            </>
          )}
        </select>
      </div>

      {/* Content */}
      {activeTab === 'exercises' && !selectedExercise && (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredExercises.map((exercise) => (
            <div
              key={exercise.id}
              onClick={() => setSelectedExercise(exercise)}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{exercise.name}</h3>
                <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
                  {exercise.difficulty}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{exercise.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {exercise.muscleGroups.map((muscle, i) => (
                  <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm">
                    {muscle}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{exercise.duration}</span>
                <ChevronRight size={20} className="text-teal-600" />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'exercises' && selectedExercise && (
        <ExerciseDetail
          exercise={selectedExercise}
          onBack={() => setSelectedExercise(null)}
        />
      )}

      {activeTab === 'articles' && (
        <div className="space-y-6">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <BookOpen size={24} className="text-teal-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{article.title}</h3>
                  <p className="text-gray-600 mb-3">{article.summary}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="px-2 py-1 bg-gray-100 rounded">{article.category.replace('-', ' ')}</span>
                    <span>{article.readingTime} min read</span>
                  </div>
                </div>
                <ChevronRight size={24} className="text-gray-300 flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ExerciseDetail({ exercise, onBack }: { exercise: Exercise; onBack: () => void }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-6 text-lg"
      >
        <ChevronRight size={20} className="rotate-180" />
        Back to exercises
      </button>

      <div className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-3xl font-bold text-gray-900">{exercise.name}</h2>
          <span className="px-4 py-2 bg-teal-100 text-teal-700 rounded-full font-medium">
            {exercise.difficulty}
          </span>
        </div>
        <p className="text-xl text-gray-600">{exercise.description}</p>
      </div>

      {/* Muscle Groups */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Muscles Targeted</h3>
        <div className="flex flex-wrap gap-2">
          {exercise.muscleGroups.map((muscle, i) => (
            <span key={i} className="px-4 py-2 bg-amber-100 text-amber-800 rounded-xl font-medium">
              {muscle}
            </span>
          ))}
        </div>
      </div>

      {/* Video placeholder */}
      <div className="bg-gray-100 rounded-2xl aspect-video flex items-center justify-center mb-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play size={32} className="text-white ml-1" />
          </div>
          <p className="text-lg text-gray-500">Video demonstration</p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">How to Do This Exercise</h3>
        <ol className="space-y-4">
          {exercise.instructions.map((instruction, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold">
                {i + 1}
              </span>
              <p className="text-lg text-gray-700 pt-1">{instruction}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Tips */}
      <div className="bg-amber-50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-amber-800 mb-4">Tips for Success</h3>
        <ul className="space-y-3">
          {exercise.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-amber-600 mt-1">•</span>
              <p className="text-lg text-amber-900">{tip}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Duration */}
      <div className="mt-8 text-center">
        <p className="text-lg text-gray-500">
          Recommended duration: <span className="font-semibold text-gray-700">{exercise.duration}</span>
        </p>
      </div>
    </div>
  )
}
