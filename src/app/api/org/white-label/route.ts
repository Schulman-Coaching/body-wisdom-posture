import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

// GET - Fetch white label config
export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.organizationId) {
      return NextResponse.json({ error: "No organization" }, { status: 400 })
    }

    const config = await prisma.whiteLabelConfig.findUnique({
      where: { organizationId: session.user.organizationId },
    })

    if (!config) {
      // Return defaults
      return NextResponse.json({
        appName: 'Body Wisdom',
        primaryColor: '#0d9488',
        secondaryColor: '#14b8a6',
        showBranding: true,
        showPricing: true,
        showPublicContent: true,
      })
    }

    return NextResponse.json(config)
  } catch (error) {
    console.error("Failed to fetch white label config:", error)
    return NextResponse.json(
      { error: "Failed to fetch config" },
      { status: 500 }
    )
  }
}

// PUT - Update white label config
export async function PUT(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (session.user.role !== 'org_admin' && session.user.role !== 'super_admin') {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    if (!session.user.organizationId) {
      return NextResponse.json({ error: "No organization" }, { status: 400 })
    }

    const body = await request.json()
    const {
      appName,
      tagline,
      logoUrl,
      faviconUrl,
      primaryColor,
      secondaryColor,
      accentColor,
      showBranding,
      showPricing,
      showPublicContent,
      welcomeMessage,
      supportEmail,
      supportPhone,
      termsUrl,
      privacyUrl,
      customDomain,
    } = body

    const config = await prisma.whiteLabelConfig.upsert({
      where: { organizationId: session.user.organizationId },
      update: {
        appName,
        tagline,
        logoUrl,
        faviconUrl,
        primaryColor,
        secondaryColor,
        accentColor,
        showBranding,
        showPricing,
        showPublicContent,
        welcomeMessage,
        supportEmail,
        supportPhone,
        termsUrl,
        privacyUrl,
        customDomain,
      },
      create: {
        organizationId: session.user.organizationId,
        appName: appName || 'Body Wisdom',
        tagline,
        logoUrl,
        faviconUrl,
        primaryColor: primaryColor || '#0d9488',
        secondaryColor: secondaryColor || '#14b8a6',
        accentColor,
        showBranding: showBranding ?? true,
        showPricing: showPricing ?? true,
        showPublicContent: showPublicContent ?? true,
        welcomeMessage,
        supportEmail,
        supportPhone,
        termsUrl,
        privacyUrl,
        customDomain,
      },
    })

    return NextResponse.json(config)
  } catch (error) {
    console.error("Failed to update white label config:", error)
    return NextResponse.json(
      { error: "Failed to update config" },
      { status: 500 }
    )
  }
}
