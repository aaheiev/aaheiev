# Deploy the site with a GitHub App

The workflow `.github/workflows/release.yml` builds the Astro site in
`aaheiev/aaheiev` and pushes `dist/` to `aaheiev/aaheiev.github.io`, which
GitHub Pages serves at https://aaheiev.github.io.

The built-in `GITHUB_TOKEN` can only write to the repository the workflow runs
in. To push to a second repository the workflow needs another credential. A
GitHub App gives it a short-lived token that has write access to the site
repository only. The token is created at the start of the job and revoked when
the job ends. There is no SSH key or personal access token to rotate.

## 1. Create the GitHub App

1. Open https://github.com/settings/apps/new (GitHub → Settings → Developer
   settings → GitHub Apps → New GitHub App).
2. Fill in the form:
   - **GitHub App name:** a unique name, for example `aaheiev-site-deploy`.
   - **Homepage URL:** `https://github.com/aaheiev/aaheiev`.
   - **Webhook:** clear **Active**. The app does not need webhooks.
   - **Repository permissions:** set **Contents** to **Read and write**.
     Leave every other permission at **No access**. (Metadata: read-only is
     added automatically.)
   - **Where can this GitHub App be installed?** Select **Only on this
     account**.
3. Click **Create GitHub App**.
4. On the app page, copy the **Client ID**. You need it in step 4.

## 2. Generate a private key

1. On the app settings page, scroll to **Private keys**.
2. Click **Generate a private key**. GitHub downloads a `.pem` file.
3. Keep the file private. You will paste its content into a repository secret
   and then delete the local copy.

## 3. Install the app on the site repository

1. On the app page, open **Install App** and click **Install** next to your
   account.
2. Select **Only select repositories** and choose `aaheiev/aaheiev.github.io`.
   Do not select `aaheiev/aaheiev`. The app only needs access to the site
   repository.
3. Click **Install**.

## 4. Add the credentials to the source repository

Add both values to `aaheiev/aaheiev` (Settings → Secrets and variables →
Actions):

| Type | Name | Value |
| --- | --- | --- |
| Variable | `PAGES_APP_CLIENT_ID` | Client ID from step 1 |
| Secret | `PAGES_APP_PRIVATE_KEY` | Full content of the `.pem` file, including the `BEGIN` and `END` lines |

Or with the GitHub CLI:

```sh
gh variable set PAGES_APP_CLIENT_ID -R aaheiev/aaheiev --body "<client-id>"
gh secret set PAGES_APP_PRIVATE_KEY -R aaheiev/aaheiev < path/to/private-key.pem
```

Then delete the `.pem` file from your machine.

## 5. Update the workflow

In `.github/workflows/release.yml`, replace the SSH key in the `deploy` job
with a token from the app. Add the token step before the site checkout and
change the checkout to use it:

```yaml
      - name: Create GitHub App token
        id: app-token
        uses: actions/create-github-app-token@acaece7d8da19e4b5d04e168913c70a76932682e # v3.5.0
        with:
          client-id: ${{ vars.PAGES_APP_CLIENT_ID }}
          private-key: ${{ secrets.PAGES_APP_PRIVATE_KEY }}
          owner: ${{ github.repository_owner }}
          repositories: aaheiev.github.io
          permission-contents: write

      - name: Check out site repository
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          repository: ${{ env.PAGES_REPOSITORY }}
          ref: ${{ env.PAGES_BRANCH }}
          token: ${{ steps.app-token.outputs.token }}
          path: pages
```

The `git push` in the "Publish build" step uses the credentials stored by the
checkout, so it needs no other change.

Remove `PAGES_DEPLOY_KEY` from the repository secrets and delete any deploy key
on `aaheiev.github.io` if you created one earlier. Update the secret name in
the "Versioning and releases" sections of `AGENTS.md` and `README.md`.

## 6. Configure GitHub Pages

In `aaheiev/aaheiev.github.io` open Settings → Pages and set:

- **Source:** Deploy from a branch.
- **Branch:** `master`, folder `/ (root)`.

The workflow writes a `.nojekyll` file so GitHub Pages serves Astro's `_astro`
directory.

If branch protection on `master` in the site repository blocks direct pushes,
add the app to the bypass list. Otherwise the deploy push is rejected.

## 7. Verify

1. Merge a pull request to `main` in `aaheiev/aaheiev`, or run the workflow
   again from the Actions tab.
2. Open the **Deploy to GitHub Pages** job and confirm the token step and the
   push succeed.
3. Confirm a new commit appears in `aaheiev/aaheiev.github.io`.
4. Open https://aaheiev.github.io and confirm the change is live. Pages can
   take a minute or two to update.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| `Not Found` when creating the token | The app is not installed on `aaheiev.github.io`, or `repositories` does not match the repository name. |
| `Resource not accessible by integration` on push | The app has **Contents: read** only. Set it to **Read and write** and accept the new permission on the installation. |
| `Invalid keyData` or authentication failure | The private key secret is incomplete. Paste the whole `.pem` file, including the `BEGIN` and `END` lines. |
| Push rejected with `protected branch` | Branch protection on `master` blocks the app. Add the app to the bypass list. |
| Site shows old content | Pages is still building. Check the Pages deployment in the site repository's Actions tab. |

## Rotating or revoking access

- **Rotate the key:** generate a new private key on the app page, update the
  `PAGES_APP_PRIVATE_KEY` secret, then delete the old key on the app page.
- **Revoke access:** uninstall the app from `aaheiev.github.io`, or delete the
  app in GitHub Developer settings.
