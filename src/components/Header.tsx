'use client'

import Link from 'next/link'
import { Menu, X, User, Home, Camera, BookOpen, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import VoiceToggle from './VoiceToggle'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/analyze', icon: Camera, label: 'Analyze Posture' },
    { href: '/learn', icon: BookOpen, label: 'Learn' },
    { href: '/progress', icon: TrendingUp, label: 'My Progress' },
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center">
              <span className="text-white text-2xl font-bold">BW</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">Body Wisdom</h1>
              <p className="text-sm text-gray-500">Listen to Your Body</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-4 py-3 text-lg text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
              >
                <item.icon size={22} />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <VoiceToggle />

            <Link
              href="/profile"
              className="p-3 text-gray-600 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
              aria-label="Profile"
            >
              <User size={28} />
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-3 text-gray-600 hover:bg-gray-100 rounded-xl"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-100">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-4 text-xl text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
              >
                <item.icon size={28} />
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
