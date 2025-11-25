'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { Camera, RotateCcw, Check, X } from 'lucide-react'
import AccessibleButton from './AccessibleButton'
import { getVoiceGuidance, VoiceGuidance } from '@/lib/speech'

interface CameraCaptureProps {
  onCapture: (imageData: string) => void
  onCancel: () => void
  viewAngle: 'front' | 'side' | 'back'
}

export default function CameraCapture({ onCapture, onCancel, viewAngle }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [countdown, setCountdown] = useState<number | null>(null)

  const viewInstructions = {
    front: VoiceGuidance.messages.frontView,
    side: VoiceGuidance.messages.sideView,
    back: VoiceGuidance.messages.backView,
  }

  useEffect(() => {
    startCamera()
    const voice = getVoiceGuidance()
    voice.speak(viewInstructions[viewAngle])

    return () => {
      stopCamera()
    }
  }, [viewAngle])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (err) {
      setError('Unable to access camera. Please check permissions.')
      const voice = getVoiceGuidance()
      voice.speak('Unable to access camera. Please check your camera permissions.')
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }

  const captureWithCountdown = useCallback(() => {
    const voice = getVoiceGuidance()
    voice.speak('Taking photo in 3 seconds. Please hold still.')

    setCountdown(3)
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval)
          captureImage()
          return null
        }
        return prev - 1
      })
    }, 1000)
  }, [])

  const captureImage = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (!context) return

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    context.drawImage(video, 0, 0)

    const imageData = canvas.toDataURL('image/jpeg', 0.9)
    setCapturedImage(imageData)
    stopCamera()

    const voice = getVoiceGuidance()
    voice.speak('Photo captured. Please review it or retake if needed.')
  }, [])

  const retake = () => {
    setCapturedImage(null)
    startCamera()
  }

  const confirmCapture = () => {
    if (capturedImage) {
      onCapture(capturedImage)
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Capture {viewAngle.charAt(0).toUpperCase() + viewAngle.slice(1)} View
      </h2>
      <p className="text-lg text-gray-600 text-center mb-6">
        {viewAngle === 'front' && 'Face the camera directly with your arms relaxed at your sides.'}
        {viewAngle === 'side' && 'Turn to your left so your shoulder faces the camera.'}
        {viewAngle === 'back' && 'Turn away from the camera.'}
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-center">
          <p className="text-lg text-red-700">{error}</p>
        </div>
      )}

      <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden mb-6">
        {capturedImage ? (
          <img
            src={capturedImage}
            alt="Captured posture"
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover mirror"
              style={{ transform: 'scaleX(-1)' }}
            />
            {/* Guide overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-2 border-dashed border-teal-400 opacity-50 mx-auto" style={{ width: '60%', height: '90%' }} />
            </div>
          </>
        )}

        {/* Countdown overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="text-8xl font-bold text-white">{countdown}</span>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {capturedImage ? (
          <>
            <AccessibleButton
              variant="outline"
              size="large"
              icon={<RotateCcw size={24} />}
              onClick={retake}
            >
              Retake Photo
            </AccessibleButton>
            <AccessibleButton
              variant="primary"
              size="large"
              icon={<Check size={24} />}
              onClick={confirmCapture}
            >
              Use This Photo
            </AccessibleButton>
          </>
        ) : (
          <>
            <AccessibleButton
              variant="outline"
              size="large"
              icon={<X size={24} />}
              onClick={onCancel}
            >
              Cancel
            </AccessibleButton>
            <AccessibleButton
              variant="primary"
              size="large"
              icon={<Camera size={24} />}
              onClick={captureWithCountdown}
              disabled={!stream}
            >
              Capture Photo
            </AccessibleButton>
          </>
        )}
      </div>
    </div>
  )
}
