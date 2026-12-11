# CVsite

Personal CV / portfolio website for Avi Cohen, MD.

**Live Site:** https://cohenavi.github.io/CVsite/

---

## Updating Content with Antigravity

Use the prompt templates below when asking Antigravity to update the site. Each prompt keeps the source markdown files (`CONTENT.md`, `PUBLICATIONS.md`), the website (`app.js`, `index.html`), and the live GitHub Pages deployment in sync.

### 1. Add or Sync Publications

To sync from your NCBI My Bibliography page:

> Fetch my latest publications from `https://www.ncbi.nlm.nih.gov/myncbi/1lUZy2uCOymkh/bibliography/public/` into `PUBLICATIONS.md`, update `CV_DATA.publications` in `app.js`, update the publication counts in `index.html` (spec strip and Scholarly tab), bump the `app.js` cache-buster, commit, push, and trigger the GitHub Pages deploy workflow.

To add a single publication manually:

> Add this publication to `PUBLICATIONS.md` and `CV_DATA.publications` in `app.js`, update the publication count in `index.html`, bump the `app.js` cache-buster, commit, push, and deploy to GitHub Pages:
> - **Title:** ...
> - **Authors:** ...
> - **Journal / Year / PMID:** ...

---

### 2. Add or Update Scholarly Activities (Abstracts & Invited Lectures)

> Add the following [abstract / invited lecture] to `CONTENT.md` and `CV_DATA.[abstracts / lectures]` in `app.js`, update the counts in `index.html` (spec strip and Scholarly tab), bump the `app.js` cache-buster, commit, push, and deploy to GitHub Pages:
> - **Title:** ...
> - **Event / Conference:** ...
> - **Location & Date:** ...
> - **Authors / Role:** ...

---

### 3. Add or Update Procedure Types & Clinical Services

> Add/update the following procedure(s) under **[Diagnostic / Therapeutic / Lung & Pleural Diseases]** in `CONTENT.md` and `CV_DATA.[diagnosticProcedures / therapeuticProcedures / lungDiseases]` in `app.js`, update the procedure counts in `index.html` if needed, bump the `app.js` cache-buster, commit, push, and deploy to GitHub Pages:
> - **Procedure / Disease:** ...

---

### 4. Add or Update Teaching & Leadership Positions

> Add/update the following [teaching / leadership] appointment in `CONTENT.md` and `CV_DATA.teaching` in `app.js`, update the Teaching & Leadership Appointments count in `index.html`, bump the `app.js` cache-buster, commit, push, and deploy to GitHub Pages:
> - **Role / Title:** ...
> - **Institution:** ...
> - **Dates:** ...
> - **Description:** ...
