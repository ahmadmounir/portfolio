"use client"

import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"

const jobs = [
  { key: "triplenso", technologies: "Next.js, NestJS, MongoDB, LiveKit, Kotlin" },
  { key: "freelance", technologies: "Next.js, React, TypeScript, Vite, .NET" },
  { key: "script", technologies: "Express.js, MongoDB, Next.js, React" },
  { key: "plutosoft", technologies: ".NET, C#, SQL Server, Vue.js" },
] as const

export function ExperienceSection() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="section border-t">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className="section-title">{t.experience.title}</h2>
        </Reveal>
        <ol className="space-y-12 border-s ps-7 sm:ps-9">
          {jobs.map(({ key, technologies }) => {
            const job = t.experience.items[key]
            return (
              <li key={key}>
                <Reveal className="relative">
                  <span
                    aria-hidden
                    className="absolute -start-7 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background rtl:translate-x-1/2 sm:-start-9"
                  />
                  <p className="text-sm text-muted-foreground">
                    {job.period}
                    {job.duration && ` (${job.duration})`}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold">{job.title}</h3>
                  <p className="font-medium text-primary">{job.company}</p>
                  <p className="mt-3 max-w-[66ch] leading-relaxed text-muted-foreground">{job.description}</p>
                  <p dir="ltr" className="mt-3 text-sm rtl:text-right">
                    {technologies}
                  </p>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
