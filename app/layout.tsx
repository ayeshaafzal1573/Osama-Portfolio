import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { CustomCursor } from "@/components/custom-cursor"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  metadataBase: new URL("https://Osamaafzalqadir.vercel.app"),
  title: {
    default: "Muhammad Osama | Senior Full Stack Software Engineer & MERN Specialist Karachi",
    template: "%s | Muhammad Osama",
  },
  description:
    "Muhammad Osama is a premier Full Stack Developer & Software Engineer based in Karachi. Expert in MERN stack, Next.js, React Native, FastAPI, AI automation, and scalable enterprise web & mobile architectures.",
  keywords: [
    "Muhammad Osama",
    "Muhammad Osama Qadir",
    "Full Stack Developer Karachi",
    "Software Engineer Karachi",
    "Muhammad Osama Full Stack Developer",
    "MERN Developer Pakistan",
    "Next.js React Developer",
    "React Native Mobile Developer",
    "FastAPI Python Developer",
    "Aptech Diploma Software Engineering",
    "Virtual University Pakistan Computer Science",
    "Asani.io Software Engineer",
    "Karachi Tech Portfolio",
    "AI Automation Engineer"
  ],
  authors: [{ name: "Muhammad Osama", url: "https://Osamaafzalqadir.vercel.app" }],
  creator: "Muhammad Osama",
  alternates: {
    canonical: "https://Osamaafzalqadir.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "SgBG-tA1lcg8f1-cJF3YenkDx2VBZv9evORLnIVyN2U",
  },
  icons: {
    icon: "/Osama-afzal-qadir.jpeg",
    shortcut: "/Osama-afzal-qadir.jpeg",
    apple: "/Osama-afzal-qadir.jpeg",
  },
  openGraph: {
    title: "Muhammad Osama | Full Stack Software Engineer & MERN Specialist",
    description:
      "Explore the portfolio of Muhammad Osama, a Full Stack Developer & UI/UX Designer building state-of-the-art web and mobile apps with MERN, Next.js, and FastAPI.",
    url: "https://Osamaafzalqadir.vercel.app",
    siteName: "Muhammad Osama Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Osama | Full Stack Software Engineer",
    description:
      "Full Stack Developer specializing in MERN, Next.js, React Native, and AI enterprise architectures.",
    images: ["/og.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var mode = localStorage.getItem('portfolio-theme-mode');
                  if (!mode) {
                    mode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  document.documentElement.classList.add(mode);
                } catch(e) {}
              })();
            `
          }}
        />
      </head>
      <body className="font-inter antialiased">
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
