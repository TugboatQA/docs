---
title: "Auto-update Previews"
date: 2019-09-24T11:49:50-04:00
weight: 3
---

You can set Tugboat to automatically update Previews in a couple of different ways. First is the most straightforward:

{{% ui-text %}}Rebuild Updated Pull Requests Automatically{{% /ui-text %}}

When you select this setting, Tugboat automatically rebuilds a Preview when the corresponding pull request is updated.

The Preview's [mode](/building-a-preview/administer-previews/change-or-update-previews/#preview-modes) sets what that
rebuild does. In Development mode, the rebuild re-creates the Preview, and discards content changes made in it. In
Review mode, the rebuild pulls in the new code and keeps the content changes. If a Preview in Review mode failed,
Tugboat does not rebuild it when the pull request is updated, and sets a failed status on the pull request: "This
Preview failed in Review mode. Rebuild it with its containers re-created, or reset it, to build new commits."

Besides auto-generating Previews from pull requests, you can also auto-generate Previews when you make changes to a Base
Preview. If you've [set a Base Preview](../../work-with-base-previews/set-a-base-preview/), you can have Tugboat:

{{% ui-text %}}Rebuild Orphaned Previews Automatically{{% /ui-text %}}

When you [rebuild a Base Preview](../../work-with-base-previews/change-or-update/#change-a-base-preview), any changes in
the Base Preview don't automatically carry over to existing child Previews; they become orphaned. New Previews that are
built from a rebuilt Base Preview carry forward the changes, but existing Previews maintain the old configuration and
data.

When you enable the `Rebuild Orphaned Previews Automatically` setting, Tugboat automatically rebuilds child Previews
when the Base Preview they were built from is rebuilt. This pulls in the changes that you make to the Base Preview
during the rebuild process, and keeps child Previews in step with the Base Previews that generated them.

Tugboat does not automatically rebuild child Previews that are in
[Review mode](/building-a-preview/administer-previews/change-or-update-previews/#preview-modes), because a rebuild in
Review mode keeps their containers and does not pull in changes from the Base Preview. This applies to both settings.

{{% ui-text %}}Rebuild Stale Previews Automatically{{% /ui-text %}}

When you [refresh a Base Preview](../../work-with-base-previews/change-or-update/#update-a-base-preview), the updates
that you make to the Base Preview don't automatically carry over to existing child Previews. The Base Preview and new
Previews built on the Base Preview may have fresh data and other updates, while existing child Previews keep their stale
data.

When you enable the `Rebuild Stale Previews Automatically` setting, Tugboat automatically rebuilds child Previews when
the Base Preview they were built from is refreshed. This pulls in the updates that you make to the Base Preview during
the refresh process, ensuring that child Previews always have the most recent data and updates.

## To set Tugboat to automatically update Previews

1. Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.
2. Select the project where you want to configure auto-update settings for Previews.
3. Click into {{% ui-text %}}Settings{{% /ui-text %}} for the repository.
4. Click the checkboxes to change the settings you want to adjust.
5. Press the {{% ui-text %}}Save Configuration{{% /ui-text %}} button to save your changes.

{{%expand "Visual Walkthrough" %}}

Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.

![Go to username -> My Projects](/_images/go-to-user-my-projects.png)

Select the project where you want to configure auto-update settings for Previews.

![Select the project](/_images/select-a-project.png)

Click into {{% ui-text %}}Settings{{% /ui-text %}} for the repository.

![Go to Repository Settings](/_images/go-to-repository-settings.png)

Click the checkboxes to change the settings you want to adjust.

![Click the checkboxes to turn auto-update Preview options on or off](/_images/auto-update-preview-repository-settings.png)

Press the {{% ui-text %}}Save Configuration{{% /ui-text %}} button to save your changes.

![Press the Save Configuration button](/_images/repository-settings-press-save-configuration.png)

{{% /expand%}}
