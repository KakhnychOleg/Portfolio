import type { ServiceGroup } from "../catalog";
import type { ServiceGroupCopy } from "../types";

export const serviceGroupCopy: Record<ServiceGroup, ServiceGroupCopy> = {
  web: {
    name: "Web development",
    text: "Fast corporate sites, landing pages and multilingual websites, built from your Figma designs and ready for search.",
  },
  apps: {
    name: "Web apps & SaaS",
    text: "SaaS products, dashboards, PWAs and integrations with a React and TypeScript frontend that holds up as you grow.",
  },
  commerce: {
    name: "E-commerce & CMS",
    text: "Online stores, payments and content systems your team can edit without calling a developer.",
  },
  growth: {
    name: "Speed, SEO & growth",
    text: "Faster pages, technical SEO, AI search, accessibility and tracking, so more visitors find you and become leads.",
  },
  support: {
    name: "Support & teams",
    text: "Monthly maintenance, bug fixing, project takeover and a senior engineer for your team, from one accountable contact.",
  },
};
