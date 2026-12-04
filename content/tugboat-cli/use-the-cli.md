---
title: "Use the CLI"
date: 2019-09-19T10:41:55-04:00
lastmod: 2026-12-03T00:00:00-05:00
weight: 3
---

Use the Tugboat command-line interface (CLI) to work with your Tugboat Projects, Repositories, and Previews from your
terminal. This page covers common tasks. For every command and its options, see
[Tugboat CLI Commands](/reference/tugboat-cli-commands/).

Before you start, [install the CLI](../install-the-cli/) and [set an Access Token](../set-an-access-token/).

In the examples, replace each placeholder in brackets, such as `[preview_id]`, with your own value.

Each task lists the user permission levels that can do it. See [User Permission Levels](/manage-users/user-admin/).

- [Get help](#get-help)
- [Link a git checkout to Tugboat](#link-a-git-checkout-to-tugboat)
- [Find IDs and view info](#find-ids-and-view-info)
- [Build and update Previews](#build-and-update-previews)
- [Run commands in a Service](#run-commands-in-a-service)
- [Validate a config file](#validate-a-config-file)
- [View a Lighthouse report](#view-a-lighthouse-report)

## Get help

To list every command and the global options, run `tugboat` with no command:

```sh
tugboat
```

To view the help for a command, pass the `-h` or `--help` option, or use `tugboat help`:

```sh
tugboat shell --help
tugboat help shell
```

Most commands can return JSON instead of a table. Pass the `-j` or `--json` option:

```sh
tugboat ls previews --json
```

## Link a git checkout to Tugboat

Link a git checkout to a Tugboat Repository, and optionally to a Preview or Base Preview. After you link it, commands
that you run in that checkout use the linked IDs, so you can leave the ID out. For example, `tugboat log` shows the log
of the linked Preview.

The links are stored in the checkout's `.git/config` file, as `tugboat.repo`, `tugboat.base`, and `tugboat.preview`.
They are never committed, so each person who works on the project can link their own checkout.

### Link a checkout to a Repository

**User permission level:** Owner, Admin, User, Read-only

Run `tugboat link` from inside the checkout:

```sh
tugboat link
```

If the checkout is not linked yet, the CLI looks up which Tugboat Repository matches the checkout's git remotes and
links it. If more than one Repository matches, the CLI asks you to choose one.

To link a specific Repository, pass its ID:

```sh
tugboat link [repo_id]
```

To choose a Repository from a list of your Projects and Repositories, use `--browse`:

```sh
tugboat link --browse
```

### Link a checkout to a Preview or Base Preview

**User permission level:** Owner, Admin, User, Read-only

To link a Preview, so that commands like `tugboat log`, `tugboat rebuild`, and `tugboat shell` use it:

```sh
tugboat link preview=[preview_id]
```

When you create a Preview from a linked checkout with `tugboat create preview`, the CLI links the new Preview for you.

To link a Base Preview, so that `tugboat create preview` builds new Previews from it:

```sh
tugboat link base=[preview_id]
```

### See or remove links

**User permission level:** None needed. These commands change only your git checkout.

To see the current links, run `tugboat link` in a checkout that is already linked:

```sh
tugboat link
```

To remove all of the links from a checkout:

```sh
tugboat unlink
```

To remove only one link, name it: `repo`, `base`, or `preview`.

```sh
tugboat unlink preview
```

## Find IDs and view info

Most commands need the ID of a Project, Repository, Preview, or Service. For other ways to find an ID, see
[Find Tugboat IDs](/faq/find-tugboat-ids/).

### List Repositories

**User permission level:** Owner, Admin, User, Read-only

```sh
tugboat ls repos
```

### List Previews

**User permission level:** Owner, Admin, User, Read-only

```sh
tugboat ls previews
```

To list only the Previews in one Repository:

```sh
tugboat ls previews repo=[repo_id]
```

### View the Services of a Preview

**User permission level:** Owner, Admin, User, Read-only

```sh
tugboat ls services preview=[preview_id]
```

### Look up any ID

**User permission level:** Owner, Admin, User, Read-only

To find out what an ID belongs to, and see its details:

```sh
tugboat find [id]
```

### List pull requests, branches, or tags

**User permission level:** Owner, Admin, User

To list the pull requests, branches, or tags in the git repository connected to a Tugboat Repository:

```sh
tugboat ls pulls [repo_id]
tugboat ls branches [repo_id]
tugboat ls tags [repo_id]
```

In a linked checkout, you can leave out the Repository ID.

### View Preview logs

**User permission level:** Owner, Admin, User, Read-only

```sh
tugboat log [preview_id]
```

To keep watching the log for new entries, add `-a` or `--attach`:

```sh
tugboat log [preview_id] --attach
```

### View Service logs

**User permission level:** Owner, Admin, User, Read-only

```sh
tugboat log [service_id]
```

### View the output of a Service

**User permission level:** Owner, Admin, User, Read-only

To view everything a Service's container has written to standard output and standard error, such as messages from its
web server:

```sh
tugboat output [service_id]
```

If you pass a Preview ID instead, the CLI shows the output of the Preview's
[default Service](/setting-up-services/how-to-set-up-services/define-a-default-service/). In the dashboard, this is the
Service Output. See
[Click into Services to view build and output logs](/building-a-preview/preview-deep-dive/inside-a-preview/#click-into-services-to-view-build-and-output-logs).

## Build and update Previews

### Build a new Preview

**User permission level:** Owner, Admin, User

To build a new Preview of the `main` branch:

```sh
tugboat create preview main repo=[repo_id]
```

The CLI shows the build log and finishes when the Preview is ready. In a linked checkout, you can leave out `repo=`. For
more options, such as building from a pull request or setting an expiration date, see
[`tugboat create`](/reference/tugboat-cli-commands/#tugboat-create).

### Rebuild, refresh, or reset a Preview

**User permission level:** Owner, Admin, User

For when to use each one, see
[Change or Update Previews](/building-a-preview/administer-previews/change-or-update-previews/).

```sh
tugboat rebuild [preview_id]
tugboat refresh [preview_id]
tugboat reset [preview_id]
```

A Preview in [Review mode](/building-a-preview/administer-previews/preview-modes/) can only be refreshed or reset with
`force=true`, because both discard the content changes made in the Preview. You can't refresh a Preview that was built
from a Base Preview. Rebuild it instead.

### Clone a Preview

**User permission level:** Owner, Admin, User

```sh
tugboat clone [preview_id]
```

### Cancel a Preview build

**User permission level:** Owner, Admin, User

To cancel a Preview that is building, refreshing, or cloning:

```sh
tugboat cancel [preview_id]
```

Tugboat deletes the Preview's containers and marks the Preview as cancelled. For what each status means, see
[Preview status](/building-a-preview/preview-deep-dive/how-previews-work/#preview-status).

### Start, stop, or suspend a Preview

**User permission level:** Owner, Admin, User

```sh
tugboat start [preview_id]
tugboat stop [preview_id]
tugboat suspend [preview_id]
```

`tugboat start` starts a Preview that is stopped or suspended. The dashboard doesn't offer Stop or Start, so use the
CLI. See [Preview status](/building-a-preview/preview-deep-dive/how-previews-work/#preview-status).

### Delete a Preview

**User permission level:** Owner, Admin, User

```sh
tugboat delete [preview_id]
```

## Run commands in a Service

Use `tugboat shell` to open a shell in a Service, or to run a single command in it.

### Open a shell in a Service

**User permission level:** Owner, Admin, User

To open a shell in the [default Service](/setting-up-services/how-to-set-up-services/define-a-default-service/) of a
Preview:

```sh
tugboat shell [preview_id]
```

To open a shell in a different Service, first find the Service's ID, then pass that ID:

```sh
tugboat ls services preview=[preview_id]
tugboat shell [service_id]
```

### Run a single command

**User permission level:** Owner, Admin, User

To run one command and then exit, pass `command=`:

```sh
tugboat shell [service_id] command="ls -la"
```

The CLI splits a string command on spaces, so you can't pass an argument that contains a space. To keep an argument
together, pass the command as a JSON array:

```sh
tugboat shell [service_id] command='["touch", "my file.txt"]'
```

To use pipes, redirects, or shell quoting, add `shell=true`. Tugboat runs the command with `bash -c`, or with `sh -c` if
the Service doesn't have Bash.

```sh
tugboat shell [service_id] shell=true command='cat /etc/os-release | grep VERSION'
```

### Use `tugboat shell` in scripts

**User permission level:** Owner, Admin, User

`tugboat shell` exits with the exit code of the command it ran, so a CI job or script can check whether the command
succeeded. If Tugboat can't run the command, or the connection closes before the command finishes, the CLI exits with
code `125`.

When stdin isn't a terminal, as in most scripts, the CLI runs the command without a terminal. To make sure, set
`tty=false`. Without a terminal, the command's standard output and standard error stay separate, so you can capture or
redirect each one.

```sh
tugboat shell [service_id] tty=false shell=true command='echo out; echo err >&2' > out.log 2> err.log
```

When a command runs without a terminal, Tugboat sends up to about 1 MB of output. If the command writes more than that,
part of the output is left out.

## Validate a config file

**User permission level:**

- A local file: none needed.
- A Repository and git ref: Owner, Admin, User

To check a [Tugboat config file](/setting-up-tugboat/create-a-tugboat-config-file/) on your computer before you push it:

```sh
tugboat validate .tugboat/config.yml
```

To check the config file at a branch, tag, or commit in a Tugboat Repository, pass the Repository ID and the git ref:

```sh
tugboat validate [repo_id] main
```

If the config file is valid, the CLI shows it as JSON, the way Tugboat reads it. If it isn't valid, the CLI shows the
error and exits with code `1`, so you can use `tugboat validate` in a CI job.

For every config file option, see [Tugboat Configuration](/reference/tugboat-configuration/). For help finding a
problem, see [Debugging Configuration files](/troubleshooting/debug-config-file/).

## View a Lighthouse report

**User permission level:** Owner, Admin, User, Read-only

To view a Lighthouse report and its scores, pass the report's ID to `tugboat ls`:

```sh
tugboat ls [lighthouse_id] --verbose
```

To see a report's thresholds, and to create, update, and approve reports, see
[Use Lighthouse Thresholds](/lighthouse/use-lighthouse-thresholds/#set-thresholds-with-the-cli).
