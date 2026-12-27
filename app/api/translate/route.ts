import { NextResponse } from "next/server"
import { z } from "zod"

const translateSchema = z.object({
  texts: z.array(z.string().max(4000)).min(1).max(60),
  target: z.enum(["id", "en"]),
})

// Server-side in-memory cache so repeated requests don't hit upstream repeatedly
const translationCache = new Map<string, string>()

async function translateSingle(text: string, target: "id" | "en"): Promise<string> {
  const trimmed = text.trim()
  if (!trimmed) return text

  const cacheKey = `${target}::${text}`
  const cached = translationCache.get(cacheKey)
  if (cached) return cached

  try {
    const sourceLang = target === "id" ? "en" : "id"
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${target}&dt=t&q=${encodeURIComponent(
      text
    )}`
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      next: { revalidate: 86400 },
    })

    if (!res.ok) return text

    const data = await res.json()
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const translated = data[0]
        .map((segment: unknown) => (Array.isArray(segment) ? String(segment[0] ?? "") : ""))
        .join("")

      if (translated) {
        if (translationCache.size > 1000) {
          translationCache.clear()
        }
        translationCache.set(cacheKey, translated)
        return translated
      }
    }
    return text
  } catch {
    return text
  }
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "Invalid JSON payload" }, { status: 400 })
  }

  const parsed = translateSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid translate request" }, { status: 400 })
  }

  const { texts, target } = parsed.data
  const translations = await Promise.all(texts.map((item) => translateSingle(item, target)))

  return NextResponse.json({ translations }, { status: 200 })
}
