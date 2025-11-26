'use client'

import { PoseLandmark } from './postureAnalysis'

// Import types - actual imports are done dynamically
type PoseLandmarkerType = import('@mediapipe/tasks-vision').PoseLandmarker
type PoseLandmarkerResultType = import('@mediapipe/tasks-vision').PoseLandmarkerResult

let poseLandmarker: PoseLandmarkerType | null = null
let isInitializing = false

// Initialize the pose landmarker
export async function initializePoseDetector(): Promise<PoseLandmarkerType> {
  if (poseLandmarker) {
    return poseLandmarker
  }

  if (isInitializing) {
    // Wait for initialization to complete
    while (isInitializing) {
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    if (poseLandmarker) {
      return poseLandmarker
    }
  }

  isInitializing = true

  try {
    // Dynamic import to avoid SSR issues
    const { PoseLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision')

    const vision = await FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
    )

    poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
        delegate: 'GPU'
      },
      runningMode: 'IMAGE',
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    })

    isInitializing = false
    return poseLandmarker
  } catch (error) {
    isInitializing = false
    console.error('Failed to initialize pose detector:', error)
    throw error
  }
}

// Convert MediaPipe result to our PoseLandmark format
export function convertLandmarks(result: PoseLandmarkerResultType): PoseLandmark[] | null {
  if (!result.landmarks || result.landmarks.length === 0) {
    return null
  }

  const landmarks = result.landmarks[0]

  return landmarks.map(lm => ({
    x: lm.x,
    y: lm.y,
    z: lm.z,
    visibility: lm.visibility ?? 0.5,
  }))
}

// Detect pose from an image element
export async function detectPoseFromImage(imageElement: HTMLImageElement): Promise<PoseLandmark[] | null> {
  const detector = await initializePoseDetector()

  const result = detector.detect(imageElement)
  return convertLandmarks(result)
}

// Detect pose from a video frame
export async function detectPoseFromVideo(
  videoElement: HTMLVideoElement,
  timestamp: number
): Promise<PoseLandmark[] | null> {
  const detector = await initializePoseDetector()

  // Switch to video mode if needed
  if (detector.setOptions) {
    await detector.setOptions({ runningMode: 'VIDEO' })
  }

  const result = detector.detectForVideo(videoElement, timestamp)
  return convertLandmarks(result)
}

// Detect pose from canvas/image data URL
export async function detectPoseFromDataURL(dataURL: string): Promise<PoseLandmark[] | null> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = async () => {
      try {
        const landmarks = await detectPoseFromImage(img)
        resolve(landmarks)
      } catch (error) {
        reject(error)
      }
    }
    img.onerror = () => reject(new Error('Failed to load image'))
    img.src = dataURL
  })
}

// Draw pose landmarks on a canvas
export function drawPoseLandmarks(
  ctx: CanvasRenderingContext2D,
  landmarks: PoseLandmark[],
  width: number,
  height: number,
  options?: {
    pointColor?: string
    lineColor?: string
    pointRadius?: number
    lineWidth?: number
  }
) {
  const {
    pointColor = '#00D4AA',
    lineColor = 'rgba(0, 212, 170, 0.6)',
    pointRadius = 5,
    lineWidth = 2
  } = options || {}

  // Connection pairs for drawing skeleton
  const connections = [
    // Face
    [0, 1], [1, 2], [2, 3], [3, 7], // Left eye
    [0, 4], [4, 5], [5, 6], [6, 8], // Right eye
    [9, 10], // Mouth
    // Torso
    [11, 12], // Shoulders
    [11, 23], [12, 24], // Shoulder to hip
    [23, 24], // Hips
    // Left arm
    [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19],
    // Right arm
    [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20],
    // Left leg
    [23, 25], [25, 27], [27, 29], [27, 31], [29, 31],
    // Right leg
    [24, 26], [26, 28], [28, 30], [28, 32], [30, 32],
  ]

  // Draw connections
  ctx.strokeStyle = lineColor
  ctx.lineWidth = lineWidth

  connections.forEach(([i, j]) => {
    const a = landmarks[i]
    const b = landmarks[j]

    if (a && b && (a.visibility ?? 0) > 0.5 && (b.visibility ?? 0) > 0.5) {
      ctx.beginPath()
      ctx.moveTo(a.x * width, a.y * height)
      ctx.lineTo(b.x * width, b.y * height)
      ctx.stroke()
    }
  })

  // Draw points
  ctx.fillStyle = pointColor

  landmarks.forEach((lm, index) => {
    if ((lm.visibility ?? 0) > 0.5) {
      ctx.beginPath()
      ctx.arc(lm.x * width, lm.y * height, pointRadius, 0, 2 * Math.PI)
      ctx.fill()
    }
  })
}

// Cleanup function
export function disposePoseDetector() {
  if (poseLandmarker) {
    poseLandmarker.close()
    poseLandmarker = null
  }
}
