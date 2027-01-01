# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| latest  | ✅        |

## Reporting a Vulnerability

Please do not report security vulnerabilities through public GitHub issues.

Instead, report them privately via
[GitHub Security Advisories](https://github.com/aaheiev/aaheiev/security/advisories/new)
or by contacting the maintainer directly.

You can expect an initial response within a few business days. Please include:

- A description of the vulnerability
- Steps to reproduce
- Any potential impact you are aware of

## Recommended security checks

Run these checks from the repository root with all four tools installed.

| Tool | Coverage |
| --- | --- |
| [Trivy](https://trivy.dev/docs/latest/) | Known vulnerabilities in locked npm dependencies, including development tools, and exposed secrets in working files |
| [npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/) | npm registry advisories for the dependency tree |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | Secrets in Git history, including files deleted from the current revision |
| [Semgrep](https://docs.semgrep.dev/cli-reference) | Potential security issues in JavaScript and TypeScript source files |

```sh
trivy fs --scanners vuln,secret --include-dev-deps --severity HIGH,CRITICAL \
  --skip-dirs node_modules --skip-dirs dist --skip-dirs .astro --exit-code 1 .
npm audit --include=dev --audit-level=high
gitleaks git --redact --log-opts="--all" .
semgrep scan --config p/javascript --config p/typescript --error src
```

For GitHub Actions, run each command as a separate check on pull requests and
pushes to the default branch. Use a full checkout (`fetch-depth: 0`) so Gitleaks
can inspect the repository history. Trivy and npm audit fail on high or critical
findings. Gitleaks and Semgrep fail on any finding.

Review Astro templates separately, especially uses of `set:html` with Markdown
content and scripts loaded from third-party domains. Keep scan reports private
if they contain sensitive details. Revoke or rotate any confirmed exposed
credentials immediately.
