# Perceive

An interactive accessibility lab. It lets anyone sighted and using a mouse feel what the web is actually like through a screen reader, with only a keyboard, or with low vision, and then shows how the right engineering removes each barrier. Everything here is built and tested to WCAG 2.2 AA.

**Live:** https://perceivable.vercel.app

## Why I built it

Over a billion people live with some disability, and most top websites still fail basic accessibility checks. The hard part is that accessibility is invisible when it's done right, so it's easy to skip. Perceive makes it something you can see and feel for a minute, which is usually all it takes to start caring about it.

## What's inside

- **Screen-reader simulation.** Hover or focus two buttons and watch what a screen reader would actually read out for each. One is labelled properly, the other is a dead end. (WCAG 1.1.1, 4.1.2)
- **Keyboard-only challenge.** Put your mouse down and get through a task with Tab and Enter, with a progress bar and an always-visible focus ring. (WCAG 2.1.1, 2.4.7)
- **Low-vision simulator.** A blur slider plus a toggle that scales the text up, so you can see how much text size matters. (WCAG 1.4.4, 1.4.10)
- **A form that doesn't fail silently.** Submit it empty and the error gets announced and your cursor jumps to the problem. (WCAG 3.3.1, 3.3.2)
- **Focus-order visualizer.** A toggle that numbers every focusable element in tab order.
- **Light and dark themes** that follow your system setting, plus reduced-motion support.

## How accessibility is tested

I didn't want to just claim it was accessible, so the checks run automatically.

- **Automated:** axe-core runs against the WCAG 2.2 A and AA rule sets on every push and pull request through GitHub Actions. If anything introduces a violation, the build fails, so a regression can't slip in quietly. It currently passes with zero violations.
- **Manual:** I also went through it by keyboard only and with a screen reader to check focus order and that everything is announced sensibly, plus Lighthouse.

To run the audit yourself:

```bash
npm install
npx playwright install chromium
npm run serve      # one terminal
npm run test:a11y  # another terminal
```

## Built with

Plain HTML, CSS, and JavaScript. No framework, no build step, no third-party runtime scripts. Fonts are Fraunces and Public Sans.
