# Deploying to Vercel and connecting a custom domain

This guide takes the portfolio from your machine to a live site on Vercel, then onto your own domain. Nothing here has been deployed or purchased yet; every step is yours to run.

---

## 1. Before the first deploy

Run the full check. It must pass before you deploy.

```bash
npm install
npm run check:all   # type check, unit tests, production build, end-to-end tests
npm run pending     # lists content still to supply (hidden on the live site)
```

`npm run test:e2e` uses your installed Google Chrome. If Chrome isn't installed, run `npx playwright install chromium` and remove `channel: "chrome"` from `playwright.config.ts`.

**Content to supply first** (see `npm run pending`). The most important items:

| Item | Where | Why it matters |
|---|---|---|
| Email address | `profile.email` in `src/content/profile.ts` | Without it, visitors can only reach you on LinkedIn or GitHub (or the form, once configured) |
| Availability | `profile.availability` | Shown in the hero only once you set it |
| Location / time zones | `profile.location` | Recruiters hiring remotely look for this |
| CV (optional) | `public/cv/` + `profile.cv` | Adds a "Download CV" button |

---

## 2. Push to GitHub

```bash
git add -A
git commit -m "Portfolio: initial version"
gh repo create david-owino/portfolio --public --source . --push   # or --private
```

A public repository is itself evidence of your work, and the only secrets live in Vercel's environment variables, never in the code.

---

## 3. Create the Vercel project

1. Go to **vercel.com → Add New → Project** and import the GitHub repository.
2. Vercel detects **Next.js** automatically. Leave the build command (`next build`), output directory and install command at their defaults. No `vercel.json` is needed.
3. Under **Settings → General → Node.js Version**, use **20.x or newer** (the project requires Node ≥ 20.9).
4. Add the environment variables below, then **Deploy**.

### Environment variables

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No (set in `.env.production`) | `https://davecreates.ink` | Canonical URLs, sitemap, Open Graph. Already committed in `.env.production`; set it in Vercel only to override. |
| `RESEND_API_KEY` | For the contact form | `re_…` | Server-only. Enables the form. Never prefix it with `NEXT_PUBLIC_`. |
| `CONTACT_TO_EMAIL` | For the contact form | `you@example.com` | Where messages are delivered. Server-only. |
| `CONTACT_FROM_EMAIL` | Optional | `Portfolio <hello@davecreates.ink>` | Sender address, after you verify your domain in Resend. Defaults to Resend's shared sender. |

> **Pages are pre-built.** Whether the contact form shows, and which URL is canonical, is decided at **build time**. After adding or changing any of these variables, **redeploy** (Deployments → ⋯ → Redeploy).

### Turning on the contact form

The form is hidden until it is configured, so the live site never shows a broken form.

1. Create a free account at [resend.com](https://resend.com) and create an API key with **Sending access** only.
2. Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in Vercel (Production environment), then redeploy.
3. Send yourself a test message from the live site.

Before you verify a domain, Resend's shared sender (`onboarding@resend.dev`) can deliver to **your own account's email address**, which is all a contact form needs. Replies go straight to the visitor, because the message's reply-to is their address.

**What protects the form:** validation in the browser and again on the server; a hidden honeypot field and a minimum fill time for bots; a rate limit of 5 messages per visitor per hour; plain-text email only (no HTML is built from visitor input); and logs that record only the provider's status code, never message content. The rate limit lives in memory on each server instance, so it slows abuse rather than guaranteeing a hard cap. For a hard limit, back it with a shared store such as Upstash Redis.

---

## 4. Domain

The portfolio's domain is **davecreates.ink**. If it isn't registered yet, buy it from any registrar that sells `.ink` (e.g. Cloudflare Registrar, Namecheap, Porkbun), confirm the price at checkout, and turn on auto-renew and WHOIS privacy.

---

## 5. Connect the domain

1. In Vercel: **Project → Settings → Domains → Add** `davecreates.ink`. When asked, also add `www.davecreates.ink` and choose to **redirect www to the apex** (or the reverse; pick one canonical form).
2. Vercel then shows the exact DNS records to create. **Use the values Vercel displays for your project**; they can differ between accounts. Typically:

   | Type | Name | Value |
   |---|---|---|
   | `A` | `@` | the IP address Vercel shows (e.g. `76.76.21.21`) |
   | `CNAME` | `www` | the target Vercel shows (e.g. `cname.vercel-dns.com`) |

   Alternatively, switch the domain's nameservers to Vercel's. Then Vercel manages every record.
3. Add the records at your registrar. If you use Cloudflare, set these records to **DNS only** (grey cloud) so Vercel can issue the certificate.
4. Wait for Vercel to show **Valid Configuration**. HTTPS certificates are issued automatically, usually within minutes (DNS can take up to 48 hours).
5. `NEXT_PUBLIC_SITE_URL=https://davecreates.ink` is already set in `.env.production`, so no extra variable is needed. **Redeploy** if the last deploy predates that file.

**Email on your domain (optional):** to send the contact form from `hello@davecreates.ink`, add the domain in Resend, create the SPF and DKIM records it shows, wait for verification, then set `CONTACT_FROM_EMAIL`. To *receive* mail at your domain, set up a mailbox or forwarding service (e.g. Cloudflare Email Routing) and use that address in `profile.email`.

---

## 6. After going live: verify

- [ ] `https://davecreates.ink` loads over HTTPS; `www.` and the `.vercel.app` URL redirect or resolve correctly
- [ ] `/sitemap.xml` and `/robots.txt` show your domain, not `localhost` or `vercel.app`
- [ ] View source on the home page: `<link rel="canonical">` and `og:url` use your domain
- [ ] Share the home page and a case study in a social-card preview tool; the image and title appear
- [ ] The contact form (if enabled) delivers a test message to your inbox, and replying reaches the sender
- [ ] No "To be added" boxes are visible (they only appear in development)
- [ ] Add the site to **Google Search Console** (Domain property, verified via a DNS TXT record) and submit `/sitemap.xml`
- [ ] Update the website field on your LinkedIn and GitHub profiles

---

## 7. Everyday updates

1. Edit content in `src/content/` (see `CONTENT.md`).
2. `npm run check` locally.
3. Commit and push. Vercel builds a **preview** for every branch and pull request, and deploys `main` to production.

If a deploy goes wrong, use **Deployments → ⋯ → Instant Rollback** in Vercel to restore the previous version in seconds.
