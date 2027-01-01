# #20 add project version to the site's home page

- State: OPEN
- URL: https://github.com/aaheiev/aaheiev/issues/20
- Author: aaheiev
- Created: 2027-01-01T21:22:25Z
- Closed: -
- Labels: 
- Assignees: 

## Description

## Requirements

### Display

1. The footer of the home page shows the project version, for example `v0.0.2`.
2. The version is the `version` field in `package.json`. It is the single source of truth.
3. The label uses the format `v<version>` and sits in the existing footer (`src/components/Footer.astro`), next to the copyright line.
4. The version links to the matching GitHub release, `https://github.com/aaheiev/aaheiev/releases/tag/v<version>`. The link opens in a new tab with `rel="noopener noreferrer"`.
5. The text is secondary in style (small, muted), so it does not compete with the copyright and navigation links.

### Implementation

1. The version is read at build time in the `.astro` component frontmatter. It is not hard-coded and not fetched in the browser.
2. No client-side script is added.
3. Styles go in `src/styles/components/_footer.scss`, scoped to the footer root. No inline styles or embedded `<style>` blocks.
4. The layout works on mobile and desktop widths.

### Release behavior

1. After a release (merge to `main` with a bumped `package.json` version), the deployed site shows the new version.
2. A deploy without a version bump keeps showing the current version.

## Acceptance criteria

- The home page footer shows `v<version>` matching `package.json`.
- The label links to the GitHub release for that version.
- `npm run build` succeeds.
- The footer renders correctly on mobile and desktop.
- After the next release, https://aaheiev.github.io/ shows the new version.
