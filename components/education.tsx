"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { defaultEducation, type PortfolioEducation } from "@/lib/portfolio-data"
import { useAutoTranslate, useLanguage } from "./language-provider"

export default function Education({
  initialEducation,
}: {
  initialEducation?: PortfolioEducation[]
}) {
  const { t } = useLanguage()
  const [education, setEducation] = useState<PortfolioEducation[]>(
    initialEducation ?? defaultEducation
  )
  const [loading, setLoading] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    if (initialEducation) return
    async function fetchEducation() {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from("education")
          .select("*")
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: true })

        if (error) throw error
        if (data && data.length > 0) setEducation(data)
      } catch (err) {
        console.error("Error fetching education:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchEducation()
  }, [initialEducation])

  const collapsedEducation = education.slice(0, 2)
  const displayedEducation = isExpanded ? education : collapsedEducation
  const showToggleBtn = education.length > collapsedEducation.length

  const flatDegrees = displayedEducation.map((item) => item.degree || "")
  const flatStatuses = displayedEducation.map((item) => item.status || "")
  const flatAchievements = displayedEducation.flatMap((item) => item.achievements || [])
  const translatedAll = useAutoTranslate([...flatDegrees, ...flatStatuses, ...flatAchievements])
  const translatedDegrees = translatedAll.slice(0, flatDegrees.length)
  const translatedStatuses = translatedAll.slice(
    flatDegrees.length,
    flatDegrees.length + flatStatuses.length
  )
  const translatedAchievements = translatedAll.slice(flatDegrees.length + flatStatuses.length)
  let achCursor = 0

  return (
    <section id="education" className="scroll-mt-24">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          {t.education.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.education.title}
        </h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-32">
          <div className="w-7 h-7 border-t-2 border-primary rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {displayedEducation.map((item, itemIdx) => {
            const grade = item.avg || item.gpa
            return (
              <article
                key={item.id}
                className="rounded-xl border border-border bg-card dark:bg-card/60 p-5 sm:p-6 shadow-sm shadow-slate-200/60 dark:shadow-none transition-all hover:border-primary/40 hover:shadow-md dark:hover:shadow-none"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                        {item.institution}
                      </h3>
                      {item.status && (
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                          {translatedStatuses[itemIdx] || item.status}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mt-0.5">
                      <span className="font-medium text-foreground/85">
                        {translatedDegrees[itemIdx] || item.degree}
                      </span>
                      {grade && (
                        <>
                          <span>·</span>
                          <span className="font-mono text-xs">
                            {t.education.grade}: {grade}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground shrink-0">
                    {item.period}
                  </div>
                </div>

                {item.achievements && item.achievements.length > 0 && (
                  <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed mt-3">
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

                {item.coursework && item.coursework.length > 0 && (
                  <ul
                    className="mt-4 pt-4 border-t border-border/50 flex flex-wrap gap-1.5"
                    aria-label="Coursework"
                  >
                    {item.coursework.map((course) => (
                      <li key={course}>
                        <span className="inline-flex items-center rounded-md bg-muted/70 border border-border/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {course}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      )}

      {!loading && showToggleBtn && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-5 py-2 rounded-lg border border-border/80 bg-card text-sm font-medium text-foreground hover:bg-muted/60 transition-colors"
          >
            {isExpanded ? t.education.showLess : t.education.showMore}
          </button>
        </div>
      )}
    </section>
  )
}
