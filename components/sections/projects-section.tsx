"use client"

import Image from "next/image"
import { ArrowUpRight, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"
import { featuredProjects, projects } from "@/lib/projects"
import { cn } from "@/lib/utils"

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul dir="ltr" className="flex flex-wrap gap-1.5 rtl:justify-end">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
          {tag}
        </li>
      ))}
    </ul>
  )
}

export function ProjectsSection() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="section border-t">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{t.projects.subtitle}</p>
        </Reveal>

        <div className="mt-14 space-y-20 md:space-y-28">
          {featuredProjects.map((project) => {
            const text = t.projects.featured[project.key]
            return (
              <article key={project.key}>
                <Reveal>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden
                    className={cn("group block overflow-hidden rounded-3xl px-4 pt-5 sm:px-12 sm:pt-12", project.panel)}
                  >
                    <div className="relative mx-auto max-w-4xl" dir="ltr">
                      <Image
                        src={project.image}
                        alt=""
                        sizes="(max-width: 1024px) 90vw, 896px"
                        className="aspect-[16/9] w-[90%] rounded-t-xl object-cover object-top transition-transform duration-700 ease-out group-hover:-translate-y-1.5"
                      />
                      <Image
                        src={project.mobileImage}
                        alt=""
                        sizes="(max-width: 640px) 25vw, 200px"
                        className="absolute bottom-0 right-0 aspect-[9/17] w-[22%] rounded-t-xl border-x-4 border-t-4 border-[#10192a] object-cover object-top shadow-xl transition-transform duration-700 ease-out group-hover:-translate-y-1.5 sm:rounded-t-2xl"
                      />
                    </div>
                  </a>
                </Reveal>

                <Reveal className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-14">
                  <div>
                    <p className="text-sm font-medium text-primary">{text.kind}</p>
                    <h3 className="mt-1.5 text-2xl font-semibold md:text-3xl">{text.title}</h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{text.description}</p>
                    <Button asChild variant="outline" className="mt-6">
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        {t.projects.buttons.visit}
                        <span className="sr-only">: {text.title}</span>
                        <ArrowUpRight className="rtl:-scale-x-100" />
                      </a>
                    </Button>
                  </div>
                  <div>
                    <ul className="divide-y border-y">
                      {text.points.map((point) => (
                        <li key={point} className="py-3 leading-relaxed">
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5">
                      <Tags tags={project.tags} />
                    </div>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>

        <Reveal>
          <h3 className="mt-24 text-2xl font-semibold md:mt-32">{t.projects.more}</h3>
        </Reveal>
        <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {projects.map((project, index) => {
            const text = t.projects.items[project.key]
            return (
              <Reveal key={project.key} delay={(index % 2) * 90}>
                <article className="group relative">
                  <div className="overflow-hidden rounded-2xl border bg-card">
                    <Image
                      src={project.image}
                      alt=""
                      sizes="(max-width: 640px) 90vw, 540px"
                      className="aspect-[2.1/1] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <h4 className="mt-5 font-display text-lg font-semibold transition-colors group-hover:text-primary">
                    {/* The link covers the whole card */}
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                      {text.title}
                    </a>
                    <ArrowUpRight aria-hidden className="ms-1.5 inline h-4 w-4 rtl:-scale-x-100" />
                  </h4>
                  <p className="mb-4 mt-2 leading-relaxed text-muted-foreground">{text.description}</p>
                  <Tags tags={project.tags} />
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link relative z-10 mt-4 text-sm"
                    >
                      <Github className="h-4 w-4" />
                      {t.projects.buttons.code}
                    </a>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
