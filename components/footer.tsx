"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Github, Instagram, Linkedin, Mail } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { defaultProfile, type PortfolioProfile } from "@/lib/portfolio-data"
import { useLanguage } from "./language-provider"

export default function Footer({ initialProfile }: { initialProfile?: PortfolioProfile }) {
  const { t } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const [profile, setProfile] = useState<PortfolioProfile | null>(initialProfile ?? defaultProfile)

  useEffect(() => {
    if (initialProfile) return
    async function fetchProfile() {
      try {
        const { data } = await supabase
          .from("profile")
          .select("email, github_url, linkedin_url, instagram_url")
          .limit(1)
          .single()
        if (data && (data.email || data.github_url)) {
          setProfile((prev) => ({ ...(prev ?? defaultProfile), ...data }))
        }
      } catch {}
    }
    fetchProfile()
  }, [initialProfile])

  const navLinks = [
    { label: t.nav.about, id: "about" },
    { label: t.nav.projects, id: "projects" },
    { label: t.nav.experience, id: "experience" },
    { label: t.nav.skills, id: "skills" },
    { label: t.nav.certificates, id: "certificates" },
    { label: t.nav.education, id: "education" },
    { label: t.nav.contact, id: "contact" },
  ]

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    if (pathname !== "/") {
      router.push(`/#${id}`)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  const socialLinks = []
  if (profile?.github_url) socialLinks.push({ icon: Github, href: profile.github_url, label: "GitHub" })
  if (profile?.linkedin_url) socialLinks.push({ icon: Linkedin, href: profile.linkedin_url, label: "LinkedIn" })
  if (profile?.email) socialLinks.push({ icon: Mail, href: `mailto:${profile.email}`, label: "Email" })
  if (profile?.instagram_url) socialLinks.push({ icon: Instagram, href: profile.instagram_url, label: "Instagram" })

  return (
    <footer className="border-t border-border/60 mt-20 py-10 text-xs text-muted-foreground">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="hover:text-foreground transition-colors font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {socialLinks.length > 0 && (
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-6 border-t border-border/40 font-mono text-[11px]">
        <p>© {new Date().getFullYear()} Muhammad Nabil Cahya Firdaus. {t.footer.rights}</p>
        <p>{t.footer.builtWith}</p>
      </div>
    </footer>
  )
}
