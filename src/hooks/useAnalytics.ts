'use client'

import { useSession } from 'next-auth/react'
import { useCallback, useEffect, useRef } from 'react'
import { v4 as uuidv4 } from 'uuid'

interface EventData {
  [key: string]: string | number | boolean | null | undefined
}

export function useAnalytics() {
  const { data: session } = useSession()
  const sessionId = useRef<string | undefined>(undefined)

  useEffect(() => {
    // Generate session ID on mount
    if (!sessionId.current) {
      sessionId.current = uuidv4()

      // Track session start
      trackEvent('session_start', 'Session Started', {})
    }
  }, [])

  const trackEvent = useCallback(async (
    eventType: string,
    eventName: string,
    eventData: EventData,
    page?: string
  ) => {
    try {
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          eventName,
          eventData,
          page: page || window.location.pathname,
          sessionId: sessionId.current,
        }),
      })
    } catch (error) {
      console.error('Failed to track event:', error)
    }
  }, [])

  const trackPageView = useCallback((pageName: string) => {
    trackEvent('page_view', `Viewed ${pageName}`, { pageName })
  }, [trackEvent])

  const trackAnalysisStarted = useCallback(() => {
    trackEvent('analysis_started', 'Posture Analysis Started', {})
  }, [trackEvent])

  const trackAnalysisCompleted = useCallback((score: number, issues: string[]) => {
    trackEvent('analysis_completed', 'Posture Analysis Completed', {
      score,
      issueCount: issues.length,
      issues: issues.join(','),
    })
  }, [trackEvent])

  const trackExerciseViewed = useCallback((exerciseId: string, exerciseName: string) => {
    trackEvent('exercise_viewed', 'Exercise Viewed', { exerciseId, exerciseName })
  }, [trackEvent])

  const trackArticleRead = useCallback((articleId: string, articleTitle: string) => {
    trackEvent('article_read', 'Article Read', { articleId, articleTitle })
  }, [trackEvent])

  const trackClassBooked = useCallback((classId: string, className: string) => {
    trackEvent('class_booked', 'Class Booked', { classId, className })
  }, [trackEvent])

  const trackButtonClick = useCallback((buttonName: string, context?: string) => {
    trackEvent('button_click', `Clicked ${buttonName}`, { buttonName, context })
  }, [trackEvent])

  return {
    trackEvent,
    trackPageView,
    trackAnalysisStarted,
    trackAnalysisCompleted,
    trackExerciseViewed,
    trackArticleRead,
    trackClassBooked,
    trackButtonClick,
    sessionId: sessionId.current,
    userId: session?.user?.id,
  }
}
