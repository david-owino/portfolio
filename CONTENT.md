# Editing your portfolio content

All of your professional information lives in **`src/content/`**. You never need to touch a component to update a project, add a skill or change your experience.

| To change…                                        | Edit                         |
| ------------------------------------------------- | ---------------------------- |
| Name, title, headline, About text, education, email, availability, CV, photo, links | `src/content/profile.ts` |
| Hero headline highlight and the "From idea to product" diagram steps | `hero.highlight` and `process` in `src/content/profile.ts` |
| Jobs and responsibilities                         | `src/content/experience.ts`  |
| Skills and where you used them                    | `src/content/skills.ts`      |
| Projects and case studies                         | `src/content/projects.ts`    |
| The Applied AI section (principles and examples)  | `src/content/ai.ts`          |
| SEO title, description, keywords                  | `site` in `src/content/profile.ts` |
| Navigation labels and the "Let's Talk" button     | `src/lib/nav.ts`             |

The files are TypeScript, so your editor autocompletes fields and **`npm run check` fails if anything is malformed** (for example, an invalid status or a missing field). Run it before you deploy.

---

## Placeholders for missing information

Anything not supplied yet is written as `pending("what's needed")`:

```ts
location: pending("City, Country, plus the time zones you can work across"),
```

- In **development** (`npm run dev`), placeholders appear as yellow dashed **"To be added"** boxes, so you can see what's missing.
- In **production builds**, they are hidden automatically, together with their section headings, so visitors never see them.
- To preview placeholders in a production build, set `NEXT_PUBLIC_SHOW_PENDING=true`.

To fill one in, replace `pending("...")` with a plain string.

**See everything still missing:** `npm run pending` lists every placeholder with its file and line.

---

## Common tasks

### Add a project

Copy an existing entry in `projects.ts` and change it. Keep `slug` unique and URL-safe (`my-project`). A case-study page at `/projects/<slug>`, its social image and its sitemap entry are generated automatically.

```ts
{
  slug: "my-project",
  name: "My Project",
  category: "Fintech / Personal Finance",
  summary: "One or two sentences for the card.",
  status: "in-development",      // live | pre-launch | in-development | private-development | experimental | concept
  visibility: "public",          // public | private (private shows "Private repository")
  order: 5,                      // lower appears first
  visual: "ledger",              // card artwork: ledger | cards | explainer | marketplace
  caseStudyState: "incomplete",  // complete | incomplete (page shows "in progress") | none (no page)
  stack: ["Next.js", "TypeScript"],
  features: [{ label: "Something it does", state: "built" }], // built | in-progress | planned | experimental
  links: { github: "https://github.com/...", live: "https://..." },
  caseStudy: {
    overview: "...", problem: "...", targetUsers: "...", solution: "...", role: "...",
    architecture: "...",
    technologyChoices: [{ name: "Supabase", reason: "Why it was chosen" }],
    decisions: [{ title: "...", body: "..." }],
    challenges: "...", lessons: "...", media: [], status: "...",
    // Optional:
    architectureDiagram: {
      caption: "One sentence describing the diagram.",
      layers: [
        { label: "Client", link: "how it talks to the next layer", nodes: [{ name: "Web app", detail: "Next.js", state: "built" }] },
        { label: "Data", nodes: [{ name: "Postgres", state: "planned" }] },
      ],
    },
    milestones: [{ label: "M1 · Auth", detail: "Sign-up and login", state: "built" }],
  },
}
```

Every part of an architecture diagram and every milestone carries a `state`, so diagrams never imply more than exists. Only add milestones that a real project document records.

A case study can only be marked `complete` once its overview, problem, solution, role, architecture and status are written. A test enforces this.

**Keep statuses honest.** When a feature starts working, move it from `planned` → `in-progress` → `built`. The tests block marking a project `live` without a live link, and block `built` features on concept or experimental projects.

### Add screenshots

1. Put the images in `public/images/projects/<slug>/` (PNG or WebP, around 1600px wide).
2. List them in that project's `caseStudy.media`:

```ts
media: [{ src: "/images/projects/kadi/game-table.png", alt: "Four-player game in progress", width: 1600, height: 1000 }],
```

They are resized and served as AVIF or WebP automatically.

### Add a skill

Skills aren't self-rated. Each one lists **where you actually used it**, and only verified uses:

```ts
{ name: "Go", evidence: [{ where: "My Project", kind: "project" }] }
```

`kind` is `work` (a professional role, shown in lime), `project` (your own projects) or `learning`. A skill with no evidence is listed plainly and makes no claim. `where` must be a company in `experience.ts`, a project name or "Self-study"; a test checks this.

### Add or change a job

Edit `experience.ts`. Keep roles **most recent first** (a test checks this). Use `end: null` for a current role, and leave out `month` when you only know the year.
