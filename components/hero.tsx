"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Terminal } from "lucide-react"
import { supabase } from "@/lib/supabase"
import Image from "next/image"
import dynamic from "next/dynamic"

// Helper to retry dynamic imports (handles transient network issues or chunk load failures)
const dynamicWithRetry = (importFn: () => Promise<any>, retries = 2, interval = 1000) => {
  return async () => {
    for (let i = 0; i <= retries; i++) {
      try {
        return await importFn()
      } catch (err) {
        if (i === retries) {
          console.warn("Failed to load 3D component after retries, using fallback:", err)
          // Graceful fallback component that matches the design instead of crashing the page
          return {
            default: () => (
              <div className="relative w-full h-full rounded-full md:rounded-[2rem] border-2 border-border/50 shadow-2xl bg-gradient-to-tr from-primary/10 via-card to-blue-500/10 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
                <div className="relative z-10 w-24 h-24 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center animate-pulse">
                  <Terminal className="w-10 h-10 text-primary" />
                </div>
              </div>
            ),
          }
        }
        await new Promise((res) => setTimeout(res, interval))
      }
    }
  }
}

const Hero3D = dynamic(dynamicWithRetry(() => import("@/components/hero-3d")), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full rounded-full md:rounded-[2rem] border-2 border-border/50 shadow-2xl bg-muted/20 animate-pulse flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  )
})

interface HeroProfile {
  role: string
  bio: string
  name?: string
  avatar_url?: string
}

const defaultProfile: HeroProfile = {
  role: "M Nabil CF — *Full-Stack Developer* & Freelance Engineer",
  bio: "Full-Stack Developer & Freelance Engineer berpengalaman dalam membangun aplikasi web modern yang cepat, aman, dan skalabel menggunakan Laravel, React, Next.js, dan arsitektur cloud masa kini. Siap membantu mentransformasi ide digital Anda menjadi solusi nyata."
}

export default function Hero() {
  const [profile, setProfile] = useState<HeroProfile>(defaultProfile)

  useEffect(() => {
    async function fetchProfile() {
      try {
        const { data } = await supabase.from('profile').select('*').limit(1).single()
        if (data) setProfile(data)
      } catch (err) {
        console.error("Error fetching profile:", err)
      }
    }
    fetchProfile()
  }, [])

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="hero" className="min-h-[85vh] flex items-center justify-center pt-8 sm:pt-12 md:pt-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-8">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-4 sm:mb-6 border border-primary/20"
            >
              <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Available for Freelance Projects</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 sm:mb-6 leading-[1.15] sm:leading-[1.1]"
            >
              {profile.role ? (
                // Simple parser to make words wrapped in * * have gradient
                profile.role.split('*').map((text: string, i: number) => 
                  i % 2 === 1 ? (
                    <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">{text}</span>
                  ) : (
                    <span key={i}>{text}</span>
                  )
                )
              ) : (
                <>Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Digital Solutions</span> That Grow Your Business</>
              )}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed whitespace-pre-wrap"
            >
              {profile.bio || "I help businesses and individuals create fast, secure, and modern websites. From landing pages to complex web applications."}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 justify-center lg:justify-start"
            >
              <a 
                href="#contact"
                onClick={scrollToContact}
                className="w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Start a Project <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a 
                href="#projects"
                onClick={scrollToProjects}
                className="w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 bg-background border border-border text-foreground rounded-full font-semibold hover:bg-muted transition-all flex items-center justify-center text-sm sm:text-base"
              >
                View My Work
              </a>
            </motion.div>
          </div>

          {/* Visual/Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-md lg:max-w-none relative flex justify-center"
          >
            <div className="relative aspect-square w-[240px] sm:w-[340px] lg:w-[460px] max-w-full mx-auto">
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-blue-500/20 rounded-full md:rounded-3xl blur-3xl animate-pulse"></div>
              
              {profile.avatar_url ? (
                <div className="relative w-full h-full rounded-full md:rounded-[2rem] overflow-hidden border-2 border-border/50 shadow-2xl bg-muted z-10">
                  <Image 
                    src={profile.avatar_url}
                    alt={profile.name || "Profile Avatar"}
                    fill
                    priority
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 340px, 460px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="absolute inset-0 w-full h-full z-10">
                  <Hero3D />
                </div>
              )}
              
              {/* Floating badges */}
              <div className="absolute -bottom-6 -left-6 bg-background border border-border/50 p-4 rounded-xl shadow-xl z-20 hidden md:block animate-bounce" style={{ animationDuration: '3s' }}>
                <p className="text-sm font-bold text-foreground">Next.js & React</p>
                <p className="text-xs text-muted-foreground">Modern Tech Stack</p>
              </div>
              <div className="absolute -top-6 -right-6 bg-background border border-border/50 p-4 rounded-xl shadow-xl z-20 hidden md:block animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <p className="text-sm font-bold text-foreground">100%</p>
                <p className="text-xs text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
