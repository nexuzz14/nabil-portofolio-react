"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { defaultProfile, type PortfolioProfile } from "@/lib/portfolio-data"
import { useLanguage } from "./language-provider"
import { ArrowUpRight, CheckCircle, Github, Linkedin, Loader2, Mail, Send } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

export default function Contact({ initialProfile }: { initialProfile?: PortfolioProfile }) {
  const { t } = useLanguage()
  const [profile, setProfile] = useState<PortfolioProfile | null>(initialProfile ?? defaultProfile)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [website, setWebsite] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  useEffect(() => {
    if (initialProfile) return
    async function fetchProfile() {
      try {
        const { data } = await supabase.from("profile").select("*").limit(1).single()
        if (data) setProfile(data)
      } catch (err) {
        console.error("Error fetching contact profile:", err)
      }
    }
    fetchProfile()
  }, [initialProfile])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      if (website) {
        setSubmitStatus("success")
        return
      }

      const { error } = await supabase.from("messages").insert([{ name, email, phone, message }])
      if (error) throw error

      try {
        await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, phone, message, website }),
        })
      } catch (emailErr) {
        console.error("Notification sending failed, but message was saved:", emailErr)
      }

      setSubmitStatus("success")
      setName("")
      setEmail("")
      setPhone("")
      setMessage("")
      setWebsite("")

      setTimeout(() => setSubmitStatus("idle"), 3500)
    } catch (err) {
      console.error("Error sending message:", err)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!profile) return null

  const cleanWaPhone = (profile.phone || "6285803067018").replace(/[^0-9]/g, "")
  const whatsappUrl = `https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(
    t.contact.whatsappDefaultText
  )}`

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          {t.contact.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.contact.title}
        </h2>
      </div>

      <div className="rounded-xl border border-border bg-card dark:bg-card/60 p-6 sm:p-8 shadow-sm shadow-slate-200/60 dark:shadow-none">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-semibold text-foreground leading-snug">
                {t.contact.heading}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t.contact.subtitle}</p>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                {t.contact.directChannels}
              </p>

              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-border/70 bg-background/70 text-sm text-foreground hover:border-primary/40 hover:text-primary transition-colors group"
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
                    <span className="font-mono text-xs truncate">{profile.email}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
                </a>
              )}

              {cleanWaPhone && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-border/70 bg-background/70 text-sm text-foreground hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FaWhatsapp className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-xs font-medium">{t.contact.whatsappBtn}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-emerald-500 shrink-0" />
                </a>
              )}

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-border/70 bg-background/70 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-border/70 bg-background/70 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
              {t.contact.sendMessageTitle}
            </p>
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  placeholder={t.contact.namePlaceholder}
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-background border border-border/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                />
                <input
                  type="email"
                  placeholder={t.contact.emailPlaceholder}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value.replace(/\s/g, ""))}
                  className="w-full bg-background border border-border/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                />
              </div>
              <input
                type="tel"
                placeholder={t.contact.phonePlaceholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9+\-\s()]/g, ""))}
                className="w-full bg-background border border-border/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              />
              <textarea
                placeholder={t.contact.messagePlaceholder}
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-background border border-border/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground font-medium rounded-lg px-4 py-2.5 text-sm inline-flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-70"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : submitStatus === "success" ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    {t.contact.sentBtn}
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {t.contact.submitBtn}
                  </>
                )}
              </button>

              {submitStatus === "error" && (
                <p className="text-xs text-destructive text-center">{t.contact.errorMsg}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
