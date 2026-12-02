import type { ServiceGroup } from "../catalog";
import type { ServiceGroupCopy } from "../types";

export const serviceGroupCopy: Record<ServiceGroup, ServiceGroupCopy> = {
  web: {
    name: "Розробка сайтів",
    text: "Швидкі корпоративні сайти, лендинги й багатомовні сайти за вашим дизайном у Figma, готові до пошуку.",
  },
  apps: {
    name: "Вебзастосунки й SaaS",
    text: "SaaS-продукти, дашборди, PWA та інтеграції з фронтендом на React і TypeScript, що витримує зростання.",
  },
  commerce: {
    name: "E-commerce і CMS",
    text: "Інтернет-магазини, оплата й системи керування контентом, які ваша команда редагує без розробника.",
  },
  growth: {
    name: "Швидкість, SEO й зростання",
    text: "Швидші сторінки, технічне SEO, AI-пошук, доступність і аналітика, щоб вас знаходило більше людей і вони ставали клієнтами.",
  },
  support: {
    name: "Підтримка й команди",
    text: "Щомісячна підтримка, виправлення багів, прийом проєктів і senior-інженер у вашу команду — з одним відповідальним контактом.",
  },
};
