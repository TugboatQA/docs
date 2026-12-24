---
title: "How Previews Work"
date: 2019-09-19T10:21:55-04:00
weight: 1
---

- [The Preview build process: explained](#the-build-process-explained)
- [The Build snapshot](#the-build-snapshot)
- [How Base Previews work](#how-base-previews-work)
- [Base Preview Auto Select](#base-preview-auto-select)
- [Preview size: explained](#preview-size-explained)
  - [What makes a Preview bigger](#what-makes-a-preview-bigger)
- [Preview status](#preview-status)

## The build process: explained

When you kick off a Preview build, Tugboat grabs the [config file](/setting-up-tugboat/create-a-tugboat-config-file/)
from your linked repository. Tugboat follows the instructions to
[set up each Service in your config file](/setting-up-services/how-to-set-up-services/), grabbing the specified Docker
images and then executing the [Service Commands](/setting-up-services/how-to-set-up-services/leverage-service-commands)
in three phases:

1. `init`
2. `update`
3. `build`

During the `init` phase, you might use commands that set up the basic preview infrastructure. This might include things
like installing required packages or tools, or overriding default configuration files.

During the `update` phase, you might use commands that import data or other assets into a service. This might include
things like importing a database, or syncing image files into a service.

During the `build` phase, you might use commands that build or generate the actual site. This might include things like
compiling Sass files, updating 3rd party libraries, or running database updates that the current code in the preview
depends on.

After the [build snapshot](#the-build-snapshot), Tugboat runs the `start` commands, and then the `online` commands. A
Clone runs the `clone` commands on the new Preview and takes a new snapshot. For what to put in each of these, see
[Service commands to run after Preview build](/setting-up-services/how-to-set-up-services/leverage-service-commands/#service-commands-to-run-after-preview-build)
and [Clone commands](/setting-up-services/how-to-set-up-services/leverage-service-commands/#clone-commands).

In the process of building your Preview, you'll
[specify a default service](/setting-up-services/how-to-set-up-services/define-a-default-service/), and that's the
service where your git repository is cloned. If you want to clone it into other services, see:
[cloning git repositories into your Services](/setting-up-services/how-to-set-up-services/clone-git-repositories-into-your-services/).

By the time the build is complete, Tugboat has configured Services according to your config file, including pulling the
Docker images you want it to use for each Service, and has pulled in your code to execute your Preview.

### Why build phases matter

When you [Rebuild](../../administer-previews/change-or-update-previews/#rebuild-previews) or
[Refresh](../../administer-previews/change-or-update-previews/#refresh-previews) your Preview builds, or
[build new Previews from a Base Preview](../../work-with-base-previews/building-new-previews/), the build process may
bypass some of the build phases. For example, when you Refresh a Preview, the build process pulls in updated code from
your repo, but only executes Service commands from `update` and `build`, bypassing the `init` commands. When you Rebuild
a Preview in [Review mode](../../administer-previews/preview-modes/), the build process keeps the Preview's containers
and only executes Service commands from `build`.

This can get a little complicated, so we've made a handy-dandy chart to help you keep track of where various processes
start in each build phase:

{{< build-phases >}}

Build, Rebuild and Refresh pull the latest code from your repository before they run any commands. The `start` commands
also run every time the Preview's containers start, for example when a suspended Preview starts again. For more about
each group of commands, see [Service commands](/setting-up-services/how-to-set-up-services/leverage-service-commands/).

## The Build Snapshot

After your Tugboat Build completes, Tugboat commits the entire container, taking a snapshot of that container, including
all of its data and Services, at that moment in time.

When you do things like:

- [Clone a Preview](../../administer-previews/build-previews/#duplicate-a-preview)
- [Reset a Preview](../../administer-previews/change-or-update-previews/#reset-previews)

Tugboat uses that build snapshot as the basis for those actions, enabling you to quickly duplicate a Preview build or
reset a Preview build to the state it was in the moment the build completed.

{{% notice note %}} When Tugboat creates the build snapshot, the containers are fully stopped while the snapshot is
taken, and then restarted again once the data is committed. If you try to implement a script that "sleeps" in the
background while the Preview is being built, that process will not be present when the Preview restarts. {{% /notice %}}

## How Base Previews work

When you build a regular Preview, the [configuration file](/setting-up-tugboat/create-a-tugboat-config-file/) typically
instructs Tugboat to pull in databases, image files, or other assets. This process can take a while; the larger the
assets, the longer the build.

When you mark a Preview as a Base Preview, Tugboat uses that Preview's [build snapshot](#the-build-snapshot) as a
starting point for every new Preview build that matches that [Base Preview type](#base-preview-auto-select). None of the
new Previews need to re-download copies of databases, image files, or other assets. Base Previews can dramatically
reduce the amount of time required to generate a working Preview.

Tugboat can do this because its file system uses _copy-on-write_. A new Preview doesn't copy the Base Preview's data. It
shares that data, and Tugboat writes a new copy of a block of data only when the Preview changes it. That's why a
Preview can start from a large Base Preview so quickly.

Copy-on-write also saves disk space, because a new Preview stores only what's different from the Base Preview. Often,
this means a Base Preview might use 2-3GB of space, and a Preview built from it might only use 100-200MB. This is a
great way to keep a Tugboat Project under your
[billing tier's storage limit](/tugboat-billing/tugboat-pricing/#how-does-tugboat-pricing-work), even when you're
building multiple Previews.

{{% notice tip %}} When you set a Base Preview, new Previews that match that Base Preview type - including Previews that
are built automatically from pull requests - use the Base Preview as a starting point, and build only from the `build`
stage. This means that if you're making changes that would be processed during `init` or `update` stages, or changing a
Docker image, you'll need to either
[rebuild the Base Preview](../../work-with-base-previews/change-or-update/#change-a-base-preview), or
[build the Preview from scratch without the Base Preview](/building-a-preview/work-with-base-previews/building-new-previews/#build-a-preview-with-no-base-preview).
{{% /notice %}}

### Base Preview Auto Select

Tugboat automatically selects the appropriate Base Preview for your new Preview Builds. When you're using Base Previews,
and you build a new Preview, Tugboat automatically starts that Preview build from all Base Preview types that match it.
New Preview builds can match against these Base Preview types:

- [Repository Base Preview](#repository-base-preview)
- [Branch Base Preview](#branch-base-preview)

#### Repository Base Preview

When you set a Base Preview as a Repository Base Preview, you're telling Tugboat to build every new Preview within this
repository from this Base Preview.

![Set Repository Base Preview](/_images/specify-repository-base-preview-type.png)

You can still manually build a Preview without a Base Preview; see: manually
[Build a Preview with no Base Preview](/building-a-preview/work-with-base-previews/building-new-previews/#build-a-preview-with-no-base-preview).

You can set multiple Repository Base Previews. When you do that, a new pull request generates a Preview build from every
Repository Base Preview. If you have two Repository Base Previews, and you make a pull request with new code, Tugboat
kicks off two new Preview builds - one from each Repository Base Preview.

You can narrow your view to see only the Repository Base Previews by selecting the Repository view filter.

![Select the Repository view filter to see only Repository Base Previews](/_images/view-repository-base-previews.png)

The default Preview Type for all Base Previews is Repository Base Preview.

{{% notice info %}} When you set a pull request Preview build as a Base Preview, you'll only see the option to make it a
Repository Base Preview. You won't see the option to designate it a Branch Base Preview because it's not a Branch in the
linked git repository. {{% /notice %}}

{{% notice tip %}} If you want to work with multiple integration branches, we recommend you first manually build a
branch-based Preview for each of the integration branches you will be working with. Configuring each to be a
branch-based Preview will then allow your pull-request-based Previews that are branched off from those integration
branches to automatically use the correct base Preview. {{% /notice %}}

![Set Base Preview type - no Branch option](/_images/no-branch-base-preview-option.png)

#### Branch Base Preview

When you set a Base Preview as a Branch Base Preview, you're telling Tugboat to use this Base Preview as the starting
point for every Preview built from a pull request that merges into this Branch.

![Set Branch Base Preview](/_images/specify-branch-base-preview-type.png)

If you have set both a Branch Base Preview and a Repository Base Preview, Tugboat generates builds from both of these
Base Previews, because both Base Preview types would match new Preview builds.

A Branch Base Preview gives you flexibility to have Tugboat automatically select the appropriate starting Base Preview
for different configurations. For example, you could set Branch Base Previews for different versions of a framework; for
example, Drupal 8.7 and Drupal 9.0. When a pull request is merged into one of these branches; i.e. a contributor request
to merge a pull request into the Drupal 8.7 branch, the Tugboat Preview uses the Drupal 8.7 Branch Base Preview as the
starting point for that Preview build.

You can narrow your view to see only the Branch Base Previews by selecting the Branch view filter.

![Select the Branch view filter to see only Branch Base Previews](/_images/view-branch-base-previews.png)

## Preview size: explained

What Tugboat calls "Preview size" is actually the size of the container in which the Preview lives. When a Preview is
done building, Tugboat takes a snapshot of the container at that moment in time, and that's what you're seeing in your
Tugboat Dashboard.

When you [set up Services](/setting-up-services/how-to-set-up-services/) in your Preview, Tugboat pulls those
[Service images](/setting-up-services/how-to-set-up-services/specify-a-service-image) into the Preview container. Each
of these Service images contributes to the total size of the Preview when it is fully built.

For example, say I'm building a Preview that uses Tugboat's Service images for `apache`, `mysql` and `redis`; those
Service images are 154MB, 226MB, and 147MB at the time of this writing. That's over 500MB for these Services; by the
time you add a database file, the container's operating system and other assets, you'll likely be looking at 800MB to
1GB for a Preview that's only pulling in 100KB of code from your linked git repo.

This is why working from a [Base Preview](#how-base-previews-work) is so helpful in reducing Preview size; all of those
assets are contained in the Base Preview. When you build a new Preview from the Base Preview, the new Preview only
contains what's different in the PR, Branch or Tag you're building. In my example above, a new Preview built from the
Base Preview was only 20KB.

### What makes a Preview bigger

A Preview can grow after it's built. Because Tugboat uses [copy-on-write](#how-base-previews-work), it saves each build
as a layer that stores only the data that changed from the layer below it. The more data a build changes, the more space
its layer uses.

- [Refreshing a Base Preview](#refreshing-a-base-preview)
- [Rebuilding or refreshing a Base Preview that has child Previews](#rebuilding-or-refreshing-a-base-preview-that-has-child-previews)
- [Rebuilding in Review mode](#rebuilding-in-review-mode)
- [Changing content in a Preview](#changing-content-in-a-preview)

#### Refreshing a Base Preview

A [Refresh](/building-a-preview/work-with-base-previews/change-or-update/#update-a-base-preview) adds a layer on top of
the Base Preview's last build or Rebuild. The Base Preview then stores both the original data and the data that the
Refresh changed.

Databases usually add the most. When you import a database again, the database server rewrites its files. Even if the
content is the same, the files can be different, so copy-on-write treats them as changed data and stores them again.

Refreshes don't pile up. Each Refresh starts from the last build or Rebuild, and replaces the layer from the Refresh
before it.

To remove the extra layer,
[Rebuild the Base Preview](/building-a-preview/work-with-base-previews/change-or-update/#change-a-base-preview). If the
Base Preview gets too big every time it's refreshed, you can
[rebuild it on a schedule](../optimize-preview-builds/#rebuild-base-previews-on-a-schedule) instead.

#### Rebuilding or refreshing a Base Preview that has child Previews

Existing child Previews keep the data from the Base Preview they were built from:

- After you Rebuild a Base Preview, its child Previews no longer share data with it. Each one shows its full size,
  instead of only its differences from the Base Preview.
- After you Refresh a Base Preview, child Previews that were built from an earlier Refresh can also get bigger.

To make the child Previews smaller again, Rebuild them. Tugboat can do this for you if you turn on
[Rebuild Orphaned Previews Automatically or Rebuild Stale Previews Automatically](/building-a-preview/automate-previews/auto-update/).
Both settings skip child Previews in Review mode.

#### Rebuilding in Review mode

A Rebuild in [Review mode](/building-a-preview/administer-previews/preview-modes/) keeps the Preview's containers, and
adds a new layer on top of the layers from earlier builds. Unlike Refreshes, these layers do pile up, so the Preview can
grow with every Rebuild. This includes automatic rebuilds when new code is pushed to a pull request.

To remove the extra layers, switch the Preview to Development mode and Rebuild it. This discards the content changes
made in the Preview.

#### Changing content in a Preview

Changes made in a Preview after it's built, such as uploaded files or database updates, also use space. Tugboat adds
them to the Preview size when the Preview is suspended.

To remove these changes,
[Reset the Preview](/building-a-preview/administer-previews/change-or-update-previews/#reset-previews).

## Preview status

The dashboard shows a Preview's status with a status message, and an icon next to it. The icon's color and shape also
carry information:

- [Color](#color)
- [Icon](#icon)
- [Status message](#status-message)
- [Service states](#service-states)

### Color

- {{% ui-text %}}Green:{{% /ui-text %}} The Preview is `ready`.
- {{% ui-text %}}Yellow:{{% /ui-text %}} A Preview action is in progress, or the Preview is `unavailable`.
- {{% ui-text %}}Red:{{% /ui-text %}} The Preview has `failed`, or is `cancelled` or `stopped`. The icon is also red
  while a Preview is `cancelling` or `deleting`.
- {{% ui-text %}}No color:{{% /ui-text %}} The Preview is `pending` or `new`. The icon is the same color as the text.

### Icon

- {{% ui-text %}}Dot:{{% /ui-text %}} The Preview is running.
- {{% ui-text %}}Half-moon:{{% /ui-text %}} The Preview is [suspended](#status-message). The status message shows the
  status the Preview had when it was suspended, which is usually `ready`.
- {{% ui-text %}}Padlock:{{% /ui-text %}} The Preview is [locked](../../administer-previews/lock-previews/).

### Status message

- {{% ui-text %}}Pending:{{% /ui-text %}} The Preview is waiting for an available slot in the build queue. If it stays
  `pending`, see [troubleshooting a pending Preview](/troubleshooting/preview-wont-build/#pending).
- {{% ui-text %}}Building:{{% /ui-text %}} A build or
  [Rebuild](../../administer-previews/change-or-update-previews/#rebuild-previews) is in progress. If the build is
  taking significantly longer than your average build time, displayed in the Repository Stats section lower on the
  Project -> Repo page, you may want to start [troubleshooting](/troubleshooting/).
- {{% ui-text %}}Cloning:{{% /ui-text %}} Tugboat is creating the Preview as a
  [clone](../../administer-previews/build-previews/#duplicate-a-preview) of another Preview.
- {{% ui-text %}}Refreshing:{{% /ui-text %}} A
  [Refresh](../../administer-previews/change-or-update-previews/#refresh-previews) is in progress. Tugboat is pulling in
  the latest code from git, and then running any commands in the `update` section, followed by the `build` section of
  the [config file](/setting-up-tugboat/create-a-tugboat-config-file/).
- {{% ui-text %}}Resetting:{{% /ui-text %}} Tugboat is returning the Preview to its
  [build snapshot](#the-build-snapshot) during a
  [Reset](../../administer-previews/change-or-update-previews/#reset-previews).
- {{% ui-text %}}Ready:{{% /ui-text %}} The Preview finished its last action successfully. When you click the
  {{% ui-text %}}Preview{{% /ui-text %}} button, you'll go directly to your site Preview.
- {{% ui-text %}}Suspending:{{% /ui-text %}} Tugboat is stopping the Preview's [Services](/setting-up-services/).
  Tugboat suspends a Preview that has not received a request for a period of time, and you can also select
  {{% ui-text %}}Suspend{{% /ui-text %}} from a Preview's {{% ui-text %}}Actions{{% /ui-text %}} menu. Once the Preview
  is suspended, the dashboard shows the status it had before, with a [half-moon icon](#icon). Any incoming HTTP request
  to the Preview starts it again: you'll see a splash page while the Preview starts, and then you'll be taken to your
  Preview.
- {{% ui-text %}}Resuming:{{% /ui-text %}} A suspended Preview is starting its [Services](/setting-up-services/) again.
- {{% ui-text %}}Stopping{{% /ui-text %}}, {{% ui-text %}}Stopped{{% /ui-text %}}, and
  {{% ui-text %}}Starting:{{% /ui-text %}} The dashboard does not offer Stop or Start. These statuses appear when you
  stop or start a Preview's [Services](/setting-up-services/) with the
  [Tugboat command-line interface (CLI)](/tugboat-cli/use-the-cli/), using `tugboat stop [preview_id]` and
  `tugboat start [preview_id]`.
- {{% ui-text %}}Failed:{{% /ui-text %}} When something goes wrong during the last action that was taken on the Preview,
  you'll see a `failed` status in red. Details should be available in the Preview's activity logs. Sometimes a failed
  Preview can be recovered by [resetting](../../administer-previews/change-or-update-previews/#reset-previews) it. For
  more help with a `failed` Preview, take a look at our [troubleshooting](/troubleshooting/) docs, or go to our
  [Help and Support](/support/) page to join our Slack support channel or email us.
- {{% ui-text %}}Unavailable:{{% /ui-text %}} When something goes wrong trying to load the Preview, you may see an
  `unavailable` status. This usually indicates an internal Tugboat error.
  [Resetting](../../administer-previews/change-or-update-previews/#reset-previews) a Preview often fixes this.
- {{% ui-text %}}Cancelling{{% /ui-text %}} and {{% ui-text %}}Cancelled:{{% /ui-text %}} When you cancel a build or
  Refresh that is in progress, you'll see a `cancelling` status, and then a `cancelled` status in red.
- {{% ui-text %}}Deleting:{{% /ui-text %}} Tugboat is deleting the Preview.

### Service states

A Service could be in any of the above states, as well as:

- {{% ui-text %}}Committing{{% /ui-text %}} - Tugboat is taking a snapshot of the current state of the Service.
- {{% ui-text %}}Waiting{{% /ui-text %}} - Tugboat is performing some operation on the Service's repo, and the Service
  is waiting for its turn.
