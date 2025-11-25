// Posture analysis utilities and muscle weakness mapping

export interface PoseLandmark {
  x: number
  y: number
  z: number
  visibility: number
}

export interface PostureIssue {
  id: string
  name: string
  description: string
  severity: 'mild' | 'moderate' | 'significant'
  affectedMuscles: string[]
  exercises: string[]
}

export interface AnalysisResult {
  overallScore: number
  issues: PostureIssue[]
  muscleWeaknesses: MuscleWeakness[]
  angles: PostureAngles
  recommendations: string[]
}

export interface MuscleWeakness {
  muscle: string
  description: string
  severity: 'weak' | 'moderate' | 'strong'
  relatedIssues: string[]
}

export interface PostureAngles {
  headTilt: number
  shoulderSlope: number
  hipTilt: number
  kneeFlex: number
  ankleDorsiflexion: number
  spineAngle: number
}

// Landmark indices for MediaPipe Pose
export const POSE_LANDMARKS = {
  NOSE: 0,
  LEFT_EYE_INNER: 1,
  LEFT_EYE: 2,
  LEFT_EYE_OUTER: 3,
  RIGHT_EYE_INNER: 4,
  RIGHT_EYE: 5,
  RIGHT_EYE_OUTER: 6,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
  MOUTH_LEFT: 9,
  MOUTH_RIGHT: 10,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_PINKY: 17,
  RIGHT_PINKY: 18,
  LEFT_INDEX: 19,
  RIGHT_INDEX: 20,
  LEFT_THUMB: 21,
  RIGHT_THUMB: 22,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
  LEFT_HEEL: 29,
  RIGHT_HEEL: 30,
  LEFT_FOOT_INDEX: 31,
  RIGHT_FOOT_INDEX: 32,
}

// Calculate angle between three points
export function calculateAngle(
  a: PoseLandmark,
  b: PoseLandmark,
  c: PoseLandmark
): number {
  const radians =
    Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x)
  let angle = Math.abs(radians * (180 / Math.PI))
  if (angle > 180) angle = 360 - angle
  return angle
}

// Calculate horizontal slope between two points
export function calculateSlope(a: PoseLandmark, b: PoseLandmark): number {
  return Math.atan2(b.y - a.y, b.x - a.x) * (180 / Math.PI)
}

// Analyze posture from landmarks
export function analyzePosture(landmarks: PoseLandmark[]): AnalysisResult {
  const issues: PostureIssue[] = []
  const muscleWeaknesses: MuscleWeakness[] = []

  // Calculate key angles
  const leftShoulder = landmarks[POSE_LANDMARKS.LEFT_SHOULDER]
  const rightShoulder = landmarks[POSE_LANDMARKS.RIGHT_SHOULDER]
  const leftHip = landmarks[POSE_LANDMARKS.LEFT_HIP]
  const rightHip = landmarks[POSE_LANDMARKS.RIGHT_HIP]
  const leftEar = landmarks[POSE_LANDMARKS.LEFT_EAR]
  const rightEar = landmarks[POSE_LANDMARKS.RIGHT_EAR]
  const nose = landmarks[POSE_LANDMARKS.NOSE]
  const leftKnee = landmarks[POSE_LANDMARKS.LEFT_KNEE]
  const rightKnee = landmarks[POSE_LANDMARKS.RIGHT_KNEE]
  const leftAnkle = landmarks[POSE_LANDMARKS.LEFT_ANKLE]
  const rightAnkle = landmarks[POSE_LANDMARKS.RIGHT_ANKLE]

  // Shoulder slope analysis
  const shoulderSlope = calculateSlope(leftShoulder, rightShoulder)

  if (Math.abs(shoulderSlope) > 5) {
    issues.push({
      id: 'uneven_shoulders',
      name: 'Uneven Shoulders',
      description:
        'One shoulder appears higher than the other. This can indicate muscle imbalances in the upper back and shoulders.',
      severity: Math.abs(shoulderSlope) > 10 ? 'significant' : 'moderate',
      affectedMuscles: ['trapezius', 'levator scapulae', 'rhomboids'],
      exercises: ['shoulder_shrugs', 'wall_angels', 'trapezius_stretch'],
    })

    muscleWeaknesses.push({
      muscle: 'Upper Trapezius',
      description:
        'The trapezius muscle on the lower shoulder side may be weak or tight on the higher side.',
      severity: Math.abs(shoulderSlope) > 10 ? 'weak' : 'moderate',
      relatedIssues: ['uneven_shoulders'],
    })
  }

  // Hip tilt analysis
  const hipTilt = calculateSlope(leftHip, rightHip)

  if (Math.abs(hipTilt) > 5) {
    issues.push({
      id: 'hip_imbalance',
      name: 'Hip Imbalance',
      description:
        'Your hips appear uneven. This can affect your entire spinal alignment and may cause lower back discomfort.',
      severity: Math.abs(hipTilt) > 10 ? 'significant' : 'moderate',
      affectedMuscles: ['gluteus medius', 'quadratus lumborum', 'hip flexors'],
      exercises: ['hip_hike', 'clamshells', 'side_lying_leg_raise'],
    })

    muscleWeaknesses.push({
      muscle: 'Gluteus Medius',
      description:
        'The gluteus medius on the lower hip side may need strengthening to help stabilize your pelvis.',
      severity: Math.abs(hipTilt) > 10 ? 'weak' : 'moderate',
      relatedIssues: ['hip_imbalance'],
    })
  }

  // Head position (forward head posture)
  const midShoulder = {
    x: (leftShoulder.x + rightShoulder.x) / 2,
    y: (leftShoulder.y + rightShoulder.y) / 2,
    z: (leftShoulder.z + rightShoulder.z) / 2,
    visibility: 1,
  }

  const headForward = nose.x - midShoulder.x

  if (Math.abs(headForward) > 0.05) {
    issues.push({
      id: 'forward_head',
      name: 'Forward Head Posture',
      description:
        'Your head appears to be positioned forward of your shoulders. This is very common and can cause neck strain and headaches.',
      severity: Math.abs(headForward) > 0.1 ? 'significant' : 'moderate',
      affectedMuscles: [
        'deep neck flexors',
        'upper trapezius',
        'suboccipitals',
        'sternocleidomastoid',
      ],
      exercises: ['chin_tucks', 'neck_stretches', 'chest_opener'],
    })

    muscleWeaknesses.push({
      muscle: 'Deep Neck Flexors',
      description:
        'These small muscles at the front of your neck help hold your head in proper alignment. They often become weak with forward head posture.',
      severity: 'weak',
      relatedIssues: ['forward_head'],
    })

    muscleWeaknesses.push({
      muscle: 'Upper Back (Rhomboids)',
      description:
        'The muscles between your shoulder blades may need strengthening to help pull your shoulders back.',
      severity: 'moderate',
      relatedIssues: ['forward_head'],
    })
  }

  // Knee position (hyperextension)
  const leftKneeAngle = calculateAngle(leftHip, leftKnee, leftAnkle)
  const rightKneeAngle = calculateAngle(rightHip, rightKnee, rightAnkle)
  const avgKneeAngle = (leftKneeAngle + rightKneeAngle) / 2

  if (avgKneeAngle > 185) {
    issues.push({
      id: 'knee_hyperextension',
      name: 'Knee Hyperextension',
      description:
        'Your knees may be locking or pushing back too far. This puts extra stress on the knee joint.',
      severity: avgKneeAngle > 195 ? 'significant' : 'mild',
      affectedMuscles: ['quadriceps', 'hamstrings', 'calf muscles'],
      exercises: ['hamstring_curls', 'mini_squats', 'balance_exercises'],
    })

    muscleWeaknesses.push({
      muscle: 'Hamstrings',
      description:
        'Weak hamstrings may contribute to knee hyperextension. Strengthening them can help protect your knees.',
      severity: 'moderate',
      relatedIssues: ['knee_hyperextension'],
    })
  }

  // Calculate overall score
  let score = 100
  issues.forEach((issue) => {
    if (issue.severity === 'significant') score -= 20
    else if (issue.severity === 'moderate') score -= 10
    else score -= 5
  })
  score = Math.max(0, score)

  const angles: PostureAngles = {
    headTilt: calculateSlope(leftEar, rightEar),
    shoulderSlope,
    hipTilt,
    kneeFlex: avgKneeAngle,
    ankleDorsiflexion: 90,
    spineAngle: 0,
  }

  // Generate recommendations
  const recommendations: string[] = []

  if (issues.length === 0) {
    recommendations.push(
      'Your posture looks well-balanced! Continue with regular movement and stretching to maintain it.'
    )
  } else {
    recommendations.push(
      'Based on your posture analysis, here are some suggestions to help improve your alignment:'
    )

    if (issues.find((i) => i.id === 'forward_head')) {
      recommendations.push(
        'Try chin tucks throughout the day - gently draw your chin back while keeping your eyes level.'
      )
    }

    if (issues.find((i) => i.id === 'uneven_shoulders')) {
      recommendations.push(
        'Be mindful of how you carry bags or use your phone - try to alternate sides regularly.'
      )
    }

    if (issues.find((i) => i.id === 'hip_imbalance')) {
      recommendations.push(
        'When standing for long periods, try to distribute your weight evenly on both feet.'
      )
    }
  }

  return {
    overallScore: score,
    issues,
    muscleWeaknesses,
    angles,
    recommendations,
  }
}

// Generate descriptive analysis text
export function generateAnalysisText(result: AnalysisResult): string {
  let text = `Your posture score is ${result.overallScore} out of 100.\n\n`

  if (result.issues.length === 0) {
    text +=
      "Great news! Your posture appears well-balanced. Your body is showing good alignment, which means your muscles are working together effectively.\n\n"
  } else {
    text += "Here's what your body is telling us:\n\n"

    result.issues.forEach((issue) => {
      text += `**${issue.name}**: ${issue.description}\n\n`
    })
  }

  if (result.muscleWeaknesses.length > 0) {
    text += 'Muscles that may need attention:\n'
    result.muscleWeaknesses.forEach((muscle) => {
      text += `- ${muscle.muscle}: ${muscle.description}\n`
    })
    text += '\n'
  }

  text += 'Remember: Your body is adaptable. Small, consistent changes can make a big difference over time.'

  return text
}
