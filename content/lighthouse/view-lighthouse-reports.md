---
title: "View Lighthouse Reports"
date: 2020-09-23T15:30:03-04:00
weight: 2
---

When you [configure Lighthouse reports](configure-lighthouse.md), Tugboat adds a check on the pull request. To access
Lighthouse reports for a pull request, "view details" on the status check labeled **Tugboat - Lighthouse Reports**. On
GitHub, select the 3-dots menu, then {{% ui-text %}}View details{{% /ui-text %}}.

![Screenshot showing a "Tugboat - Lighthouse Reports" failed status](/_images/lighthouse-reports-on-github-pr.png)

## View Lighthouse reports in the Dashboard

To view Lighthouse reports, from the Preview's Dashboard, scroll down to {{% ui-text %}}Lighthouse
Reports{{% /ui-text %}}.

{{% notice tip %}}If you have **Post Preview Links in Pull Request Comments** turned on in **Repository settings**, you
can access Lighthouse reports from the **Dashboard** URL in the Tugboat comment.{{% /notice %}}

1. From a project page, select a preview title link to view its dashboard. Or, from the comment posted by Tugboat on a
   pull request, click the **Dashboard** link.
2. Scroll down to the section labeled **Lighthouse Reports**.
3. If Tugboat generates at least one report that has thresholds, including scores from a Base Preview, you also see tabs
   for {{% ui-text %}}Failed{{% /ui-text %}}, {{% ui-text %}}Passed{{% /ui-text %}}, and
   {{% ui-text %}}All{{% /ui-text %}}, with a number of reports for each. For more information, see:
   [Use Lighthouse Thresholds](use-lighthouse-thresholds.md).
4. Find the report for the page (path) you want to view. Each report lists the path, the screen it ran against (Desktop
   or Mobile), and the scores for the Performance, Accessibility, Best Practices, and SEO categories. A color-coded pie
   chart above each category displays the score. Without a target, scores of 90 and above are green, scores from 50 to
   89 are yellow, and scores below 50 are red. With a target
   ([threshold minus tolerance](use-lighthouse-thresholds#view-passfail-results-in-the-tugboat-dashboard)), scores at or
   above the target are green and scores below it are red.

5. Hover over the target to view how Tugboat calculated it: the threshold (the **Base report** score or a fixed score),
   the **tolerance** (if applicable), and the resulting **target** score. (See also
   [Use Lighthouse Thresholds](use-lighthouse-thresholds.md).)

   ![A tooltip shows the base report, tolerance, and target score](/_images/lighthouse-target-tooltip.png)

6. If the report is collapsed, click one of its scores or the {{% ui-text %}}Details{{% /ui-text %}} button to expand
   it.
7. To view the full report for a page, click any of the category scores or the {{% ui-text %}}Full
   Report{{% /ui-text %}} link.

Inside the Lighthouse report, you'll see a list of audit items that were checked to provide your score. Learn more about
[what Lighthouse reports measure in: Using Lighthouse](using-lighthouse/#what-do-lighthouse-reports-measure).

To view the reports for a single Service, click into the Service from the Preview Dashboard. The Service page has its
own Lighthouse Reports section.

## Regenerate Lighthouse reports

You can regenerate a single report, or all of the reports for a Preview or Service. Tugboat asks you to confirm before
it regenerates.

### To regenerate a single report:

1. [View the Lighthouse reports](#view-lighthouse-reports-in-the-dashboard) and expand the report.
2. Click the {{% ui-text %}}Regenerate{{% /ui-text %}} button.
3. In the dialog, click {{% ui-text %}}Regenerate{{% /ui-text %}} to confirm, or {{% ui-text %}}Cancel{{% /ui-text %}}
   to keep the current report.

### To regenerate all reports:

1. [View the Lighthouse reports](#view-lighthouse-reports-in-the-dashboard).
2. Click the {{% ui-text %}}Regenerate All Reports{{% /ui-text %}} button on the Preview Dashboard, or the
   {{% ui-text %}}Regenerate All{{% /ui-text %}} button on a Service page.
3. In the dialog, click {{% ui-text %}}Regenerate{{% /ui-text %}} to confirm.

While Tugboat generates a report, you'll see {{% ui-text %}}Queued{{% /ui-text %}} and then
{{% ui-text %}}Generating{{% /ui-text %}} next to it. If Tugboat can't generate a report, the report shows the error
message and a {{% ui-text %}}Regenerate{{% /ui-text %}} button. If at least one other report has a pass or fail result
from its thresholds, an approved report that has an error also shows {{% ui-text %}}Approved{{% /ui-text %}} and a
{{% ui-text %}}Reject{{% /ui-text %}} button.

If the Dashboard shows tabs above the reports, use the {{% ui-text %}}Error{{% /ui-text %}} tab to regenerate the
reports that failed to generate. See:
[Regenerate Lighthouse reports by status](../use-lighthouse-thresholds/#regenerate-lighthouse-reports-by-status). If
there are no tabs, a banner above the reports shows how many failed to generate. To regenerate them all, click
{{% ui-text %}}Regenerate errored{{% /ui-text %}} in the banner.

{{% notice info %}} While the Preview is building, you'll see: "Unavailable while preview is building" in the Lighthouse
Reports pane. After the Preview build has completed, the Lighthouse reports will generate. {{% /notice %}}

{{%expand "Visual Walkthrough" %}}

Click into a Preview that has finished building;

![Click into Preview Dashboard](/_images/visual-diffs-click-into-preview.png)

Scroll down past the Services, and you'll see the Lighthouse Reports pane;

![View Lighthouse Reports Pane](/_images/lighthouse-reports-pane.png)

Click one of the scores or the {{% ui-text %}}Details{{% /ui-text %}} button to expand the report, then click the
{{% ui-text %}}Full Report{{% /ui-text %}} link to open the full Lighthouse report.

![Click into a Lighthouse audit category or view the full Lighthouse report](/_images/lighthouse-click-into-category-or-details.png)

Inside the Lighthouse report, you'll see a list of audit items that were checked to provide your score.

![Screenshot listing items checked in the Lighthouse performance audit](/_images/lighthouse-performance-report.png)

Click the {{% ui-text %}}Regenerate{{% /ui-text %}} button to regenerate a report, then confirm in the dialog.

![Regenerate Lighthouse reports](/_images/lighthouse-regenerate-reports.png)

{{% /expand%}}
