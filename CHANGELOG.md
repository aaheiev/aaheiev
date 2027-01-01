# Changelog

## Unreleased

## [v0.0.4](https://github.com/aaheiev/aaheiev/releases/tag/v0.0.4) — 2027-01-01

### Changed

- Redesigned the home section. The cloud platforms image is removed, and the specialties, tagline, title and Resume and Contact buttons are centered on all screen sizes. Spacing and type scale with the viewport.
- Replaced the text links in the print-friendly résumé header with LinkedIn and GitHub icon buttons. The printed version still shows the full addresses.

### Added

- Added the site address, https://aaheiev.github.io, to the header of the print-friendly résumé.

## [v0.0.3](https://github.com/aaheiev/aaheiev/releases/tag/v0.0.3) — 2027-01-01

### Added

- The footer now links to the current GitHub release using the version from `package.json` ([#20](https://github.com/aaheiev/aaheiev/issues/20)).

### Changed

- Moved LinkedIn and GitHub from the footer to Contact, above the form. Both links now include text labels.
- Aligned the release link to the left and centered the copyright. On small screens, footer navigation moves to a second row.

### Removed

- Removed Facebook from the social links.

## [v0.0.2](https://github.com/aaheiev/aaheiev/releases/tag/v0.0.2) — 2027-01-01

- Updated the package version and lockfile. No site content or layout changes.

## [v0.0.1](https://github.com/aaheiev/aaheiev/releases/tag/v0.0.1) — 2027-01-01

### Added

- Added a print-friendly, grayscale résumé at `/resume/simple` with a Print / Save as PDF button. It includes all technologies for each role and omits site navigation and the footer.
- Added static pages for [technical skills](src/pages/tech-skills/for-agents.astro) at `/tech-skills/for-agents` and [professional experience](src/pages/experience/for-agents.astro) at `/experience/for-agents`. Both work without JavaScript.
- Added HTML metadata links to both agent pages and embedded skills as JSON-LD in the print-friendly résumé.
- Added [desktop, mobile, and print testing instructions](TESTING.md) and documented [security checks](SECURITY.md) using Trivy, npm audit, Gitleaks, and Semgrep.

### Changed

- Reorganized the homepage into Home, About, Resume, and Contact. Navigation highlights the active section and closes after a mobile selection. The `/resume` and `/contact` routes redirect to their homepage sections.
- Adopted the Start Bootstrap Creative theme with Merriweather typography, a photo masthead, and orange accents. Moved social links to the footer.
- Grouped professional skills, experience, and education in the résumé. Long technology lists expand on demand, and job descriptions appear before technologies on small screens.
- Made [experience.yaml](content/experience.yaml) the shared source for job history. Company names support multiple Markdown links and plain-text contract notes. The skills page and résumé metadata read experience ranges from [TECH_SKILLS.md](content/TECH_SKILLS.md).
- Simplified the contact form to Name, Email address, and Message. Message delivery still requires configuration.
- Moved component styles and browser scripts into separate files. Limited Bootstrap CSS and JavaScript imports to the features the site uses.

### Fixed

- Prevented long technology lists from overflowing the print-friendly résumé on narrow screens.

### Removed

- Removed the placeholder Projects page and the old portrait decorations.
- Removed the previous MessageMe test suite and npm test scripts. The current testing workflow is documented in [TESTING.md](TESTING.md).

## Project history

Dates below identify milestones before the first tagged release.

### 2026-11-15 — Astro site and résumé

- Introduced the Astro and Bootstrap site with About, technical skills, messaging, and contact sections.
- Added résumé content, contribution guidelines, and a private vulnerability reporting process.
- Updated the Astro lockfile to 7.4.12 to address two security advisories.

### 2024-04-20 — Markdown homepage

- Replaced the Jekyll site with a Markdown homepage and added a README.

### 2020-07-05 — Initial site

- Added the original Jekyll website, layouts, and assets.
