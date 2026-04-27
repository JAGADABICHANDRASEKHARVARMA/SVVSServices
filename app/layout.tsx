import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SVVS Deliverence - Connecting Hearts Across Continents",
  description:
    "Custom pooja mandirs, homemade Indian pickles, traditional snacks, clothing orders, and reliable parcel delivery from India to USA. Your trusted partner for authentic Indian products.",
  keywords:
    "Send parcels from India to USA, Custom pooja mandir for NRI, Homemade Indian pickles delivery abroad, Indian traditional snacks USA, Shopping assistance India, Parcel collection delivery service",
  authors: [{ name: "SVVS Deliverence" }],
  openGraph: {
    title: "SVVS Deliverence - Connecting Hearts Across Continents",
    description: "Custom pooja mandirs, homemade Indian pickles, and reliable parcel delivery from India to USA",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SVVS Deliverence - Connecting Hearts Across Continents",
    description: "Custom pooja mandirs, homemade Indian pickles, and reliable parcel delivery from India to USA",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
