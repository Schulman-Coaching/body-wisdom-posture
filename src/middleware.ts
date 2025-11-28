import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/auth/login',
    '/auth/register',
    '/auth/error',
    '/auth/forgot-password',
    '/pain',
    '/balance',
    '/learn',
    '/training',
  ]

  // API routes that should be public
  const publicApiRoutes = [
    '/api/auth',
  ]

  const isPublicRoute = publicRoutes.some(route =>
    nextUrl.pathname === route || nextUrl.pathname.startsWith(route + '/')
  )

  const isPublicApiRoute = publicApiRoutes.some(route =>
    nextUrl.pathname.startsWith(route)
  )

  // Allow public routes and API routes
  if (isPublicRoute || isPublicApiRoute) {
    return NextResponse.next()
  }

  // Redirect to login if not authenticated
  if (!isLoggedIn) {
    const loginUrl = new URL('/auth/login', nextUrl.origin)
    loginUrl.searchParams.set('callbackUrl', nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Role-based access control for protected routes
  const user = req.auth?.user

  // Admin routes
  if (nextUrl.pathname.startsWith('/admin')) {
    if (user?.role !== 'super_admin') {
      return NextResponse.redirect(new URL('/', nextUrl.origin))
    }
  }

  // Organization admin routes
  if (nextUrl.pathname.startsWith('/org')) {
    if (user?.role !== 'org_admin' && user?.role !== 'super_admin') {
      return NextResponse.redirect(new URL('/', nextUrl.origin))
    }
  }

  // Practitioner routes
  if (nextUrl.pathname.startsWith('/practitioner')) {
    if (user?.role !== 'practitioner' && user?.role !== 'org_admin' && user?.role !== 'super_admin') {
      return NextResponse.redirect(new URL('/', nextUrl.origin))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$|manifest.json).*)',
  ],
}
