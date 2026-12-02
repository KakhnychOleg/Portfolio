import { site } from "./site";
import type { Channel } from "./types";

// One source for the header menu, the contact section and the footer.
export const channels: Channel[] = [
  { id: "tg", name: "Telegram", value: `@${site.telegram}`, href: `https://t.me/${site.telegram}` },
  {
    id: "wa",
    name: "WhatsApp",
    value: site.phoneDisplay,
    href: `https://wa.me/${site.phone.slice(1)}`,
  },
  {
    id: "vb",
    name: "Viber",
    value: site.phoneDisplay,
    href: `viber://chat?number=%2B${site.phone.slice(1)}`,
  },
  { id: "ph", name: "Call", value: site.phoneDisplay, href: `tel:${site.phone}` },
  { id: "ml", name: "Email", value: site.email, href: `mailto:${site.email}` },
];
