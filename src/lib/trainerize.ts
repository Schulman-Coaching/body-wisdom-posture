/**
 * Trainerize Integration Library
 *
 * Supports both direct API access (Studio/Enterprise plans) and Zapier webhooks.
 * API Documentation: https://help.trainerize.com/hc/en-us/articles/37082084919060
 */

// Types for Trainerize data structures
export interface TrainerizeClient {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  status: 'active' | 'inactive' | 'pending'
  tags?: string[]
  trainerId?: string
  createdAt: string
  updatedAt: string
}

export interface TrainerizeWorkout {
  id: string
  name: string
  description?: string
  clientId: string
  scheduledDate: string
  completedAt?: string
  exercises: TrainerizeExercise[]
  status: 'scheduled' | 'in_progress' | 'completed' | 'skipped'
}

export interface TrainerizeExercise {
  id: string
  name: string
  sets: number
  reps?: number
  duration?: number // in seconds
  weight?: number
  notes?: string
}

export interface TrainerizeProgram {
  id: string
  name: string
  description?: string
  duration: number // in weeks
  workoutsPerWeek: number
  type: 'main' | 'addon'
}

export interface TrainerizeAppointment {
  id: string
  clientId: string
  trainerId: string
  startTime: string
  endTime: string
  type: 'in_person' | 'virtual'
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show'
  notes?: string
}

export interface TrainerizeNutrition {
  clientId: string
  date: string
  calories: number
  protein: number
  carbs: number
  fat: number
  goalMet: boolean
}

export interface TrainerizeHabit {
  id: string
  clientId: string
  name: string
  frequency: 'daily' | 'weekly'
  completedDates: string[]
}

// Webhook event types
export type TrainerizeWebhookEvent =
  | 'client.created'
  | 'client.updated'
  | 'client.tag_added'
  | 'workout.completed'
  | 'cardio.completed'
  | 'habit.completed'
  | 'nutrition.goal_hit'
  | 'weight.goal_hit'
  | 'purchase.new'
  | 'product.started'
  | 'product.ended'
  | 'subscription.cancelled'

export interface TrainerizeWebhookPayload {
  event: TrainerizeWebhookEvent
  timestamp: string
  data: Record<string, any>
}

// Configuration
interface TrainerizeConfig {
  apiKey?: string
  apiSecret?: string
  baseUrl?: string
  webhookSecret?: string
}

class TrainerizeAPI {
  private config: TrainerizeConfig
  private baseUrl: string

  constructor(config: TrainerizeConfig = {}) {
    this.config = config
    this.baseUrl = config.baseUrl || 'https://api.trainerize.com/v1'
  }

  private get headers(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    if (this.config.apiKey) {
      headers['Authorization'] = `Bearer ${this.config.apiKey}`
    }

    return headers
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    if (!this.config.apiKey) {
      throw new Error('Trainerize API key not configured. Please add your API key in settings.')
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        ...this.headers,
        ...options.headers,
      },
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(error.message || `Trainerize API error: ${response.status}`)
    }

    return response.json()
  }

  // Client Management
  async getClients(params?: {
    status?: 'active' | 'inactive'
    trainerId?: string
    limit?: number
    offset?: number
  }): Promise<TrainerizeClient[]> {
    const query = new URLSearchParams()
    if (params?.status) query.set('status', params.status)
    if (params?.trainerId) query.set('trainer_id', params.trainerId)
    if (params?.limit) query.set('limit', params.limit.toString())
    if (params?.offset) query.set('offset', params.offset.toString())

    return this.request<TrainerizeClient[]>(`/clients?${query}`)
  }

  async getClient(clientId: string): Promise<TrainerizeClient> {
    return this.request<TrainerizeClient>(`/clients/${clientId}`)
  }

  async createClient(data: {
    email: string
    firstName: string
    lastName: string
    phone?: string
    trainerId?: string
  }): Promise<TrainerizeClient> {
    return this.request<TrainerizeClient>('/clients', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateClient(
    clientId: string,
    data: Partial<Omit<TrainerizeClient, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<TrainerizeClient> {
    return this.request<TrainerizeClient>(`/clients/${clientId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  async activateClient(clientId: string): Promise<TrainerizeClient> {
    return this.updateClient(clientId, { status: 'active' })
  }

  async deactivateClient(clientId: string): Promise<TrainerizeClient> {
    return this.updateClient(clientId, { status: 'inactive' })
  }

  async addClientTag(clientId: string, tag: string): Promise<void> {
    return this.request(`/clients/${clientId}/tags`, {
      method: 'POST',
      body: JSON.stringify({ tag }),
    })
  }

  async removeClientTag(clientId: string, tag: string): Promise<void> {
    return this.request(`/clients/${clientId}/tags/${encodeURIComponent(tag)}`, {
      method: 'DELETE',
    })
  }

  // Workout Management
  async getClientWorkouts(clientId: string, params?: {
    status?: 'scheduled' | 'completed'
    from?: string
    to?: string
  }): Promise<TrainerizeWorkout[]> {
    const query = new URLSearchParams()
    if (params?.status) query.set('status', params.status)
    if (params?.from) query.set('from', params.from)
    if (params?.to) query.set('to', params.to)

    return this.request<TrainerizeWorkout[]>(`/clients/${clientId}/workouts?${query}`)
  }

  async getWorkout(workoutId: string): Promise<TrainerizeWorkout> {
    return this.request<TrainerizeWorkout>(`/workouts/${workoutId}`)
  }

  // Program Management
  async getPrograms(): Promise<TrainerizeProgram[]> {
    return this.request<TrainerizeProgram[]>('/programs')
  }

  async subscribeClientToProgram(clientId: string, programId: string): Promise<void> {
    return this.request(`/clients/${clientId}/programs`, {
      method: 'POST',
      body: JSON.stringify({ programId }),
    })
  }

  async unsubscribeClientFromProgram(clientId: string, programId: string): Promise<void> {
    return this.request(`/clients/${clientId}/programs/${programId}`, {
      method: 'DELETE',
    })
  }

  // Appointment Management
  async getAppointments(params?: {
    clientId?: string
    trainerId?: string
    from?: string
    to?: string
  }): Promise<TrainerizeAppointment[]> {
    const query = new URLSearchParams()
    if (params?.clientId) query.set('client_id', params.clientId)
    if (params?.trainerId) query.set('trainer_id', params.trainerId)
    if (params?.from) query.set('from', params.from)
    if (params?.to) query.set('to', params.to)

    return this.request<TrainerizeAppointment[]>(`/appointments?${query}`)
  }

  // Nutrition
  async getClientNutrition(clientId: string, date: string): Promise<TrainerizeNutrition> {
    return this.request<TrainerizeNutrition>(`/clients/${clientId}/nutrition/${date}`)
  }

  // Habits
  async getClientHabits(clientId: string): Promise<TrainerizeHabit[]> {
    return this.request<TrainerizeHabit[]>(`/clients/${clientId}/habits`)
  }

  // Messaging
  async sendMessage(clientId: string, message: string): Promise<void> {
    return this.request(`/clients/${clientId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    })
  }

  // File Attachments
  async attachFile(clientId: string, fileUrl: string, fileName: string): Promise<void> {
    return this.request(`/clients/${clientId}/files`, {
      method: 'POST',
      body: JSON.stringify({ url: fileUrl, name: fileName }),
    })
  }

  async attachMealPlan(clientId: string, pdfUrl: string): Promise<void> {
    return this.request(`/clients/${clientId}/meal-plan`, {
      method: 'POST',
      body: JSON.stringify({ pdfUrl }),
    })
  }
}

// Webhook verification
export function verifyTrainerizeWebhook(
  payload: string,
  signature: string,
  secret: string
): boolean {
  // Trainerize uses HMAC-SHA256 for webhook signatures
  const crypto = require('crypto')
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  )
}

// Parse webhook payload
export function parseTrainerizeWebhook(body: string): TrainerizeWebhookPayload {
  const data = JSON.parse(body)
  return {
    event: data.event,
    timestamp: data.timestamp,
    data: data.data,
  }
}

// Singleton instance - lazy initialization
let trainerizeInstance: TrainerizeAPI | null = null

export function getTrainerize(): TrainerizeAPI {
  if (!trainerizeInstance) {
    trainerizeInstance = new TrainerizeAPI({
      apiKey: process.env.TRAINERIZE_API_KEY,
      apiSecret: process.env.TRAINERIZE_API_SECRET,
      webhookSecret: process.env.TRAINERIZE_WEBHOOK_SECRET,
    })
  }
  return trainerizeInstance
}

// Re-initialize with new config (for settings updates)
export function initTrainerize(config: TrainerizeConfig): TrainerizeAPI {
  trainerizeInstance = new TrainerizeAPI(config)
  return trainerizeInstance
}

export default TrainerizeAPI
