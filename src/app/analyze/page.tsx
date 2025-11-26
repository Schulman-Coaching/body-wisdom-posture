'use client'

import { useState, useEffect } from 'react'
import { Camera, Upload, ArrowRight, RotateCcw, AlertCircle } from 'lucide-react'
import AccessibleButton from '@/components/AccessibleButton'
import CameraCapture from '@/components/CameraCapture'
import ImageUpload from '@/components/ImageUpload'
import PostureVisualization, { AnalysisResults } from '@/components/PostureVisualization'
import { getVoiceGuidance, VoiceGuidance } from '@/lib/speech'
import { analyzePosture, AnalysisResult, PoseLandmark } from '@/lib/postureAnalysis'
import { detectPoseFromDataURL, initializePoseDetector } from '@/lib/poseDetector'

type ViewAngle = 'front' | 'side' | 'back'
type CaptureMode = 'select' | 'camera' | 'upload'
type Step = 'capture' | 'analyzing' | 'results' | 'error'

export default function AnalyzePage() {
  const [step, setStep] = useState<Step>('capture')
  const [captureMode, setCaptureMode] = useState<CaptureMode>('select')
  const [viewAngle, setViewAngle] = useState<ViewAngle>('front')
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [detectedLandmarks, setDetectedLandmarks] = useState<PoseLandmark[] | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isModelLoading, setIsModelLoading] = useState(false)

  useEffect(() => {
    const voice = getVoiceGuidance()
    voice.speak(VoiceGuidance.messages.cameraInstructions)

    // Pre-load the pose detection model
    setIsModelLoading(true)
    initializePoseDetector()
      .then(() => setIsModelLoading(false))
      .catch((err) => {
        console.error('Failed to preload pose detector:', err)
        setIsModelLoading(false)
      })
  }, [])

  const handleCapture = async (imageData: string) => {
    setCapturedImage(imageData)
    setCaptureMode('select')
    setStep('analyzing')
    setErrorMessage(null)

    const voice = getVoiceGuidance()
    voice.speak(VoiceGuidance.messages.analysisStarted)

    try {
      // Perform real pose detection using MediaPipe
      const landmarks = await detectPoseFromDataURL(imageData)

      if (!landmarks || landmarks.length === 0) {
        setErrorMessage('Could not detect a person in the image. Please make sure your full body is visible and try again.')
        voice.speak('Could not detect a person in the image. Please try again with your full body visible.')
        setStep('error')
        return
      }

      setDetectedLandmarks(landmarks)
      const result = analyzePosture(landmarks)
      setAnalysisResult(result)
      setStep('results')

      voice.speak(VoiceGuidance.messages.analysisComplete)
    } catch (error) {
      console.error('Pose detection error:', error)
      setErrorMessage('An error occurred during analysis. Please try again.')
      voice.speak('An error occurred during analysis. Please try again.')
      setStep('error')
    }
  }

  const startOver = () => {
    setCapturedImage(null)
    setAnalysisResult(null)
    setDetectedLandmarks(null)
    setErrorMessage(null)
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
          {step === 'error' && "Something went wrong."}
        </p>
        {isModelLoading && step === 'capture' && (
          <p className="text-sm text-teal-600 mt-2">Loading pose detection model...</p>
        )}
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

      {/* Step: Error */}
      {step === 'error' && (
        <div className="bg-white rounded-3xl shadow-lg p-8 max-w-xl mx-auto text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={32} className="text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Detection Failed
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            {errorMessage || 'An error occurred during analysis.'}
          </p>

          {capturedImage && (
            <div className="mb-6">
              <img
                src={capturedImage}
                alt="Captured image"
                className="w-48 h-auto mx-auto rounded-xl opacity-75"
              />
            </div>
          )}

          <div className="space-y-3">
            <p className="text-sm text-gray-500">Tips for better detection:</p>
            <ul className="text-sm text-gray-600 text-left max-w-xs mx-auto space-y-1">
              <li>• Stand 6-8 feet from the camera</li>
              <li>• Ensure your full body is visible (head to feet)</li>
              <li>• Use good lighting without harsh shadows</li>
              <li>• Stand against a plain background</li>
            </ul>
          </div>

          <div className="mt-8">
            <AccessibleButton
              variant="primary"
              size="large"
              icon={<RotateCcw size={24} />}
              onClick={startOver}
            >
              Try Again
            </AccessibleButton>
          </div>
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
                landmarks={detectedLandmarks}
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
