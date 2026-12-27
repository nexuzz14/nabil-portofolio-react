"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ThemeToggle } from "./theme-toggle"
import { useLanguage } from "./language-provider"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navItems = [
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "experience", label: t.nav.experience },
    { id: "skills", label: t.nav.skills },
    { id: "certificates", label: t.nav.certificates },
    { id: "education", label: t.nav.education },
  ]

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)

    if (pathname !== "/") {
      router.push(`/#${id}`)
      return
    }

    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-background/60 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
          }}
          className="font-semibold text-base sm:text-lg tracking-tight flex items-center text-foreground"
        >
          <span>nabil</span>
          <span className="font-mono text-primary">.dev</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 border-l border-border/60 pl-5">
            {/* EN | ID Language Toggle */}
            <div
              className="inline-flex items-center rounded-lg border border-border/70 bg-muted/40 p-0.5 font-mono text-[11px]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 rounded-md transition-colors ${
                  language === "en"
                    ? "bg-background text-foreground font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("id")}
                className={`px-2 py-1 rounded-md transition-colors ${
                  language === "id"
                    ? "bg-background text-foreground font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                ID
              </button>
            </div>

            <ThemeToggle />

            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="bg-primary text-primary-foreground px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              {t.nav.contact}
            </Link>
          </div>
        </nav>

        {/* Mobile Nav Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <div
            className="inline-flex items-center rounded-lg border border-border/70 bg-muted/40 p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-2 py-1 rounded-md transition-colors ${
                language === "en"
                  ? "bg-background text-foreground font-semibold shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("id")}
              className={`px-2 py-1 rounded-md transition-colors ${
                language === "id"
                  ? "bg-background text-foreground font-semibold shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              ID
            </button>
          </div>
          <ThemeToggle />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-foreground p-2 rounded-lg hover:bg-muted/60 transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border/60 px-6 py-4 shadow-lg">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="block text-center bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-medium"
              >
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
