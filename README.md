# JGUARD website

Thai and English marketing site for the JGUARD mobile app and JCenter operations dashboard. It uses the Next.js App Router, React, TypeScript, next-intl, Tailwind CSS v4, and GSAP.

## Local development

Use Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` to compile and type-check the production site. Run `npm run start` after a successful build to serve it locally.

## Pages

Each page is available under `/th` and `/en`. For unprefixed page URLs the proxy uses the saved locale, then the browser language, with Thai as the default. The header switcher keeps the current path, query string and anchor.

| Route | Content | Entry point |
| --- | --- | --- |
| `/th`, `/en` | App overview, features, reviews, FAQ, and downloads | [Home](src/app/[locale]/page.tsx) |
| `/th/jcenter`, `/en/jcenter` | Dashboard overview and reporting features | [JCenter](src/app/[locale]/jcenter/page.tsx) |
| `/th/about`, `/en/about` | Company background, vision, and mission | [About](src/app/[locale]/about/page.tsx) |
| `/th/contact`, `/en/contact` | Company details and contact form | [Contact](src/app/[locale]/contact/page.tsx) |

The contact form validates required fields in the browser and opens a draft in the visitor's email app via `mailto:`. The visitor sends the message from that app.

## Where to make changes

| Change | Source |
| --- | --- |
| Locale routing and links | [Routing](src/i18n/routing.ts), [proxy](src/proxy.ts), [navigation](src/i18n/navigation.ts), and [locale switcher](src/components/LocaleSwitcher.tsx) |
| Translated UI, metadata, company name and address | [Thai messages](messages/th.json), [English messages](messages/en.json), and [request configuration](src/i18n/request.ts) |
| Shared header, footer, and loading skeletons | [App components](src/app/_components), [root layout](src/app/[locale]/layout.tsx), and each route's `loading.tsx` |
| Phone, email, and privacy link | [Company information](src/app/_components/company-info.ts) |
| Store links, rating totals, and phone screenshots | [Download section](src/app/_components/download-section.tsx) and [store assets](public/prototype/screens) |
| Review cards and FAQ structure | [Testimonials](src/app/_components/landing-testimonials.tsx) and [FAQ](src/app/_components/landing-faq.tsx) |
| Section, heading, and card entrance animations | [RevealHeading](src/app/_components/reveal-heading.tsx) and [global styles](src/app/globals.css) |
| Reusable visual components | [UI components](src/components/ui) |

Tailwind scans `src/app` and `src/components` from [globals.css](src/app/globals.css). The theme and utility layers are imported without Preflight to retain the existing element styles.

Fonts, logos, and site imagery live in [public/assets](public/assets). The [original HTML](public/prototype) and the root migration scripts are historical references. Those scripts regenerate files and can overwrite current component changes. [Next.js redirects](next.config.ts) keep the original prototype URLs working.
