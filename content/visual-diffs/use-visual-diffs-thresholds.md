---
title: "Use Visual Diff Thresholds"
date: 2020-12-21T16:00:00-04:00
lastmod: 2026-12-19T06:00:00-04:00
weight: 5
---

If you've [defined a similarity threshold](../configure-visual-diffs/#set-thresholds-for-passfail) for visual diffs,
Tugboat sets a "Pass" or "Fail" status on visual diffs where that threshold is defined. That status displays in the
Tugboat Dashboard, and it reports to the linked git provider; for example, GitHub.

You may want to do a few things with visual diff thresholds:

- [View pass/fail results in a linked git repository](#view-visual-diff-passfail-results-in-a-linked-git-repository)
- [View pass/fail results in the Tugboat Dashboard](#view-visual-diff-passfail-results-in-the-tugboat-dashboard)
- [Approve or reject visual diffs](#approve-or-reject-visual-diffs)
- [Regenerate visual diffs by status](#regenerate-visual-diffs-by-status)

## Prerequisite

[Configure Visual Diffs -> Set thresholds for pass/fail](../configure-visual-diffs/#set-thresholds-for-passfail)

## View visual diff pass/fail results in a linked git repository

### Passed results in a linked git repository

When you [define a similarity threshold](../configure-visual-diffs/#set-thresholds-for-passfail), visual diffs show as a
"Pass" in the linked git provider if they generated successfully, and the visual diffs meet or exceed your similarity
threshold. {{% ui-text %}}View details{{% /ui-text %}} to access the report in your Dashboard.

![Screenshot of GitHub status showing a green checkmark on Tugboat - Visual Diffs and the View details link](/_images/visual-diffs-pass-status-in-github.png)

{{% notice info %}} When you don't define a similarity threshold, successfully generating visual diffs shows as a "Pass"
in the linked git repository. In this case, the "Pass" status doesn't indicate anything about the results of the visual
diffs — only that they've been created. {{% /notice %}}

### Failed results in a linked git repository

If you [define a similarity threshold](../configure-visual-diffs/#set-thresholds-for-passfail) and the visual diffs
don't meet it, you'll see the visual diffs as a fail in the linked git repository. {{% ui-text %}}View
details{{% /ui-text %}} to access the report in your Dashboard.

![Screenshot of GitHub status showing a red X on Tugboat - Visual Diffs and the View details link](/_images/visual-diffs-fail-status-in-github.png)

{{% notice info %}} When you don't define a similarity threshold, visual diffs shows as a "Fail" in the linked git
repository when they don't generate successfully. In this case, the "Fail" status doesn't indicate anything about the
results of the visual diffs — only that the process failed and needs to be debugged. {{% /notice %}}

## View visual diff pass/fail results in the Tugboat Dashboard

To view the results, [view the visual diffs](../view-visual-diffs/) for a Preview, or
[click {{% ui-text %}}View details{{% /ui-text %}} on the status check](#view-visual-diff-passfail-results-in-a-linked-git-repository)
in the linked git repository. When you've [set a threshold](../configure-visual-diffs/#set-thresholds-for-passfail),
each service shows these tabs, with the number of visual diffs in each:

- {{% ui-text %}}Failed{{% /ui-text %}}: Visual diffs that don't meet the threshold, and rejected visual diffs. This tab
  is selected by default.
- {{% ui-text %}}Passed{{% /ui-text %}}: Visual diffs that meet the threshold, and approved visual diffs.
- {{% ui-text %}}All{{% /ui-text %}}: All visual diffs.
- {{% ui-text %}}Error{{% /ui-text %}}: Visual diffs that Tugboat couldn't generate. This tab appears only when at least
  one visual diff has an error.

Each card shows a status of {{% ui-text %}}Passed{{% /ui-text %}}, {{% ui-text %}}Approved{{% /ui-text %}},
{{% ui-text %}}Failed{{% /ui-text %}} or {{% ui-text %}}Rejected{{% /ui-text %}}. A card is teal when the visual diff
meets the threshold or you approved it, and pink when it doesn't meet the threshold or you rejected it. Cards for failed
and rejected visual diffs start expanded.

The summary under the screen size says whether the visual diff meets the threshold, for example "At least 95% similar."
or "Less than 95% similar." Click {{% ui-text %}}Details{{% /ui-text %}} to expand a card and view the
{{% ui-text %}}Target{{% /ui-text %}}, which is the threshold, and the **Before**, **Diff**, and **After** thumbnails.

## Approve or reject visual diffs

Approving or rejecting a visual diff overrides its [threshold](../configure-visual-diffs/#set-thresholds-for-passfail)
result, in the Tugboat Dashboard and in the git provider status. You might want to do this to block or unblock merging
the pull request. The approval or rejection lasts until the visual diff regenerates. Regenerating a visual diff, or
building, rebuilding, or refreshing the Preview, clears it.

If you set **all** visual diffs to {{% ui-text %}}Approve{{% /ui-text %}}, the visual diff status in the linked git
repository will change to a "Pass". This will unblock merging a pull request. You might want to do this if all of the
changes on the page are expected given the work in the pull request, even though the changes fall outside the normal
visual diff similarity threshold.

If you set _any_ visual diff to {{% ui-text %}}Reject{{% /ui-text %}}, the visual diff status in the linked git
repository will show as a "Fail." Depending on the repository settings, this may block merging a pull request. You might
want to do this if you spot a change in a visual diff that represents a bug or requires developer rework.

### To approve or reject a visual diff:

{{% permission %}}User or higher{{% /permission %}}

1. [View the visual diffs](../view-visual-diffs/), and expand the card for the screen size where you want to change the
   Pass/Fail status.
2. Click the {{% ui-text %}}Approve{{% /ui-text %}} or {{% ui-text %}}Reject{{% /ui-text %}} button. Or, click
   {{% ui-text %}}Full size{{% /ui-text %}} to go to the
   [Full Size page](../view-visual-diffs/#view-a-single-visual-diff), which has the same buttons.

![Screenshot of failed visual diff results with Approve button highlighted](/_images/visual-diffs-manually-approve.png)

The card status changes to {{% ui-text %}}Approved{{% /ui-text %}} or {{% ui-text %}}Rejected{{% /ui-text %}}, and the
summary says who changed it and when, for example "Manually approved by Jane Doe 2 minutes ago." The top of the Full
Size page shows the same status and summary.

![Screenshot of approved visual diff card with Manually approved by status message highlighted](/_images/visual-diffs-manually-approved-message.png)

## Regenerate visual diffs by status

{{% permission %}}User or higher{{% /permission %}}

Each tab has a button that regenerates only the visual diffs in that tab, for example {{% ui-text %}}Regenerate All
[Service] Failed Visual Diffs{{% /ui-text %}} or {{% ui-text %}}Regenerate All [Service] Passed Visual
Diffs{{% /ui-text %}}. Tugboat asks you to confirm before it regenerates. Regenerating clears any approval or rejection.

![Screenshot of the visual diff section with the Regenerate All button highlighted.](/_images/visual-diffs-regenerate-all-by-status.png)

While a visual diff regenerates, it stays in its current tab and shows {{% ui-text %}}Queued{{% /ui-text %}} or
{{% ui-text %}}Generating{{% /ui-text %}} until the new result is ready.

To regenerate a single visual diff, or all of the visual diffs for a Preview, see
[Regenerate visual diffs](../view-visual-diffs/#regenerate-visual-diffs).
