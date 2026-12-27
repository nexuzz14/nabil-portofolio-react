"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { defaultSkills, type PortfolioSkill } from "@/lib/portfolio-data"
import { useLanguage } from "./language-provider"
import {
  SiReact, SiNextdotjs, SiLaravel, SiTailwindcss, SiTypescript,
  SiJavascript, SiPython, SiPhp, SiMysql, SiPostgresql,
  SiSupabase, SiGit, SiDocker, SiFigma, SiVercel,
  SiGithub, SiHtml5, SiCss, SiNodedotjs, SiBootstrap,
  SiFlutter, SiDart, SiFirebase, SiWordpress, SiVuedotjs,
  SiAngular, SiSvelte, SiRust, SiGo, SiKotlin,
  SiSwift, SiRuby, SiDjango, SiExpress, SiMongodb,
  SiRedis, SiGraphql, SiLinux,
  SiNginx, SiJquery, SiSass, SiVite, SiWebpack,
  SiPrisma, SiStripe, SiTrello, SiJira, SiNotion,
  SiPostman, SiInertia, SiLivewire, SiAlpinedotjs,
  SiFilament, SiNestjs, SiSqlite, SiCloudflare, SiVitest,
} from "react-icons/si"
import type { IconType } from "react-icons"
import { FaAws } from "react-icons/fa"

const skillIconsMap: Record<string, IconType> = {
  "react": SiReact,
  "react.js": SiReact,
  "reactjs": SiReact,
  "next.js": SiNextdotjs,
  "nextjs": SiNextdotjs,
  "next": SiNextdotjs,
  "laravel": SiLaravel,
  "tailwind css": SiTailwindcss,
  "tailwind": SiTailwindcss,
  "tailwindcss": SiTailwindcss,
  "typescript": SiTypescript,
  "javascript": SiJavascript,
  "python": SiPython,
  "php": SiPhp,
  "mysql": SiMysql,
  "postgresql": SiPostgresql,
  "postgres": SiPostgresql,
  "supabase": SiSupabase,
  "git": SiGit,
  "docker": SiDocker,
  "figma": SiFigma,
  "vercel": SiVercel,
  "github": SiGithub,
  "html": SiHtml5,
  "html5": SiHtml5,
  "css": SiCss,
  "css3": SiCss,
  "node.js": SiNodedotjs,
  "nodejs": SiNodedotjs,
  "node": SiNodedotjs,
  "bootstrap": SiBootstrap,
  "flutter": SiFlutter,
  "dart": SiDart,
  "firebase": SiFirebase,
  "wordpress": SiWordpress,
  "vue": SiVuedotjs,
  "vue.js": SiVuedotjs,
  "vuejs": SiVuedotjs,
  "angular": SiAngular,
  "svelte": SiSvelte,
  "rust": SiRust,
  "go": SiGo,
  "golang": SiGo,
  "kotlin": SiKotlin,
  "swift": SiSwift,
  "ruby": SiRuby,
  "django": SiDjango,
  "express": SiExpress,
  "express.js": SiExpress,
  "expressjs": SiExpress,
  "mongodb": SiMongodb,
  "mongo": SiMongodb,
  "redis": SiRedis,
  "graphql": SiGraphql,
  "aws": FaAws,
  "linux": SiLinux,
  "nginx": SiNginx,
  "jquery": SiJquery,
  "sass": SiSass,
  "scss": SiSass,
  "vite": SiVite,
  "webpack": SiWebpack,
  "prisma": SiPrisma,
  "stripe": SiStripe,
  "trello": SiTrello,
  "jira": SiJira,
  "notion": SiNotion,
  "postman": SiPostman,
  "inertia": SiInertia,
  "inertia.js": SiInertia,
  "inertiajs": SiInertia,
  "livewire": SiLivewire,
  "alpine.js": SiAlpinedotjs,
  "alpinejs": SiAlpinedotjs,
  "filament": SiFilament,
  "filamentphp": SiFilament,
  "nestjs": SiNestjs,
  "sqlite": SiSqlite,
  "cloudflare": SiCloudflare,
  "cloudflare d1": SiCloudflare,
  "cloudflare r2": SiCloudflare,
  "vitest": SiVitest,
}

function getSkillIcon(name: string): IconType | null {
  const key = name.toLowerCase().trim()
  return skillIconsMap[key] || null
}

export default function Skills({ initialSkills }: { initialSkills?: PortfolioSkill[] }) {
  const { t } = useLanguage()
  const [skills, setSkills] = useState<PortfolioSkill[]>(initialSkills ?? defaultSkills)
  const [loading, setLoading] = useState(!initialSkills)

  useEffect(() => {
    if (initialSkills) return
    async function fetchSkills() {
      try {
        const { data, error } = await supabase
          .from("skills")
          .select("*")
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: true })

        if (error) throw error
        if (data && data.length > 0) setSkills(data)
      } catch (err) {
        console.error("Error fetching skills:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchSkills()
  }, [initialSkills])

  const categories = Array.from(new Set(skills.map((s) => s.category)))
  const skillCategories = categories.map((cat) => ({
    title: cat,
    skills: skills.filter((s) => s.category === cat).map((s) => s.name),
  }))

  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          {t.skills.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.skills.title}
        </h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-24">
          <div className="w-7 h-7 border-t-2 border-primary rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-border bg-card dark:bg-card/60 p-5 shadow-sm shadow-slate-200/60 dark:shadow-none"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2" aria-label={`Skills in ${category.title}`}>
                {category.skills.map((skill) => {
                  const Icon = getSkillIcon(skill)
                  return (
                    <li key={skill}>
                      <div className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-muted/50 dark:bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:border-primary/40 hover:text-primary">
                        {Icon ? (
                          <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                        ) : (
                          <span className="font-mono text-[10px] text-primary">
                            {skill.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <span>{skill}</span>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
