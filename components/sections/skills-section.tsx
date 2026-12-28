"use client"

import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"

export function SkillsSection() {
  const { t } = useLanguage()

  const groups = [
    { title: t.skills.backend, skills: [".NET", "C#", "Node.js", "NestJS", "Express.js", "REST APIs", "WebSockets"] },
    { title: t.skills.frontend, skills: ["React", "Next.js", "TypeScript", "JavaScript", "Vue.js", "Tailwind CSS", "Vite"] },
    { title: t.skills.mobile, skills: ["Kotlin", "Jetpack Compose"] },
    { title: t.skills.databases, skills: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"] },
    { title: t.skills.tools, skills: ["Git & GitHub", "Docker", "i18n & RTL", "SEO", "Chrome Extensions", "LiveKit"] },
    { title: t.skills.languages, skills: t.skills.spoken, translated: true },
  ]

  return (
    <section id="skills" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{t.skills.subtitle}</p>
        </Reveal>
        <Reveal>
          <dl className="divide-y border-y">
            {groups.map((group) => (
              <div key={group.title} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:items-center">
                <dt className="font-semibold">{group.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        dir={group.translated ? undefined : "ltr"}
                        className="rounded-full border bg-card px-3 py-1.5 text-sm"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
