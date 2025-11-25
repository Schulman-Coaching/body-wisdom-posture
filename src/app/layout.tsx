import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/Header"

export const metadata: Metadata = {
  title: "Body Wisdom - Listen to Your Body",
  description: "Discover what your posture reveals about your body. Learn to listen to your greatest teacher.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 antialiased">
        <Header />
        <main>{children}</main>
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="text-center">
              <p className="text-lg text-gray-600">
                Your body has wisdom. We help you hear it.
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Body Wisdom Posture Analysis
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
