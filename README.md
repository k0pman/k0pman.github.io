# k0pman.github.io

Personal academic portfolio of **Mohammad Shahariar Kabir**, built with [Jekyll](https://jekyllrb.com/) and the [al-folio](https://github.com/alshedivat/al-folio) theme, deployed automatically to GitHub Pages via GitHub Actions.

## Quick customization guide

| What | Where |
| --- | --- |
| Site title, bio, URL, author highlight | `_config.yml` |
| Front page bio & research interests | `_pages/about.md` |
| Publications (BibTeX) | `_bibliography/papers.bib` |
| Research & software projects | `_projects/*.md` |
| Announcements / news | `_news/*.md` |
| Education, research, awards & service | `_data/journey.yml` |
| Technical skills table | `_data/tech_stack.yml` |
| Social links (ORCID, GitHub, Scholar, etc.) | `_data/socials.yml` |
| Profile portrait | Drop `assets/img/prof_pic.jpg` and uncomment `image: prof_pic.jpg` in `_pages/about.md` |
| CV (PDF) | Place `Mohammad-Shahariar-Kabir-CV.pdf` in the repo root and uncomment the CV link in `_pages/about.md`, `_pages/journey.md`, and `_pages/publications.md` |

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to the `gh-pages` branch. In GitHub repository **Settings → Pages**, set **Source** to **Deploy from a branch** → `gh-pages` (`/ (root)`).
