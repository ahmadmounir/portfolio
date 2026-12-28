"use client"

import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"

export function InterestsSection() {
  const { t } = useLanguage()

  return (
    <section id="interests" className="section border-t">
      <Reveal className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="section-title">{t.interests.title}</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {Object.values(t.interests.items).map((interest) => (
            <div key={interest.title}>
              <h3 className="text-lg font-semibold">{interest.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{interest.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
