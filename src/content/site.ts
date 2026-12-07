// Identity and contact facts. Source of truth: Oleh's resume.
export const site = {
  name: "Oleh Kakhnych — Full-Stack Web Engineer",
  /**
   * Absolute origin for canonical links, the sitemap and social cards. An explicit
   * NEXT_PUBLIC_SITE_URL wins; on Vercel the production domain is provided automatically, so
   * share previews keep working whatever domain the project gets; locally it is localhost.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "kakhnych.oleg@gmail.com",
  phone: "+380936988957",
  phoneDisplay: "+380 93 698 8957",
  telegram: "okay1301",
  linkedin: "https://www.linkedin.com/in/oleg-kakhnych/",
  github: "https://github.com/KakhnychOleg",
  repo: "https://github.com/KakhnychOleg/Portfolio",
  cv: "/Oleh_Kakhnych_CV_Full-Stack.pdf",
  /**
   * Projects delivered since 2021, per Oleh: the 47 listed on the site (works.ts) plus about 200
   * iGaming landing and promo pages built at WildWeb and as freelance work, not listed one by one.
   */
  projectsDelivered: 247,
  person: {
    name: "Oleh Kakhnych",
    jobTitle: "Full-Stack Web Engineer",
    photo: "/images/founder.webp",
    worksFor: "Business Innovation Group",
    alumniOf: "Mykolaiv National Agrarian University",
    knowsAbout: [
      "React",
      "TypeScript",
      "Next.js",
      "Astro",
      "Node.js",
      "Payload CMS",
      "WordPress",
      "OpenAI API",
      "Core Web Vitals",
      "Technical SEO",
    ],
  },
  /** OK Studio, Oleh's web development studio: the writing teaser links to its blog. */
  studio: {
    name: "OK Studio",
    url: "https://studio-brown-two-97.vercel.app",
  },
  /** Google Calendar appointment schedule; `gv=true` makes it embeddable. */
  booking:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3IMTBZ1o-T8ct6UZAWIWTHB4X8OMSDiUHh-Xqlki391VKlgwDIbAfUpZaxUKu8EDm5BtuXcFiJ?gv=true",
  year: 2026,
} as const;
