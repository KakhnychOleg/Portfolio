import { site } from "@/content/site";
import { works } from "@/content/works";
import type { Command } from "@/lib/command-search";
import { caseWorks, workSlug } from "@/lib/works";
import { type Content, expertiseList } from "./content";

/**
 * Everything the command palette can open, built on the server from the same data as the
 * navigation, so the palette never drifts from the menus. Pages first, then projects,
 * expertise and actions: that order is what people see before they type.
 */
export function paletteCommands(content: Content): Command[] {
  const { t, href } = content;
  const g = t.palette.groups;
  const a = t.palette.actions;

  const pages: Command[] = [
    { id: "home", label: t.ui.home, href: href("/") },
    { id: "work", label: t.nav.work, href: href("/work"), keywords: ["projects", "portfolio"] },
    { id: "expertise", label: t.nav.expertise, href: href("/expertise"), keywords: ["skills"] },
    { id: "about", label: t.nav.about, href: href("/about"), keywords: ["experience", "resume"] },
    { id: "process", label: t.nav.process, href: href("/process") },
    { id: "faq", label: t.nav.faq, href: href("/faq") },
    { id: "contact", label: t.nav.contact, href: href("/contact"), keywords: ["hire", "email"] },
  ].map((c) => ({ ...c, group: g.pages }));

  const projects: Command[] = caseWorks(works).map((w) => ({
    id: `work-${workSlug(w)}`,
    group: g.projects,
    label: w.name,
    keywords: w.tags,
    href: href(`/work/${workSlug(w)}`),
  }));

  const expertise: Command[] = expertiseList(content).map((e) => ({
    id: `expertise-${e.slug}`,
    group: g.expertise,
    label: e.name,
    keywords: [e.short],
    href: e.href,
  }));

  const actions: Command[] = [
    { id: "cv", label: a.cv, href: site.cv, download: true, keywords: ["resume", "pdf"] },
    { id: "email", label: a.copyEmail, action: "copy-email" as const, keywords: ["contact"] },
    { id: "telegram", label: a.telegram, href: `https://t.me/${site.telegram}`, external: true },
    { id: "linkedin", label: a.linkedin, href: site.linkedin, external: true },
    { id: "github", label: a.github, href: site.github, external: true },
    { id: "source", label: a.source, href: site.repo, external: true, keywords: ["github"] },
    {
      id: "language",
      label: a.language,
      action: "switch-language" as const,
      keywords: ["en", "ua"],
    },
    {
      id: "okbot",
      label: a.releaseBug,
      action: "release-bug" as const,
      keywords: ["bug", "баг", "ninja", "ніндзя", "ok-bot", "easter egg"],
    },
  ].map((c) => ({ ...c, group: g.actions }));

  return [...pages, ...projects, ...expertise, ...actions];
}
