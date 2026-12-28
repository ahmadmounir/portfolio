"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { SocialLinks } from "@/components/navigation"
import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"
import { personalData } from "@/lib/personal-data"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="pb-16 pt-28 md:pb-20 md:pt-36">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-lg text-muted-foreground">
              <span className="font-semibold text-foreground">{personalData.name || "Ahmad Munir Malak"}</span>
              <br />
              {t.hero.role}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.2] sm:text-5xl sm:leading-[1.18] rtl:leading-[1.45]">
              {t.hero.heading}
            </h1>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">{t.hero.description}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#projects">{t.hero.viewWork}</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#contact">{t.hero.cta}</a>
              </Button>
              <div className="flex">
                <SocialLinks />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto w-full max-w-[17rem] sm:max-w-xs lg:me-0 lg:max-w-sm">
            <div aria-hidden className="star-lattice absolute -inset-[32%] -z-10" />
            <Image
              src="/photo.jpg"
              alt={personalData.name || "Ahmad Munir Malak"}
              width={1024}
              height={1040}
              priority
              sizes="(max-width: 1024px) 320px, 384px"
              className="aspect-[4/5] w-full rounded-[1.75rem] object-cover"
            />
          </Reveal>
        </div>

        <Reveal delay={200}>
          <dl className="mt-16 grid gap-6 border-t pt-8 sm:grid-cols-3 sm:gap-8">
            {t.hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
