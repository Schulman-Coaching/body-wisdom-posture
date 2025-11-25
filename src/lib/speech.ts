// Voice guidance utility for accessibility
export class VoiceGuidance {
  private synthesis: SpeechSynthesis | null = null
  private enabled: boolean = true
  private rate: number = 0.9 // Slightly slower for older adults

  constructor() {
    if (typeof window !== 'undefined') {
      this.synthesis = window.speechSynthesis
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled
    if (!enabled) {
      this.stop()
    }
  }

  setRate(rate: number) {
    this.rate = Math.max(0.5, Math.min(2, rate))
  }

  speak(text: string, priority: boolean = false) {
    if (!this.enabled || !this.synthesis) return

    if (priority) {
      this.synthesis.cancel()
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = this.rate
    utterance.pitch = 1
    utterance.volume = 1

    // Try to use a clear, natural voice
    const voices = this.synthesis.getVoices()
    const preferredVoice = voices.find(
      (v) => v.lang.startsWith('en') && v.name.includes('Natural')
    ) || voices.find((v) => v.lang.startsWith('en'))

    if (preferredVoice) {
      utterance.voice = preferredVoice
    }

    this.synthesis.speak(utterance)
  }

  stop() {
    if (this.synthesis) {
      this.synthesis.cancel()
    }
  }

  // Pre-built guidance messages
  static messages = {
    welcome: "Welcome to Body Wisdom. Your body is your greatest teacher. Let's learn to listen to it together.",
    cameraInstructions: "To capture your posture, please stand about 6 feet from your camera. Stand naturally, as you would normally. When ready, press the capture button.",
    analysisStarted: "Analyzing your posture. This will take just a moment.",
    analysisComplete: "Analysis complete. Let's see what your body is telling us.",
    frontView: "For the front view, face the camera directly with your arms relaxed at your sides.",
    sideView: "For the side view, turn to your left so your shoulder faces the camera.",
    backView: "For the back view, turn away from the camera.",
    uploadInstructions: "You can upload a photo or video of yourself standing. Make sure your full body is visible from head to toe.",
  }
}

// Singleton instance
let voiceInstance: VoiceGuidance | null = null

export function getVoiceGuidance(): VoiceGuidance {
  if (!voiceInstance) {
    voiceInstance = new VoiceGuidance()
  }
  return voiceInstance
}
