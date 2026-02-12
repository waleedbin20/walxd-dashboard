'use client'

import React, { useState, useEffect } from 'react'

export function DashboardHeader(): JSX.Element {
  const [currentTime, setCurrentTime] = useState<Date | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  // Initialize time on client side only to avoid hydration mismatch
  useEffect(() => {
    setCurrentTime(new Date())
    
    // Check system preference for dark mode
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setIsDarkMode(prefersDark)
    if (prefersDark) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  // Update time every second
  useEffect(() => {
    if (!currentTime) return
    
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [currentTime])

  const toggleTheme = (): void => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
  }

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    })
  }

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const getTimezone = (date: Date): string => {
    return date.toLocaleTimeString('en-US', { timeZoneName: 'short' }).split(' ')[2] || 'Local'
  }

  // Prevent hydration mismatch by not rendering time until mounted
  if (!currentTime) {
    return (
      <header className="w-full bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                W
              </div>
              <h1 className="text-xl font-bold text-white">Walxd Dashboard</h1>
            </div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="w-full bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              W
            </div>
            <h1 className="text-xl font-bold text-white hidden sm:block">Walxd Dashboard</h1>
            <h1 className="text-lg font-bold text-white sm:hidden">Walxd</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {/* Date/Time Display */}
            <div className="flex flex-col items-end">
              <span className="text-lg font-semibold text-white tabular-nums">
                {formatTime(currentTime)}
              </span>
              <span className="text-xs text-white/70">
                {formatDate(currentTime)} • {getTimezone(currentTime)}
              </span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200 border border-white/20"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Light mode' : 'Dark mode'}
            >
              {isDarkMode ? (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* User Avatar */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200 border border-white/20"
                aria-label="User menu"
                aria-expanded={isUserMenuOpen}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-semibold text-sm">
                  U
                </div>
                <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* User Menu Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl overflow-hidden">
                  <div className="p-3 border-b border-white/10">
                    <p className="text-sm font-medium text-white">User</p>
                    <p className="text-xs text-white/60">user@walxd.com</p>
                  </div>
                  <div className="py-1">
                    <button className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 transition-colors">
                      Profile
                    </button>
                    <button className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 transition-colors">
                      Settings
                    </button>
                    <button className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 transition-colors">
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200 border border-white/20"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-4">
              {/* Mobile Date/Time */}
              <div className="flex flex-col px-2">
                <span className="text-lg font-semibold text-white tabular-nums">
                  {formatTime(currentTime)}
                </span>
                <span className="text-sm text-white/70">
                  {formatDate(currentTime)} • {getTimezone(currentTime)}
                </span>
              </div>

              {/* Mobile Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200"
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
                <span className="text-white">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>

              {/* Mobile User Menu */}
              <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-semibold text-sm">
                  U
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">User</span>
                  <span className="text-xs text-white/60">user@walxd.com</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
