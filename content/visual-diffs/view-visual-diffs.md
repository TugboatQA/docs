---
title: "View Visual Diffs"
date: 2019-09-26T15:30:03-04:00
lastmod: 2026-12-18T06:00:00-04:00
weight: 2
---

To view visual diffs, you'll need to go to the Preview Dashboard. If you've set a similarity threshold, see also
[Use Visual Diff Thresholds](../use-visual-diffs-thresholds/) for pass/fail results and how to approve or reject visual
diffs.

## View visual diffs in the Dashboard

1. Click into a Preview that has finished building.
2. Scroll down past the Services and Lighthouse Reports, and you'll see the Visual Diffs pane.
3. Find the URL you want to check. Each URL has a heading that links to the page in the Preview.

Summary report cards for each screen size (Desktop, Tablet, and Mobile) appear below each URL. Click
{{% ui-text %}}Details{{% /ui-text %}} to expand or collapse a summary report card.

If you've set a similarity threshold, each service also shows {{% ui-text %}}Failed{{% /ui-text %}},
{{% ui-text %}}Passed{{% /ui-text %}} and {{% ui-text %}}All{{% /ui-text %}} tabs, and each card shows a pass/fail
status. See
[View pass/fail results in the Tugboat Dashboard](../use-visual-diffs-thresholds/#view-visual-diff-passfail-results-in-the-tugboat-dashboard).

![All tab showing a mix of expanded and collapsed visual diff summary reports, with approved and rejected statuses.](/_images/visual-diffs-all-tab-with-approved-and-rejected.png)

Each card shows the screen size and width, and a similarity percentage. Without a threshold, the color of the percentage
depends on its value: teal at 90% and above, yellow from 50% to 89%, and pink below 50%.

An expanded card shows the similarity chart and **Before**, **Diff** and **After** thumbnails. The **Diff** thumbnail
highlights changes to the page. Click {{% ui-text %}}Full size{{% /ui-text %}}, or click a thumbnail, to see the full
visual diff report for that screen size.

If your `config.yml` sets
[`hideSelectors` or `removeSelectors`](/visual-diffs/configure-visual-diffs/#leave-elements-out-of-screenshots) for the
page, the full-size view lists them below the screenshot width as {{% ui-text %}}Hidden elements{{% /ui-text %}} and
{{% ui-text %}}Removed elements{{% /ui-text %}}.

{{% notice info %}} While the Preview is building, you'll see: "Unavailable while preview is building" in the Visual
Diffs pane. After the Preview build has completed, it will take some time for visual diffs to generate. If you get an
error message, or don't see what you expect when the visual diffs generate, head over to
[Troubleshooting -> Visual Diffs](/troubleshooting/preview-built-problem/#troubleshooting-visual-diffs) for tips on
figuring out what happened. {{% /notice %}}

{{%expand "Visual Walkthrough" %}}

Click into a Preview that has finished building and scroll down past the Services and Lighthouse Reports to view the
visual diff summary report cards.

If you've set a threshold, in the Failed tab, report summaries are expanded by default. In the Passed tab, click
{{% ui-text %}}Details{{% /ui-text %}} to view a summary of the report.

![Click Details to view collapsed report summary](/_images/visual-diffs-click-details-expand-report-summary.png)

In any expanded visual diff summary report card, click {{% ui-text %}}Full size{{% /ui-text %}} to view the full-size
screen captures and side-by-side comparison.

![Click Full size to view full-size screen captures and side-by-side comparison](/_images/visual-diffs-click-full-size.png)

In the full-size view, you'll see a **Before** visualization on the left, an **After** visualization on the right, and
the **Similar** in the middle, which highlights visual changes to the page.

![Visual Diff Before, After and Similar](/_images/visual-diffs-before-after-example.png)

{{% /expand%}}

## Regenerate visual diffs

Regenerate visual diffs to capture new screenshots and re-run the similarity calculation, for example after you update
your Base Preview. You can regenerate a single visual diff, the visual diffs for a service, or all of the visual diffs
for a Preview. Tugboat asks you to confirm before it regenerates.

### Regenerate a single visual diff

{{% permission %}}User or higher{{% /permission %}}

1. [View the visual diffs](#view-visual-diffs-in-the-dashboard), and expand the card for the screen size you want to
   regenerate.
2. Click the {{% ui-text %}}Regenerate{{% /ui-text %}} button on the card, or in the full-size view.
3. In the confirmation dialog, click {{% ui-text %}}Regenerate{{% /ui-text %}}.

![Regenerate a single visual diff report](/_images/visual-diffs-regenerate-single.png) _Preview dashboard: Regenerate a
single report_

![Regenerate this visual diff report](/_images/visual-diffs-regenerate.png) _Full-size view: Regenerate this report_

### Regenerate all visual diffs

{{% permission %}}User or higher{{% /permission %}}

1. [View the visual diffs](#view-visual-diffs-in-the-dashboard).
2. Click {{% ui-text %}}Regenerate All{{% /ui-text %}} at the top of the Visual Diffs pane to regenerate every visual
   diff for the Preview. To regenerate the visual diffs for one service, click the {{% ui-text %}}Regenerate
   All{{% /ui-text %}} button for that service.
3. In the confirmation dialog, click {{% ui-text %}}Regenerate{{% /ui-text %}}.

![Regenerate all visual diff reports for a service](/_images/visual-diffs-regenerate-all-by-status.png) _Preview
dashboard: Regenerate all reports for a service_

While Tugboat regenerates a visual diff, its card shows {{% ui-text %}}Queued{{% /ui-text %}} and then
{{% ui-text %}}Generating{{% /ui-text %}}.

If Tugboat can't generate a visual diff and you haven't set a threshold, Tugboat lists the URLs with errors first, under
a message that says how many visual diffs failed to generate. To regenerate only those, click {{% ui-text %}}Regenerate
errored{{% /ui-text %}} in the message. If you've set a threshold, use the {{% ui-text %}}Error{{% /ui-text %}} tab
instead. See: [Regenerate visual diffs by status](../use-visual-diffs-thresholds/#regenerate-visual-diffs-by-status).
