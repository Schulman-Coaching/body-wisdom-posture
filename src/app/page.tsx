'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Camera, BookOpen, Heart, Eye, Ear } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'
import { getVoiceGuidance, VoiceGuidance } from '@/lib/speech'

export default function HomePage() {
  useEffect(() => {
    // Welcome message with slight delay
    const timer = setTimeout(() => {
      const voice = getVoiceGuidance()
      voice.speak(VoiceGuidance.messages.welcome)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Your Body Is Your
          <span className="text-teal-600 block mt-2">Greatest Teacher</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          Learn to listen to what your posture is telling you.
          Discover the wisdom your body holds about your strength, balance, and wellbeing.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/analyze">
            <AccessibleButton
              variant="primary"
              size="xlarge"
              icon={<Camera size={28} />}
              voiceLabel="Start your posture analysis"
            >
              Analyze My Posture
            </AccessibleButton>
          </Link>
          <Link href="/learn">
            <AccessibleButton
              variant="outline"
              size="xlarge"
              icon={<BookOpen size={28} />}
              voiceLabel="Learn about body wisdom"
            >
              Learn More
            </AccessibleButton>
          </Link>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-12 bg-white rounded-3xl shadow-sm px-8 my-12">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
          The Body Wisdom Philosophy
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye size={32} className="text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">See</h3>
            <p className="text-lg text-gray-600">
              Your posture reflects your body&apos;s story. We help you see patterns you might have missed.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Ear size={32} className="text-amber-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Listen</h3>
            <p className="text-lg text-gray-600">
              Your body whispers before it shouts. Learn to hear what your muscles and alignment are telling you.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={32} className="text-rose-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Respond</h3>
            <p className="text-lg text-gray-600">
              With awareness comes the power to change. Simple exercises can make a profound difference.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
          How It Works
        </h2>
        <div className="space-y-8">
          <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm">
            <div className="flex-shrink-0 w-14 h-14 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Take or Upload a Photo
              </h3>
              <p className="text-lg text-gray-600">
                Stand naturally and capture a front, side, or back view. You can use your camera or upload an existing photo.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm">
            <div className="flex-shrink-0 w-14 h-14 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                See Your Posture Analysis
              </h3>
              <p className="text-lg text-gray-600">
                Our technology identifies your posture patterns and shows you which muscles might need attention.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm">
            <div className="flex-shrink-0 w-14 h-14 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Get Personalized Guidance
              </h3>
              <p className="text-lg text-gray-600">
                Receive tailored exercises and educational content to help strengthen weak areas and improve your alignment.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm">
            <div className="flex-shrink-0 w-14 h-14 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              4
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Track Your Progress
              </h3>
              <p className="text-lg text-gray-600">
                Over time, see how your body responds to your new awareness. Your history shows your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 text-center">
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-3xl p-10 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Listen to Your Body?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Your first posture analysis takes just a few minutes.
            Start your journey to better body awareness today.
          </p>
          <Link href="/analyze">
            <AccessibleButton
              variant="secondary"
              size="xlarge"
              icon={<Camera size={28} />}
            >
              Start My Analysis
            </AccessibleButton>
          </Link>
        </div>
      </section>

      {/* Quick Stats / Trust */}
      <section className="py-12">
        <div className="grid grid-cols-3 gap-6 text-center">
          <div className="p-6">
            <p className="text-4xl font-bold text-teal-600">Simple</p>
            <p className="text-lg text-gray-600 mt-2">Easy to use</p>
          </div>
          <div className="p-6">
            <p className="text-4xl font-bold text-teal-600">Private</p>
            <p className="text-lg text-gray-600 mt-2">Your data stays yours</p>
          </div>
          <div className="p-6">
            <p className="text-4xl font-bold text-teal-600">Helpful</p>
            <p className="text-lg text-gray-600 mt-2">Real insights</p>
          </div>
        </div>
      </section>
    </div>
  )
}
