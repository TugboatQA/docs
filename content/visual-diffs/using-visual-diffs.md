---
title: "How Visual Diffs Work"
date: 2019-09-19T10:32:20-04:00
weight: 4
---

When a Preview is built from a [Base Preview](/building-a-preview/work-with-base-previews/set-a-base-preview/), Tugboat
can generate Visual Diff images to highlight any changes between the Base Preview and the new Preview.

![A visual diff with a summary report, buttons to approve or regenerate, and 3 tabs to view a side by side comparison, scrubber, or details of the visual diff.](/_images/visual-diffs-side-by-side.png)
_Side by side view of a visual diff_

## How are Visual Diffs calculated?

Tugboat's Visual Diffs implementation is a pixel-by-pixel comparison of what a Preview page looks like. The percent
calculation displayed next to the diff is a literal calculation of how many pixels have changed in the page from Before
to After. This makes it a great tool for front-end developers to visually see what has changed on the page, and it also
helps Q/A, Product and UX spot new feature implementation - and also regression bugs.

## What size are Visual Diff images?

Tugboat generates Visual Diffs for three screen sizes, using the following dimensions:

| Screen  | Minimum dimensions (width × height) |
| :------ | :---------------------------------- |
| Mobile  | 320 × 512                           |
| Tablet  | 768 × 1024                          |
| Desktop | 1400 × 1050                         |

These are minimum dimensions; if the content of a page overflows these dimensions, the screenshot expands to fit the
content.

As a result of the way Visual Diffs are calculated, though, when you move something at the top of the page that bumps
content down, the whole page may show up as changed. This is because all of the pixels on the pixel-by-pixel calculation
are no longer an exact match; everything has shifted down. It's great for visual regression testing, or spotting the
introduction of new bugs, but may make something like diffing content changes visually less meaningful.
