# Dot Bookstore: Website Overhaul Proposal

**Author:** Sama Tarek · **Group:** 1 · **Date:** 1 January 2027

## 1. Today’s site: what it has and three problems from the audit

The live Dot Bookstore page (`sama12tarek.github.io/dot-bookstore-page/`) presents a responsive bookstore landing layout with navigation, hero messaging, a book showcase, and links to About and Notify Me, while the legacy site described in the brief relied on manual edits, lacked ordering and stock notifications, and loaded slowly on mobile. From our mobile Lighthouse run (`400×707`), the three top issues are: (1) unused/unminified JavaScript and main-thread work hurting Performance, (2) `<select>` controls missing associated labels hurting Accessibility, and (3) browser console errors and DevTools issues hurting Best Practices. A follow-up run in Chrome Incognito without extensions is recommended to remove extension and storage noise.

## 2. Lighthouse audit

| Category | Score | Top finding visible in the report | Proposed fix |
|---|---:|---|---|
| Performance | 89 | Estimated savings from unused JS (~1,850 KB), unminified JS (~113 KB), unused CSS (~12 KB), and 3 long main-thread tasks | Defer/split non-critical scripts, minify JS/CSS, and break up long tasks |
| Accessibility | 91 | `<select>` elements do not have associated `<label>` elements | Add explicit `<label>` elements or `aria-label` attributes |
| Best Practices | 92 | Browser errors logged to the console and issues flagged in DevTools | Fix console errors, review DevTools issues, and enforce HTTPS/security headers |
| SEO | 100 | No blocking SEO issues reported in the run | Keep descriptive titles, meta description, and crawlable links |

![Lighthouse scores](images/lighthouse-before.png)

**Additional audit notes:** Chrome extensions and stored data (such as IndexedDB) affected the initial run, so re-verifying in Incognito provides the cleanest baseline.

## 3. Goals

1. Achieve a Lighthouse **Performance score of 90+ on Mobile** (Incognito, no extensions) with fewer long main-thread tasks.
2. Reach **Accessibility 95+** by labeling all form/select controls and verifying contrast.
3. Reach **Best Practices 95+** with zero console errors while keeping **SEO at 100**.

## 4. Proposed site pages and features

A static site fits content that rarely changes, while a full-stack web app is needed for data-driven features. The About page can stay static on GitHub Pages for fast caching, whereas the catalogue and the “Notify me” form should move to a front end backed by an API and database so staff can update stock without editing HTML files and customers can persist back-in-stock requests.

Proposed features:
- Responsive Home, Books/Catalogue, About, and Contact pages.
- Search and filtering by title, author, category, or availability.
- “Notify me” form with validation and clear success/error feedback.
- An admin workflow to manage books and stock states.
- Accessible navigation, contrast, descriptive `alt` text, and mobile-friendly layouts.

## 5. Tools

- **HTML5 and CSS3:** semantic structure, responsive layout, and accessible styling.
- **JavaScript:** interactive catalogue filtering and client-side validation.
- **API:** endpoints for books and stock-notification requests.
- **Database:** persistent storage for catalogue inventory and customer requests.
- **Git and GitHub:** branching, pull requests, code reviews, and release history.
- **GitHub Pages:** static hosting for the prototype; full-stack deployment requires a backend/database host.

## 6. Plan: phases 1, 2, and 3

1. **Foundation and content:** stabilize the responsive layout and About page, structure book records, and set accessibility/performance baselines.
2. **Catalogue and notifications:** build the searchable catalogue UI, connect the books API and database, and implement the “Notify me” submission flow.
3. **Quality and launch:** run mobile Lighthouse audits in Incognito, resolve console/label/bundle issues, verify PR reviews, and deploy over HTTPS.

## 7. How we work

- Branch short-lived feature or doc changes off an up-to-date `main` branch.
- Commit focused updates with clear messages and push to GitHub.
- Open a pull request into `main` with scope notes and screenshots.
- Complete at least one review comment or change request before merging.
- Push fixes to the same branch and merge into `main` once checks pass.

## 8. Risks

- **Out-of-date or inconsistent book data:** assign a content owner and update inventory through the database/admin workflow instead of manual page edits.
- **Performance or accessibility regressions:** run Lighthouse and keyboard/mobile checks on PRs and re-verify before release.

## Part A answers

**1. Static site or full-stack app?** A static site (HTML and CSS on GitHub Pages) fits the About page because its information rarely changes and benefits from fast, low-cost delivery. The catalogue and the “Notify me” form require a full-stack web app with a front end, an API, and a database so searches stay current and back-in-stock requests are stored reliably. Combining static informational pages with API-backed interactive features best matches Dot Bookstore’s needs.

**2. Three most important problems in the old-site scenario.** Performance (38, LCP 7.8 s from a 2.4 MB hero image) hurts mobile shoppers on slower connections most, so resizing, compressing, and serving modern image formats is priority one. Accessibility (72, low-contrast grey text and missing cover `alt` text) hurts users with low vision or screen readers, requiring stronger contrast and meaningful `alt` attributes. Best Practices (75, plain `http://`) undermines visitor security and trust, so enforcing HTTPS (alongside adding a meta description for SEO) is essential.

**3. Build order and Git workflow.** Build the responsive layout and About page first to establish shared styling and navigation, second the searchable catalogue UI and “Notify me” flow backed by an API and database, and third performance/accessibility/security hardening before launch. Teammates should work on branches from `main`, open pull requests, leave line comments and requested changes, push fixes to the same branch, and merge only after review and checks pass.