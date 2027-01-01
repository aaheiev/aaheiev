# Project instructions

These instructions apply across this Astro repository to ChatGPT/Codex, Kiro,
and Kiro CLI. Keep shared guidance in this file.

## Astro styles and scripts

- Keep markup and build-time data preparation in `.astro` files. Reuse existing
  Bootstrap utilities and shared components before adding custom styles.
- Put component styles in `src/styles/components/_<name>.scss` using kebab-case
  names. Register each new partial once in `src/styles/styles.scss` following
  the existing import order. Both layouts already load this stylesheet.
- Scope selectors to the component root because these styles are global. Use
  `src/styles/_variables.scss` for theme values and `src/styles/_global.scss`
  for site-wide rules. Use Bootstrap breakpoint mixins for responsive layouts.
  Avoid embedded `<style>` blocks and inline `style` attributes.
- Put browser behavior in `src/scripts/<name>.ts` or `.js`. Reference it from
  the owning component with a relative path, for example
  `<script src="../scripts/navbar.ts"></script>` in `src/components/Navbar.astro`.
  Use only `src` on local script tags so Astro can process and bundle them.
  Attach listeners in the module instead of using inline event handlers.
- Import only the library modules the feature needs. Keep third-party scripts
  local to the component that needs them. For a required external URL, use
  Astro’s `is:inline` with `src`, review the origin, and prefer a pinned version.
  Never expose private credentials in browser code or generated HTML.
- After source changes, run `npm run build`. For UI changes, verify the affected
  views on mobile and desktop. Check `/resume/simple` in print mode when changing
  shared résumé data, styles, or printing behavior.

## Security scans

When asked for a security scan, before a release, or after changes to dependencies,
scripts, forms, or HTML rendering, run all four commands in
[SECURITY.md](./SECURITY.md#recommended-security-checks) from the repository root.
Keep the commands and failure thresholds in that file.

- **Trivy** checks working files for secrets and locked dependencies for known
  vulnerabilities, including development packages.
- **npm audit** checks npm advisories against the dependency tree.
- **Gitleaks** checks Git history. Use redaction and a full checkout. Report
  limited coverage if the clone is shallow.
- **Semgrep** checks JavaScript and TypeScript in `src`. Verify which files
  were scanned. Review Astro templates separately for unsafe `set:html`,
  untrusted Markdown, third-party scripts, and exposed form credentials.

Run each tool independently so a finding in one does not skip the others.
Report each result, scope, severity, and any skipped or failed checks. Never
count a missing tool, unavailable database, or failed scan as a pass. Keep raw
reports outside version control and redact sensitive values from summaries.
Follow the private reporting process in [SECURITY.md](./SECURITY.md#reporting-a-vulnerability).
For a scan-only request, report proposed fixes without modifying dependencies
or suppressing findings. After remediation, rerun the affected checks.

## Issues and project tracking

Tickets (GitHub issues) are the source of truth for planned work. The local
copies in `docs/tasks/` are working files.

- **Remote source:** issues in https://github.com/aaheiev/aaheiev, tracked in
  the GitHub Project https://github.com/users/aaheiev/projects/3/views/1.
- **Local copy:** `docs/tasks/<number>-<slug>.md`, one file per issue. Each
  file has a metadata header (state, URL, author, dates, labels, assignees)
  and a `## Description` section. The remote issue wins on conflict.

### Communicating with GitHub

Use the GitHub CLI (`gh`) for all GitHub access. Do not scrape web pages or
use raw API tokens in commands. Always pass `-R aaheiev/aaheiev`.

| Task | Command |
| --- | --- |
| List issues | `gh issue list -R aaheiev/aaheiev --state all` |
| Read an issue | `gh issue view <n> -R aaheiev/aaheiev --json number,title,state,labels,body,url,author,createdAt,closedAt,assignees,comments` |
| Update an issue body | `gh issue edit <n> -R aaheiev/aaheiev --body-file <file>` |
| Add an issue to the project | `gh project item-add 3 --owner aaheiev --url <issue-url>` |

- Project commands need the `project` token scope. If `gh` reports a missing
  scope, ask the user to run `gh auth refresh -s project`. Do not work around it.
- To save an issue locally, fetch it with `gh issue view` and write it to
  `docs/tasks/`, keeping the existing file format.
- Ask the user before publishing changes to GitHub (edits, new issues, project
  changes). Reading issues needs no confirmation.
- Requirements written in a local file are published to the issue only when
  the user asks.

## Versioning and releases

- The project version is `version` in `package.json` (SemVer). Bump it by hand
  in the pull request that needs a release, and keep `package-lock.json` in sync.
- `.github/workflows/pr-checks.yml` runs on pull requests to `main`: build,
  Trivy, npm audit, Gitleaks and Semgrep, with reports as artifacts and a PR
  comment.
- `.github/workflows/release.yml` runs on every push to `main`. It builds the
  site, deploys `dist/` to https://github.com/aaheiev/aaheiev.github.io, then
  creates the tag and GitHub release `v<version>`. If that tag already exists,
  the release step is skipped with a warning.
- Deployment uses a GitHub App with Contents write access to `aaheiev.github.io`.
  It needs the repository variable `PAGES_APP_CLIENT_ID` and the secret
  `PAGES_APP_PRIVATE_KEY`. Setup is in `docs/INTEGRATE_GITHUB_PAGES.md`.
  Keep local credentials in `.secrets/`, which is git-ignored.
- Pin third-party actions to a commit SHA and security tools to a version.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
