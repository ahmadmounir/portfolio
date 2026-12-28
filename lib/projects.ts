import type { StaticImageData } from "next/image"
import triplenso from "@/public/projects/triplenso.webp"
import triplensoMobile from "@/public/projects/triplenso-mobile.webp"
import maragi from "@/public/projects/maragi.webp"
import maragiMobile from "@/public/projects/maragi-mobile.webp"
import hafiz from "@/public/projects/hafiz.webp"
import hafizMobile from "@/public/projects/hafiz-mobile.webp"
import uqab from "@/public/projects/uqab.png"
import eczais from "@/public/projects/eczais.png"
import alsarh from "@/public/projects/alsarh.png"
import buildOurselves from "@/public/projects/buildourselves.png"
import unimsgs from "@/public/projects/unimsgs.png"
import wasla from "@/public/projects/waslatech.png"
import bazarat from "@/public/projects/bazarat.png"
import wasla2 from "@/public/projects/wasla2.png"
import type { translations } from "./translations"

type ProjectTexts = (typeof translations)["en"]["projects"]

export interface FeaturedProject {
  key: keyof ProjectTexts["featured"]
  image: StaticImageData
  mobileImage: StaticImageData
  /** Tailwind classes for the panel behind the screenshots, tinted with the project's own colour */
  panel: string
  tags: string[]
  url: string
}

export interface Project {
  key: keyof ProjectTexts["items"]
  image: StaticImageData
  tags: string[]
  url: string
  github?: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    key: "triplenso",
    image: triplenso,
    mobileImage: triplensoMobile,
    panel: "bg-[#e6e0f7] dark:bg-[#26203f]",
    tags: ["Next.js", "React", "TypeScript", "NestJS", "MongoDB", "Redis", "Yjs", "LiveKit", "Kotlin"],
    url: "https://triplenso.com",
  },
  {
    key: "maragi",
    image: maragi,
    mobileImage: maragiMobile,
    panel: "bg-[#f6e3d3] dark:bg-[#3a2a1f]",
    tags: ["Next.js", "React", "i18n & RTL", "SEO", "Schema.org", "Netlify"],
    url: "https://maragi.org",
  },
  {
    key: "hafiz",
    image: hafiz,
    mobileImage: hafizMobile,
    panel: "bg-[#d5e6dd] dark:bg-[#17332a]",
    tags: ["React", "TypeScript", ".NET", "C#", "Dapper", "MySQL", "Telegram Bot"],
    url: "https://alhafiz.app",
  },
]

export const projects: Project[] = [
  {
    key: "uqab",
    image: uqab,
    tags: ["React", "Vite", "MAVLink", "Networking"],
    url: "https://uqab.netlify.app/",
  },
  {
    key: "eczais",
    image: eczais,
    tags: ["React", "Vite", "CMS", "C# Razor"],
    url: "https://eczais.com/",
  },
  {
    key: "alsarh",
    image: alsarh,
    tags: ["React", "Vite", "CMS", "C# Razor"],
    url: "https://visa.alsarh.com.sa/",
  },
  {
    key: "buildOurselves",
    image: buildOurselves,
    tags: ["Next.js", "React", "Supabase", "SEO"],
    url: "https://build-ourselves.vercel.app",
    github: "https://github.com/ahmadmounir/buildOurselves",
  },
  {
    key: "unimsgs",
    image: unimsgs,
    tags: [".NET", "C#", "SQL Server", "Vue.js"],
    url: "https://www.unimsgs.com/",
  },
  {
    key: "wasla2",
    image: wasla2,
    tags: [".NET", "Vue.js", "WhatsApp API"],
    url: "https://waslatech.io/",
  },
  {
    key: "wasla",
    image: wasla,
    tags: ["JavaScript", "Chrome Extension"],
    url: "https://chromewebstore.google.com/detail/waslatech-whatsapp-tools/ljfondmangjmacdefckkonppdglkcfpa",
  },
  {
    key: "bazarat",
    image: bazarat,
    tags: [".NET", "Dapper", "Vue.js", "SEO"],
    url: "https://portal.bazaratonline.com/",
  },
]
