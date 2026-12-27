"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, Terminal } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { defaultProjects, type PortfolioProject } from "@/lib/portfolio-data"
import { useAutoTranslate, useLanguage } from "./language-provider"
import useEmblaCarousel from "embla-carousel-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

function ArchitectureVisual({
  title,
  badge,
  technologies,
  label,
  className = "aspect-[16/10]",
}: {
  title: string
  badge?: string
  technologies: string[]
  label: string
  className?: string
}) {
  return (
    <div
      className={`relative overflow-hidden bg-slate-100/80 dark:bg-muted/40 border-b border-border/70 flex flex-col justify-between p-5 ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.14),transparent_65%)] pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
          <Terminal className="w-3.5 h-3.5 text-primary" />
          {label}
        </span>
        {badge && (
          <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
            {badge}
          </span>
        )}
      </div>

      <div className="relative z-10 space-y-2.5">
        <p className="font-mono text-sm font-semibold text-foreground line-clamp-1">{title}</p>
        <div className="flex flex-wrap gap-1.5">
          {technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] px-2 py-0.5 rounded bg-background/80 border border-border/70 text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectImageCarousel({
  images,
  title,
  badge,
  technologies,
  architectureLabel,
  className = "aspect-[16/10]",
  fit = "cover",
}: {
  images: string[]
  title: string
  badge?: string
  technologies: string[]
  architectureLabel: string
  className?: string
  fit?: "cover" | "contain"
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const validImages = images.filter(
    (img) => img && img.trim() !== "" && img !== "/placeholder.svg"
  )

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    onSelect()
  }, [emblaApi])

  if (validImages.length === 0) {
    return (
      <ArchitectureVisual
        title={title}
        badge={badge}
        technologies={technologies}
        label={architectureLabel}
        className={className}
      />
    )
  }

  const imageClass =
    fit === "contain"
      ? "object-contain p-2 sm:p-3"
      : "object-cover object-top transition duration-500 group-hover:scale-105"

  const carouselImageClass =
    fit === "contain"
      ? "object-contain p-2 sm:p-3"
      : "object-cover object-top transition duration-500 group-hover/carousel:scale-105"

  const containerBg = fit === "contain" ? "bg-slate-100/90 dark:bg-zinc-950/95" : "bg-muted"

  if (validImages.length === 1) {
    return (
      <div className={`relative overflow-hidden ${containerBg} border-b border-border/60 ${className}`}>
        <Image
          src={validImages[0]}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 768px"
          className={imageClass}
        />
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-hidden ${containerBg} border-b border-border/60 group/carousel ${className}`}
    >
      <div className="overflow-hidden absolute inset-0" ref={emblaRef}>
        <div className="flex h-full">
          {validImages.map((img, i) => (
            <div className="flex-[0_0_100%] min-w-0 relative h-full" key={i}>
              <Image
                src={img}
                alt={`${title} - preview ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 768px"
                className={carouselImageClass}
              />
            </div>
          ))}
        </div>
      </div>

      {canScrollPrev && (
        <button
          type="button"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/85 backdrop-blur-md border border-border/80 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 transition-opacity z-20 hover:bg-background shadow-sm"
          onClick={(e) => {
            e.stopPropagation()
            emblaApi?.scrollPrev()
          }}
          aria-label="Previous image"
        >
          <ChevronLeft className="w-4 h-4 text-foreground" />
        </button>
      )}

      {canScrollNext && (
        <button
          type="button"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/85 backdrop-blur-md border border-border/80 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 transition-opacity z-20 hover:bg-background shadow-sm"
          onClick={(e) => {
            e.stopPropagation()
            emblaApi?.scrollNext()
          }}
          aria-label="Next image"
        >
          <ChevronRight className="w-4 h-4 text-foreground" />
        </button>
      )}

      <div className="absolute bottom-2.5 left-0 right-0 flex justify-center items-center gap-1.5 z-20 pointer-events-auto">
        {validImages.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              emblaApi?.scrollTo(i)
            }}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              selectedIndex === i
                ? "w-4 h-1.5 bg-primary shadow-sm"
                : "w-1.5 h-1.5 bg-white/75 hover:bg-white shadow-sm ring-1 ring-black/20"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default function Projects({
  limit,
  showHeader = true,
  title,
  subtitle,
  initialProjects,
  enableFilter = false,
}: {
  limit?: number
  showHeader?: boolean
  title?: string
  subtitle?: string
  initialProjects?: PortfolioProject[]
  enableFilter?: boolean
}) {
  const { t } = useLanguage()
  const [projects, setProjects] = useState<PortfolioProject[]>(
    initialProjects
      ? limit
        ? initialProjects.slice(0, limit)
        : initialProjects
      : limit
        ? defaultProjects.slice(0, limit)
        : defaultProjects
  )
  const [loading, setLoading] = useState(false)
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>("All")

  useEffect(() => {
    if (initialProjects) return
    async function fetchProjects() {
      setLoading(true)
      try {
        let query = supabase
          .from("projects")
          .select("*")
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false })
        if (limit) {
          query = query.limit(limit)
        }

        const { data, error } = await query
        if (error) throw error
        if (data && data.length > 0) setProjects(data)
      } catch (err) {
        console.error("Error fetching projects:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [limit, initialProjects])

  const categories = useMemo(() => {
    const badges = Array.from(
      new Set(projects.map((p) => p.badge?.trim()).filter((b): b is string => Boolean(b)))
    )
    return ["All", ...badges]
  }, [projects])

  const filteredProjects = useMemo(() => {
    if (!enableFilter || activeCategory === "All") return projects
    return projects.filter((p) => p.badge?.trim() === activeCategory)
  }, [projects, enableFilter, activeCategory])

  const translatedDescriptions = useAutoTranslate(
    filteredProjects.map((p) => p.description || "")
  )

  const selectedIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1
  const selectedDescription =
    selectedIndex >= 0 ? translatedDescriptions[selectedIndex] : selectedProject?.description

  const parseImages = (imageField: string | string[]) => {
    if (Array.isArray(imageField)) return imageField
    if (!imageField) return []
    try {
      const parsed = JSON.parse(imageField)
      if (Array.isArray(parsed)) return parsed
      return [imageField]
    } catch {
      return [imageField]
    }
  }

  return (
    <section id="projects" className="scroll-mt-24">
      {showHeader && (
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
                {t.projects.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {title || (limit ? t.projects.featuredTitle : t.projects.allTitle)}
              </h2>
            </div>
            {limit && (
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
              >
                <span>{t.projects.viewAll}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
          {(subtitle || (!limit && t.projects.allSubtitle)) && (
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed mt-3">
              {subtitle || t.projects.allSubtitle}
            </p>
          )}

          {enableFilter && categories.length > 2 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground border-primary font-medium"
                      : "bg-card dark:bg-card/60 text-muted-foreground border-border hover:text-foreground hover:border-primary/40 shadow-sm dark:shadow-none"
                  }`}
                >
                  {cat === "All" ? t.projects.filterAll : cat}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="w-7 h-7 border-t-2 border-primary rounded-full animate-spin" />
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/70 p-10 text-center text-sm text-muted-foreground">
          {t.projects.noProjects}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, idx) => {
            const imgs = parseImages(project.image)
            const hasScreenshot = imgs.some(
              (img) => img && img.trim() !== "" && img !== "/placeholder.svg"
            )
            return (
              <article
                key={project.id}
                className="group relative cursor-pointer flex flex-col bg-card dark:bg-card/60 border border-border rounded-xl overflow-hidden shadow-sm shadow-slate-200/60 dark:shadow-none hover:border-primary/50 hover:shadow-md dark:hover:shadow-none transition-all duration-200"
                onClick={() => setSelectedProject(project)}
              >
                <ProjectImageCarousel
                  images={imgs}
                  title={project.title}
                  badge={project.badge}
                  technologies={project.technologies || []}
                  architectureLabel={t.projects.architectureBadge}
                />

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="space-y-1.5">
                      {hasScreenshot && project.badge && (
                        <span className="inline-block font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                          {project.badge}
                        </span>
                      )}
                      <h3 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </div>
                    <span className="p-1 text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-4 flex-1">
                    {translatedDescriptions[idx] ?? project.description}
                  </p>

                  <ul className="flex flex-wrap gap-1.5 mt-auto" aria-label="Technologies used">
                    {project.technologies?.slice(0, 3).map((tech) => (
                      <li key={tech}>
                        <span className="inline-flex items-center rounded-md bg-muted/70 border border-border/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {tech}
                        </span>
                      </li>
                    ))}
                    {project.technologies?.length > 3 && (
                      <li>
                        <span className="inline-flex items-center rounded-md bg-muted/70 border border-border/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                          +{project.technologies.length - 3}
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="w-[94vw] sm:w-full max-w-lg sm:max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-xl flex flex-col border border-border/80 shadow-2xl">
          {selectedProject && (
            <>
              <div className="w-full shrink-0">
                <ProjectImageCarousel
                  images={parseImages(selectedProject.image)}
                  title={selectedProject.title}
                  badge={selectedProject.badge}
                  technologies={selectedProject.technologies || []}
                  architectureLabel={t.projects.architectureBadge}
                  className="w-full h-[220px] sm:h-[340px]"
                  fit="contain"
                />
              </div>

              <div className="p-5 sm:p-7 flex flex-col gap-4 flex-1">
                <DialogHeader className="text-left space-y-1.5">
                  {selectedProject.badge && (
                    <span className="inline-block w-fit font-mono text-[11px] font-medium px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                      {selectedProject.badge}
                    </span>
                  )}
                  <DialogTitle className="text-xl sm:text-2xl font-bold leading-tight text-foreground">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="sr-only">
                    Details about {selectedProject.title}
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies?.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md bg-muted/70 border border-border/60 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="text-sm sm:text-base text-muted-foreground whitespace-pre-wrap leading-relaxed">
                  {selectedDescription}
                </p>

                {((selectedProject.live_url && selectedProject.live_url !== "#") ||
                  (selectedProject.github_url && selectedProject.github_url !== "#")) && (
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-border/60 mt-auto">
                    {selectedProject.live_url && selectedProject.live_url !== "#" && (
                      <a
                        href={selectedProject.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-primary-foreground px-5 py-2 rounded-lg font-medium inline-flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {t.projects.visitLive}
                      </a>
                    )}
                    {selectedProject.github_url && selectedProject.github_url !== "#" && (
                      <a
                        href={selectedProject.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-card text-foreground border border-border px-5 py-2 rounded-lg font-medium inline-flex items-center justify-center gap-2 hover:bg-muted transition-colors text-sm"
                      >
                        <Github className="w-4 h-4" />
                        {t.projects.viewSource}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
