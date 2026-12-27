"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Award, FileText } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { defaultCertificates, type PortfolioCertificate } from "@/lib/portfolio-data"
import { useLanguage } from "./language-provider"
import Image from "next/image"

export default function Certificates({
  initialCertificates,
}: {
  initialCertificates?: PortfolioCertificate[]
}) {
  const { t } = useLanguage()
  const [certificates, setCertificates] = useState<PortfolioCertificate[]>(
    initialCertificates ?? defaultCertificates
  )
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (initialCertificates) return
    async function fetchCertificates() {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from("certificates")
          .select("*")
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false })
        if (error) throw error
        if (data && data.length > 0) setCertificates(data)
      } catch (err) {
        console.error("Error fetching certificates:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchCertificates()
  }, [initialCertificates])

  if (loading) {
    return (
      <section id="certificates" className="scroll-mt-24">
        <div className="flex justify-center items-center h-32">
          <div className="w-7 h-7 border-t-2 border-primary rounded-full animate-spin" />
        </div>
      </section>
    )
  }

  if (certificates.length === 0) return null

  return (
    <section id="certificates" className="scroll-mt-24">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          {t.certificates.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.certificates.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certificates.map((cert) => {
          const hasImage =
            cert.image && cert.image.trim() !== "" && cert.image !== "/placeholder.svg"
          const credentialUrl =
            (cert.link && cert.link.trim() !== "" && cert.link !== "https://www.nabilcf.my.id"
              ? cert.link
              : "") || (hasImage ? cert.image : "")

          return (
            <article
              key={cert.id}
              className="group rounded-xl border border-border bg-card dark:bg-card/60 p-4 flex items-center gap-4 shadow-sm shadow-slate-200/60 dark:shadow-none transition-all hover:border-primary/40 hover:shadow-md dark:hover:shadow-none"
            >
              <div className="shrink-0">
                {hasImage ? (
                  <div className="relative overflow-hidden rounded-lg border border-border/60 w-16 h-14 bg-muted flex items-center justify-center">
                    {cert.image.includes(".pdf") ? (
                      <FileText className="w-5 h-5 text-primary" />
                    ) : (
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    )}
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-lg border border-primary/20 bg-primary/10 flex items-center justify-center text-primary">
                    <Award className="w-5 h-5" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                    {credentialUrl ? (
                      <a
                        href={credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors inline-flex items-center gap-1"
                      >
                        <span className="line-clamp-2">{cert.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                      </a>
                    ) : (
                      <span className="line-clamp-2">{cert.title}</span>
                    )}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-muted-foreground flex items-center gap-2 font-mono">
                  <span className="text-foreground/80">{cert.issuer}</span>
                  <span>·</span>
                  <span>{cert.date}</span>
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
