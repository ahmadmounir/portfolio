"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Linkedin, Github, MessageCircle } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"
import { personalData } from "@/lib/personal-data"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Get WhatsApp number from environment
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
    
    if (!whatsappNumber) {
      console.error("WhatsApp number not configured")
      return
    }
    
    // Format the message using the template
    const template = t.contact.whatsapp.template
    const message = template
      .replace('{name}', formData.name)
      .replace('{email}', formData.email)
      .replace('{message}', formData.message)
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank')
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      message: "",
    })
  }

  const contactLinks = [
    { label: personalData.email, href: `mailto:${personalData.email}`, icon: Mail },
    { label: "LinkedIn", href: personalData.linkedin, icon: Linkedin },
    { label: "GitHub", href: personalData.github, icon: Github },
  ]

  return (
    <section id="contact" className="section bg-card">
      <Reveal className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">{t.contact.subtitle}</p>
          <p className="mt-10 text-sm text-muted-foreground">{t.contact.direct}</p>
          <ul className="mt-2">
            {contactLinks.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href?.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex min-h-11 items-center gap-3 font-medium transition-colors hover:text-primary"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <span dir="ltr">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block space-y-2 text-sm font-medium">
              <span>{t.contact.form.name}</span>
              <Input
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-11"
              />
            </label>
            <label className="block space-y-2 text-sm font-medium">
              <span>{t.contact.form.email}</span>
              <Input
                type="email"
                autoComplete="email"
                dir="ltr"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="h-11"
              />
            </label>
          </div>
          <label className="block space-y-2 text-sm font-medium">
            <span>{t.contact.form.message}</span>
            <Textarea
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
          </label>
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <MessageCircle />
            {t.contact.form.send}
          </Button>
        </form>
      </Reveal>
    </section>
  )
}
