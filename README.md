# David Owino: Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS v4. Every page is statically generated.

**To edit content, see [CONTENT.md](./CONTENT.md).** No component changes are needed.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000 (shows "To be added" placeholders)
npm run check      # type check + unit tests + production build
npm run test:e2e   # end-to-end: routes, SEO, navigation, accessibility (axe), contact form, responsive
npm run check:all  # everything above; run before deploying
npm run pending    # list content still to supply
npm start          # serve the production build
```

**Deploying:** see [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel, environment variables, the contact form and connecting a custom domain.

## Structure

```
src/
  content/        ← all professional information (typed data, the only place to edit content)
  components/
    layout/       header, footer, skip link
    hero/ about/ experience/ skills/ projects/ ai/ contact/   ← one folder per section
    seo/          JSON-LD structured data
    ui/           primitives: button, badge, tag, card, field, section header, pending note, icons
  app/            routes: home, /projects/[slug] case studies, sitemap, robots, OG images, icon
  lib/            site URL, navigation, labels, date formatting, OG template
public/
  images/projects/<slug>/   case study screenshots
  images/profile/           profile photo
  cv/                       CV PDF
tests/            unit tests (Vitest): content integrity, navigation, section notes, contact validation and action
tests/e2e/        end-to-end tests (Playwright + axe-core) against a production build
```

## Design system

- **Colours** are defined as tokens in `src/app/globals.css` (`@theme`): dark neutral surfaces (`#111315`, `#191D20`, `#22272B`), off-white text and one accent, electric lime `#A3FF38`, used only for primary actions, active navigation, focus and key highlights. Measured contrast is listed in the file. Every text colour passes WCAG AA, and form-field borders meet the 3:1 non-text minimum.
- **Type:** Geist for everything, with Geist Mono for labels and metadata, loaded through `next/font` with no layout shift. Display headings use weight 600 with tight tracking (`.display`, `.text-hero`, `.text-section`).
- **Layout:** a `max-w-6xl` container with 16px gutters on mobile; sections use a `10rem` label column on desktop.
- **Identity ("build sheet"):** every section opens with a hairline rule, a lime `01/06` index and a mono note computed from content (`src/lib/section-meta.ts`). Section titles end in a lime full stop (`.stop`), echoing the hero's "useful products." and the logo's lime underscore. The hero closes with an "at a glance" spec table (`components/hero/at-a-glance.tsx`), built entirely from content.
- **Lime rules:** the accent marks primary actions, the current nav item, focus rings, interactive hover states (the lime top edge on interactive `Card`s, `.link` underlines, secondary button borders), the signature full stop and small markers. It is never used for body text; a browser check enforces this.
- **Motion:** CSS only (no animation library). Scroll reveals use `animation-timeline: view()` as progressive enhancement. Everything is disabled under `prefers-reduced-motion`.

## Deploying to Vercel

1. Push the repository to GitHub and import it in Vercel. Framework detection handles everything else.
2. **`NEXT_PUBLIC_SITE_URL`** is set to `https://davecreates.ink` in `.env.production`. It is used for canonical URLs, the sitemap and Open Graph images in production builds.

## Contact form

The form (name, email, subject, message) is a Server Action that sends through Resend using a plain `fetch`, so there's no SDK dependency. It only renders when `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set; otherwise the section shows email, LinkedIn and GitHub links. Secrets are read in `src/lib/env.ts`, which imports `server-only`, so the build fails if they are ever reachable from browser code. Protections: shared client/server validation, a honeypot and minimum fill time, a per-visitor rate limit, plain-text email only, and logs that never contain message content. See `DEPLOYMENT.md` for setup.
