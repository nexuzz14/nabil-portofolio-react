"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { defaultProfile, DEFAULT_CV_PATH, type PortfolioProfile } from "@/lib/portfolio-data"
import { useAutoTranslate, useLanguage } from "./language-provider"
import { ArrowUpRight, Layers, Server, ShieldCheck } from "lucide-react"

const pillarIcons = [Server, Layers, ShieldCheck]

export default function About({ initialProfile }: { initialProfile?: PortfolioProfile }) {
  const [profile, setProfile] = useState<PortfolioProfile>(initialProfile ?? defaultProfile)
  const { t } = useLanguage()
  const [translatedFullBio] = useAutoTranslate([profile.full_bio || ""])

  useEffect(() => {
    if (initialProfile) return
    async function fetchProfile() {
      try {
        const { data } = await supabase.from("profile").select("*").limit(1).single()
        if (data && data.full_bio) setProfile(data)
      } catch {}
    }
    fetchProfile()
  }, [initialProfile])

  return (
    <section id="about" className="scroll-mt-24">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          {t.about.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.about.title}
        </h2>
      </div>

      <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl whitespace-pre-wrap">
        {translatedFullBio}
      </div>

      {(profile.resume_url || DEFAULT_CV_PATH) && (
        <div className="mt-6">
          <a
            href={profile.resume_url || DEFAULT_CV_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
          >
            <span>{t.about.resumeCta}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      )}

      {/* Engineering Focus Pillars */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        {t.about.pillars.map((pillar, index) => {
          const Icon = pillarIcons[index] ?? Server
          return (
            <div
              key={pillar.title}
              className="rounded-xl border border-border bg-card dark:bg-card/60 p-5 shadow-sm shadow-slate-200/60 dark:shadow-none transition-all hover:border-primary/40 hover:shadow-md dark:hover:shadow-none"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-2">{pillar.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
