import type { Review } from "./types";

// Locale-neutral sections. Translated copy lives in content/<locale>/dictionary.ts.

export const stack: Record<string, [name: string, kind: string][]> = {
  Frontend: [
    ["React", "UI"],
    ["Next.js", "Framework"],
    ["TypeScript", "Language"],
    ["JavaScript", "Language"],
    ["Astro", "Framework"],
    ["Tailwind CSS", "Styling"],
    ["Webpack", "Build"],
  ],
  Backend: [
    ["Node.js", "Runtime"],
    ["Express", "API"],
    ["REST APIs", "Integration"],
    ["PHP", "Language"],
    ["MySQL", "Database"],
    ["OpenAI API", "AI"],
  ],
  "CMS & commerce": [
    ["Payload CMS", "Headless"],
    ["WordPress", "CMS"],
    ["WooCommerce", "Commerce"],
    ["Gutenberg", "Blocks"],
    ["Stripe", "Payments"],
    ["WayForPay", "Payments"],
  ],
  "Marketing & data": [
    ["Mautic", "CRM"],
    ["Plausible", "Analytics"],
    ["Google services", "Integration"],
    ["Structured data", "SEO"],
  ],
  Tooling: [
    ["Docker", "Containers"],
    ["Git", "Version control"],
    ["CI/CD", "Delivery"],
    ["Figma", "Design"],
  ],
};

/**
 * Real LinkedIn recommendations only. The section stays hidden while this array is empty.
 * Never invent entries. Texts are quoted from LinkedIn as written.
 */
export const reviews: Review[] = [
  {
    name: "Yaroslava Bazylevska",
    role: "UI/UX Designer, Product Designer, Web Designer",
    url: "https://www.linkedin.com/in/yaroslava-bazylevska/",
    text: "Oleh and I worked side by side on a project where I led the design and he took care of the development, from frontend to backend and everything in between. Every designer hopes for a developer like Oleh. He didn't just build what I designed. He found the best way to make it work and often improved it along the way. He's reliable, always reachable, and great to work with!",
  },
  {
    name: "Alexander Sanin",
    role: "CEO & Founder, WildWeb",
    url: "https://www.linkedin.com/in/alexander-sanin-aa249a50/",
    text: "Oleg worked in the WildWeb company. I really recommend him as a specialist in web development. He always made his job fast and professional. He is always learning and looking for new ways of realizing difficult projects.",
  },
  {
    name: "Darya Loboda",
    role: "Marketing Specialist, XXII Century",
    url: "https://www.linkedin.com/in/darya-loboda9919/",
    text: "I highly recommend Oleg as a skilled WordPress developer. Having collaborated with him on multiple projects, I have been impressed by his technical expertise, creativity, and dedication. Oleg possesses a deep understanding of WordPress architecture and best practices, which he applies to deliver robust and user-friendly websites. His ability to troubleshoot issues efficiently and implement innovative solutions has been invaluable to our team. Oleg is a great communicator and works seamlessly with others to achieve project goals on time. I am confident that Oleg would be a tremendous asset to any team, and I look forward to working with him again.",
  },
];

/** Tools Oleh is learning now (from the resume). Shown only as "learning", never as production experience. */
export const learning = [
  "Vitest",
  "Jest",
  "React Testing Library",
  "Playwright",
  "Zustand",
  "TanStack Query",
  "Redux Toolkit",
];
