"use client"

import { useState, useEffect } from "react"
import { Menu, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/language-context"
import { personalData } from "@/lib/personal-data"
import { cn } from "@/lib/utils"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const sections = ["projects", "about", "skills", "experience", "contact"] as const

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [active, setActive] = useState("")
  const { t, language } = useLanguage()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Highlight the section that crosses the upper part of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
          else setActive((current) => (current === entry.target.id ? "" : current))
        })
      },
      { rootMargin: "-30% 0px -69% 0px" },
    )
    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        isScrolled ? "border-border bg-background/90 backdrop-blur-md" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <nav className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#" className="font-display text-base font-semibold" dir="ltr">
          Ahmad Munir
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-300",
                active === id
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.nav[id]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">{t.nav.menu}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side={language === "ar" ? "left" : "right"} aria-describedby={undefined}>
              <SheetHeader>
                <SheetTitle className="text-start">{t.nav.menu}</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col">
                {sections.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="border-b py-4 text-lg font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t.nav[id]}
                  </a>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <SocialLinks />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}

export function SocialLinks() {
  const links = [
    { label: "GitHub", href: personalData.github, icon: Github },
    { label: "LinkedIn", href: personalData.linkedin, icon: Linkedin },
    { label: "Email", href: `mailto:${personalData.email}`, icon: Mail },
  ]

  return links.map(({ label, href, icon: Icon }) => (
    <a
      key={label}
      href={href}
      aria-label={label}
      {...(href?.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      <Icon className="h-5 w-5" />
    </a>
  ))
}
