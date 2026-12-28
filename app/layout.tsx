import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/lib/language-context"

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
})

// One display family that covers English, Turkish and Arabic
const display = Alexandria({
  subsets: ["latin", "latin-ext", "arabic"],
  variable: "--font-display",
})

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
})

const title = "Ahmad Munir Malak | Full Stack Developer"
const description =
  "Full stack developer with 4+ years of experience in .NET, Node.js, React and Next.js. Work includes Triplenso, Hafiz Platform and the Maragi Charity Organization website."

function siteUrl() {
  try {
    return new URL(process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? "")
  } catch {
    return undefined
  }
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title,
  description,
  keywords: [
    "Ahmad Munir Malak",
    "Full Stack Developer",
    ".NET",
    "Node.js",
    "NestJS",
    "React",
    "Next.js",
    "TypeScript",
    "Computer Engineering",
  ],
  authors: [{ name: "Ahmad Munir Malak" }],
  creator: "Ahmad Munir Malak",
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: "Ahmad Munir Malak",
    images: [{ url: "/photo.jpg", width: 1024, height: 1040, alt: "Ahmad Munir Malak" }],
  },
  twitter: { card: "summary", title, description, images: ["/photo.jpg"] },
  robots: { index: true, follow: true },
}

// Runs before the first paint: applies the saved theme and text direction so the page does not flash
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("portfolio-theme");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.classList.add(t);var l=localStorage.getItem("language");if(l==="ar"||l==="tr"){d.lang=l;d.dir=l==="ar"?"rtl":"ltr"}}catch(e){}})()`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${display.variable} ${plexArabic.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <ThemeProvider defaultTheme="system">
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
