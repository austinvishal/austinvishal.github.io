# Vishal Ramadoss — Portfolio & CV

One set of YAML files in `content/` builds both:

- a portfolio website (Astro + Tailwind): Home, Work, Publications, Blog, About, with dark mode
- a PDF CV (Typst), linked from the website as "Download CV"

Based on the structure of [jokla/prisma](https://github.com/jokla/prisma).

## 1. Fill in your content

Edit the files in `content/`. Every file has comments explaining each field.

| File / folder | What it is | Shown on |
|---|---|---|
| `contact.yaml` | Name, location, LinkedIn/GitHub handles, website URL | Everywhere |
| `bio.yaml` | Headline, short/home/long bio, photo, languages | Home, About, CV |
| `skills.yaml` | Skills grouped by category | About, CV |
| `experience/*.yaml` | One file per job | Work, Home ("Currently"), CV |
| `education/*.yaml` | One file per degree/course | About, CV |
| `projects/*.yaml` | One file per project (`parent:` attaches it to a job) | Work |
| `publications/*.yaml` | Papers (delete the example if you have none) | Publications, CV |
| `presentations/*.yaml` | Talks (delete the example if you have none) | Publications |
| `interests.yaml`, `extracurricular.yaml` | Hobbies, awards, clubs | About, CV |
| `blog/*.md` | Blog posts in Markdown | Blog |
| `pitches/generic.md` | 2–3 sentence opening of your CV | CV |
| `profiles/default.yaml` | Which entries go into the public CV, in what order | CV |
| `assets/` | Your photo, logos, screenshots (referenced by file name) | — |

Rules worth knowing:

- Each file's `id` must be unique, and should match its file name.
- Dates are `YYYY` or `YYYY-MM`; use `present` as the end date of your current job.
- When you add or rename an experience/education/publication file, add its `id` to `profiles/default.yaml` or it won't appear on the CV (it still appears on the website).
- Replace `assets/profile.jpg` with your own photo (square works best).
- Your email and phone never go in the repo — see step 3.

## 2. Preview locally

Requires Node.js 20+ and [Typst](https://github.com/typst/typst) 0.14+.

```bash
npm install
cd site && npm install && cd ..
make dev        # website at http://localhost:4321
make cv         # CV at outputs/default.pdf
make build      # CV + website into site/dist/
```

## 3. Publish on GitHub Pages

1. Create a repository on GitHub. Name it `<your-username>.github.io` so the site lives at `https://<your-username>.github.io`, and set that same URL as `website` in `content/contact.yaml`.
2. Push this folder to it:
   ```bash
   git init && git add . && git commit -m "My portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Source: GitHub Actions**.
4. Optional, for the CV header: **Settings → Secrets and variables → Actions** → add `CONTACT_EMAIL` and `CONTACT_PHONE`. (The public CV hides them anyway via `contact_hide` in `profiles/default.yaml`; remove that line if you want them shown.)
5. Every push to `main` now rebuilds and redeploys the site (see the **Actions** tab).

**Custom domain:** add a file `site/public/CNAME` containing just your domain (e.g. `janedoe.com`), set `website` in `contact.yaml` to `https://janedoe.com`, and point your DNS at GitHub Pages.

**Repo not named `<username>.github.io`?** The site would be served under `/<repo-name>/`, which breaks this site's links. Use a custom domain, or rename the repo.

## Tailored CVs

Copy `content/profiles/default.yaml` to e.g. `content/profiles/acme.yaml`, change which entries it lists, and run:

```bash
make cv PROFILE=content/profiles/acme.yaml    # → outputs/acme.pdf
```

`profiles/private.yaml` keeps email and phone; pass them as environment variables:

```bash
CONTACT_EMAIL=you@example.com CONTACT_PHONE="+39 ..." make cv PROFILE=content/profiles/private.yaml
```

## Changing the look

- Colours and fonts: `site/src/styles/global.css`
- Navigation menu: `nav` list in `site/src/layouts/BaseLayout.astro` (remove the Publications or Blog entry if you don't need them)
- Page layouts: `site/src/pages/`
- CV layout: `cv/template.typ`
