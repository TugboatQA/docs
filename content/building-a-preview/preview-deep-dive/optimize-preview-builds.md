---
title: "Optimize Preview Builds"
date: 2019-09-19T10:22:22-04:00
weight: 8
---

Do your Previews take a long time to build? Some things, like importing large assets, are going to take time - but there
are some things you can do to speed up your Preview builds:

- [Use Service Commands to create a Base Preview that does the heavy lifting](#use-service-commands-to-create-a-base-preview-that-does-the-heavy-lifting)
- [Use the Auto Refresh Base Preview functionality to update large assets](#use-the-auto-refresh-base-preview-functionality-to-update-large-assets)
- [Optimize Preview size](#optimizing-preview-size)
- [Contact Tugboat support for help optimizing your Config file](#contact-tugboat-support-for-help-optimizing-your-config-file)
- [Upgrade your project tier to a higher-performance tier](#upgrade-your-project-tier-to-a-higher-performance-tier)

## Use Service Commands to create a Base Preview that does the heavy lifting

The big value of using a Base Preview is that you can front-load the work into a time-consuming Preview you only have to
build once, and then use that as a base to iterate on with smaller, faster-building Previews.

You can do this by using [Service Commands](/setting-up-services/how-to-set-up-services/leverage-service-commands/) in
the `init` stage of the Preview build to do the resource-intensive, time-intensive processes - and then
[set that as your Base Preview](../../work-with-base-previews/set-a-base-preview/) so you don't have to complete those
steps in every single build. This is the perfect time to install a large database that you won't have to update in
subsequent Previews, or download and configure the host of [services](/setting-up-services/) in your Preview.

## Use the Auto Refresh Base Preview functionality to update large assets

If you're updating large assets as part of the `update` stage of your Tugboat build, you can configure Tugboat to
[automatically refresh your Base Preview](/setting-up-tugboat/select-repo-settings/#refresh-base-previews-automatically)
while your team isn't working. By default, Tugboat automatically refreshes the Base Previews in a new repository daily
during a random hour between 4am and 10am UTC. You can set this for an hour and frequency that works best for your team,
and then you won't have to manually update your Base Preview when you're about to test an important build - it will
already have the latest database, or any large assets you need, whenever you're ready.

A Refresh can make a Base Preview bigger. If your project is short on storage, see
[Rebuild Base Previews on a schedule](#rebuild-base-previews-on-a-schedule).

## Optimizing Preview size

If you want to make your Previews smaller, there are a couple of tricks you can use to reduce Preview size:

- [Use a Base Preview](#work-from-base-previews)
- [Use dummy data](#use-dummy-data)
- [Use Review mode only when you need it](#use-review-mode-only-when-you-need-it)
- [Rebuild Base Previews on a schedule](#rebuild-base-previews-on-a-schedule)

Looking for more info about Preview size? Check out:
[Preview size explained](../how-previews-work/#preview-size-explained) and
[What makes a Preview bigger](../how-previews-work/#what-makes-a-preview-bigger).

### Work From Base Previews

In addition to speeding up Preview builds, Base Previews can help you dramatically reduce the size of Previews built
from that Base Preview. This is because the Base Preview contains everything Tugboat needs to run your Preview, while
subsequent Previews only contain the differences between the Base Preview and the new Preview build.

In practice, this means that a Base Preview might be 3GB in size, but subsequent Previews might be only 100MB.

Ready to set up a Base Preview? Check out:
[How to set a Base Preview](../../work-with-base-previews/set-a-base-preview/).

### Use dummy data

Are you pulling in a large production database? You can save Preview space - _and_ speed up your Preview builds at the
same time - by switching to a small dummy database that contains enough data for testing, but doesn't mirror your large
production behemoth.

### Use Review mode only when you need it

Each Rebuild in [Review mode](/building-a-preview/administer-previews/preview-modes/) can make a Preview bigger. When
you no longer need the content changes in a Preview, switch it back to Development mode and Rebuild it.

### Rebuild Base Previews on a schedule

If [refreshing a Base Preview](../how-previews-work/#refreshing-a-base-preview) uses too much space, you can Rebuild it
on a schedule instead. A Rebuild takes longer than a Refresh, because it starts from the beginning and runs the `init`
commands too.

Tugboat can Refresh Base Previews automatically, but it doesn't have a setting to Rebuild them. Use the
[Tugboat CLI](/tugboat-cli/) in a scheduled job, such as a GitHub Actions workflow:

1. [Create an Access Token](/tugboat-cli/set-an-access-token/#create-an-access-token-manually) and
   [find your Repository ID](/faq/find-tugboat-ids/#repository-id-in-the-web-interface).
2. In your GitHub repository, add the token as a
   [secret](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) named
   `TUGBOAT_API_TOKEN`, and the Repository ID as a secret named `TUGBOAT_REPO`.
3. Add this file to your default branch as `.github/workflows/tugboat-rebuild-base-previews.yml`. It rebuilds every Base
   Preview in the Repository that isn't locked:

   ```yaml
   name: Rebuild Tugboat Base Previews
   on:
     # Lets you run the workflow yourself from the Actions tab
     workflow_dispatch:
     schedule:
       # Every day at 5:08am UTC
       - cron: "8 5 * * *"
   jobs:
     rebuild:
       runs-on: ubuntu-latest
       container:
         image: tugboatqa/cli
       env:
         TUGBOAT_API_TOKEN: ${{ secrets.TUGBOAT_API_TOKEN }}
         TUGBOAT_REPO: ${{ secrets.TUGBOAT_REPO }}
       steps:
         - name: Rebuild Base Previews
           run: |
             tugboat ls previews repo="$TUGBOAT_REPO" --json > previews.json
             for id in $(jq -r '.[] | select(.anchor == true and .locked != true) | .id' previews.json); do
               tugboat rebuild "$id" force=true children=true
             done
   ```

4. In Tugboat, turn off
   [Refresh Base Previews Automatically](/setting-up-tugboat/select-repo-settings/#refresh-base-previews-automatically)
   for the Repository.

In this example, `force=true` lets Tugboat Rebuild a Base Preview that has child Previews. `children=true` rebuilds
those child Previews afterward, so they don't stay at their full size. Tugboat skips child Previews that are locked or
in Review mode.

## Contact Tugboat support for help optimizing your Config file

Sometimes, speeding up your Preview builds might involve having a second set of eyes take a look at your Config file and
make recommendations to help you optimize it. This might include something like running a command in `init` instead of
`update`, or scripting a few commands. The team at Tugboat is happy to help; our [Support](/support/) page can direct
you to our Tugboat support Slack, or an email address where you can reach us.

## Upgrade your project tier to a higher-performance tier

If it's not a question of optimizing your Config file - for example, if you're building a complex or resource-intensive
sequence of code in every Tugboat Preview - you might want to consider upgrading your Tugboat Project to a
higher-performance tier. A higher-performance tier gives you more CPU power and RAM to build your Previews, which can
mildly or dramatically speed up your build times. When build times matter, keep this option in mind.

You can
[change your Tugboat plan in {{% ui-text %}}Project Settings{{% /ui-text %}}](/tugboat-billing/change-tugboat-plan).
