# Study IELTS — build plan (draft for review)

A Udemy-style learning platform inspired by *The Official Cambridge Guide to IELTS*, hosted on GitHub Pages
at `https://abhishekwadmare.github.io/Study-IELTS/`.

## Decisions so far

| Topic | Decision |
|---|---|
| Hosting | GitHub Pages, repo `Study-IELTS`, auto-deploy from `main` via GitHub Actions |
| Accounts & progress | Supabase (free): email + password login, hashed passwords, password reset, progress synced across devices |
| Access | Anyone can sign up → account is **Pending** until the admin approves it. Admin dashboard for approvals + everyone's progress |
| Content on site | Public repo with code + rebuilt lessons only. No PDF, page scans or OCR text in the repo (kept locally as authoring source). Audio/video in a private Supabase Storage bucket, playable only by approved users |
| Module | Academic + General Training both shown; learner can set a preference in settings |
| Course structure | 4 skill tracks like Udemy courses (Listening 8 units, Reading 8, Writing 8, Speaking 4) + Practice Tests 1–8 |
| Pace | 12-week suggested schedule shown as "This week's lessons" on top of free browsing |
| Lessons | Rebuilt as styled, animated web lessons: explanation cards, Test Tip / Study Tip callouts, inline audio/video (no scanned pages on the site) |
| Quizzes | Every exercise with a fixed answer + all Listening/Reading questions in the 8 tests, auto-marked; test scores converted to an estimated band |
| Writing & Speaking | Learner writes / records in the browser → sees the book's model answer → ticks an IELTS band-descriptor self-assessment checklist |
| Motivation | XP, levels, badges, daily streak, daily minutes goal ring, confetti on wins |
| Tools | Vocabulary flashcards (spaced repetition), exam timer mode, search across the whole book |
| Look | Cambridge navy + blue on white, one accent per skill (Listening teal, Reading blue, Writing coral, Speaking purple), playful animations |
| Fonts | Modern app fonts: Plus Jakarta Sans (headings) + Inter (body) |
| Devices | Phone + laptop, fully responsive (bottom nav on phone) |
| Tech | React + Vite + TypeScript + Tailwind + Framer Motion, Supabase JS client |
| Media | ffmpeg: videos → 720p H.264 web-optimised, audio → 64 kbps; target site ≈ 350 MB. Originals stay on this PC |
| Code management | Repo with milestones (one per phase), an issue per feature, a PR per feature, CI build check, deploy on merge. No Project board |

## Architecture

```
Browser (React app on GitHub Pages)
 ├─ static content: lessons/quizzes as JSON
 ├─ Supabase Storage (private bucket): compressed audio/video via signed URLs for approved users
 └─ Supabase (auth + Postgres with row-level security)
      profiles         id, display_name, email, status(pending|approved|rejected), role(learner|admin), module_pref
      lesson_progress  user_id, lesson_id, status, completed_at, time_spent
      quiz_attempts    user_id, quiz_id, score, max_score, answers(jsonb), created_at
      self_assessments user_id, task_id, text, checklist(jsonb), created_at
      xp_events        user_id, source, amount, created_at   → levels, badges, streaks
      flashcard_state  user_id, card_id, ease, interval, due_at
```

- The Supabase "anon" key is safe in public code; row-level security means each learner can only read/write their
  own rows, and only `role = admin` can approve accounts or see everyone.
- The admin role is set once directly in the database — no email or password is stored in the repo.
- Pending users can log in but only see a "Waiting for approval" screen.

## Content pipeline (the big job)

1. Use `data/tracks.json`, `data/videos.json`, `data/book.json`, OCR text and page images to map every unit → sections → exercises → pages.
2. For each section, write a clean lesson JSON: explanation, tips, exercises (typed: MCQ, gap-fill, matching,
   T/F/NG, labelling, short answer), linked audio track / video, and answers from the Answer Key (PDF p.366+).
3. Recording scripts (PDF p.330+) shown after an exercise is marked ("Show transcript").
4. Each unit gets vocabulary flashcards pulled from its exercises.
5. Every lesson is checked against the scanned page image (OCR has errors).

## Phases (each ends with a live deploy you can review)

| Phase | Delivers |
|---|---|
| 0. Setup | Repo `Study-IELTS`, Vite app, Actions deploy, media compression, milestones + issues, `.gitignore` excluding PDF/originals |
| 1. Core + Listening | Design system, landing page, sign up / login / reset, pending-approval flow, admin panel, dashboard (XP, streak, goal ring), course catalogue, **Listening track (8 units, tracks 1–33)** with quizzes |
| 2. Reading | Reading track, 8 units incl. General Training unit |
| 3. Writing | Writing track, 8 units, writing editor with word count + timer, model answers, self-assessment checklist |
| 4. Speaking | Speaking track, 4 units, 17 videos, pronunciation tracks 34–38, in-browser recording + self-assessment |
| 5. Practice tests | Tests 1–8 (Test 1 guided), real timing, auto-marked Listening/Reading → band, Writing/Speaking self-assessed, GT sections of Tests 7–8 |
| 6. Extras | Flashcards with spaced repetition, book search, badges set, 12-week schedule, polish + accessibility pass |

## Still to confirm

- **GitHub plan:** on a free GitHub plan, Pages only works from a **public** repo. If you have GitHub Pro the repo can
  stay private. Otherwise the repo will be public (the site is public either way).
- **Supabase:** you create a free account + project at supabase.com and give me the Project URL and anon key
  (both are safe to share). I'll provide the SQL to run.
- **Watermarks:** the page scans carry third-party website watermarks; they'll appear in the "original page" view unless cropped.
