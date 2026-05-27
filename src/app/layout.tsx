import type { Metadata } from "next"
import { Lora, DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
})

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Törst – Lokal Ölpub i Jönköping",
  description:
    "Välkommen till Törst – din lokala ölpub mitt i Jönköping. Hantverskraftat öl, huslagad mat och en varm atmosfär. Borgmästargränd 5.",
  keywords: ["ölpub", "pub", "bar", "Jönköping", "öl", "hantverksöl", "Törst", "Borgmästargränd"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="sv"
      className={`${dmSans.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
