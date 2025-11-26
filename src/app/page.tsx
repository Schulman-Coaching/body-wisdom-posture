'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Activity, Scale, ArrowRight, Heart } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'
import { getVoiceGuidance, VoiceGuidance } from '@/lib/speech'

export default function HomePage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const voice = getVoiceGuidance()
      voice.speak('Welcome to Body Wisdom. How can we help you today?')
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 sm:py-8">
      {/* Hero Section - Compact on mobile */}
      <section className="text-center py-6 sm:py-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
          Your Body Is Your
          <span className="text-teal-600 block mt-1 sm:mt-2">Greatest Teacher</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-12 leading-relaxed px-2">
          Let us help you understand what your body is telling you.
        </p>
      </section>

      {/* Main Question */}
      <section className="py-4 sm:py-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 text-center mb-6 sm:mb-12 px-2">
          How Can We Help You Today?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 max-w-4xl mx-auto">
          {/* Pain Pathway */}
          <Link href="/pain" className="group active:scale-[0.98] transition-transform">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8 h-full border-2 border-transparent hover:border-rose-300 active:border-rose-400 transition-all hover:shadow-xl">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <Activity size={32} className="text-rose-600 sm:hidden" />
                <Activity size={40} className="text-rose-600 hidden sm:block" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-3 sm:mb-4">
                Which Part of Your Body Is Hurting?
              </h3>
              <p className="text-base sm:text-lg text-gray-600 text-center mb-4 sm:mb-6">
                Explore common areas of discomfort and learn what your pain might be telling you.
              </p>
              <div className="flex justify-center">
                <span className="inline-flex items-center gap-2 text-rose-600 font-semibold text-base sm:text-lg group-hover:gap-3 transition-all">
                  Explore Pain Areas <ArrowRight size={20} />
                </span>
              </div>
            </div>
          </Link>

          {/* Balance Pathway */}
          <Link href="/balance" className="group active:scale-[0.98] transition-transform">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8 h-full border-2 border-transparent hover:border-teal-300 active:border-teal-400 transition-all hover:shadow-xl">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <Scale size={32} className="text-teal-600 sm:hidden" />
                <Scale size={40} className="text-teal-600 hidden sm:block" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-3 sm:mb-4">
                Having Difficulty Balancing?
              </h3>
              <p className="text-base sm:text-lg text-gray-600 text-center mb-4 sm:mb-6">
                Discover exercises to improve your stability and move with more confidence.
              </p>
              <div className="flex justify-center">
                <span className="inline-flex items-center gap-2 text-teal-600 font-semibold text-base sm:text-lg group-hover:gap-3 transition-all">
                  Improve Balance <ArrowRight size={20} />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Philosophy Section - More compact on mobile */}
      <section className="py-8 sm:py-16 mt-4 sm:mt-8">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <Heart size={24} className="text-teal-600 sm:hidden" />
            <Heart size={28} className="text-teal-600 hidden sm:block" />
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              The Body Wisdom Philosophy
            </h2>
          </div>
          <p className="text-base sm:text-xl text-gray-600 text-center max-w-3xl mx-auto leading-relaxed">
            Your body communicates with you every day. Pain and balance challenges are not just problems to fix—they&apos;re messages to understand.
          </p>
        </div>
      </section>

      {/* Quick Access - Stack on mobile */}
      <section className="py-6 sm:py-8">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-700 text-center mb-4 sm:mb-6">
          Or explore our other tools:
        </h3>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4 sm:px-0">
          <Link href="/analyze" className="w-full sm:w-auto">
            <AccessibleButton variant="outline" size="large" fullWidth>
              Posture Analysis
            </AccessibleButton>
          </Link>
          <Link href="/learn" className="w-full sm:w-auto">
            <AccessibleButton variant="outline" size="large" fullWidth>
              Learn More
            </AccessibleButton>
          </Link>
        </div>
      </section>
    </div>
  )
}
