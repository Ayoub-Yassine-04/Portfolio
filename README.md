# Ayoub Yassine — Portfolio Website, v1

A single-page portfolio built from scratch in React + Vite. It is designed
to be a living site: the structure stays the same, and new work is added
as a new entry in one file.

Design, v2 (November 4, after feedback that v1 was too white and boring):
dark theme, Space Grotesk headings with Inter body text, a two-column
hero with a stats card, a work timeline, filterable project cards with
hover lift, and a scroll progress bar. Color, v3 (November 4): deep navy
background with light blue accents, plus gold only for Featured badges,
replacing the earlier forest green theme. Color, v4 (November 4):
sections alternate between deep navy, softer navy with teal eyebrows,
and a lighter blue, in the style of Omar's site, while staying in one
navy family. Hero stats no longer use the Ubiq 7,000+ users figure as a
personal headline; that figure stays only in the Ubiq project card,
where it belongs. The beauty standards paper is linked from its project
card as public/beauty-standards-paper.pdf, and external links open in a
new tab. Hero stats, v5 (November 4): the nationalities stat was removed
entirely at his request, leaving 6 projects, 3 roles, and 4 languages,
and the main navy color and sky accent were lightened a step. Advanced concepts are used
freely here: this is a personal portfolio, not graded coursework, so it
is not limited to class material.

## What is on v1

- Hero: who you are, what you are seeking from January 2027, Boston / New York
- Work: Ubiq, Boston University Research Assistant, MScience, Perry School,
  plus an upcoming Research Assistant role on vaccination tweets,
  quantitative content analysis, marked Starting soon, not completed
- Featured projects: Ubiq dashboard, European soccer leagues study,
  comic-book market research
- More projects, behind a button: Football Leagues site, this portfolio,
  beauty standards paper
  (the MP-3 React resume and the CS 460 database implementation were
  removed from the projects list on 2026-11-04)
- Toolkit, Away from the screen, Contact
- No GPA, no references page, no skills claimed that are not on your resume
  or coursework

## Run it locally

```
npm install
npm run dev
```

Then open the local address Vite prints, usually http://localhost:5173.

To check the production build:

```
npm run build
npm run preview
```

## Add a project later (this is the whole update model)

1. Open `src/data.js`.
2. Copy one entry from `featuredProjects` or `moreProjects`.
3. Fill in title, meta (type and date), stack, one-sentence pitch, and
   two or three bullets. Lead with the result, then the tool.
4. Put it in `featuredProjects` to show it on the front page, or in
   `moreProjects` to hide it behind More Projects.
5. Commit and push to GitHub. Vercel redeploys automatically. The domain
   does not change, and no other file needs to change.

The SQL / GA4 project, when it is done, should go in `featuredProjects`.
The small XML add-on should go in `moreProjects`.

## Deploy to Vercel

1. Push this folder to a new GitHub repo, for example `Ayoub-Yassine-0/portfolio`.
2. In Vercel, Add New, Import that repo. Leave the framework preset on Vite.
3. Deploy. You get a `*.vercel.app` address to test first.
4. Add a custom domain later in Vercel, Project Settings, Domains, and add
   the A record for the apex and the CNAME for `www` that Vercel shows for
   that project in your registrar's DNS panel. Vercel issues HTTPS
   automatically once DNS propagates.

This site needs no API keys and no environment variables.

## Things to check before you publish it publicly

- `public/profile.jpg` is your 150x150 profile photo. It is shown at 120px,
  so it will not look sharp if enlarged. Replace it with a larger headshot
  when you have one, keeping the same file name.
- `public/resume.pdf` is a copy of your current CV, which includes your
  phone number. If you do not want that number public, replace this file
  with a version without it before you share the site widely.
- No LinkedIn link is included, because no LinkedIn URL was on file.
  Add it in `src/App.jsx` when you want it.
- Power BI is listed as "in progress", not completed, and HubSpot is
  listed without a completion date, to match what is actually on record.
