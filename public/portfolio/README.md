# Sahil Surve — Data Analyst Portfolio (Static Website)

Pure **HTML5 + CSS3 + Vanilla JavaScript**. No React, no npm, no build step.

## How to run

1. Download / copy this `portfolio` folder to your laptop (rename it `sahil-portfolio` if you like).
2. Open the folder in VS Code.
3. Double-click `index.html`, **or** right-click it → *Open with Live Server*.

That's it. No `npm install`, no `node_modules`, no internet required.

## Structure

```
index.html          Home (hero, stats, featured projects, workflow, resume CTA)
projects.html       All projects + technology filter
about.html          About, skills, education, certification, achievements, interests
contact.html        Contact details + validated contact form
projects/           Detail page per project (ecommerce, loan, telecom, hr)
css/style.css       All styling + light/dark theme variables
js/projects.js      ALL project data (edit here)
js/script.js        Theme, menu, scroll reveal, lightbox, form validation
images/             profile/, HR/, Loan/, Telecom/, Ecommerce/
resume/             Put Sahil_Surve_Resume.pdf here
```

## What to add

| Item | Where |
|---|---|
| Profile photo | `images/profile/profile.jpg` (otherwise "SS" initials show) |
| Project screenshots | `images/HR/`, `images/Loan/`, `images/Telecom/`, `images/Ecommerce/` |
| Resume PDF | `resume/Sahil_Surve_Resume.pdf` |
| GitHub / dashboard links | `github` and `dashboard` fields in `js/projects.js` |
| Insights, recommendations, KPI values | `js/projects.js` (placeholders are marked) |
| Certificate link | `about.html` → Certification card |

### Image filenames

`js/projects.js` currently expects names like `images/Ecommerce/dashboard.png`.
Either rename your files to match, or edit the `image` / `gallery` arrays in
`js/projects.js` to your real filenames. Any missing image shows a clearly
labelled placeholder instead of a broken icon — nothing fake is displayed.

## Features

- Sticky nav + vanilla-JS hamburger menu
- Dark / light theme saved in `localStorage`
- Project filtering (All / Python / SQL / Power BI / Excel / Business Analytics)
- Full lightbox: click, prev/next, Escape, arrow keys, mobile swipe
- Scroll reveal via `IntersectionObserver`
- Frontend-only contact form validation (connect Formspree/EmailJS — see comment in `js/script.js`)
- Responsive at 360 / 390 / 768 / 1024 / 1440 px, no horizontal scroll
- Semantic HTML, alt text, ARIA labels, visible focus states
