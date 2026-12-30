# Accessibility Testing: Light and Dark Mode

The **Site check** job in [`accessibility-test.yml`](.github/workflows/accessibility-test.yml)
builds the site from your change and opens its main pages in Chrome, in light and dark mode.
It runs on pull requests and pushes to `main` that change the site, and can be started by hand.

It uses the [shared site check](https://github.com/mgifford/tune-my-repos/tree/main/.github/actions/site-check) from `tune-my-repos`.

## What It Checks

The job **fails** on problems the live site does not already have:

- axe failures for WCAG 2.2 A and AA rules, in light or dark mode
- JavaScript errors
- files that do not load
- broken internal links

It **lists for a person to review**, without failing:

- results axe could not decide
- pages that scroll sideways at 320 CSS pixels

## What It Does Not Check

It runs axe only, on each page as it first loads. It does not test keyboard use, focus,
screen readers, forced colours or content that appears after an action, so those still
need a person. A pass does not show WCAG conformance.

## Reading the Results

Open the job from the pull request. The summary lists each problem, the page, the mode and an example element.

- **Fails in both modes:** often a structural problem or a colour set without a dark mode value.
- **Fails in one mode only:** fix the colour for that mode.

## Changing the Pages

Edit the `pages` list in the workflow. Paths start at the site root, such as `/toolkits/`.

## Running It Yourself

You need Ruby, Node.js and Chrome.

```bash
bundle exec jekyll build
git clone https://github.com/mgifford/tune-my-repos.git ../tune-my-repos
npm ci --prefix ../tune-my-repos/.github/actions/site-check
CHROME_PATH="$(command -v google-chrome)" GITHUB_REPOSITORY=mgifford/inclusive-emergency-readiness \
  SITE_DIR=_site PAGES="/ /toolkits/" node ../tune-my-repos/.github/actions/site-check/site-check.cjs
```

## Example Fixes

### Issue in Both Modes (Universal Fix)

**Problem:** Button text has poor contrast in both light and dark modes.

**Solution 1: CSS Variables**
```css
:root {
  --button-bg: #0066cc;
  --button-text: #ffffff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --button-bg: #6699ff;
    --button-text: #000000;
  }
}

.button {
  background-color: var(--button-bg);
  color: var(--button-text);
}
```

**Solution 2: Universal Color**
```css
/* Find a color that works in both modes */
.button {
  background-color: #0055aa;  /* Works on both white and dark backgrounds */
  color: #ffffff;
}
```

### Light Mode Only Issue

**Problem:** Link color is too light on white background.

**Solution:**
```css
a {
  color: #0055cc;  /* Darker blue for better contrast on white */
}

@media (prefers-color-scheme: dark) {
  a {
    color: #6699ff;  /* Keep the working dark mode color */
  }
}
```

### Dark Mode Only Issue

**Problem:** Text is too dark on dark background.

**Solution:**
```css
body {
  color: #1a1a1a;  /* Keep working light mode color */
}

@media (prefers-color-scheme: dark) {
  body {
    color: #e5e5e5;  /* Lighter text for dark backgrounds */
  }
}
```

## References

- [axe-core](https://github.com/dequelabs/axe-core)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [prefers-color-scheme (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
