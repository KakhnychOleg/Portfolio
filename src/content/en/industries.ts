import type { IndustrySlug } from "../catalog";
import type { IndustryCopy } from "../types";

export const industries: Record<IndustrySlug, IndustryCopy> = {
  "saas-fintech": {
    name: "SaaS & fintech",
    short: "Product frontends and marketing sites for SaaS and finance teams",
    title: "Web development for SaaS and fintech companies",
    lead: "Your product and your website both sell. We build React and TypeScript frontends, configurators and multilingual marketing sites for SaaS and finance teams.",
    metaDescription:
      "Web development for SaaS and fintech: React and TypeScript frontends, configurators, integrations and multilingual marketing sites built for search.",
    needs: [
      {
        title: "A marketing site that brings leads",
        text: "Fast, multilingual sites built for search, like SoloDesk, the multilingual marketing website of a Swiss accounting SaaS.",
      },
      {
        title: "Complex logic in a clear interface",
        text: "Configurators, forms and calculations in React components, like LedgerPeek's configurator with an API that generates PDF documents.",
      },
      {
        title: "A frontend that holds up as you grow",
        text: "Typed, tested React code and new integrations added without breaking existing users, as in our work on Admintech.",
      },
      {
        title: "Senior help inside your team",
        text: "We lead the frontend of a 3,000+ MAU SaaS, and a senior engineer from our team can join yours monthly, in your repo and sprints.",
      },
    ],
  },
  logistics: {
    name: "Logistics",
    short: "Websites for carriers and freight firms that turn visits into quotes",
    title: "Websites for logistics and freight companies",
    lead: "Shippers compare carriers online before they call. We build and support logistics websites that load fast, rank in search and make it easy to request a quote.",
    metaDescription:
      "Websites for logistics and freight companies: quote calculators, technical SEO, speed optimization and ongoing support from one engineer.",
    needs: [
      {
        title: "Quote requests, not just visits",
        text: "Clear service pages and calculator integrations that help shippers get a price, as we did for GoAZ Freight.",
      },
      {
        title: "Visibility in search",
        text: "Technical SEO and speed work so shippers can find you, like the SEO and optimization we do for NVA Transportation, a U.S. carrier.",
      },
      {
        title: "A site that keeps working",
        text: "Ongoing fixes and updates on a monthly plan, so your team can focus on loads, not on the website.",
      },
      {
        title: "One platform, easier edits",
        text: "Scattered pages moved to one builder with an updated design, as in our work for Clever Transco.",
      },
    ],
  },
  healthcare: {
    name: "Healthcare",
    short: "Clinic websites that patients trust and your staff can update",
    title: "Websites for clinics and healthcare providers",
    lead: "Patients choose a clinic online. We build, migrate and support clinic websites that are easy to navigate, keep their search rankings and are easy for staff to update.",
    metaDescription:
      "Websites for clinics and healthcare providers: Wix to WordPress migration with SEO preserved, reusable page blocks, forms and ongoing support.",
    needs: [
      {
        title: "Moving off Wix without losing search",
        text: "Exact Wix-to-WordPress migrations with SEO content preserved, like the one we did for Venus Med Clinic, along with a design update.",
      },
      {
        title: "Pages staff can edit themselves",
        text: "Global reusable elements and new sections, as we built for Brillant Dental, so adding a service doesn't need a developer.",
      },
      {
        title: "Forms and contacts that work",
        text: "Forms, maps and team pages kept working through ongoing support, like our fixes for Picklinika.",
      },
      {
        title: "Content in the patient's language",
        text: "Information sites in the language your patients read, such as the Polish-language health services site Safarmes.",
      },
    ],
  },
  energy: {
    name: "Energy",
    short: "Multilingual corporate websites for energy and fuel companies",
    title: "Corporate websites for energy companies",
    lead: "Partners and buyers check your website before they sign. We build fast, multilingual corporate sites that present your company clearly in every market.",
    metaDescription:
      "Corporate websites for energy and fuel companies: multilingual builds from your design, optimization, basic SEO and external service integrations.",
    needs: [
      {
        title: "Every market in its language",
        text: "Multilingual corporate sites built from the layout, with sliders and tabs for complex offerings, like Aviaoil and UCOil.",
      },
      {
        title: "Fast pages that rank",
        text: "Full builds to design with optimization and basic SEO, as we delivered for New Energy.",
      },
      {
        title: "A modern brand presence",
        text: "New designs implemented with animation and external service integrations, so the site matches how you work today.",
      },
    ],
  },
  education: {
    name: "Education",
    short: "Online schools, learning platforms and school websites",
    title: "Websites and platforms for online schools",
    lead: "Students should pay, log in and learn without friction. We build online schools and learning sites with payments, subscriptions and admin tools that save your team time.",
    metaDescription:
      "Web development for education: online schools with payments and subscriptions, learning platforms and school websites with search optimization.",
    needs: [
      {
        title: "Payments and course access",
        text: "Payment systems, discounts and subscription-based course access, as we built for the online school NovaSnap.",
      },
      {
        title: "Control for administrators",
        text: "Extra controls for course administrators, so your team manages students and content without a developer.",
      },
      {
        title: "Learning content online",
        text: "Learning platforms in your audience's language, like the Dutch-language platform Overwatch-Clan for players improving their game.",
      },
      {
        title: "School websites parents can find",
        text: "Refined themes, content filled in and search optimization, as we did for Vyturio Progimnazija.",
      },
    ],
  },
  "online-platforms": {
    name: "Online platforms",
    short: "Membership sites and social platforms with subscriptions and payments",
    title: "Development of membership and community platforms",
    lead: "Platforms live on sign-ups and paid access. We build membership sites and social networks with access levels, subscriptions, payments and automated page templates.",
    metaDescription:
      "Online platform development: social networks and membership sites with access levels, subscriptions, payments, accounts, SEO and site networks.",
    needs: [
      {
        title: "Paid access and subscriptions",
        text: "Access levels, subscriptions and payment systems, as we built for the social network MyTravelGirls.",
      },
      {
        title: "Accounts users come back to",
        text: "Posts, personal accounts and notifications that give members a reason to return.",
      },
      {
        title: "SEO at scale",
        text: "Automated page templates and SEO, like our work on Cupidworld, so new pages are created without manual effort.",
      },
      {
        title: "Networks of related sites",
        text: "Affiliated sites alongside the main platform, such as AfricaMatches and LoveTripHub for Cupidworld.",
      },
    ],
  },
  hospitality: {
    name: "Hospitality",
    short: "Websites for hotels, saunas and venues that make contact easy",
    title: "Websites for hotels and hospitality venues",
    lead: "Guests decide from their phone in seconds. We build fast, responsive hospitality websites in your guests' language that show the place well and make contact easy.",
    metaDescription:
      "Websites for hotels, saunas and hospitality venues: responsive builds to design, multilingual content, optimization and basic SEO.",
    needs: [
      {
        title: "A site that sells the experience",
        text: "Full builds to your design with optimization and basic SEO, as we delivered for Sauna Zeder.",
      },
      {
        title: "Your guests' language",
        text: "Sites in the language your guests speak, like the Turkish-language hotel website Mirkas, built to design on WordPress.",
      },
      {
        title: "Built for phones first",
        text: "Responsive layouts that load fast on mobile, where many guests look for a place to stay or visit.",
      },
    ],
  },
};
