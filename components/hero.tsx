"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { defaultProfile, DEFAULT_CV_PATH, type PortfolioProfile } from "@/lib/portfolio-data"
import { useAutoTranslate, useLanguage } from "./language-provider"
import Image from "next/image"

export default function Hero({ initialProfile }: { initialProfile?: PortfolioProfile }) {
  const [profile, setProfile] = useState<PortfolioProfile>(initialProfile ?? defaultProfile)
  const { t } = useLanguage()

  useEffect(() => {
    if (initialProfile) return
    async function fetchProfile() {
      try {
        const { data } = await supabase.from("profile").select("*").limit(1).single()
        if (data) setProfile(data)
      } catch (err) {
        console.error("Error fetching profile:", err)
      }
    }
    fetchProfile()
  }, [initialProfile])

  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  const headline = profile.role || defaultProfile.role
  const bioText = profile.bio || defaultProfile.bio
  const [translatedHeadline, translatedBio] = useAutoTranslate([headline, bioText])

  return (
    <section id="hero" className="pt-8 sm:pt-14 pb-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Positioning & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{t.hero.availability}</span>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-sm text-muted-foreground">
                {profile.name || defaultProfile.name}
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
                {translatedHeadline.split("*").map((text: string, i: number) =>
                  i % 2 === 1 ? (
                    <span key={i} className="text-primary">
                      {text}
                    </span>
                  ) : (
                    <span key={i}>{text}</span>
                  )
                )}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
              {translatedBio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                {t.hero.viewProjects}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={profile.resume_url || DEFAULT_CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                download="CV_Muhammad_Nabil_Cahya_Firdaus_Dec2026.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-card border border-border/80 text-foreground rounded-lg text-sm font-medium hover:bg-muted/60 transition-colors"
              >
                <Download className="w-4 h-4" />
                {t.hero.downloadCv}
              </a>
            </div>

            {/* Quick Developer Links */}
            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono text-muted-foreground">
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>github/nexuzz14</span>
                </a>
              )}
              {profile.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>in/mnabilcf</span>
                </a>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                </a>
              )}
            </div>
          </div>

          {/* Right: Engineering Spec Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-card dark:bg-card/80 backdrop-blur-sm shadow-md shadow-slate-200/70 dark:shadow-none overflow-hidden">
              {/* Card Title Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/70 bg-muted/60 dark:bg-muted/30">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-border" />
                    <span className="w-2.5 h-2.5 rounded-full bg-border" />
                    <span className="w-2.5 h-2.5 rounded-full bg-border" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground ml-1">
                    {t.hero.specHeader}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {profile.avatar_url && (
                    <div className="relative w-5 h-5 rounded-full overflow-hidden border border-border">
                      <Image
                        src={profile.avatar_url}
                        alt={profile.name || "Avatar"}
                        fill
                        sizes="20px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {t.hero.specStatus}
                  </span>
                </div>
              </div>

              {/* Spec Body */}
              <div className="p-5 font-mono text-xs space-y-4">
                <div className="space-y-2">
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specRoleLabel}</span>
                    <span className="col-span-8 text-foreground font-medium">
                      {t.hero.specRoleValue}
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specBaseLabel}</span>
                    <span className="col-span-8 text-foreground">{t.hero.specBaseValue}</span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specEduLabel}</span>
                    <span className="col-span-8 text-foreground">{t.hero.specEduValue}</span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">
                      {t.hero.specCurrentLabel}
                    </span>
                    <span className="col-span-8 text-primary font-medium">
                      {t.hero.specCurrentValue}
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specCertLabel}</span>
                    <span className="col-span-8 text-foreground">{t.hero.specCertValue}</span>
                  </div>
                </div>

                <div className="border-t border-border/60 pt-3.5 space-y-2">
                  <p className="text-[11px] text-muted-foreground uppercase tracking-wider">
                    {t.hero.specStackTitle}
                  </p>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specBackend}</span>
                    <span className="col-span-8 text-foreground">
                      Laravel · NestJS · Node.js
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specFrontend}</span>
                    <span className="col-span-8 text-foreground">
                      React · Next.js · Flutter
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specData}</span>
                    <span className="col-span-8 text-foreground">
                      PostgreSQL · MySQL · Supabase
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <span className="col-span-4 text-muted-foreground">{t.hero.specTesting}</span>
                    <span className="col-span-8 text-foreground">
                      PHPUnit · Playwright · pgTAP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
