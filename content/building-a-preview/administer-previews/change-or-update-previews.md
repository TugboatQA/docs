---
title: "Change or Update Previews"
date: 2019-09-24T11:48:14-04:00
weight: 3
---

Want to update or change a Preview build? Tugboat offers a few different ways to do that:

- To update a Preview with your latest code, you can [Refresh](#refresh-previews) it. Refreshing a Preview pulls in the
  latest code from the connected Git repo, and run commands from the from the Tugboat config file's `update` and `build`
  phases. A Preview that was built from a Base Preview cannot be refreshed, so Rebuild it instead.
- To change a Preview's Docker images, or the make changes to Services' `init` commands, you can
  [Rebuild](#rebuild-previews) it. Rebuilding a Preview pulls fresh Docker images, pulls in the latest code from the
  connected Git repo, and runs all of the Tugboat config file's `init`, `update` and `build` commands.

On a basic level, the difference is between updating the code (Refresh) and making more substantial changes to the way a
Service is configured (Rebuild). For more info on what exactly is happening under the covers, take a look at
[the Preview build process: explained](../../preview-deep-dive/how-previews-work/#the-build-process-explained).

What a Rebuild does to the content changes made in a Preview depends on the Preview's [mode](#preview-modes).

{{% notice note %}} When you're updating a Preview that was built from a Base Preview, Rebuild does not pull fresh
Docker images and run commands from `init` and `update`. Instead, child Previews jump directly to the `build` phase. For
more info, see:
[rebuild Previews when working with a Base Preview](../../work-with-base-previews/building-new-previews).
{{% /notice %}}

## Preview modes

Each Preview has a mode, which sets how a Rebuild treats the content changes made in the Preview, such as changes to the
database or uploaded files. The mode also applies to the automatic rebuild when new code is pushed to a pull request.

- {{% ui-text %}}Development{{% /ui-text %}} is the default mode. A Rebuild wipes out the Preview and rebuilds it, from
  the Base Preview if the Preview has one. Content changes made in the Preview are discarded.
- {{% ui-text %}}Review{{% /ui-text %}} mode integrates new code changes, but any content changes made in the Preview
  persist. A Rebuild keeps the Preview's containers and runs only the commands from the `build` section of the
  configuration. Each Rebuild in Review mode can increase the storage the Preview uses.

A Preview in Review mode shows a {{% ui-text %}}Review{{% /ui-text %}} label in its info row, in the Preview list and on
the Preview page. A Base Preview has no mode, because Tugboat always re-creates a Base Preview when you rebuild it. A
clone of a Preview starts in Development mode.

In Review mode:

- Changes to the Services in your config file do not take effect until you rebuild the Preview in Development mode.
- A Preview does not pick up changes from its Base Preview, and stays marked as out of date. To update it, switch it to
  Development mode and rebuild it, which discards its content changes.
- The {{% ui-text %}}Actions{{% /ui-text %}} menu does not offer Refresh or Reset, because both discard the content
  changes that Review mode keeps. To run them from the [Tugboat CLI](/tugboat-cli/use-the-cli/), set `force=true`, for
  example `tugboat reset [preview_id] force=true`. A failed Preview in Review mode is the exception, and you can still
  Reset it.
- If the Preview fails, Tugboat does not rebuild it when new code is pushed, and sets a failed status on the pull
  request. To build the new commits, either Reset the Preview, or Rebuild it. Rebuilding a failed Preview in Review mode
  re-creates its containers and discards its content changes, and the Preview stays in Review mode.

![A Preview in Review mode, with the Review label in its info row. Its Actions panel offers Rebuild and Clone in the left column, without Refresh or Reset, and says that content changes made in the Preview persist.](/_images/review-preview-actions.png)

### To change the mode of a Preview:

1. Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for the Preview, and select {{% ui-text %}}go to
   settings{{% /ui-text %}} in the note at the bottom of the menu.
2. In the {{% ui-text %}}Preview Mode{{% /ui-text %}} section, select {{% ui-text %}}Development{{% /ui-text %}} or
   {{% ui-text %}}Review{{% /ui-text %}}.
3. Press the {{% ui-text %}}Save Configuration{{% /ui-text %}} button.

When you switch a Preview from Review mode to Development mode, Tugboat asks you to confirm in a {{% ui-text %}}Switch
to Development mode{{% /ui-text %}} dialog, because the next rebuild discards the content changes made in the Preview.

To change the mode with the Tugboat CLI, use `tugboat update`. Switching from Review mode to Development mode needs
`force=true`.

```bash
tugboat update [preview_id] mode=review
tugboat update [preview_id] mode=development force=true
```

## Refresh Previews

When you Refresh a Preview, Tugboat:

1. Pulls the latest code from git.
2. Runs commands from the `update` section of the config file.
3. Runs commands from the `build` section of the config file.

A Preview that was built from a Base Preview cannot be refreshed. Rebuild it instead. A Base Preview can be refreshed. A
Preview in Review mode can be refreshed only with the Tugboat CLI or API and `force=true`, because a Refresh discards
the content changes made in the Preview since its last successful build or rebuild.

When you're not [using a Base Preview](../../work-with-base-previews/), Refreshing is a faster process than building the
entire container again, as Tugboat doesn't have to set up Services and complete all the `init` processes again. A
Preview built from a Base Preview cannot be refreshed, so [Rebuild](#rebuild-previews) is the only way to update it.

For more info about build phases, see:
[the build process: explained](../../preview-deep-dive/how-previews-work/#the-build-process-explained).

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

## Rebuild Previews

When you Rebuild a Preview (that was not built using a Base Preview), Tugboat:

1. Pulls the latest code from git.
2. Pulls fresh Docker images.
3. Runs commands from the `init` section of the configuration.
4. Runs commands from the `update` section of the configuration.
5. Runs commands from the `build` section of the configuration.

When you're not [using a Base Preview](../../work-with-base-previews/), this process takes longer than a
[Refresh](#refresh-previews), so you should mainly use this if you need to pull new Docker images, or run commands from
`init` in your config.yml. A Preview built from a Base Preview cannot be refreshed, so Rebuild is the only way to update
it.

A Rebuild of a Preview in [Review mode](#preview-modes) keeps the Preview's containers and runs only the commands from
the `build` section of the configuration. It does not pull fresh Docker images or pull in changes from a Base Preview.
To re-create the containers of a Preview in Review mode, use the Tugboat CLI with `keepContainers=false` and
`force=true`. This discards the content changes made in the Preview, and the Preview stays in Review mode.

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

The {{% ui-text %}}Actions{{% /ui-text %}} menu describes what each action does for the Preview's mode. If the Preview
is in Review mode, the confirmation says that the Rebuild keeps the changes made to the Preview since it was built. If a
Preview in Review mode failed, the confirmation says that the Rebuild re-creates the containers and discards the
changes. If a Preview was rebuilt in Review mode and then switched to Development mode, the confirmation says that the
Rebuild discards the changes made to the Preview since it was first built. For a failed Preview in Review mode, and for
a Preview that was switched to Development mode, check {{% ui-text %}}Yes, rebuild this preview{{% /ui-text %}}, and
then press the {{% ui-text %}}Rebuild{{% /ui-text %}} button, which replaces {{% ui-text %}}Yes{{% /ui-text %}}.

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
