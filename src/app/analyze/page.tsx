'use client'

import { useState, useEffect } from 'react'
import { Camera, Upload, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'
import CameraCapture from '@/components/CameraCapture'
import ImageUpload from '@/components/ImageUpload'
import PostureVisualization, { AnalysisResults } from '@/components/PostureVisualization'
import { getVoiceGuidance, VoiceGuidance } from '@/lib/speech'
import { analyzePosture, AnalysisResult, PoseLandmark } from '@/lib/postureAnalysis'

type ViewAngle = 'front' | 'side' | 'back'
type CaptureMode = 'select' | 'camera' | 'upload'
type Step = 'capture' | 'analyzing' | 'results'

// Simulated pose detection (in production, would use MediaPipe)
function simulatePoseDetection(): PoseLandmark[] {
  // Generate landmarks with slight random variations to simulate real detection
  const baseLandmarks: PoseLandmark[] = []

  for (let i = 0; i < 33; i++) {
    baseLandmarks.push({
      x: 0.5 + (Math.random() - 0.5) * 0.1,
      y: i * 0.03 + (Math.random() - 0.5) * 0.02,
      z: 0,
      visibility: 0.9 + Math.random() * 0.1,
    })
  }

  // Set realistic positions for key landmarks
  // Shoulders (11, 12)
  baseLandmarks[11] = { x: 0.35, y: 0.22, z: 0, visibility: 0.95 }
  baseLandmarks[12] = { x: 0.65 + Math.random() * 0.03, y: 0.22 + Math.random() * 0.02, z: 0, visibility: 0.95 }

  // Ears (7, 8)
  baseLandmarks[7] = { x: 0.42, y: 0.08, z: 0, visibility: 0.9 }
  baseLandmarks[8] = { x: 0.58, y: 0.08, z: 0, visibility: 0.9 }

  // Nose (0)
  baseLandmarks[0] = { x: 0.5 + Math.random() * 0.05, y: 0.06, z: 0, visibility: 0.95 }

  // Hips (23, 24)
  baseLandmarks[23] = { x: 0.38, y: 0.48, z: 0, visibility: 0.9 }
  baseLandmarks[24] = { x: 0.62 + Math.random() * 0.02, y: 0.48 + Math.random() * 0.02, z: 0, visibility: 0.9 }

  // Knees (25, 26)
  baseLandmarks[25] = { x: 0.40, y: 0.68, z: 0, visibility: 0.85 }
  baseLandmarks[26] = { x: 0.60, y: 0.68, z: 0, visibility: 0.85 }

  // Ankles (27, 28)
  baseLandmarks[27] = { x: 0.42, y: 0.88, z: 0, visibility: 0.8 }
  baseLandmarks[28] = { x: 0.58, y: 0.88, z: 0, visibility: 0.8 }

  return baseLandmarks
}

export default function AnalyzePage() {
  const [step, setStep] = useState<Step>('capture')
  const [captureMode, setCaptureMode] = useState<CaptureMode>('select')
  const [viewAngle, setViewAngle] = useState<ViewAngle>('front')
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  useEffect(() => {
    const voice = getVoiceGuidance()
    voice.speak(VoiceGuidance.messages.cameraInstructions)
  }, [])

  const handleCapture = async (imageData: string) => {
    setCapturedImage(imageData)
    setCaptureMode('select')
    setStep('analyzing')

    const voice = getVoiceGuidance()
    voice.speak(VoiceGuidance.messages.analysisStarted)

    // Simulate analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Perform pose detection and analysis
    const landmarks = simulatePoseDetection()
    const result = analyzePosture(landmarks)
    setAnalysisResult(result)
    setStep('results')

    voice.speak(VoiceGuidance.messages.analysisComplete)
  }

  const startOver = () => {
    setCapturedImage(null)
    setAnalysisResult(null)
    setStep('capture')
    setCaptureMode('select')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Posture Analysis
        </h1>
        <p className="text-xl text-gray-600">
          {step === 'capture' && "Let's capture your posture to see what your body is telling you."}
          {step === 'analyzing' && "Analyzing your posture..."}
          {step === 'results' && "Here's what we found."}
        </p>
      </div>

      {/* Step: Capture */}
      {step === 'capture' && (
        <>
          {captureMode === 'select' && (
            <div className="bg-white rounded-3xl shadow-lg p-8 max-w-xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                How would you like to capture your posture?
              </h2>

              {/* View Angle Selection */}
              <div className="mb-8">
                <p className="text-lg text-gray-700 mb-4 text-center">
                  Select the view you want to capture:
                </p>
                <div className="flex justify-center gap-3">
                  {(['front', 'side', 'back'] as ViewAngle[]).map((angle) => (
                    <button
                      key={angle}
                      onClick={() => setViewAngle(angle)}
                      className={`
                        px-6 py-3 rounded-xl text-lg font-medium transition-all
                        ${viewAngle === angle
                          ? 'bg-teal-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }
                      `}
                    >
                      {angle.charAt(0).toUpperCase() + angle.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Capture Options */}
              <div className="space-y-4">
                <AccessibleButton
                  variant="primary"
                  size="xlarge"
                  fullWidth
                  icon={<Camera size={28} />}
                  onClick={() => setCaptureMode('camera')}
                  voiceLabel="Use camera to take a photo"
                >
                  Use Camera
                </AccessibleButton>

                <AccessibleButton
                  variant="outline"
                  size="xlarge"
                  fullWidth
                  icon={<Upload size={28} />}
                  onClick={() => setCaptureMode('upload')}
                  voiceLabel="Upload an existing photo"
                >
                  Upload Photo
                </AccessibleButton>
              </div>

              <p className="text-center text-gray-500 mt-6">
                For best results, stand about 6 feet from the camera with your full body visible.
              </p>
            </div>
          )}

          {captureMode === 'camera' && (
            <CameraCapture
              viewAngle={viewAngle}
              onCapture={handleCapture}
              onCancel={() => setCaptureMode('select')}
            />
          )}

          {captureMode === 'upload' && (
            <ImageUpload
              onUpload={handleCapture}
              onCancel={() => setCaptureMode('select')}
            />
          )}
        </>
      )}

      {/* Step: Analyzing */}
      {step === 'analyzing' && (
        <div className="bg-white rounded-3xl shadow-lg p-8 max-w-xl mx-auto text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-teal-200 border-t-teal-600 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Analyzing Your Posture
          </h2>
          <p className="text-lg text-gray-600">
            Please wait while we examine your posture and identify areas that may need attention...
          </p>

          {capturedImage && (
            <div className="mt-6">
              <img
                src={capturedImage}
                alt="Captured posture"
                className="w-48 h-auto mx-auto rounded-xl opacity-50"
              />
            </div>
          )}
        </div>
      )}

      {/* Step: Results */}
      {step === 'results' && analysisResult && capturedImage && (
        <div className="space-y-8">
          {/* Image with visualization */}
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Your Posture Analysis
            </h2>
            <div className="max-w-md mx-auto">
              <PostureVisualization
                imageData={capturedImage}
                analysisResult={analysisResult}
              />
            </div>
          </div>

          {/* Analysis Results */}
          <AnalysisResults analysisResult={analysisResult} />

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <AccessibleButton
              variant="outline"
              size="large"
              icon={<RotateCcw size={24} />}
              onClick={startOver}
            >
              Analyze Another View
            </AccessibleButton>
            <AccessibleButton
              variant="primary"
              size="large"
              icon={<ArrowRight size={24} />}
              onClick={() => window.location.href = '/learn'}
            >
              Learn Exercises
            </AccessibleButton>
          </div>
        </div>
      )}
    </div>
  )
}
