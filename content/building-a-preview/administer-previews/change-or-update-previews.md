---
title: "Change or Update Previews"
date: 2019-09-24T11:48:14-04:00
weight: 3
---

Tugboat offers three ways to update an existing Preview: Rebuild, Refresh, and Reset.

- [Rebuild](#rebuild-previews) is the usual way to update a Preview. A Rebuild always pulls the latest code from the
  connected Git repo and builds the Preview again with the current Tugboat config file. For a Preview that was not built
  from a Base Preview, a Rebuild also pulls fresh Docker images and runs the config file's `init`, `update`, and `build`
  commands. A Preview that was built from a Base Preview starts from the Base Preview's build snapshot and runs only the
  `build` commands. What a Rebuild does to the content changes made in a Preview depends on the Preview's
  [mode](../preview-modes/).
- [Refresh](#refresh-previews) pulls in new databases and files. Tugboat pulls the latest code, then runs the config
  file's `update` and `build` commands. Refresh is mainly used on Base Previews, and Tugboat runs it for you when you
  [refresh Base Previews automatically](/setting-up-tugboat/select-repo-settings/#refresh-base-previews-automatically).
  It is not available for most Previews. If your Preview was built from a Base Preview, see
  [Update a Preview that was built from a Base Preview](#update-a-preview-that-was-built-from-a-base-preview).
- [Reset](#reset-previews) returns the Preview to its latest
  [build snapshot](../../preview-deep-dive/how-previews-work/#the-build-snapshot), which Tugboat takes at the end of
  each build, Rebuild, and Refresh. A Reset does not pull new code, and runs only the `start` commands from the config
  file.

For more info on what happens in each build phase, take a look at
[the Preview build process: explained](../../preview-deep-dive/how-previews-work/#the-build-process-explained).

## Rebuild Previews

{{% permission %}}User or higher{{% /permission %}}

When you Rebuild a Preview (that was not built using a Base Preview), Tugboat:

1. Pulls the latest code from git.
2. Pulls fresh Docker images.
3. Runs commands from the `init` section of the config file.
4. Runs commands from the `update` section of the config file.
5. Runs commands from the `build` section of the config file.

Use Rebuild to update a Preview with your latest code or config file changes.

A Rebuild of a Preview in [Review mode](../preview-modes/) keeps the Preview's containers and runs only the commands
from the `build` section of the config file. It does not pull fresh Docker images or pull in changes from a Base
Preview. To re-create the containers of a Preview in Review mode, use the Tugboat command-line interface (CLI) with
`keepContainers=false` and `force=true`. This **discards the content changes** made in the Preview, and the Preview
stays in Review mode.

```bash
tugboat rebuild [preview_id] keepContainers=false force=true
```

For more info about build phases, see:
[the build process: explained](../../preview-deep-dive/how-previews-work/#the-build-process-explained).

### To Rebuild a Preview:

1. Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.
2. Select the project where you want to rebuild a Preview.
3. Click the name of the repo that contains the code you want to use for the Preview rebuild.
4. Select the Preview you want to rebuild.
5. Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
   {{% ui-text %}}Rebuild{{% /ui-text %}}.
6. Press the {{% ui-text %}}Yes{{% /ui-text %}} button to confirm and start the Rebuild process.

You'll see a yellow _building_ status while Tugboat is rebuilding the Preview, which will change to a green _ready_ once
the build is complete.

When you rebuild a Preview from the {{% ui-text %}}Actions{{% /ui-text %}} menu, the confirmation tells you whether the
Rebuild keeps or discards the changes made to the Preview.

If the Preview is in Review mode, the Rebuild keeps the changes made to the Preview since it was built. Press
{{% ui-text %}}Yes{{% /ui-text %}} to rebuild.

The Rebuild discards changes in these cases:

- A failed Preview in Review mode: the Rebuild re-creates the containers and discards the changes.
- A Preview that was rebuilt in Review mode and then switched to Development mode: the Rebuild discards the changes made
  to the Preview since it was first built.

Because these rebuilds discard changes, you confirm one more time:

1. Check {{% ui-text %}}Yes, rebuild this preview{{% /ui-text %}}. The {{% ui-text %}}Yes{{% /ui-text %}} button changes
   to {{% ui-text %}}Rebuild{{% /ui-text %}}.
2. Press {{% ui-text %}}Rebuild{{% /ui-text %}}.

{{% notice note %}} When you Rebuild a Preview that was built from a Base Preview, Rebuild does not pull fresh Docker
images and run commands from `init` and `update`. Instead, child Previews jump directly to the `build` phase. For more
info, see: [updating Previews when working with a Base Preview](../../work-with-base-previews/building-new-previews/).
{{% /notice %}}

{{%expand "Visual Walkthrough" %}}

To Rebuild a Preview:

Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.

![Go to username -> My Projects](/_images/go-to-user-my-projects.png)

Select the project where you want to rebuild a Preview.

![Select the project](/_images/select-a-project.png)

Click the name of the repo that contains the code you want to use for the Preview rebuild.

![Click into Tugboat repository](/_images/click-into-tugboat-repository.png)

Select the Preview you want to rebuild.

![Select a Preview build](/_images/select-a-preview.png)

Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
{{% ui-text %}}Rebuild{{% /ui-text %}}.

![The Actions panel of a Preview. Rebuild is first in the left column.](/_images/preview-actions.png)

Press the {{% ui-text %}}Yes{{% /ui-text %}} button to confirm and start the Rebuild process.

![Press Yes to confirm and begin Rebuild](/_images/preview-action-confirm-rebuild.png)

You'll see a yellow _building_ status while Tugboat is rebuilding the Preview, which will change to a green _ready_ once
the build is complete.

{{% /expand%}}

## Refresh Previews

{{% permission %}}User or higher{{% /permission %}}

The {{% ui-text %}}Actions{{% /ui-text %}} menu offers Refresh only for:

- Base Previews
- Previews in Development mode that were not built from a Base Preview

If your Preview was built from a Base Preview,
[refresh the Base Preview and then rebuild your Preview](#update-a-preview-that-was-built-from-a-base-preview) instead.

A Preview in Review mode that was not built from a Base Preview can be refreshed only with the Tugboat CLI or API and
`force=true`, because a Refresh discards the content changes that [Review mode](../preview-modes/) keeps.

When you Refresh a Preview, Tugboat:

1. Starts from the Preview's [build snapshot](../../preview-deep-dive/how-previews-work/#the-build-snapshot). Content
   changes made in the Preview since then are discarded.
2. Pulls the latest code from git.
3. Runs commands from the `update` section of the config file. This is where config files usually import databases and
   files.
4. Runs commands from the `build` section of the config file.

Refresh uses the latest version of the config file, so it picks up changes to `update` and `build` commands. It does not
pull fresh Docker images or run `init` commands. To pick up those changes, [Rebuild](#rebuild-previews) the Preview.

For more info about Refreshing Base Previews, including on a schedule, see:
[update a Base Preview](../../work-with-base-previews/change-or-update/#update-a-base-preview).

### To Refresh a Preview:

1. Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.
2. Select the project where you want to update a Preview.
3. Click the name of the repo that contains the code you want to use for the Preview update.
4. Select the Preview build you want to update.
5. Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
   {{% ui-text %}}Refresh{{% /ui-text %}}.
6. Press the {{% ui-text %}}Yes{{% /ui-text %}} button to confirm and start the Refresh process.

You'll see a yellow _refreshing_ status while Tugboat is running the update, which will change to a green _ready_ once
the update is complete.

{{%expand "Visual Walkthrough" %}}

Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.

![Go to username -> My Projects](/_images/go-to-user-my-projects.png)

Select the project where you want to update a Preview.

![Select the project](/_images/select-a-project.png)

Click the name of the repo that contains the code you want to use for the Preview update.

![Click into Tugboat repository](/_images/click-into-tugboat-repository.png)

Select the Preview build you want to update.

![Select a Preview build](/_images/select-a-preview.png)

Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
{{% ui-text %}}Refresh{{% /ui-text %}}.

![The Actions panel of a Base Preview, which has the same actions as a Preview with no Base Preview. Refresh is in the left column, under Rebuild.](/_images/base-preview-actions.png)

Press the {{% ui-text %}}Yes{{% /ui-text %}} button to confirm and start the Refresh process.

![Press Yes to confirm and begin Refresh](/_images/preview-action-confirm-refresh.png)

You'll see a yellow _refreshing_ status while Tugboat is running the update, which will change to a green _ready_ once
the update is complete.

{{% /expand%}}

### Refresh a Preview with the CLI

To refresh a Preview with the [Tugboat CLI](/tugboat-cli/use-the-cli/):

```bash
tugboat refresh [preview_id]
```

If the Preview is in Review mode, add `force=true`. This **discards the content changes** made in the Preview:

```bash
tugboat refresh [preview_id] force=true
```

### Update a Preview that was built from a Base Preview

You can't refresh a Preview that was built from a Base Preview, unless it is a Base Preview itself. The
{{% ui-text %}}Actions{{% /ui-text %}} menu doesn't offer Refresh, and the CLI and API return error `1038`
(`Cannot refresh preview`), even with `force=true`.

To get new databases and files into the Preview:

1. [Refresh the Base Preview](../../work-with-base-previews/change-or-update/#manually-refresh-a-base-preview).
2. [Rebuild the Preview](#to-rebuild-a-preview).

If the Preview is in Review mode, a Rebuild from the {{% ui-text %}}Actions{{% /ui-text %}} menu doesn't pull in changes
from the Base Preview. For step 2, use the CLI instead. This **discards the content changes** made in the Preview:

```bash
tugboat rebuild [preview_id] keepContainers=false force=true
```

## Reset Previews

{{% permission %}}User or higher{{% /permission %}}

When a build, Rebuild, or Refresh completes, Tugboat takes a
[snapshot of the Preview](../../preview-deep-dive/how-previews-work/#the-build-snapshot). To go back to that state, for
example to undo changes made during testing or a demo, Reset the Preview.

A Preview in [Review mode](../preview-modes/) keeps its content changes, so the {{% ui-text %}}Actions{{% /ui-text %}}
menu does not offer Reset for it, unless the Preview failed. To reset a Preview in Review mode with the
[Tugboat CLI](/tugboat-cli/use-the-cli/), set `force=true` (content changes will be discarded):

```bash
tugboat reset [preview_id] force=true
```

### To Reset a Preview:

1. Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.
2. Select the project where you want to Reset a Preview.
3. Click into the repo where you want to Reset a Preview.
4. Select the Preview you want to Reset.
5. Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
   {{% ui-text %}}Reset{{% /ui-text %}}.
6. Press the {{% ui-text %}}Yes{{% /ui-text %}} button to confirm.

You'll see a yellow _resetting_ status for a moment while the Preview is returned to its snapshot state, and then the
Preview will become _ready_ again.

{{%expand "Visual Walkthrough" %}}

Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.

![Go to username -> My Projects](/_images/go-to-user-my-projects.png)

Select the project where you want to Reset a Preview.

![Select the project](/_images/select-a-project.png)

Click into the repo where you want to Reset a Preview.

![Click into Tugboat repository](/_images/click-into-tugboat-repository.png)

Select the Preview you want to Reset.

![Select a Preview build](/_images/select-a-preview.png)

Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
{{% ui-text %}}Reset{{% /ui-text %}}.

![The Actions panel of a Preview. Reset is in the left column, under Rebuild.](/_images/preview-actions.png)

Press the {{% ui-text %}}Yes{{% /ui-text %}} button to confirm.

![Press Yes to confirm Reset](/_images/preview-action-confirm-reset.png)

You'll see a yellow _resetting_ status for a moment while the Preview is returned to its snapshot state, and then the
Preview will become _ready_ again.

{{% /expand%}}
