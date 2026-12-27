"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Language = "en" | "id"

const translations = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      certificates: "Certificates",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      availability: "Open to Remote Full Stack & Backend Roles",
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      specHeader: "engineer.profile.ts",
      specStatus: "AVAILABLE",
      specRoleLabel: "role",
      specRoleValue: "Full Stack Developer",
      specBaseLabel: "location",
      specBaseValue: "Semarang, ID · Remote (UTC+7)",
      specEduLabel: "education",
      specEduValue: "B.Sc. Informatics · UNNES",
      specCurrentLabel: "current",
      specCurrentValue: "Web Dev Intern @ CV DBKLIK",
      specCertLabel: "certified",
      specCertValue: "BNSP Junior Programmer",
      specStackTitle: "core_stack",
      specBackend: "backend",
      specFrontend: "frontend",
      specData: "data",
      specTesting: "testing",
    },
    about: {
      eyebrow: "01 / OVERVIEW",
      title: "About Me",
      resumeCta: "View Full Resume (PDF)",
      pillars: [
        {
          title: "Backend & API Architecture",
          description:
            "Designing secure REST APIs, HMAC-SHA256 marketplace integrations, RBAC, and queue-driven sync pipelines with Laravel & NestJS.",
        },
        {
          title: "Full-Stack Product Delivery",
          description:
            "Shipping end-to-end web & cross-platform apps using React, Next.js, Flutter, and Supabase — built for real operational workflows.",
        },
        {
          title: "Testing & Reliability",
          description:
            "Backing critical business logic with PHPUnit regression suites, Playwright E2E tests, pgTAP database tests, and clean Git PR reviews.",
        },
      ],
    },
    projects: {
      eyebrow: "02 / SELECTED WORK",
      featuredTitle: "Featured Projects",
      allTitle: "All Projects",
      allSubtitle:
        "A curated archive of freelance client deliveries, backend systems, and full-stack web applications.",
      viewAll: "View All Projects",
      filterAll: "All",
      visitLive: "Live Demo",
      viewSource: "Source Code",
      architectureBadge: "SYSTEM ARCHITECTURE",
      noProjects: "No projects found in this category.",
    },
    experience: {
      eyebrow: "03 / CAREER",
      title: "Work Experience",
      showMore: "Show More Experience",
      showLess: "Show Less",
    },
    skills: {
      eyebrow: "04 / STACK",
      title: "Skills & Technologies",
    },
    certificates: {
      eyebrow: "05 / CREDENTIALS",
      title: "Certifications & Achievements",
      viewCredential: "View Credential",
      pdfFile: "PDF Certificate",
    },
    education: {
      eyebrow: "06 / ACADEMICS",
      title: "Education",
      grade: "Grade",
      showMore: "Show More Education",
      showLess: "Show Less",
    },
    contact: {
      eyebrow: "07 / CONTACT",
      title: "Get In Touch",
      heading: "Let's discuss engineering roles or technical collaborations.",
      subtitle:
        "Open to remote Backend & Full Stack opportunities, technical discussions, or selective freelance engineering projects.",
      directChannels: "Direct Channels",
      sendMessageTitle: "Send a Message",
      whatsappBtn: "Chat on WhatsApp",
      whatsappDefaultText:
        "Hi Nabil, I came across your portfolio and would like to connect regarding an opportunity.",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      phonePlaceholder: "WhatsApp / Phone (Optional)",
      messagePlaceholder: "Tell me about the role, project, or question...",
      submitBtn: "Send Message",
      sentBtn: "Message Sent",
      errorMsg: "Failed to send message. Please try again or reach out via email.",
    },
    footer: {
      builtWith: "Built with Next.js, Tailwind CSS & Supabase.",
      rights: "All rights reserved.",
    },
  },
  id: {
    nav: {
      about: "Tentang",
      projects: "Proyek",
      experience: "Pengalaman",
      skills: "Keahlian",
      certificates: "Sertifikasi",
      education: "Pendidikan",
      contact: "Kontak",
    },
    hero: {
      availability: "Terbuka untuk Posisi Remote Full Stack & Backend",
      viewProjects: "Lihat Proyek",
      downloadCv: "Unduh CV",
      specHeader: "engineer.profile.ts",
      specStatus: "TERSEDIA",
      specRoleLabel: "peran",
      specRoleValue: "Full Stack Developer",
      specBaseLabel: "lokasi",
      specBaseValue: "Semarang, ID · Remote (WIB)",
      specEduLabel: "studi",
      specEduValue: "S1 Teknik Informatika · UNNES",
      specCurrentLabel: "saat ini",
      specCurrentValue: "Web Dev Intern @ CV DBKLIK",
      specCertLabel: "sertifikasi",
      specCertValue: "BNSP Junior Programmer",
      specStackTitle: "core_stack",
      specBackend: "backend",
      specFrontend: "frontend",
      specData: "database",
      specTesting: "testing",
    },
    about: {
      eyebrow: "01 / RINGKASAN",
      title: "Tentang Saya",
      resumeCta: "Lihat CV Lengkap (PDF)",
      pillars: [
        {
          title: "Arsitektur Backend & API",
          description:
            "Merancang REST API yang aman, integrasi API marketplace (HMAC-SHA256), RBAC, dan background queue dengan Laravel & NestJS.",
        },
        {
          title: "Pengembangan Full-Stack",
          description:
            "Membangun aplikasi web & cross-platform end-to-end dengan React, Next.js, Flutter, dan Supabase untuk kebutuhan operasional nyata.",
        },
        {
          title: "Testing & Keandalan Sistem",
          description:
            "Menjaga kualitas kode dengan PHPUnit regression test, Playwright E2E, pgTAP database test, serta alur review Git PR yang rapi.",
        },
      ],
    },
    projects: {
      eyebrow: "02 / KARYA PILIHAN",
      featuredTitle: "Proyek Unggulan",
      allTitle: "Semua Proyek",
      allSubtitle:
        "Arsip proyek freelance klien, sistem backend, dan aplikasi web full-stack yang telah dibangun.",
      viewAll: "Lihat Semua Proyek",
      filterAll: "Semua",
      visitLive: "Demo Langsung",
      viewSource: "Kode Sumber",
      architectureBadge: "ARSITEKTUR SISTEM",
      noProjects: "Belum ada proyek di kategori ini.",
    },
    experience: {
      eyebrow: "03 / KARIER",
      title: "Pengalaman Kerja",
      showMore: "Lihat Pengalaman Lainnya",
      showLess: "Tampilkan Lebih Sedikit",
    },
    skills: {
      eyebrow: "04 / TEKNOLOGI",
      title: "Keahlian & Teknologi",
    },
    certificates: {
      eyebrow: "05 / KREDENSIAL",
      title: "Sertifikasi & Prestasi",
      viewCredential: "Lihat Sertifikat",
      pdfFile: "Sertifikat PDF",
    },
    education: {
      eyebrow: "06 / AKADEMIK",
      title: "Pendidikan",
      grade: "Nilai",
      showMore: "Lihat Pendidikan Lainnya",
      showLess: "Tampilkan Lebih Sedikit",
    },
    contact: {
      eyebrow: "07 / KONTAK",
      title: "Hubungi Saya",
      heading: "Mari berdiskusi tentang peluang kerja atau kolaborasi teknis.",
      subtitle:
        "Terbuka untuk posisi remote Backend & Full Stack Developer, diskusi teknis, maupun kolaborasi proyek terpilih.",
      directChannels: "Kontak Langsung",
      sendMessageTitle: "Kirim Pesan",
      whatsappBtn: "Chat via WhatsApp",
      whatsappDefaultText:
        "Halo Nabil, saya melihat portofolio Anda dan tertarik untuk berdiskusi lebih lanjut.",
      namePlaceholder: "Nama Anda",
      emailPlaceholder: "Email Anda",
      phonePlaceholder: "WhatsApp / Telepon (Opsional)",
      messagePlaceholder: "Ceritakan tentang posisi, proyek, atau pertanyaan Anda...",
      submitBtn: "Kirim Pesan",
      sentBtn: "Pesan Terkirim",
      errorMsg: "Gagal mengirim pesan. Silakan coba lagi atau hubungi lewat email.",
    },
    footer: {
      builtWith: "Dibangun dengan Next.js, Tailwind CSS & Supabase.",
      rights: "Hak cipta dilindungi.",
    },
  },
} as const

type Translations = (typeof translations)[Language]

interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("portfolio-lang")
      if (saved === "en" || saved === "id") {
        setLanguageState(saved)
      }
    } catch {
      // Ignore storage access issues
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    try {
      window.localStorage.setItem("portfolio-lang", lang)
    } catch {
      // Ignore storage access issues
    }
  }

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "id" : "en")
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    return {
      language: "en" as Language,
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: translations.en,
    }
  }
  return ctx
}

const CLIENT_CACHE_KEY = "portfolio-auto-translate-v2"
let memoryTranslationCache: Record<string, string> | null = null

function getClientCache(): Record<string, string> {
  if (memoryTranslationCache) return memoryTranslationCache
  try {
    const raw = window.localStorage.getItem(CLIENT_CACHE_KEY)
    memoryTranslationCache = raw ? JSON.parse(raw) : {}
  } catch {
    memoryTranslationCache = {}
  }
  return memoryTranslationCache!
}

function saveClientCache(cache: Record<string, string>) {
  memoryTranslationCache = cache
  try {
    window.localStorage.setItem(CLIENT_CACHE_KEY, JSON.stringify(cache))
  } catch {
    // Ignore quota errors
  }
}

/**
 * Automatically translates dynamic Supabase strings when language === "id".
 * Returns original English strings immediately when language === "en".
 */
export function useAutoTranslate(texts: string[]): string[] {
  const { language } = useLanguage()
  const serializedKey = JSON.stringify(texts)
  const [translated, setTranslated] = useState<string[]>(texts)

  useEffect(() => {
    const input: string[] = JSON.parse(serializedKey)
    if (language === "en" || input.length === 0) {
      setTranslated(input)
      return
    }

    const cache = getClientCache()
    const missingIndices: number[] = []
    const missingTexts: string[] = []

    const initialResult = input.map((text, idx) => {
      if (!text || !text.trim()) return text
      const cached = cache[`${language}::${text}`]
      if (cached) return cached
      missingIndices.push(idx)
      missingTexts.push(text)
      return text
    })

    setTranslated(initialResult)
    if (missingTexts.length === 0) return

    let cancelled = false

    async function runTranslate() {
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texts: missingTexts, target: language }),
        })
        if (!res.ok) return
        const data = await res.json()
        if (!Array.isArray(data?.translations) || cancelled) return

        const nextCache = { ...getClientCache() }
        const finalResult = [...initialResult]
        missingIndices.forEach((origIdx, i) => {
          const out = data.translations[i] || input[origIdx]
          finalResult[origIdx] = out
          nextCache[`${language}::${input[origIdx]}`] = out
        })
        saveClientCache(nextCache)
        if (!cancelled) setTranslated(finalResult)
      } catch {
        // Fallback silently to original English text
      }
    }

    runTranslate()
    return () => {
      cancelled = true
    }
  }, [language, serializedKey])

  return language === "en" ? texts : translated
}
