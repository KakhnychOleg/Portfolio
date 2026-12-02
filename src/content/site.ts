// Brand and contact facts. "OK Studio" is a working name until the final name and domain are chosen.
export const site = {
  name: "OK Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://studio-brown-two-97.vercel.app",
  email: "kakhnych.oleg@gmail.com",
  phone: "+380936988957",
  phoneDisplay: "+380 93 698 8957",
  telegram: "okay1301",
  linkedin: "https://www.linkedin.com/in/oleg-kakhnych/",
  github: "https://github.com/KakhnychOleg",
  founder: {
    name: "Oleh Kakhnych",
    role: "Founder & CEO",
    photo: "/images/founder.webp",
  },
  /** Google Calendar appointment schedule; `gv=true` makes it embeddable. */
  booking:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3IMTBZ1o-T8ct6UZAWIWTHB4X8OMSDiUHh-Xqlki391VKlgwDIbAfUpZaxUKu8EDm5BtuXcFiJ?gv=true",
  areaServed: ["Europe", "United States"],
  year: 2026,
} as const;
