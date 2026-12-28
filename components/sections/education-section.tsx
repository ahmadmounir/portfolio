"use client"

import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"

export function EducationSection() {
  const { t } = useLanguage()

  return (
    <section id="education" className="section border-t">
      <Reveal className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="section-title">{t.education.title}</h2>
        <div>
          <p className="text-sm text-muted-foreground">{t.education.period}</p>
          <h3 className="mt-1 text-xl font-semibold">{t.education.degree}</h3>
          <p className="font-medium text-primary">{t.education.university}</p>
          <p className="mt-3 max-w-[66ch] leading-relaxed text-muted-foreground">{t.education.description}</p>
          <a href="https://www.fsm.edu.tr" target="_blank" rel="noopener noreferrer" className="text-link mt-4">
            {t.education.visitUniversity}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
