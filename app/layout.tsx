import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hitesh Chiklonde - Mobile Developer",
  description: "Flutter developer with 3+ years of experience in mobile apps and fintech solutions",
  generator: "v0.app",
  openGraph: {
    title: "Hitesh Chiklonde - Mobile Application Developer",
    description: "Crafting beautiful and performant mobile applications with Flutter",
    url: "https://hitesh-chiklonde.vercel.app",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
