import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { BlitzProvider } from "./blitz-client"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" })

export const metadata: Metadata = {
  title: { default: "Biltz Portal", template: "%s · Biltz Portal" },
  description: "Project-tracking portal built with Blitz.js, Next.js, Prisma and MongoDB",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <BlitzProvider>
          <>{children}</>
        </BlitzProvider>
      </body>
    </html>
  )
}
