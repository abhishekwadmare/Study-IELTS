# Study IELTS

A Udemy-style learning platform **inspired by *The Official Cambridge Guide to IELTS*** (Pauline Cullen,
Amanda French, Vanessa Jakeman; Cambridge University Press): skill courses
(Listening, Reading, Writing, Speaking), auto-marked quizzes, 8 practice tests, XP/streaks/badges and
admin-approved accounts.

> Personal study project. Not affiliated with or endorsed by Cambridge University Press & Assessment,
> the British Council or IDP.

Live site: https://abhishekwadmare.github.io/Study-IELTS/ · Build plan: [PLAN.md](PLAN.md)

## Stack

React + TypeScript + Vite, Tailwind CSS v4, Motion (animations), Supabase (auth + database).
Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`; pull requests run the build as a check.

## Develop

```powershell
npm install
npm run dev
```

Supabase settings go in `.env.local` (not committed) and in the repo's Actions variables:
`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

## Folder layout

| Path | Contents |
|---|---|
| `src/` | The React app |
| `content/data/` | `tracks.json`, `videos.json`, `book.json`: what each track/video is and where it is used |
| `scripts/compress-media.ps1` | Builds web-sized audio/video into `source/media-web` from the local originals |
| `book/`, `media/`, `source/` | **Local only** (git-ignored): the PDF, original media, page scans + OCR text used to author lessons, compressed media |

The book itself is not in this repo. Lessons are rebuilt as web content; audio and video are served from
Supabase Storage to approved, logged-in users only.

All page numbers in `content/data/*.json` are **PDF page numbers (1-398)**, not the printed page numbers.

### Audio map

- Tracks 01-33: Listening skills, Units 1-8
- Tracks 34-38: Speaking skills, Unit 4 (pronunciation)
- Tracks 39-70: Practice Tests 1-8, four tracks each (Section 1-4)
- Recording scripts start on PDF page 330; the Answer Key on PDF page 366.

## Workflow

Work is tracked as GitHub issues grouped into one milestone per phase. Each feature is built on a branch
and merged through a pull request; merging to `main` deploys.
