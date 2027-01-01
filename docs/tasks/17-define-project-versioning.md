# #17 Define project versioning

- State: OPEN
- URL: https://github.com/aaheiev/aaheiev/issues/17
- Author: aaheiev
- Created: 2027-01-01T20:37:21Z
- Closed: -
- Labels: 
- Assignees: 

## Description

## Requirements

### Versioning strategy

1. The project version is the `version` field in `package.json`. It is the single source of truth.
2. The version follows [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).
3. The version is changed by hand in the pull request that introduces the change. `package-lock.json` is updated to match.

### Release automation

1. A GitHub Actions workflow runs on every successful merge (push) to the main branch (`master`).
2. The workflow reads the version from `package.json`.
3. The workflow creates a Git tag named `v<version>` (for example `v1.2.3`) on the merge commit.
4. The workflow creates a GitHub release for that tag with generated release notes.
5. If the tag `v<version>` already exists, the workflow does not overwrite it. It skips the release and reports that the version was not bumped.
6. The workflow uses least-privilege permissions (`contents: write` only for the release job).
7. The release workflow runs after the checks and deploy for the same commit succeed, or as a separate job that depends on them. It does not release a failed build.

### Documentation

1. `AGENTS.md` or `README.md` describes the versioning rule and how to bump the version.

## Acceptance criteria

- Merging a pull request with a new `package.json` version to `master` creates the tag `v<version>` and a GitHub release.
- Merging without a version change creates no release and the workflow reports why.
- The tag and release name always match the `package.json` version.
