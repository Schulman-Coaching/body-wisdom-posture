import { prisma } from './prisma'

export interface WhiteLabelTheme {
  appName: string
  tagline: string | null
  logoUrl: string | null
  faviconUrl: string | null
  primaryColor: string
  secondaryColor: string
  accentColor: string | null
  showBranding: boolean
  showPricing: boolean
  showPublicContent: boolean
  welcomeMessage: string | null
  supportEmail: string | null
  supportPhone: string | null
  termsUrl: string | null
  privacyUrl: string | null
}

export const defaultTheme: WhiteLabelTheme = {
  appName: 'Body Wisdom',
  tagline: 'Listen to Your Body',
  logoUrl: null,
  faviconUrl: null,
  primaryColor: '#0d9488',
  secondaryColor: '#14b8a6',
  accentColor: '#0f766e',
  showBranding: true,
  showPricing: true,
  showPublicContent: true,
  welcomeMessage: null,
  supportEmail: 'support@bodywisdom.com',
  supportPhone: null,
  termsUrl: '/terms',
  privacyUrl: '/privacy',
}

export async function getWhiteLabelConfig(organizationId: string): Promise<WhiteLabelTheme> {
  try {
    const config = await prisma.whiteLabelConfig.findUnique({
      where: { organizationId },
    })

    if (!config) {
      return defaultTheme
    }

    return {
      appName: config.appName,
      tagline: config.tagline,
      logoUrl: config.logoUrl,
      faviconUrl: config.faviconUrl,
      primaryColor: config.primaryColor,
      secondaryColor: config.secondaryColor,
      accentColor: config.accentColor,
      showBranding: config.showBranding,
      showPricing: config.showPricing,
      showPublicContent: config.showPublicContent,
      welcomeMessage: config.welcomeMessage,
      supportEmail: config.supportEmail,
      supportPhone: config.supportPhone,
      termsUrl: config.termsUrl,
      privacyUrl: config.privacyUrl,
    }
  } catch (error) {
    console.error('Failed to get white label config:', error)
    return defaultTheme
  }
}

export async function getWhiteLabelConfigByDomain(domain: string): Promise<WhiteLabelTheme | null> {
  try {
    const config = await prisma.whiteLabelConfig.findUnique({
      where: { customDomain: domain },
    })

    if (!config) {
      return null
    }

    return {
      appName: config.appName,
      tagline: config.tagline,
      logoUrl: config.logoUrl,
      faviconUrl: config.faviconUrl,
      primaryColor: config.primaryColor,
      secondaryColor: config.secondaryColor,
      accentColor: config.accentColor,
      showBranding: config.showBranding,
      showPricing: config.showPricing,
      showPublicContent: config.showPublicContent,
      welcomeMessage: config.welcomeMessage,
      supportEmail: config.supportEmail,
      supportPhone: config.supportPhone,
      termsUrl: config.termsUrl,
      privacyUrl: config.privacyUrl,
    }
  } catch (error) {
    console.error('Failed to get white label config by domain:', error)
    return null
  }
}

export function generateCSSVariables(theme: WhiteLabelTheme): string {
  return `
    :root {
      --primary: ${theme.primaryColor};
      --primary-dark: ${darkenColor(theme.primaryColor, 10)};
      --primary-light: ${lightenColor(theme.primaryColor, 10)};
      --secondary: ${theme.secondaryColor};
      --accent: ${theme.accentColor || theme.primaryColor};
    }
  `
}

function darkenColor(color: string, percent: number): string {
  const num = parseInt(color.replace('#', ''), 16)
  const amt = Math.round(2.55 * percent)
  const R = (num >> 16) - amt
  const G = (num >> 8 & 0x00FF) - amt
  const B = (num & 0x0000FF) - amt
  return '#' + (
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  ).toString(16).slice(1)
}

function lightenColor(color: string, percent: number): string {
  const num = parseInt(color.replace('#', ''), 16)
  const amt = Math.round(2.55 * percent)
  const R = (num >> 16) + amt
  const G = (num >> 8 & 0x00FF) + amt
  const B = (num & 0x0000FF) + amt
  return '#' + (
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  ).toString(16).slice(1)
}
