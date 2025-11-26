/**
 * WhatsApp Business API Integration
 *
 * Supports both WhatsApp Business API (for automated messages)
 * and WhatsApp Click-to-Chat (for direct customer communication)
 */

// Configuration
interface WhatsAppConfig {
  businessPhoneNumber?: string // Your WhatsApp Business number
  apiKey?: string // WhatsApp Business API key
  webhookVerifyToken?: string
}

// Message templates for automated notifications
export const messageTemplates = {
  workoutReminder: (name: string, workoutName: string, time: string) =>
    `Hi ${name}! 🏋️ Reminder: Your "${workoutName}" workout is scheduled for ${time}. Ready to crush it?`,

  workoutComplete: (name: string, workoutName: string) =>
    `Great job, ${name}! 🎉 You completed "${workoutName}". Keep up the amazing work!`,

  streakMilestone: (name: string, days: number) =>
    `🔥 ${name}, you're on fire! ${days}-day workout streak! Keep it going!`,

  classReminder: (name: string, className: string, time: string, location: string) =>
    `Hi ${name}! 📅 Reminder: "${className}" starts at ${time} at ${location}. See you there!`,

  classBooked: (name: string, className: string, date: string) =>
    `✅ Confirmed! ${name}, you're booked for "${className}" on ${date}. We'll send a reminder before class.`,

  membershipRenewal: (name: string, daysLeft: number) =>
    `Hi ${name}, your membership expires in ${daysLeft} days. Renew now to keep your streak going! 💪`,

  welcomeMessage: (name: string) =>
    `Welcome to Body Wisdom, ${name}! 🌟 We're excited to help you on your wellness journey. Reply with any questions!`,

  goalAchieved: (name: string, goal: string) =>
    `🏆 Congratulations ${name}! You've achieved your goal: "${goal}". What's next?`,
}

// Types for WhatsApp messages
export interface WhatsAppMessage {
  to: string // Phone number with country code
  type: 'text' | 'template' | 'image' | 'document'
  text?: string
  templateName?: string
  templateParams?: string[]
  mediaUrl?: string
  caption?: string
}

export interface WhatsAppWebhookPayload {
  object: string
  entry: Array<{
    id: string
    changes: Array<{
      value: {
        messaging_product: string
        metadata: {
          display_phone_number: string
          phone_number_id: string
        }
        contacts?: Array<{
          profile: { name: string }
          wa_id: string
        }>
        messages?: Array<{
          from: string
          id: string
          timestamp: string
          type: string
          text?: { body: string }
        }>
        statuses?: Array<{
          id: string
          status: 'sent' | 'delivered' | 'read' | 'failed'
          timestamp: string
          recipient_id: string
        }>
      }
      field: string
    }>
  }>
}

class WhatsAppAPI {
  private config: WhatsAppConfig
  private baseUrl = 'https://graph.facebook.com/v18.0'

  constructor(config: WhatsAppConfig = {}) {
    this.config = config
  }

  // Send a text message
  async sendMessage(to: string, message: string): Promise<boolean> {
    if (!this.config.apiKey || !this.config.businessPhoneNumber) {
      console.log('WhatsApp API not configured, using click-to-chat fallback')
      return false
    }

    try {
      const response = await fetch(
        `${this.baseUrl}/${this.config.businessPhoneNumber}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: to.replace(/\D/g, ''), // Remove non-digits
            type: 'text',
            text: { body: message },
          }),
        }
      )

      return response.ok
    } catch (error) {
      console.error('WhatsApp send error:', error)
      return false
    }
  }

  // Send a template message (required for first contact)
  async sendTemplate(
    to: string,
    templateName: string,
    params: string[] = []
  ): Promise<boolean> {
    if (!this.config.apiKey || !this.config.businessPhoneNumber) {
      return false
    }

    try {
      const response = await fetch(
        `${this.baseUrl}/${this.config.businessPhoneNumber}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: to.replace(/\D/g, ''),
            type: 'template',
            template: {
              name: templateName,
              language: { code: 'en' },
              components: params.length > 0 ? [{
                type: 'body',
                parameters: params.map(p => ({ type: 'text', text: p })),
              }] : undefined,
            },
          }),
        }
      )

      return response.ok
    } catch (error) {
      console.error('WhatsApp template error:', error)
      return false
    }
  }

  // Mark message as read
  async markAsRead(messageId: string): Promise<void> {
    if (!this.config.apiKey || !this.config.businessPhoneNumber) return

    await fetch(
      `${this.baseUrl}/${this.config.businessPhoneNumber}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          status: 'read',
          message_id: messageId,
        }),
      }
    )
  }
}

// Click-to-chat URL generator (works without API)
export function getWhatsAppChatUrl(
  phoneNumber: string,
  message?: string
): string {
  const cleanNumber = phoneNumber.replace(/\D/g, '')
  const encodedMessage = message ? encodeURIComponent(message) : ''
  return `https://wa.me/${cleanNumber}${encodedMessage ? `?text=${encodedMessage}` : ''}`
}

// Generate share URL
export function getWhatsAppShareUrl(text: string, url?: string): string {
  const fullText = url ? `${text} ${url}` : text
  return `https://wa.me/?text=${encodeURIComponent(fullText)}`
}

// Format phone number for WhatsApp (add country code if missing)
export function formatPhoneForWhatsApp(phone: string, defaultCountryCode = '1'): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return defaultCountryCode + cleaned
  }
  return cleaned
}

// Singleton instance
let whatsappInstance: WhatsAppAPI | null = null

export function getWhatsApp(): WhatsAppAPI {
  if (!whatsappInstance) {
    whatsappInstance = new WhatsAppAPI({
      businessPhoneNumber: process.env.WHATSAPP_PHONE_NUMBER_ID,
      apiKey: process.env.WHATSAPP_API_KEY,
      webhookVerifyToken: process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN,
    })
  }
  return whatsappInstance
}

export default WhatsAppAPI
