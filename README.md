# Perceive

An interactive accessibility lab that lets a sighted, mouse-using person *experience* the web the way people with disabilities do — then shows how good engineering removes each barrier. Every component is built and tested to **WCAG 2.2 AA**.

**Live:** _add your Vercel URL here_

## Why

Over a billion people live with a disability, yet the large majority of top websites still have detectable accessibility failures. Most accessibility is invisible when it works, which makes it easy to skip. Perceive makes it visible and tangible.

## What it does

- **Screen-reader simulation** — hover or focus two buttons and see exactly what a screen reader announces for each. One is labelled correctly; one is a dead end. *(WCAG 1.1.1, 4.1.2)*
- **Keyboard-only challenge** — navigate a task with no mouse, with a live progress meter and always-visible focus ring. *(WCAG 2.1.1, 2.4.7)*
- **Low-vision simulator** — a blur slider and a contrast toggle that flips the on-screen contrast ratio between a failing and a passing value. *(WCAG 1.4.3, 1.4.4)*
- **Accessible form** — errors are announced through a live region, tied to their field, with focus moved to the problem. *(WCAG 3.3.1, 3.3.2)*
- **Focus-order visualizer** — a toggle that numbers every focusable element in tab order.
- **Light / dark themes** that respect `prefers-color-scheme`, plus `prefers-reduced-motion` support.

## Accessibility testing

Accessibility here is enforced, not assumed:

- **Automated:** `axe-core` runs against the WCAG 2.2 A and AA rule sets on every push and pull request via GitHub Actions. The build fails if any violation is introduced, so a regression can't be merged silently.
- **Manual:** verified with full keyboard-only navigation and screen-reader testing (logical focus order, meaningful announcements), plus Lighthouse auditing.

Run the audit locally:

```bash
npm install
npx playwright install chromium
npm run serve      # in one terminal
npm run test:a11y  # in another
```

## Stack

Vanilla HTML, CSS, and JavaScript — no framework, no build step, no third-party runtime scripts. Fonts: Fraunces + Public Sans.

## Built by

Eshani Katiyar
