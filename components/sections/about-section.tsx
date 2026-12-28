"use client"

import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"

export function AboutSection() {
  const { t } = useLanguage()
  const [lead, ...rest] = t.about.content

  return (
    <section id="about" className="section bg-card">
      <Reveal className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="section-title">{t.about.title}</h2>
        <div className="max-w-[66ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p className="text-xl leading-relaxed text-foreground">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
