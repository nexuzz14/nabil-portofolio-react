"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { defaultExperiences, type PortfolioExperience } from "@/lib/portfolio-data"
import { useAutoTranslate, useLanguage } from "./language-provider"

export default function Experience({
  initialExperiences,
}: {
  initialExperiences?: PortfolioExperience[]
}) {
  const { t } = useLanguage()
  const [experience, setExperience] = useState<PortfolioExperience[]>(
    initialExperiences ?? defaultExperiences
  )
  const [loading, setLoading] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    if (initialExperiences) return
    async function fetchExperience() {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from("experiences")
          .select("*")
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: true })

        if (error) throw error
        if (data && data.length > 0) setExperience(data)
      } catch (err) {
        console.error("Error fetching experience:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchExperience()
  }, [initialExperiences])

  const collapsedExperience = experience.slice(0, 3)
  const displayedExperience = isExpanded ? experience : collapsedExperience
  const showToggleBtn = experience.length > collapsedExperience.length

  const flatStatuses = displayedExperience.map((item) => item.status || "")
  const flatAchievements = displayedExperience.flatMap((item) => item.achievements || [])
  const translatedAll = useAutoTranslate([...flatStatuses, ...flatAchievements])
  const translatedStatuses = translatedAll.slice(0, flatStatuses.length)
  const translatedAchievements = translatedAll.slice(flatStatuses.length)
  let achCursor = 0

  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          {t.experience.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.experience.title}
        </h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-32">
          <div className="w-7 h-7 border-t-2 border-primary rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {displayedExperience.map((item, itemIdx) => (
            <article
              key={item.id}
              className="rounded-xl border border-border bg-card dark:bg-card/60 p-5 sm:p-6 shadow-sm shadow-slate-200/60 dark:shadow-none transition-all hover:border-primary/40 hover:shadow-md dark:hover:shadow-none"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mt-0.5">
                    <span className="font-medium text-foreground/85">{item.company}</span>
                    {item.location && (
                      <>
                        <span>·</span>
                        <span>{item.location}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                  {item.status && (
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                        item.status.toLowerCase() === "active" ||
                        item.status.toLowerCase() === "present"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25"
                          : "bg-muted/60 text-muted-foreground border-border/60"
                      }`}
                    >
                      {translatedStatuses[itemIdx] || item.status}
                    </span>
                  )}
                </div>
              </div>

              {item.achievements && item.achievements.length > 0 && (
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.achievements.map((achievement, index) => {
                    const text = translatedAchievements[achCursor++] ?? achievement
                    return (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                        <span>{text}</span>
                      </li>
                    )
                  })}
                </ul>
              )}

              {item.skills && item.skills.length > 0 && (
                <ul className="mt-4 pt-4 border-t border-border/50 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {item.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-flex items-center rounded-md bg-muted/70 border border-border/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}

      {!loading && showToggleBtn && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-5 py-2 rounded-lg border border-border/80 bg-card text-sm font-medium text-foreground hover:bg-muted/60 transition-colors"
          >
            {isExpanded ? t.experience.showLess : t.experience.showMore}
          </button>
        </div>
      )}
    </section>
  )
}
