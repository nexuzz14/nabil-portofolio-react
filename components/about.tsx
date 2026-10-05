"use client"

import { useEffect, useState, useRef } from "react"
import { supabase } from "@/lib/supabase"
import { motion, useInView } from "framer-motion"
import { Folder, Briefcase, Cpu } from "lucide-react"

interface AboutProfile {
  full_bio: string
  resume_url?: string
}

function AnimatedCounter({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (value > 0 && isInView && !hasAnimated.current) {
      hasAnimated.current = true
      const count = { val: 0 }
      const duration = 2000
      const start = performance.now()

      function step(now: number) {
        const elapsed = now - start
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
        count.val = Math.round(eased * value)
        setDisplayValue(count.val)
        if (progress < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }
  }, [value, isInView])

  return <span ref={ref}>{displayValue}</span>
}

const defaultAboutProfile: AboutProfile = {
  full_bio: "Muhammad Nabil Cahya Firdaus (M Nabil CF) adalah seorang Full-Stack Developer dan Freelance Engineer yang berfokus pada pengembangan solusi web modern, responsif, dan berkinerja tinggi. Berpengalaman luas dalam ekosistem pengembangan terkini seperti Laravel, React.js, Next.js, TypeScript, Node.js, serta integrasi cloud database Supabase dan PostgreSQL.\n\nDengan komitmen pada clean code, arsitektur yang skalabel, dan Search Engine Optimization (SEO), saya membangun aplikasi web yang memberikan pengalaman pengguna luar biasa dan siap mendorong pertumbuhan bisnis Anda."
}

export default function About() {
  const [profile, setProfile] = useState<AboutProfile>(defaultAboutProfile)
  const [stats, setStats] = useState({ projects: 6, experiences: 4, skills: 12 })

  useEffect(() => {
    async function fetchProfile() {
      try {
        const { data } = await supabase.from('profile').select('*').limit(1).single()
        if (data && data.full_bio) setProfile(data)
      } catch {}
    }
    fetchProfile()
  }, [])

  useEffect(() => {
    async function fetchStats() {
      try {
        const [projectsRes, experiencesRes, skillsRes] = await Promise.all([
          supabase.from('projects').select('*'),
          supabase.from('experiences').select('*'),
          supabase.from('skills').select('*'),
        ])
        setStats({
          projects: projectsRes.data?.length || 6,
          experiences: experiencesRes.data?.length || 4,
          skills: skillsRes.data?.length || 12,
        })
      } catch {}
    }
    fetchStats()
  }, [])

  const statItems = [
    { label: "Projects Completed", value: stats.projects, icon: Folder },
    { label: "Work Experiences", value: stats.experiences, icon: Briefcase },
    { label: "Tech Skills", value: stats.skills, icon: Cpu },
  ]

  return (
    <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4">About Me</h2>
        <div className="w-20 h-1 bg-primary rounded-full"></div>
      </div>
      <div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4 text-muted-foreground leading-relaxed whitespace-pre-wrap"
        >
          {profile.full_bio}
        </motion.div>
        
        {profile.resume_url && (
          <div className="mt-8">
            <a 
              href={profile.resume_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-medium text-primary hover:text-primary/80 transition-colors group"
            >
              <span>View Full Resume</span>
              <svg className="transition-transform group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        )}

        {/* Stat Counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 grid grid-cols-3 gap-2 sm:gap-4"
        >
          {statItems.map((stat) => (
            <div
              key={stat.label}
              className="group relative rounded-xl bg-primary/5 backdrop-blur-sm border border-primary/10 p-3 sm:p-5 text-center transition-all duration-300 hover:border-primary/25 hover:bg-primary/10"
            >
              <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary/50 mx-auto mb-1.5 sm:mb-2 transition-colors group-hover:text-primary/80" />
              <div className="text-xl sm:text-3xl font-bold text-foreground tabular-nums">
                <AnimatedCounter value={stat.value} />
                <span className="text-primary">+</span>
              </div>
              <div className="text-[10px] sm:text-xs font-medium text-muted-foreground mt-1 uppercase tracking-wider leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
