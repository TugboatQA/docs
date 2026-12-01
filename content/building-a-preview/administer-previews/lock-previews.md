---
title: "Lock or Unlock Previews"
date: 2019-09-24T11:48:32-04:00
weight: 7
---

If you want a Preview to remain in its current state without being updated, you can Lock the Preview. Locking a Preview
prevents Tugboat from making updates, including things like automated updates from new pull request commits, until the
Preview is Unlocked again. You might want to Lock a Preview to preserve its state for a longer review, or to avoid
interruptions during a demo.

When you're ready to make updates to the Preview again, whether manually or automated updates, Unlock the Preview.

A locked Preview cannot be rebuilt, refreshed, reset, or deleted until you Unlock it. You can still clone it. To keep
the content changes made in a Preview while it still picks up new code, use [Review mode](../preview-modes/) instead.

This page used to describe Reset as well. Reset is now on
[Change or Update Previews](../change-or-update-previews/#reset-previews).

## To Lock or Unlock a Preview:

1. Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.
2. Select the project where you want to Lock or Unlock a Preview.
3. Click into the repo where you want to Lock/Unlock a Preview.
4. Select the Preview you want to Lock or Unlock.
5. Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
   {{% ui-text %}}Lock{{% /ui-text %}} or {{% ui-text %}}Unlock{{% /ui-text %}}.

When the Preview is successfully locked, you'll see a closed padlock icon next to its status. In this example, it's a
green icon next to the _ready_ status. When the Preview is unlocked, the padlock icon turns into the regular state
indicator.

{{%expand "Visual Walkthrough" %}}

Go to username -> [My Projects](https://dashboard.tugboatqa.com/projects) at the upper-right of the Tugboat screen.

![Go to username -> My Projects](/_images/go-to-user-my-projects.png)

Select the project where you want to Lock or Unlock a Preview.

![Select the project](/_images/select-a-project.png)

Click into the repo where you want to Lock/Unlock a Preview.

![Click into Tugboat repository](/_images/click-into-tugboat-repository.png)

Select the Preview you want to Lock or Unlock.

![Select a Preview build](/_images/select-a-preview.png)

Click the {{% ui-text %}}Actions{{% /ui-text %}} drop-down menu for that Preview, and select
{{% ui-text %}}Lock{{% /ui-text %}} or {{% ui-text %}}Unlock{{% /ui-text %}}.

![The Actions panel of a Preview. Lock is first in the right column. A locked Preview shows Unlock in its place.](/_images/preview-actions.png)

When the Preview is successfully locked, you'll see a closed padlock icon next to its status. In this example, it's a
green icon next to the _ready_ status. When the Preview is unlocked, the padlock icon turns into the regular state
indicator.

{{% /expand%}}
