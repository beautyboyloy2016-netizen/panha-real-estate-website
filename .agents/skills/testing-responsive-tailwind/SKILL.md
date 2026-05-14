---
name: testing-responsive-tailwind
description: Verify Tailwind responsive utility classes (sm:/md:/lg:) actually change which element renders at different viewports. Use when testing any UI that conditionally shows/hides content based on viewport width, especially on apps that mix Tailwind with libraries that ship their own display rules (Font Awesome, Bootstrap, etc).
---

# Verifying Tailwind responsive classes definitively

## Why a screenshot alone isn't enough

The icon-or-text Search-button bug on this repo is a classic case: Tailwind classes were on the markup, the screenshot looked right at most widths, but the icon was *also* visible at desktop because another stylesheet (`.fas { display: inline-block }`) was overriding `sm:hidden`. Always cross-check the rendered `getComputedStyle` of the element, don't trust the screenshot alone.

## The reliable check

Use `browser_console` to inspect actual computed styles:

```js
const btn = document.querySelector('[aria-label="Search"]');
const spans = btn.querySelectorAll('span');
const r = {
  viewport: window.innerWidth,
  iconWrapper: { cls: spans[0].className, display: getComputedStyle(spans[0]).display },
  textWrapper: { cls: spans[1].className, display: getComputedStyle(spans[1]).display, text: spans[1].textContent },
};
console.log(JSON.stringify(r, null, 2));
```

Assert that **exactly one** of the two wrappers has `display: none`. If both are visible (or both are hidden), the test fails regardless of the screenshot.

## Resizing the browser for mobile testing

DevTools device mode (`Ctrl+Shift+M`) changes the inner viewport but **does not** show through cleanly in `computer` screenshots / annotated DOMs. Resize the actual window instead:

```bash
# Mobile-ish width (Chrome chrome eats ~30px, so 420 → ~390 inner)
wmctrl -r "Premium Real Estate" -b remove,maximized_vert,maximized_horz
wmctrl -r "Premium Real Estate" -e 0,0,0,420,800

# Restore to desktop
wmctrl -r "Premium Real Estate" -b add,maximized_vert,maximized_horz
```

After resizing, hit `F5` in Chrome to force a re-render at the new width, then probe with `browser_console`.

## Tailwind v4 breakpoints (this app's config uses defaults)

| Prefix | Min width |
| --- | --- |
| `sm:` | 640px |
| `md:` | 768px |
| `lg:` | 1024px |
| `xl:` | 1280px |
| `2xl:` | 1536px |

Test at **least one** width below `sm` (e.g. 500px) and **one width above** `lg` (e.g. 1280px). Tailwind switches at the exact breakpoint, so 640px itself isn't useful — pick a value clearly on each side.

## When Tailwind classes don't seem to work

If a responsive class is present on the element but `getComputedStyle` shows it's being overridden:

1. Open DevTools (or use console) to inspect **all** matching CSS rules — there's probably a library (Font Awesome, third-party CSS, plugin defaults) with higher specificity.
2. Move the Tailwind utilities off the conflicting element onto a plain wrapper `<span>` / `<div>`. The wrapper has no other CSS, so Tailwind's `display: none` will win.
3. Re-run the `getComputedStyle` probe to confirm.

## Generic assertion pattern

For every responsive component you touch, write the assertion pairs explicitly:

- Width below breakpoint: variant A visible (`display !== 'none'`), variant B hidden (`display === 'none'`).
- Width above breakpoint: swap.

If you have N pairs, this should be N × 2 lines in your test report. Keep the pattern boring; let the screenshots back up the assertion, not replace it.

## Devin Secrets Needed

None.
