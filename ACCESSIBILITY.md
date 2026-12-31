---
layout: default
title: "Accessibility Statement"
summary: "This project aims to meet WCAG 2.2 Level AA. It does not claim to meet it yet. Report any accessibility barrier. We are volunteers and try to respond within 2 weeks."
reading_level: "Grade 6"
last_updated: 2026-12-30
---

# Accessibility Statement

> **Summary:** This project aims to meet WCAG 2.2 Level AA. We do not claim to meet it yet. See [Known Limitations](#known-limitations). If you find an accessibility barrier, [open an issue](https://github.com/mgifford/inclusive-emergency-readiness/issues) with the label `accessibility-barrier`. We are volunteers and try to respond within 2 weeks.

## What This Means for You

Emergency information must reach everyone — not just people on fast connections with perfect vision and no stress.

We work to make sure that:

- People using screen readers can access all content
- Pages load on slow or failing networks
- Language is simple enough to understand under stress
- Content prints clearly for emergency binders
- Multi-platform delivery does not depend on voice or audio alone

## Standards We Follow

We work toward four frameworks:

| Standard | What it covers | Why it matters |
|----------|---------------|----------------|
| **[WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) Level AA** | Web accessibility rules | Screen readers and assistive tools work on every page |
| **[EN 301 549](https://www.etsi.org/deliver/etsi_en/301500_302000/301549/03.02.01_60/en_301549v030201p.pdf)** | European ICT accessibility standard | Supports international implementations |
| **[CAN-ASC-6.4](https://accessible.canada.ca/creating-accessibility-standards/can-asc-64-emergency-measures)** | Canadian emergency measures | Tested against real disaster scenarios |
| **[Plain Language](https://guides.18f.org/content-guide/our-approach/plain-language/) & [Easy Read](https://autisticadvocacy.org/wp-content/uploads/2021/07/One-Idea-Per-Line.pdf)** | Reading level and layout | Understandable under trauma and stress |

We aim for **WCAG 2.2 Level AAA** for cognitive accessibility and contrast. Both are critical when people face high stress.

## How We Apply Accessibility

**One idea per line**
Critical survival instructions follow Easy Read protocols. One action. One line. Easier to follow under stress.

**Works offline and in print**
Your device saves the crisis pages, the home page and pages you read. Pages have print styles. Print the guides you need before an emergency.

**Display settings**
Switches at the top of each page turn on high contrast or low data mode. Crisis Mode pages do not have them. Your choice is saved on your device.

**Tactile map support**
We include [TMAP](https://lighthouse-sf.org/tmap/)-compatible descriptions so blind users can navigate physical spaces.

**Multi-platform delivery**
We avoid voice-only systems. Content distributes via SMS, Mastodon, and Bluesky so Deaf users are not left out.

## How We Check

Every pull request that changes the site is built and checked in light and dark mode.

A new problem fails the check.

Automated checks find only some barriers. People still need to test with assistive technology.

See [Accessibility Testing](https://github.com/mgifford/inclusive-emergency-readiness/blob/main/ACCESSIBILITY_TESTING.md) for what is checked and what is not.

## Known Limitations

**Offline use has limits.** Your device saves the crisis pages and the home page after you visit any page outside Crisis Mode. It also saves pages as you read them. Other pages need internet. Saved pages may be out of date, and your browser may clear them. Print what you need.

**Wide tables scroll sideways.** On small screens, some tables scroll inside their own box. The rest of the page does not.

**Not every barrier is known.** Our automated checks cannot find them all.

Some linked third-party resources (such as legacy government PDFs) may not be fully accessible.

When we find these gaps:

1. We note them openly
2. We link to accessible versions where available
3. We provide plain-language summaries as an alternative

See [AGENTS.md](./AGENTS.md) for how we handle broken links and inaccessible external resources.

## Report an Accessibility Barrier

Found something that could prevent someone from getting emergency information?

1. [Open a GitHub issue](https://github.com/mgifford/inclusive-emergency-readiness/issues) with the label `accessibility-barrier`
2. Describe the barrier and the emergency context — for example: "cannot read the evacuation map with a screen reader"
3. We are volunteers. We try to respond within 2 weeks, but it may take longer

This is not an emergency service. If you are in danger, contact your local emergency services.

Your report helps keep this guide life-saving for everyone.

---
*Adapted from the [ACCESSIBILITY.md template](https://mgifford.github.io/ACCESSIBILITY.md).*
