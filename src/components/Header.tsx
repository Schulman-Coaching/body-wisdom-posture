'use client'

import Link from 'next/link'
import { Menu, X, User, Home, Camera, BookOpen, TrendingUp, Activity, Scale, Dumbbell, Settings } from 'lucide-react'
import { useState } from 'react'
import VoiceToggle from './VoiceToggle'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/pain', icon: Activity, label: 'Pain Help' },
    { href: '/balance', icon: Scale, label: 'Balance' },
    { href: '/training', icon: Dumbbell, label: 'Training' },
    { href: '/analyze', icon: Camera, label: 'Analyze' },
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-12 sm:h-12 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg sm:rounded-xl flex items-center justify-center">
              <span className="text-white text-lg sm:text-2xl font-bold">BW</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">Body Wisdom</h1>
              <p className="text-xs sm:text-sm text-gray-500">Listen to Your Body</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-3 py-2 text-base text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
              >
                <item.icon size={20} />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-1 sm:gap-3">
            <VoiceToggle />

            <Link
              href="/profile"
              className="p-2 sm:p-3 text-gray-600 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
              aria-label="Profile"
            >
              <User size={22} className="sm:hidden" />
              <User size={28} className="hidden sm:block" />
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 sm:p-3 text-gray-600 hover:bg-gray-100 rounded-xl active:bg-gray-200"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="lg:hidden py-3 border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-3 text-lg text-gray-700 hover:text-teal-600 hover:bg-teal-50 active:bg-teal-100 rounded-xl transition-colors"
              >
                <item.icon size={24} />
                {item.label}
              </Link>
            ))}
            <Link
              href="/learn"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-3 text-lg text-gray-700 hover:text-teal-600 hover:bg-teal-50 active:bg-teal-100 rounded-xl transition-colors"
            >
              <BookOpen size={24} />
              Learn
            </Link>
            <Link
              href="/progress"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-3 text-lg text-gray-700 hover:text-teal-600 hover:bg-teal-50 active:bg-teal-100 rounded-xl transition-colors"
            >
              <TrendingUp size={24} />
              My Progress
            </Link>
            <Link
              href="/my-training"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-3 text-lg text-gray-700 hover:text-teal-600 hover:bg-teal-50 active:bg-teal-100 rounded-xl transition-colors"
            >
              <Dumbbell size={24} />
              My Training
            </Link>
            <div className="border-t border-gray-100 mt-2 pt-2">
              <Link
                href="/settings"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-3 text-lg text-gray-700 hover:text-teal-600 hover:bg-teal-50 active:bg-teal-100 rounded-xl transition-colors"
              >
                <Settings size={24} />
                Settings
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
