# Testing the Astro site

For a quick check, build the site and run the main page checklist at 1280 × 800
and 390 × 844. Before a release, also check the breakpoints, redirects, printed
résumé, and a physical phone. The project has no `npm test` script.

## Run locally

Use Node.js 22.23.4 or newer and npm. From the repository root in a fresh
checkout, run the following commands. Skip `npm ci` if the installed dependencies
already match the lockfile. It replaces the existing `node_modules` directory.

```sh
npm ci
npm run build
npm run preview -- --port 4321
```

Open [the local preview](http://localhost:4321/). Use the address printed by
Astro if the port changes. Stop the preview with Ctrl+C. Rebuild and restart
after edits because preview serves the generated `dist/` files.

For live development, stop preview first, then run `npm run dev -- --background`.
Use `npm run astro -- dev status`, `npm run astro -- dev logs`, and
`npm run astro -- dev stop` to manage the server. Repeat the final checks on
the production preview.

## Browser and viewport coverage

Use responsive mode in browser developer tools. Set dimensions in CSS pixels
at 100% zoom. Check desktop Chrome, Firefox, and Safari where available.

| Viewport | Expected behavior |
| --- | --- |
| 320 × 568 and 390 × 844 | Collapsed menu, stacked content, readable text and reachable buttons |
| 767 × 1024 and 768 × 1024 | Skills and job entries switch from one column to two at 768px |
| 991 × 768 and 992 × 768 | Navigation expands and the portrait moves beside the introduction at 992px |
| 1280 × 800 and 1440 × 900 | Centered content, aligned section edges and no stretched portrait |

### Physical phones

On a trusted private network, connect the phone and computer to the same Wi-Fi.
Stop any running preview. Replace the example address with the computer's LAN
IPv4 address and bind only to that interface.

```sh
npm run preview -- --host 192.168.1.25 --port 4321
```

Open `http://192.168.1.25:4321/` on the phone using the same replacement.
The phone's `localhost` points to the phone itself. Test Safari on iOS and
Chrome on Android where available. Rotate between portrait and landscape,
open and close the keyboard in Contact, and check that the focused field
and Send button remain reachable. Stop preview with Ctrl+C when finished.

## Main page checklist

- [ ] Load `/` with the console and network panel open. Check for script errors,
      missing images, failed local requests, and blank or incorrect icons.
- [ ] Follow Home, About, Resume, and Contact. Verify the URL fragment and
      active link after scrolling stops. The fixed header must leave the target
      visible. Reload `/#resume` and check browser Back and Forward.
- [ ] On mobile, open the menu, select a section and confirm the menu closes.
      Reopen it and return to Home. Test the Resume and Contact buttons too.
- [ ] Check the photo masthead, white About, light gray Resume with white panels, white Contact and footer, equal side margins,
      left-aligned section headings and readable text at 200% browser zoom.
- [ ] Compare the résumé with `content/experience.yaml`. Check role order,
      dates, company links, paragraphs, checked lists and education. Expand
      and collapse a long technology list. Verify other entries stay unchanged.
- [ ] In Contact, check Name, Email address, Message and Send. Use synthetic
      values. Try an empty field and malformed email, then correct them.
      Record any missing validation. The checked-in SB Forms token is a
      placeholder. Mark delivery as untested unless a test endpoint and
      test recipient are configured. Never send test messages to a live inbox.
- [ ] Check the social links in Contact and the footer’s Privacy, Terms and Back to top links. Verify that
      navigation on the legal pages returns to the correct homepage section.
- [ ] Use Tab and Shift+Tab to check focus order and visibility. Activate links
      with Enter and buttons or disclosure controls with Enter or Space.
      Repeat navigation with reduced motion enabled.

## Direct routes and printing

| Open directly | Expected result |
| --- | --- |
| `/resume` | Lands on `/#resume` |
| `/contact` | Lands on `/#contact` |
| `/privacy` and `/terms` | Each legal page loads with navigation and footer |
| `/resume/simple` | Grayscale résumé without site navigation or footer |

On `/resume/simple`, select **Print / Save as PDF**. Inspect A4 and US Letter
previews. The print button should disappear, all technology lists should be
complete, and page breaks should leave headings with their content. Check
for clipped lines or overlapping text. Cancel the dialog to return to the page.

## Check for horizontal overflow

At each width, run this in the browser console after the page finishes loading.

```js
document.documentElement.scrollWidth - document.documentElement.clientWidth
```

The expected result is zero. A positive value is the overflow in CSS pixels.

**Regression check:** On `/resume/simple` at 390px, the long Containers and Kubernetes
skills line previously produced a 416px-wide document in Chromium. Recheck this
at 390px and 320px. Record any remaining overflow as a failure.

## Record results

Record the commit, browser and version, device or viewport, route, steps,
expected behavior, actual result, and pass, fail or untested status. Attach
screenshots for layout issues without exposing personal data. Distinguish
emulated devices from physical phones. Follow [SECURITY.md](./SECURITY.md)
for security scans and private vulnerability reporting.
