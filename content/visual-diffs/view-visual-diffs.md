---
title: "View Visual Diffs"
date: 2019-09-26T15:30:03-04:00
lastmod: 2026-12-19T06:00:00-04:00
weight: 2
---

To view visual diffs, you'll need to go to the Preview Dashboard. If you've
[set a similarity threshold](../configure-visual-diffs/#set-thresholds-for-passfail), see also
[Use Visual Diff Thresholds](../use-visual-diffs-thresholds/) for pass/fail results and how to approve or reject visual
diffs.

## View visual diffs in the Dashboard

1. Click into a Preview that has finished building.
2. Scroll down past the Services and Lighthouse Reports, and you'll see the Visual Diffs pane.
3. Find the URL you want to check. Each URL has a heading that links to the page in the Preview.

A card for each screen size (Desktop, Tablet, and Mobile) appears below each URL.

If you've [set a similarity threshold](../configure-visual-diffs/#set-thresholds-for-passfail), each service also shows
{{% ui-text %}}Failed{{% /ui-text %}}, {{% ui-text %}}Passed{{% /ui-text %}} and {{% ui-text %}}All{{% /ui-text %}}
tabs, and each card shows a pass/fail status. See
[View pass/fail results in the Tugboat Dashboard](../use-visual-diffs-thresholds/#view-visual-diff-passfail-results-in-the-tugboat-dashboard).

![The All tab of the Visual Diffs pane, showing one expanded card with a Rejected status, and two collapsed cards with Approved and Failed statuses.](/_images/visual-diffs-all-tab-with-approved-and-rejected.png)

Each card shows the screen size and width, and a similarity percentage. Without a threshold, the color of the percentage
depends on its value: teal at 90% and above, yellow from 50% to 89%, and pink below 50%.

Click {{% ui-text %}}Details{{% /ui-text %}} to expand a card and view the similarity chart and the **Before**,
**Diff**, and **After** thumbnails. The **Diff** thumbnail highlights changes to the page. To see larger images and
compare them, click {{% ui-text %}}Full size{{% /ui-text %}}. See also
[View a single visual diff](#view-a-single-visual-diff).

## View a single visual diff

Each visual diff compares one URL at one screen size. To see larger images and more information about a single visual
diff, open its Full Size page:

1. [View the visual diffs](#view-visual-diffs-in-the-dashboard), and expand the card for the screen size you want to
   see.
2. Click {{% ui-text %}}Full size{{% /ui-text %}}, or click a thumbnail. The Full Size page opens on the
   {{% ui-text %}}Side by side{{% /ui-text %}} tab, or on the {{% ui-text %}}Scrubber{{% /ui-text %}} tab if you used
   that one last in this browser.
3. Click the {{% ui-text %}}Side by side{{% /ui-text %}}, {{% ui-text %}}Scrubber{{% /ui-text %}}, or
   {{% ui-text %}}Details{{% /ui-text %}} tab to [change what you see](#visual-diff-full-size).

The title of the Full Size page is the path of the URL, for example `/about`. Next to the path, you'll see the screen
size, its width in pixels, and an {{% ui-text %}}Open page{{% /ui-text %}} link that opens the URL in the Preview in a
new tab.

![A visual diff with a summary report, buttons to approve or regenerate.](/_images/visual-diffs-full-page-overview.png)
_Full page visual diff overview with Approve and Regenerate buttons_

### Result and buttons

Below the title, you'll see the result of the visual diff:

- A similarity chart. When you've [set a threshold](../configure-visual-diffs/#set-thresholds-for-passfail), the chart
  also shows {{% ui-text %}}Target{{% /ui-text %}} with the threshold percentage. The chart is hidden while the visual
  diff is queued or generating, or if it has an error.
- A status. If you've set a threshold, a finished visual diff shows {{% ui-text %}}Passed{{% /ui-text %}},
  {{% ui-text %}}Approved{{% /ui-text %}}, {{% ui-text %}}Failed{{% /ui-text %}} or
  {{% ui-text %}}Rejected{{% /ui-text %}}. With or without a threshold, the status can also be
  {{% ui-text %}}Queued{{% /ui-text %}}, {{% ui-text %}}Generating{{% /ui-text %}} or
  {{% ui-text %}}Error{{% /ui-text %}}.
- If you've set a threshold, a summary of the result, for example "At least 95% similar."
- Buttons for {{% ui-text %}}Approve{{% /ui-text %}}, {{% ui-text %}}Reject{{% /ui-text %}} and
  {{% ui-text %}}Regenerate{{% /ui-text %}}. The {{% ui-text %}}Approve{{% /ui-text %}} button shows for failed and
  rejected visual diffs, and the {{% ui-text %}}Reject{{% /ui-text %}} button shows for passed and approved visual
  diffs. Both appear only when you've set a threshold. See
  [Use Visual Diff Thresholds](../use-visual-diffs-thresholds/#approve-or-reject-visual-diffs). You need User
  permissions or higher to see these buttons. No buttons show while the Preview is building, or while the visual diff is
  queued or generating.

### Visual diff: Full size

The Full Size page has three tabs: {{% ui-text %}}Side by Side{{% /ui-text %}}, {{% ui-text %}}Scrubber{{% /ui-text %}},
and {{% ui-text %}}Details{{% /ui-text %}}.

#### Side by side

Shows the **Before**, **Diff** and **After** images in three columns. The middle **Diff** image highlights the visual
differences. Click an image to open the original in a new tab. The **Before** and **After** titles link to the URL in
the Base Preview and in the Preview.

![A visual diff with a summary report, buttons to approve or regenerate, and 3 tabs to view a side by side comparison, scrubber, or details of the visual diff.](/_images/visual-diffs-side-by-side.png)
_Side by side view of a visual diff_

#### Scrubber

Shows the **After** image with the **Before** image over it, split by a scrubber. To compare the two, drag the scrubber
or press the left or right arrow keys. Screenshots wider than your browser window scale down to fit, and narrower
screenshots stay their size and are centered.

![The Scrubber tab, with a divider between the Before and After screenshots. Before has a light blue background with black text, and After has a dark teal background with white text.](/_images/visual-diffs-scrubber.png)
_Scrubber view of a visual diff_

#### Details

The Details tab shows the screenshot dimensions, pixels that differ, and
[any hidden or removed elements](/visual-diffs/configure-visual-diffs/#leave-elements-out-of-screenshots) listed in
`config.yml` under `hideSelectors` or `removeSelectors`.

![Details tab of a visual diff, showing the screenshot dimensions, pixels that differ, two hidden elements, and one removed element](/_images/visual-diffs-details-hidden-elements.png)
_Details view of a visual diff_

### Visual diff displays messages instead of images

In some situations, the {{% ui-text %}}Side by side{{% /ui-text %}} and {{% ui-text %}}Scrubber{{% /ui-text %}} tabs
show a message instead of the images:

- While the Preview is building: "Unavailable while the Preview is building."
- While the visual diff is queued or generating: "Generating the Before, Diff, and After images." The result says "The
  images show here when the Visual Diff is ready."
- If the visual diff failed to generate: "No images: the Visual Diff failed to generate. Regenerate it to try again."
  The result shows the error.
- If Tugboat couldn't create the Before screenshot: "No images: the Before screenshot could not be created. Rebuild the
  Preview to try again." The result shows the error, and there's no {{% ui-text %}}Regenerate{{% /ui-text %}} button.

If the Full Size page can't load the visual diff, you'll see "There was a problem loading the Visual Diff." instead of
the result and the tabs.

{{% notice info %}} While the Preview is building, you'll see: "Unavailable while preview is building" in the Visual
Diffs pane. After the Preview build has completed, it will take some time for visual diffs to generate. If you get an
error message, or don't see what you expect when the visual diffs generate, head over to
[Troubleshooting -> Visual Diffs](/troubleshooting/preview-built-problem/#troubleshooting-visual-diffs) for tips on
figuring out what happened. {{% /notice %}}

## Regenerate visual diffs

Regenerate visual diffs to capture new screenshots and re-run the similarity calculation, for example after you update
your Base Preview. You can regenerate a single visual diff, the visual diffs for a service, or all of the visual diffs
for a Preview. Tugboat asks you to confirm before it regenerates.

### Regenerate a single visual diff

{{% permission %}}User or higher{{% /permission %}}

1. [View the visual diffs](#view-visual-diffs-in-the-dashboard), and expand the card for the screen size you want to
   regenerate.
2. Click the {{% ui-text %}}Regenerate{{% /ui-text %}} button on the card.
   ![Regenerate a single visual diff report](/_images/visual-diffs-regenerate-single.png) _Preview dashboard: Regenerate
   a single report_

Or, click {{% ui-text %}}Full size{{% /ui-text %}}, and then click {{% ui-text %}}Regenerate{{% /ui-text %}} at the top
of the Full Size page.

![Regenerate this visual diff report](/_images/visual-diffs-regenerate.png) _Full Size page: Regenerate this report_

3. If you're viewing the Full size visual diff, optionally check {{% ui-text %}}Also regenerate the Before
   screenshot{{% /ui-text %}} in the confirmation dialog. Tugboat already retakes the Before screenshot if you rebuilt
   or refreshed the Base Preview since it was taken. Check this option if the page changed in some other way, or if the
   Before screenshot didn't capture the page correctly. The Before screenshot belongs to the Base Preview, so visual
   diffs in other Previews built from that Base Preview use the new one the next time they regenerate.

   ![Modal: Confirm regenerate with option to also regenerate Before screenshot](/_images/visual-diffs-regenerate-before-option.png)
   _On the Full Size page, after clicking Regenerate, confirm Regenerate and optionally check the option to regenerate
   the Before screenshot_

4. In the confirmation dialog, click {{% ui-text %}}Regenerate{{% /ui-text %}}.

### Regenerate all visual diffs

{{% permission %}}User or higher{{% /permission %}}

1. [View the visual diffs](#view-visual-diffs-in-the-dashboard).
2. Click {{% ui-text %}}Regenerate All{{% /ui-text %}} at the top of the Visual Diffs pane to regenerate every visual
   diff for the Preview. To regenerate the visual diffs for one service, click the {{% ui-text %}}Regenerate
   All{{% /ui-text %}} button for that service.
3. In the confirmation dialog, click {{% ui-text %}}Regenerate{{% /ui-text %}}.

![Regenerate all visual diff reports for a service](/_images/visual-diffs-regenerate-all-by-status.png) _Preview
dashboard: Regenerate all and Regenerate all visual diffs for a service buttons_

While Tugboat regenerates a visual diff, its card shows {{% ui-text %}}Queued{{% /ui-text %}} and then
{{% ui-text %}}Generating{{% /ui-text %}}.

If Tugboat can't generate a visual diff and you haven't
[set a threshold](../configure-visual-diffs/#set-thresholds-for-passfail), Tugboat lists the URLs with errors first,
under a message that says how many visual diffs failed to generate. To regenerate only those, click
{{% ui-text %}}Regenerate errored{{% /ui-text %}} in the message. If you've set a threshold, use the
{{% ui-text %}}Error{{% /ui-text %}} tab instead. See:
[Regenerate visual diffs by status](../use-visual-diffs-thresholds/#regenerate-visual-diffs-by-status).
