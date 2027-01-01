# Source for my site and resume

Site it [over there](https://aaheiev.github.io/) and resume - [over there](RESUME.md).

## Project tracking

- Tickets are GitHub issues in [aaheiev/aaheiev](https://github.com/aaheiev/aaheiev/issues), tracked in the [GitHub Project](https://github.com/users/aaheiev/projects/3/views/1).
- Local copies of the issues are in [`docs/tasks/`](docs/tasks), one file per issue named `<number>-<slug>.md`. GitHub is the source of truth.
- Access GitHub with the GitHub CLI (`gh`), for example `gh issue list -R aaheiev/aaheiev`. Project commands need the `project` scope: `gh auth refresh -s project`.

## Versioning and releases

The version in `package.json` is the project version. Every push to `main` builds and deploys the site to GitHub Pages, then creates the release `v<version>` unless that tag already exists. Bump the version in your pull request to publish a new release. Pull requests run security checks (Trivy, npm audit, Gitleaks, Semgrep) and a build.
