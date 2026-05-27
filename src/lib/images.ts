import fs from "fs"
import path from "path"

const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i

export function getFirstImage(folder: string): string | null {
  try {
    const dir = path.join(process.cwd(), "public", "images", folder)
    const file = fs.readdirSync(dir).find((f) => IMAGE_EXT.test(f))
    return file ? `/images/${folder}/${file}` : null
  } catch {
    return null
  }
}

export function getAllImages(folder: string): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "images", folder)
    return fs
      .readdirSync(dir)
      .filter((f) => IMAGE_EXT.test(f))
      .map((f) => `/images/${folder}/${f}`)
  } catch {
    return []
  }
}
