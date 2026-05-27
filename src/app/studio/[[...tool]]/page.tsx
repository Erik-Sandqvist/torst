import type { Metadata, Viewport } from "next"
import StudioWrapper from "./StudioWrapper"

export const metadata: Metadata = {
  title: "Törst CMS",
  robots: "noindex",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function StudioPage() {
  return <StudioWrapper />
}
