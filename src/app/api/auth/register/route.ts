import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name, organizationCode } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      )
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // Check for organization code (B2B registration)
    let organizationId: string | undefined
    if (organizationCode) {
      const org = await prisma.organization.findFirst({
        where: {
          slug: organizationCode.toLowerCase(),
          status: "active",
        },
      })
      if (org) {
        organizationId = org.id
      }
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        organizationId,
        role: "user",
      },
    })

    // Track analytics event
    await prisma.analyticsEvent.create({
      data: {
        userId: user.id,
        eventType: "registration",
        eventName: "user_registered",
        eventData: JSON.stringify({
          source: organizationCode ? "b2b" : "direct",
          organizationId,
        }),
        organizationId,
      },
    })

    return NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    )
  }
}
