'use client'

import { useEffect, useRef, useState } from 'react'
import { AnalysisResult, MuscleWeakness, PostureIssue, PoseLandmark } from '@/lib/postureAnalysis'
import { drawPoseLandmarks } from '@/lib/poseDetector'

interface PostureVisualizationProps {
  imageData: string
  analysisResult: AnalysisResult
  landmarks?: PoseLandmark[] | null
}

// Muscle highlight regions (approximate positions on body silhouette)
const muscleRegions: Record<string, { x: number; y: number; width: number; height: number; side: 'left' | 'right' | 'center' }> = {
  'Upper Trapezius': { x: 0.35, y: 0.15, width: 0.3, height: 0.08, side: 'center' },
  'Deep Neck Flexors': { x: 0.42, y: 0.08, width: 0.16, height: 0.06, side: 'center' },
  'Upper Back (Rhomboids)': { x: 0.38, y: 0.2, width: 0.24, height: 0.1, side: 'center' },
  'Gluteus Medius': { x: 0.3, y: 0.42, width: 0.15, height: 0.1, side: 'left' },
  'Hamstrings': { x: 0.35, y: 0.55, width: 0.12, height: 0.15, side: 'left' },
  'quadratus lumborum': { x: 0.38, y: 0.35, width: 0.1, height: 0.08, side: 'left' },
}

export default function PostureVisualization({
  imageData,
  analysisResult,
  landmarks,
}: PostureVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [showSkeleton, setShowSkeleton] = useState(true)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.onload = () => {
      // Set canvas size to match image
      canvas.width = img.width
      canvas.height = img.height

      // Draw the original image
      ctx.drawImage(img, 0, 0)

      // Draw pose landmarks if available and enabled
      if (landmarks && showSkeleton) {
        drawPoseLandmarks(ctx, landmarks, canvas.width, canvas.height, {
          pointColor: '#00D4AA',
          lineColor: 'rgba(0, 212, 170, 0.7)',
          pointRadius: Math.max(4, canvas.width / 150),
          lineWidth: Math.max(2, canvas.width / 300),
        })
      }

      // Draw muscle weakness overlays
      analysisResult.muscleWeaknesses.forEach((weakness) => {
        const region = muscleRegions[weakness.muscle]
        if (!region) return

        const x = canvas.width * region.x
        const y = canvas.height * region.y
        const width = canvas.width * region.width
        const height = canvas.height * region.height

        // Set color based on severity
        let color: string
        switch (weakness.severity) {
          case 'weak':
            color = 'rgba(239, 68, 68, 0.4)' // red
            break
          case 'moderate':
            color = 'rgba(251, 191, 36, 0.4)' // amber
            break
          default:
            color = 'rgba(34, 197, 94, 0.4)' // green
        }

        // Draw highlight
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.ellipse(x + width / 2, y + height / 2, width / 2, height / 2, 0, 0, 2 * Math.PI)
        ctx.fill()

        // Draw border
        ctx.strokeStyle = color.replace('0.4', '0.8')
        ctx.lineWidth = 3
        ctx.stroke()
      })
    }
    img.src = imageData
  }, [imageData, analysisResult, landmarks, showSkeleton])

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="w-full h-auto rounded-2xl"
      />

      {/* Skeleton Toggle */}
      {landmarks && (
        <div className="mt-3 flex justify-center">
          <button
            onClick={() => setShowSkeleton(!showSkeleton)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              showSkeleton
                ? 'bg-teal-100 text-teal-700'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {showSkeleton ? 'Hide' : 'Show'} Skeleton
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 justify-center">
        {landmarks && showSkeleton && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-teal-400" />
            <span className="text-sm text-gray-600">Detected pose</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-400" />
          <span className="text-sm text-gray-600">Needs attention</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-amber-400" />
          <span className="text-sm text-gray-600">Moderate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-400" />
          <span className="text-sm text-gray-600">Good</span>
        </div>
      </div>
    </div>
  )
}

// Separate component for the analysis results display
export function AnalysisResults({
  analysisResult,
}: {
  analysisResult: AnalysisResult
}) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-amber-600'
    return 'text-red-600'
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'significant':
        return 'bg-red-100 text-red-700'
      case 'moderate':
        return 'bg-amber-100 text-amber-700'
      default:
        return 'bg-blue-100 text-blue-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Your Posture Score
        </h3>
        <div className={`text-6xl font-bold ${getScoreColor(analysisResult.overallScore)}`}>
          {analysisResult.overallScore}
        </div>
        <p className="text-lg text-gray-500 mt-2">out of 100</p>
      </div>

      {/* Issues Found */}
      {analysisResult.issues.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            What Your Body Is Telling You
          </h3>
          <div className="space-y-4">
            {analysisResult.issues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        </div>
      )}

      {/* Muscle Weaknesses */}
      {analysisResult.muscleWeaknesses.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Muscles That May Need Attention
          </h3>
          <div className="space-y-3">
            {analysisResult.muscleWeaknesses.map((muscle, index) => (
              <MuscleCard key={index} muscle={muscle} />
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="bg-teal-50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-teal-800 mb-4">
          Recommendations
        </h3>
        <ul className="space-y-3">
          {analysisResult.recommendations.map((rec, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-teal-200 text-teal-800 rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </span>
              <span className="text-lg text-teal-900">{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function IssueCard({ issue }: { issue: PostureIssue }) {
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'significant':
        return 'bg-red-100 text-red-700'
      case 'moderate':
        return 'bg-amber-100 text-amber-700'
      default:
        return 'bg-blue-100 text-blue-700'
    }
  }

  return (
    <div className="border border-gray-200 rounded-xl p-4">
      <div className="flex items-start justify-between gap-4">
        <h4 className="text-lg font-semibold text-gray-900">{issue.name}</h4>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityBadge(issue.severity)}`}>
          {issue.severity}
        </span>
      </div>
      <p className="text-gray-600 mt-2">{issue.description}</p>
      <div className="mt-3">
        <p className="text-sm text-gray-500">Affected muscles:</p>
        <div className="flex flex-wrap gap-2 mt-1">
          {issue.affectedMuscles.map((muscle, i) => (
            <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-sm">
              {muscle}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function MuscleCard({ muscle }: { muscle: MuscleWeakness }) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'weak':
        return 'border-l-red-500 bg-red-50'
      case 'moderate':
        return 'border-l-amber-500 bg-amber-50'
      default:
        return 'border-l-green-500 bg-green-50'
    }
  }

  return (
    <div className={`border-l-4 rounded-r-xl p-4 ${getSeverityColor(muscle.severity)}`}>
      <h4 className="text-lg font-semibold text-gray-900">{muscle.muscle}</h4>
      <p className="text-gray-600 mt-1">{muscle.description}</p>
    </div>
  )
}
