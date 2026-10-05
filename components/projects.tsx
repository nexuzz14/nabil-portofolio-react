"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react"
import { supabase } from "@/lib/supabase"
import useEmblaCarousel from "embla-carousel-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

interface Project {
  id: string
  title: string
  description: string
  image: string | string[]
  technologies: string[]
  live_url: string
  github_url: string
  badge: string
}

function ProjectImageCarousel({ images, title, className = "aspect-video" }: { images: string[], title: string, className?: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return
    
    const onSelect = () => {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }
    
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    onSelect()
  }, [emblaApi])

  if (images.length === 0) {
    return (
      <div className={`relative overflow-hidden bg-muted ${className}`}>
        <Image
          src="/placeholder.svg"
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
    )
  }

  if (images.length === 1) {
    return (
      <div className={`relative overflow-hidden bg-muted ${className}`}>
        <Image
          src={images[0] || "/placeholder.svg"}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-muted group/carousel ${className}`}>
      <div className="overflow-hidden absolute inset-0" ref={emblaRef}>
        <div className="flex h-full">
          {images.map((img, i) => (
            <div className="flex-[0_0_100%] min-w-0 relative h-full" key={i}>
              <Image
                src={img || "/placeholder.svg"}
                alt={`${title} - image ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover/carousel:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
      
      {canScrollPrev && (
        <button 
          type="button"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-background/85 backdrop-blur-md border border-border/80 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 transition-opacity z-20 hover:bg-background shadow-md"
          onClick={(e) => { e.stopPropagation(); emblaApi?.scrollPrev(); }}
          aria-label="Previous image"
        >
          <ChevronLeft className="w-4 h-4 text-foreground" />
        </button>
      )}
      
      {canScrollNext && (
        <button 
          type="button"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-background/85 backdrop-blur-md border border-border/80 flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 transition-opacity z-20 hover:bg-background shadow-md"
          onClick={(e) => { e.stopPropagation(); emblaApi?.scrollNext(); }}
          aria-label="Next image"
        >
          <ChevronRight className="w-4 h-4 text-foreground" />
        </button>
      )}
      
      <div className="absolute bottom-2.5 left-0 right-0 flex justify-center items-center gap-1.5 z-20 pointer-events-auto">
        {images.map((_, i) => (
          <button 
            key={i} 
            type="button"
            onClick={(e) => { e.stopPropagation(); emblaApi?.scrollTo(i); }}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              selectedIndex === i ? 'w-4 h-1.5 bg-primary shadow-sm' : 'w-1.5 h-1.5 bg-white/70 hover:bg-white shadow-sm ring-1 ring-black/20'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'Modern E-Commerce Platform',
    description: 'A full-stack e-commerce solution built with Next.js, Tailwind CSS, and Supabase featuring real-time inventory and secure payment integration.',
    image: '/placeholder.svg',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Supabase'],
    live_url: 'https://www.nabilcf.my.id',
    github_url: 'https://github.com/nexuzz14',
    badge: 'Featured'
  },
  {
    id: '2',
    title: 'Enterprise Management System',
    description: 'Custom ERP and warehouse management dashboard developed with Laravel and MySQL for high scalability and rapid business workflow automation.',
    image: '/placeholder.svg',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    live_url: 'https://www.nabilcf.my.id',
    github_url: 'https://github.com/nexuzz14',
    badge: 'Enterprise'
  },
  {
    id: '3',
    title: 'Interactive Portfolio & CMS',
    description: 'Dynamic personal brand website with bespoke interactive UI, customizable admin dashboard, and responsive modern aesthetics.',
    image: '/placeholder.svg',
    technologies: ['React', 'Next.js', 'Framer Motion', 'TypeScript'],
    live_url: 'https://www.nabilcf.my.id',
    github_url: 'https://github.com/nexuzz14',
    badge: 'Showcase'
  }
]

export default function Projects({ 
  limit, 
  showHeader = true, 
  title, 
  subtitle 
}: { 
  limit?: number
  showHeader?: boolean
  title?: string
  subtitle?: string
}) {
  const [projects, setProjects] = useState<Project[]>(defaultProjects)
  const [loading, setLoading] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        let query = supabase.from('projects').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: false })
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
  }, [limit])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 } 
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80 } }
  }

  const parseImages = (imageField: string | string[]) => {
    if (Array.isArray(imageField)) return imageField;
    if (!imageField) return [];
    try {
      const parsed = JSON.parse(imageField);
      if (Array.isArray(parsed)) return parsed;
      return [imageField];
    } catch {
      return [imageField];
    }
  }

  return (
    <section id="projects" className="scroll-mt-28">
      {showHeader && (
        <div className="mb-10 sm:mb-12">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">
                {title || (limit ? "Featured Work" : "All Projects")}
              </h2>
              <div className="w-20 h-1 bg-primary rounded-full"></div>
            </div>
            {limit && (
              <Link href="/projects" className="hidden sm:flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                View All <ExternalLink className="w-4 h-4" />
              </Link>
            )}
          </div>
          {subtitle && (
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed mt-4">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="w-8 h-8 border-t-2 border-primary rounded-full animate-spin"></div>
        </div>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id} 
              variants={itemVariants} 
              className="group relative cursor-pointer flex flex-col bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-md"
              onClick={() => setSelectedProject(project)}
            >
              <ProjectImageCarousel images={parseImages(project.image)} title={project.title} />
              
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <span className="p-1 rounded-full text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                
                <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-5 flex-1">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto" aria-label="Technologies used">
                  {project.technologies?.slice(0, 3).map((tech) => (
                    <li key={tech}>
                      <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                        {tech}
                      </span>
                    </li>
                  ))}
                  {project.technologies?.length > 3 && (
                    <li>
                      <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                        +{project.technologies.length - 3}
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {limit && (
        <div className="mt-10 sm:mt-12 flex justify-center sm:hidden">
          <Link href="/projects" className="bg-primary/10 text-primary px-7 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-primary/20 transition-colors text-sm">
            View All Projects <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      )}

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="w-[94vw] sm:w-full max-w-lg sm:max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-2xl flex flex-col border border-border/70 shadow-2xl">
          {selectedProject && (
            <>
              <div className="w-full shrink-0">
                <ProjectImageCarousel 
                  images={parseImages(selectedProject.image)} 
                  title={selectedProject.title}
                  className="w-full aspect-video sm:aspect-[16/9]"
                />
              </div>
              
              <div className="p-5 sm:p-8 flex flex-col gap-4 sm:gap-5 flex-1">
                <DialogHeader className="text-left space-y-1">
                  <DialogTitle className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-foreground">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="sr-only">
                    Details about {selectedProject.title}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {selectedProject.technologies?.map((tech) => (
                    <span key={tech} className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none text-muted-foreground">
                  <p className="whitespace-pre-wrap leading-relaxed">{selectedProject.description}</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/50 mt-auto">
                  {selectedProject.live_url && selectedProject.live_url !== "#" && (
                    <a 
                      href={selectedProject.live_url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full sm:w-auto bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-sm hover:shadow-primary/25 text-sm"
                    >
                      <ExternalLink className="w-4 h-4" /> Visit Website
                    </a>
                  )}
                  {selectedProject.github_url && selectedProject.github_url !== "#" && (
                    <a 
                      href={selectedProject.github_url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full sm:w-auto bg-background text-foreground border border-border px-6 py-2.5 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-muted transition-colors text-sm"
                    >
                      <Github className="w-4 h-4" /> View Source
                    </a>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
