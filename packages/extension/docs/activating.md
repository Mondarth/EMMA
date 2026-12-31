# Activating EMMA on a server

Installing the extension gives it no access to any site. You allow it to add EMMA, server by server:

1. Open your Foundry setup screen and log in as the administrator.
2. Choose the extension's button in the browser's toolbar. It shows the server's address.
3. Choose one of:
   - **Activate on this server**: the browser asks whether to let the extension read and change the server's pages.
     Allow it, and EMMA is enabled on this server's setup screen and will insert EMMA each time you open this server's setup screen.
   - **Open EMMA just this once**: EMMA will be enabled on this setup screen now, without any lasting permission. Nothing is
     remembered, and you will need to enable EMMA when you access the setup screen (in a new session).

:::{attention}
Firefox cannot limit a permission to one port of a server. On Firefox, allowing `http://localhost:30000` allows every
port of `localhost`; EMMA still opens by itself only on the server you activated.
:::

## Choosing how EMMA opens

Once a server is activated, the extension's button offers:

- **Open EMMA by itself on this server's setup screen**: clear it to have EMMA open only when you choose **Open EMMA
  now**.
- **Forget this server**: forgets the server, and gives up the permission to read and change its pages.

**Manage servers** lists every server EMMA is active on, with the same choices.

(connect)=
## Signing in to EMMA's catalogue

On the setup screen, EMMA finds updates and the packages to install in EMMA's package catalogue. The extension
signs in to the catalogue with your catalogue account subscription. The rest of EMMA on the setup
screen (the installation tree, the world records, notes, and the guard on Foundry's buttons) works without signing in.

1. Open the extension's options: **Manage servers** in its popup, or the extension's details in the browser.
2. Under **EMMA's catalogue**, choose **Sign in to EMMA's catalogue**. The catalogue's page opens in a new tab, and the
   options page shows a code.
3. On the catalogue's page, sign in if you are not already, check that it shows the same code, and choose **Approve**.

The options page then says whom it is signed in as, by the nickname you set on your catalogue profile, if any, then the name
the accounts gave you (**Signed in as Ulenar (amber-fox-oak-01).**), and the date your subscription expires. If EMMA's footer on the setup
screen asks you to sign in, its **Sign in to EMMA's catalogue** button opens the options page. If your subscription
has ended, the footer says when, with a link to renew it.

:::{warning} No auto renewal!

I hate auto-renewing subscriptions, so the catalogue subscriptions work by 'buying time'. Once your time runs out your
subscription ends and you will have to buy more time to reactivate it.

```{tip} Free trial

New users are offered a free trial subscription, to you can try the EMMA extension free of risk.
```

You can buy more time at any time, it is added on to the end of your current subscription. Simple.
:::

The extension keeps its sign-in in your browser, where Foundry's pages cannot read it, and only the extension's own
background script uses it. **Sign out** on the options page makes the browser forget it; to end it on the catalogue
too, sign it out from your catalogue profile's **Signed-in devices**, where it shows as *EMMA's browser extension*.
A sign-in lasts 30 days, renewed while it is used.

## On the setup screen

With EMMA active, the setup screen changes in two ways.

**EMMA's button** joins the menu at the top of the screen, beside Foundry's own. It opens EMMA's window, whose title
gives EMMA's version, such as **EMMA - installation (0.16.0)**: this is useful when you are requesting help.

**While the window opens**, each time it does, a large spinner and **Analyzing** sit in its middle, until EMMA has read
the installation and looked for updates.

**Foundry's own installs, updates, uninstalls and locks are disabled**: the **Install** button, **Update All**, and the
update button on each package are greyed out, and say that EMMA manages packages on this screen if chosen. So do
**Uninstall**, **Lock** and **Unlock** in the package menu of a game system or module, before Foundry asks anything.

Locking the default actions simply reminds you to use EMMA. To let Foundry install and update packages again, select
the root of EMMA's tree and check **Let Foundry install and update packages here** (toward the bottom of the details panel). The browser remembers the choice
for that server.

**While EMMA works on something you did**, the item you did it to is covered by a spinner and a word for what EMMA is
doing, until it is done: a tree row while EMMA plans the version you chose there (**Planning**), a row of the plan
while EMMA plans without it, a package in an **Install** section while EMMA looks it up and plans it, the manifest URL
while EMMA reads it (**Reading**), and the buttons that lock (**Locking**), ignore (**Ignoring**), uninstall, plan the
best versions, resume a saved plan (**Resuming**), **Check live** (**Checking**) and **Refresh** (**Refreshing**). A
button is disabled meanwhile, so that what it does is not asked for twice. A version list opens at once, with a spinner
while EMMA checks which versions work with what is chosen, which can take a second or two for a package with many.
