import type { Metadata, Viewport } from "next"
import "./globals.css"
import Header from "@/components/Header"
import WhatsAppButton from "@/components/WhatsAppButton"
import SessionProvider from "@/components/SessionProvider"

export const metadata: Metadata = {
  title: "Body Wisdom - Listen to Your Body",
  description: "Discover what your posture reveals about your body. Learn to listen to your greatest teacher.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Body Wisdom",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0d9488",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 antialiased">
        <SessionProvider>
          <Header />
          <main className="pb-20">{children}</main>
          <footer className="bg-white border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-4 py-6">
              <div className="text-center">
                <p className="text-base text-gray-600">
                  Your body has wisdom. We help you hear it.
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Body Wisdom Posture Analysis
                </p>
              </div>
            </div>
          </footer>
          <WhatsAppButton
            phoneNumber={process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ''}
            defaultMessage="Hi! I'd like to learn more about Body Wisdom training programs."
            showWidget={true}
          />
        </SessionProvider>
      </body>
    </html>
  )
}
