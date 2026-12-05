---
title: "Set an Access Token"
date: 2019-09-19T10:41:45-04:00
weight: 2
---

The first time you attempt to access a Tugboat resource in the Command Line Interface (CLI), you'll be asked for an
Access Token. You can sign in with your browser and have the CLI
[automatically save an Access Token](#create-an-access-token-automatically) for you, or you can
[manually create an Access Token](#create-an-access-token-manually) in the dashboard and paste it into the terminal.

- [Create an Access Token automatically](#create-an-access-token-automatically)
- [Create an access token manually](#create-an-access-token-manually)
- [Access Token roles](#access-token-roles)

## Create an Access Token automatically

{{% permission %}}None needed{{% /permission %}}

An Access Token belongs to your Tugboat account, not to a Project.

You can create an access token automatically by signing in with the Tugboat CLI, then completing the process in the
browser.

1. Run the following command:

   ```sh
   tugboat login
   ```

2. Press **Enter** to access Tugboat's default dashboard or enter your custom Tugboat Dashboard URL.
3. The CLI opens the Tugboat dashboard in your browser and outputs a code in your terminal. Enter the code output from
   the terminal into the form on the "Device login" page (_/device_) which should automatically open in your browser,
   then click {{% ui-text %}}Continue{{% /ui-text %}}.
4. The CLI saves a new Access Token with the dashboard URL in the `.tugboat.yml` file in your home directory. The token
   appears on the dashboard's Access Tokens page (_/access-tokens_) with the type {{% ui-text %}}CLI
   login{{% /ui-text %}}.

### Options for `tugboat login`

Note: The dashboard address must use HTTPS.

The `tugboat login` command accepts these options:

- `--dashboard=<url>` sets the dashboard address. By default, the CLI uses `https://dashboard.tugboatqa.com`. For
  on-premise Tugboat installations, enter the full https URL of your dashboard, set `TUGBOAT_DASHBOARD`, or set the
  `dashboard` key in the `.tugboat.yml` file in your HOME directory.
- `--no-browser` prints the address instead of opening a browser. Use this when you connect over SSH.

For example, to sign in to an on-premise install, replace `dashboard.example.com` with your custom dashboard URL:

```sh
tugboat login --dashboard=https://dashboard.example.com
```

## Create an access token manually

You can manually create an access token through the dashboard UI, save it to a trusted password manager, then paste it
into the CLI when you request a resource.

1. From the Dashboard menu, go to _User Name_ -> [Access Tokens](https://dashboard.tugboatqa.com/access-tokens)
   (_/access-tokens_).
2. Click the {{% ui-text %}}Generate New Token link{{% /ui-text %}}.
3. Provide a description for the access token; for example, "Command Line Tool".
4. Choose a {{% ui-text %}}Role{{% /ui-text %}} for the Access Token. The default is {{% ui-text %}}Full
   access{{% /ui-text %}}. See [Access Token roles](#access-token-roles).
5. Select the {{% ui-text %}}Generate{{% /ui-text %}} button.
6. Make sure you save your Access Token somewhere safe, such as [1Password](https://1password.com/) or other password
   manager.

   {{% notice tip %}} 1Password users can install
   [a shell plugin for the 1Password CLI](https://developer.1password.com/docs/cli/shell-plugins/tugboat) so that your
   Tugboat token will be encrypted, stored securely, and accessible from any machine. Thank you to Mark Dorison of
   [Chromatic](https://chromatichq.com) for contributing this plugin. {{% /notice %}}

7. When you run the CLI, and attempt to access a resource, you'll be asked for an Access Token; paste it in and hit `Y`
   to remember it.

Now you're all set to use the Tugboat Command Line Interface!

## Access Token roles

Each Access Token has a role. You choose the role when you generate the Access Token, and you can't change it later. The
Access Tokens page shows the role of each token in the {{% ui-text %}}Role{{% /ui-text %}} column.

- {{% ui-text %}}Full access{{% /ui-text %}}: The token can do everything you can do. Access Tokens that you created
  before roles were available have full access.
- {{% ui-text %}}Sandbox agent{{% /ui-text %}}: The token can only work with Sandbox Previews that you own.

When a token's role doesn't permit an operation that you could perform, the API returns error `1163`,
`Access token role does not permit this operation`. For more information, see
[Tugboat Error Codes](/reference/tugboat-error-codes/).

{{% permission %}}None needed{{% /permission %}}

To set the role when you create an Access Token with the CLI, pass `role=full` or `role=sandbox`:

```sh
tugboat create key "My agent" role=sandbox
```
