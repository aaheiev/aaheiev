# #16 create release workflows

- State: OPEN
- URL: https://github.com/aaheiev/aaheiev/issues/16
- Author: aaheiev
- Created: 2027-01-01T20:22:51Z
- Closed: -
- Labels: 
- Assignees: 

## Description

## Requirements

### Pull request workflow

1. The workflow runs on every pull request targeting `master`.
2. It runs the four security checks from [SECURITY.md](https://github.com/aaheiev/aaheiev/blob/master/SECURITY.md#recommended-security-checks) as separate jobs: Trivy, npm audit, Gitleaks, and Semgrep.
3. Each job runs independently, so a failure in one does not skip the others.
4. Failure thresholds follow SECURITY.md: Trivy and npm audit fail on high or critical findings. Gitleaks and Semgrep fail on any finding.
5. The Gitleaks job uses a full checkout (`fetch-depth: 0`).
6. Each job saves its report as a workflow artifact, and the workflow attaches the results to the pull request (comment or check summary). Reports redact secret values.
7. The workflow also runs `npm run build` to confirm the site compiles.
8. Jobs use least-privilege `permissions` (read contents, write pull request comments only where needed).

### Deploy workflow

1. The workflow runs when a pull request is merged into `master` (push to `master`).
2. It builds the Astro site with `npm run build`.
3. It publishes the compiled output (`dist/`) to GitHub Pages at https://aaheiev.github.io.
4. The site repository is https://github.com/aaheiev/aaheiev.github.io. The workflow deploys to that repository, not to this one.
5. Authentication to the target repository uses a repository secret (deploy key or token limited to that repository). No credentials appear in code or logs.
6. Deployments do not run for pull requests from forks, and only one deployment runs at a time (`concurrency` group).

### General

1. Workflows live in `.github/workflows/`.
2. Third-party actions are pinned to a version or commit SHA.
3. Node version and npm caching match the project setup.

## Acceptance criteria

- A pull request shows the results of all four security checks and the build.
- A merge to `master` updates https://aaheiev.github.io with the new build.
- A failing security check blocks the pull request status and is visible in the report.
