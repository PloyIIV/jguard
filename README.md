# JGUARD website

Thai and English marketing site for the JGUARD mobile app and JCenter operations dashboard. All four pages support light and dark modes. The site uses the Next.js 16 App Router, React 19, TypeScript, next-intl, Tailwind CSS v4, and GSAP.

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
| `/th`, `/en` | Animated patrol map, app overview, features, reviews, FAQ, and downloads | [Home](src/app/[locale]/page.tsx) |
| `/th/jcenter`, `/en/jcenter` | Dashboard overview and reporting features | [JCenter](src/app/[locale]/jcenter/page.tsx) |
| `/th/about`, `/en/about` | Company background, vision, and mission | [About](src/app/[locale]/about/page.tsx) |
| `/th/contact`, `/en/contact` | Company details and contact form | [Contact](src/app/[locale]/contact/page.tsx) |

The contact form validates required fields in the browser and opens a draft in the visitor's email app via `mailto:`. The visitor sends the message from that app.

## Themes and motion

The site follows the system color scheme until the visitor chooses a theme in the header. The selection is saved as `jguard-theme` in local storage and synced across tabs. The [initial script](src/app/_components/home-intro-script.tsx) applies the theme before first paint on every route. Keep its selection logic in sync with the [header](src/app/_components/site-header.tsx). The `dark` class on `<html>` activates dark mode.

The home intro shows the logo for one second and fades it out over 180 ms. It plays only when the first visit in a tab opens the home page without an anchor and reduced motion is off. The script records `jguard:visited` in session storage even when starting on another page. To replay the intro, open `/th` or `/en` in a fresh tab.

The [hero](src/app/_components/landing-hero.tsx) places [light](public/assets/patrol/blueprint-light.webp) and [dark](public/assets/patrol/blueprint-dark.webp) artwork in a shared SVG. Each image has different margins. When replacing one, adjust its position and dimensions so the gate and checkpoints 1–3 align with the existing patrol path. Keep the dark image's edge mask on `.patrol-map-dark` to preserve sharpness while the pins animate.

## Where to make changes

| Change | Source |
| --- | --- |
| Locale routing and links | [Routing](src/i18n/routing.ts), [proxy](src/proxy.ts), [navigation](src/i18n/navigation.ts), and [locale switcher](src/components/LocaleSwitcher.tsx) |
| Translated UI, metadata, company name and address | [Thai messages](messages/th.json), [English messages](messages/en.json), and [request configuration](src/i18n/request.ts) |
| Shared header, footer, and loading skeletons | [App components](src/app/_components), [root layout](src/app/[locale]/layout.tsx), and each route's `loading.tsx` |
| Theme colors, component states, and responsive styles | [Global styles](src/app/globals.css), including the light palette under `html:not(.dark) body` |
| Home sections and animated feature cards | [Landing](src/app/_components/landing.tsx) and [BentoFeatures](src/components/ui/animated-bento-features.tsx) |
| JCenter dashboard and feature cards | [JCenter hero](src/app/_components/jcenter-hero.tsx) and [JCenter sections](src/app/_components/jcenter.tsx) |
| Company background, vision, and mission | [About](src/app/_components/about.tsx), [story](src/app/_components/about-story.tsx), and [mission](src/app/_components/about-mission.tsx) |
| Contact fields and email draft | [Contact page](src/app/[locale]/contact/page.tsx) and [ContactForm](src/app/_components/contact-form.tsx) |
| Phone, email, and privacy link | [Company information](src/app/_components/company-info.ts) |
| Store links, rating totals, and phone screenshots | [Download section](src/app/_components/download-section.tsx) and [store assets](public/prototype/screens) |
| Review cards and FAQ structure | [Testimonials](src/app/_components/landing-testimonials.tsx) and [FAQ](src/app/_components/landing-faq.tsx) |
| Section, heading, and card entrance animations | [RevealHeading](src/app/_components/reveal-heading.tsx) and [global styles](src/app/globals.css) |
| Reusable visual components | [UI components](src/components/ui) |

Tailwind scans `src/app` and `src/components` from [globals.css](src/app/globals.css). The theme and utility layers are imported without Preflight to retain the existing element styles.

Fonts, logos, and site imagery live in [public/assets](public/assets). The [original HTML](public/prototype) and the root migration scripts are historical references. Those scripts regenerate files and can overwrite current component changes. [Next.js redirects](next.config.ts) keep the original prototype URLs working.

## Verification

Run `npm run build` after code changes. For visual or interaction changes, check the affected pages in a browser at desktop and mobile widths.

- Switch between Thai and English. Check line wrapping and confirm that links retain the selected locale.
- Toggle the theme, navigate to another page, and reload. Check that the saved theme appears immediately, including the header, loading state, and footer.
- For hero changes, watch a full 10-second patrol cycle and check all four marker positions. With reduced motion enabled, confirm that the map stays still and headings remain readable.
- For contact changes, test empty required fields and an invalid email address. Use sample data to check the draft subject and body, then close the draft without sending.
