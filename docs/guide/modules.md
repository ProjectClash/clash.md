---
title: Modules and HTTPS decryption
description: Use Clash modules on iPhone, iPad, and Mac to add rules, rewrites, scripts, and panels, import modules in common formats as they are, and install and trust the certificate for HTTPS decryption.
keywords:
  - Clash modules
  - Clash HTTPS decryption
  - Clash MITM
  - Clash scripts
  - Clash certificate
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: How to add modules and turn on HTTPS decryption in Clash
  description: Open Modules, paste a module link, then install and trust the certificate for modules that need decryption.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Open Modules
      text: In Profile Center, choose Modules.
    - "@type": HowToStep
      position: 2
      name: Add a module
      text: Paste a module link or the module itself in Add Module, then tap Add.
    - "@type": HowToStep
      position: 3
      name: Install and trust the certificate
      text: When a module needs HTTPS decryption, tap Install Certificate, then install and trust Clash Module Certificate in Settings.
---

# Modules and HTTPS decryption

A module bundles rules, rewrites, scripts, panels, and settings into one package
you can switch on, switch off, or update in one go. Clash imports modules from
other popular proxy apps without changes, and all your configurations share one
set of modules.

| Platform | Modules and HTTPS decryption |
| --- | --- |
| iPhone and iPad | Supported from 1.0.13 |
| Mac | Supported from 1.0.15 |
| Apple TV | Unsupported; modules turned on elsewhere do not apply on Apple TV |

<nav class="everyday-task-grid" aria-label="Module topics">
  <a href="#add-a-module"><strong>Add a module</strong><span>From a link, by hand, or from a web page</span></a>
  <a href="#what-takes-effect"><strong>What takes effect</strong><span>What runs and what's skipped</span></a>
  <a href="#manage-modules"><strong>Manage modules</strong><span>Switches, order, and updates</span></a>
  <a href="#module-details"><strong>Module details</strong><span>Panels, settings, and sections</span></a>
  <a href="#scripts"><strong>Scripts</strong><span>Triggers and notifications</span></a>
  <a href="#https-decryption"><strong>HTTPS decryption</strong><span>Install and trust the certificate</span></a>
  <a href="#write-a-module"><strong>Write a module</strong><span>Format, examples, and debugging</span></a>
  <a href="#before-you-start"><strong>Before you start</strong><span>Add only trusted sources</span></a>
</nav>

## Open Modules

- iPhone: tap the current Profile name at the top left of Home, then open
  **Profile Center**, then tap **Modules** below your Profiles.
- iPad: open **Profiles** from the sidebar, then tap **Modules** below your
  Profiles.
- Mac: open **Profiles** from the sidebar, then click the row under **Modules**
  below your Profiles.

The **Modules** row shows its state: **Certificate Needed**, **N Modules On**,
or off.

## Add a module

- **⊕ Add Module** at the top right: choose **Link** to paste a module link, or
  **Manual** to write the module yourself. **Name** is optional; tap **Add**.
- **The Add Module card** at the bottom: tap the paste button to the right of
  **Module Link** to add whatever module link or module text is on your
  clipboard right away, or type a link into **Module Link** and press **done**
  on the keyboard (Return on Mac). **New Module** opens the manual page with a
  template that starts with `#!name=`.
- **Install links on the web**: `clash://install-module?url=<encoded module
  link>`. Opening one only fills in **Add Module**; nothing is installed until
  you tap **Add**.

New modules are switched on and take effect right away. Clash works out the
format from the file's contents first, then the link's file extension. Content
without any `[section]` is refused with "This isn't a module, so it wasn't
added." See
[compatibility](/guide/compatibility#modules) for how each format is recognized.

## What takes effect

| Content | How Clash handles it |
| --- | --- |
| Rules | Checked before your configuration's own rules. If a rule names a policy group your current configuration doesn't have, Clash falls back to the configuration's final catch-all target or its first `select` group |
| URL, header, and body rewrites; local mappings | Take effect. HTTPS requests need HTTPS decryption to be ready |
| Scripts | Run by trigger; see [Scripts](#scripts) |
| Hostnames to decrypt | Added to the list of sites HTTPS decryption covers; see [Which sites are decrypted](#which-sites-are-decrypted) |
| Panels | Appear under **Panels** in module details |
| Module parameters | Appear under **Settings** in module details, where you can change them |
| General settings | Partly: for example addresses that skip the proxy, DNS servers, and IPv6. Where they conflict with Clash's own settings, Clash wins |

Anything that does not take effect is listed under **Skipped** in module
details, each line with its reason. Common reasons:

- modules can't add proxy nodes or swap the certificate;
- Clash doesn't run DNS scripts or rule scripts;
- the line points to a file on the module author's own device;
- Clash doesn't support that syntax.

Not everything under **Skipped** is broken. A line marked "This line is in
another app's format, and it works here as written." works as is. A line marked
"Some options in this line have no effect, so they were skipped." still does its
main job; only those options are ignored.

## Manage modules

- Each module has its own switch; tap ⓘ for details.
- iPhone and iPad: touch and hold a module to **Update**, **Copy Link** (these
  two only for modules added from a link), or **Delete**, or swipe left to
  delete. With two or more modules, ⇅ **Reorder Modules** appears at the top
  right; drag to change the order there. **Update All** at the bottom updates
  every module.
- Mac: Control-click a module to **Update**, **Copy Link** (again only for
  modules added from a link), **Move Up**, **Move Down**, or **Delete**; use ＋
  in the toolbar to add a module and ⟳ to update all.

Modules apply to every configuration; switching configurations leaves each
module on or off as it was. A module rule that names a policy group uses the
group with that name in whichever configuration is running. If the current
configuration can't use modules, Clash tells you and runs the configuration as
usual.

If a module or override script changes a setting, the configuration page says
so under that setting, for example: "Module “X” sets “Y”, which runs over this."

## Module details

Tap a module's ⓘ. From top to bottom:

- **Name and switch**: rename the module (then tap **Save**), turn it on or off
  with **Enable**, and see its author, source, and last update.
- **Information**: version date and homepage.
- **Panels**: shown when the module has panels, with results from its scripts;
  tap ↻ to refresh.
- **Settings**: the module's parameters as switches, menus, or fields, applied
  as soon as you change them. Until you change one, a field shows the default
  in gray. Once you change it, "Default · …" with the original value appears
  under it, and **Reset** returns to the module's own value.
- **Content sections**: Sites, Rules, Rewrites, General, Scripts, Other Scripts,
  and Skipped.
- **Delete Module**. A module you created yourself can be changed with **Edit**.

## Scripts

Module scripts run unchanged. Clash doesn't limit how large they are or how many you have; on iPhone and iPad, available memory decides whether a script can run. Scripts and resources
linked by an http(s) URL work too.

Each script shows its trigger:

| Trigger | When it runs |
| --- | --- |
| Request or response | Inside the tunnel on matching traffic; HTTPS traffic needs HTTPS decryption to be ready |
| Schedule | On schedule while Clash is open and connected |
| Network change | When the network changes while Clash is open and connected |
| Panel | When its panel refreshes |
| Node | Touch and hold a node on the Proxies page, then choose the script; iPhone and iPad only |

Scheduled scripts are listed under **Scripts** in module details (**Other
Scripts** when the module also has request or response scripts); there is no
separate scheduled-task screen. To run one right away while Clash is connected:
on iPhone and iPad, swipe left on its row or touch and hold it; on Mac, click
**Run Now** under it. Tap a script row (**Show Script…** on Mac) to read the
script.

Script notifications are system notifications. Tapping one copies its text and,
when it carries a link, opens the link. Clash asks for notification permission
only when you first add or turn on a module that sends notifications.

## HTTPS decryption

Modules that rewrite or inspect HTTPS content need HTTPS decryption. A site is
decrypted only when all three of these are true:

1. a module that names the site is on;
2. the **HTTPS Decryption** switch at the top of Modules is on;
3. **Certificate** shows **Ready**.

**HTTPS Decryption** starts out off. Once you've started installing the
certificate (or turned the switch on), Clash turns it on automatically as soon
as the certificate is trusted. If you turn it off yourself, Clash leaves it
off. The certificate's status goes from **Not Created** to **Not Installed**,
**Not Trusted**, and finally **Ready**.

### Install the certificate on iPhone and iPad

If a module you've turned on needs decryption and the certificate isn't ready,
the Modules page shows **Install Certificate**:

1. Tap **Install Certificate** and allow the download, then install **Clash
   Module Certificate** in Settings > General > VPN & Device Management.
2. In Settings > General > About > Certificate Trust Settings, turn on **Clash
   Module Certificate**.

### Install the certificate on Mac

On Modules, click **Certificate** › **Install Certificate** and enter your Mac
password when asked. Clash adds the certificate to the login keychain and sets
it to Always Trust. If that does not work, follow the on-screen steps to set it
to Always Trust in Keychain Access. Dismissing the password prompt is not a
failure; click again to retry.

### Which sites are decrypted

The list of sites to decrypt comes from the hostnames in all the modules you've
turned on, combined in module order. You can view it (but not edit it) under
**Sites** in module details. You can't add or exclude a single hostname in the
app; to change the list:

- turn the module off;
- turn **HTTPS Decryption** off;
- create a module that adds hostnames to the existing list:

```ini
#!name=Extra decryption scope
[MITM]
hostname = %APPEND% example.com
```

### Before the certificate is ready

Anything in a module that needs decryption is put on hold, and its section is
marked **Needs HTTPS Decryption** or **Certificate Needed**, with a count such
as "N entries · in use once HTTPS Decryption is ready". The rest of the module
works as usual, including ordinary rules, general settings, and scheduled,
network-change, and panel scripts.

## Write a module

A module is a plain-text file: `#!` lines at the top give its name, description,
and settings, and `[sections]` below hold rules, rewrites, and scripts. Host it
at any http(s) address and paste the link into **Add Module**. If it's just for
your own devices, you can also choose **Manual** and paste in the whole text.

### The smallest module

This module has a single rule and needs no HTTPS decryption. In **Add Module**,
choose **Manual**, paste it, and tap **Add**:

```ini
#!name=My first module
#!desc=Sends example.com and its subdomains direct.

[Rule]
DOMAIN-SUFFIX,example.com,DIRECT
```

Open its details: if the line appears under **Rules** and not under
**Skipped**, it is written correctly. Then visit example.com, and Activity ›
Connections shows it matching this rule. A line starting with `#` that is not
followed by `!` is a comment.

### The top lines

| Line | What it does |
| --- | --- |
| `#!name=Name` | The module's name |
| `#!desc=Description` | A description shown in module details |
| `#!arguments=name:default,name:default` | Settings, shown under **Settings** in module details, each as a text field |
| `#!arguments-desc=Description` | A note shown under **Settings** |

Wherever the body says <code v-pre>{{{name}}}</code>, Clash puts in the value
from **Settings**, or the default if you have not changed it. The name must be
declared in `#!arguments`; a line that uses an undeclared name goes to
**Skipped** (except in a script's `argument=`, which is handed to the script as
written).

### What each section holds

| Section | Each line | Needs HTTPS decryption |
| --- | --- | --- |
| `[Rule]` | A rule, written as in a configuration's `rules`. The policy is `DIRECT`, `REJECT`, or a policy group name in the current configuration | No, except `URL-REGEX` and `USER-AGENT` rules on HTTPS sites |
| `[URL Rewrite]` | `regex new-address 302` (or `307`) redirects the request; `regex - reject` rejects it | For HTTPS sites |
| `[Header Rewrite]` | `http-request regex header-add name value` adds a request header; there are also `header-del`, `header-replace`, and `header-replace-regex`. Start with `http-response` to change response headers | For HTTPS sites |
| `[Body Rewrite]` | `http-response regex find-regex replacement`, with more pairs on the same line if you like; start with `http-request` for request bodies. `http-response-jq regex 'jq expression'` changes JSON with jq | For HTTPS sites |
| `[Map Local]` | `regex data-type=text data="content"` answers with this content without sending the request; you can add `status-code=200` and `header="Content-Type:application/json"` | For HTTPS sites |
| `[Script]` | Scripts; see below | Only request and response scripts, on HTTPS sites |
| `[MITM]` | `hostname = %APPEND% site, site`: the sites to decrypt. `*` is a wildcard, and a leading `-` excludes a site | — |
| `[Panel]` | `name = title=Title, content=Text, script-name=Script, update-interval=seconds` | No |
| `[Host]` | `domain = IP address`: resolves the domain to that address | No |
| `[General]` | Some general settings; see [What takes effect](#what-takes-effect) | No |

Write `%APPEND%` in `[MITM]`'s `hostname`: without it, the line replaces the
sites written by modules ahead of it instead of adding to them.

### Write a script

Each line in `[Script]` is one script:

```ini
name = type=kind, option=value, option=value
```

| `type=` | When it runs | Also write |
| --- | --- | --- |
| `http-request` | Before a matching request is sent | `pattern=`: a regex for the URL |
| `http-response` | After the response to a matching request arrives | `pattern=` |
| `cron` | On a schedule | `cronexp="minute hour day month weekday"` |
| `event` | After the network changes | `event-name=network-changed` |
| `generic` | When its panel refreshes | Point a `[Panel]` line's `script-name=` at it |

Every script needs `script-path=`, the script's http(s) address. A script cannot
be written inside the module or given as a relative path. Other common options:

- `requires-body=true`: write it when the script reads or changes the body.
  Without it the script gets no body, and a body given to `$done` is ignored.
- `timeout=seconds`: how long one run may take before it times out.
- `argument=text`: text handed to the script, which reads it as `$argument`;
  you can write <code v-pre>{{{name}}}</code> to hand over a value from
  **Settings**.

Inside a script you can use:

| API | What it is for |
| --- | --- |
| `$request` | The request: `url`, `method`, `headers`, and `body` with `requires-body=true` |
| `$response` | The response, in `http-response` scripts only: `status`, `headers`, `body` |
| `$done(…)` | Ends this run; call it once in every run |
| `$argument` | The text written in `argument=` |
| `$persistentStore.read(key)`, `$persistentStore.write(value, key)` | Stores a piece of text that is still there next run |
| `$notification.post(title, subtitle, body)` | Posts a system notification |
| `$httpClient.get(address or options, callback)`, `$httpClient.post(…)` | Sends a network request; the callback gets `(error, response, body)` |
| `console.log(…)` | Writes a log line; see [Debugging](#debugging) |
| `setTimeout(…)` | Runs code later |

What to give `$done`:

- **Request scripts**: `$done({})` sends the request as it is;
  `$done({ url, headers, body })` changes the address, headers, or body;
  `$done({ response: { status, headers, body } })` answers with this response
  without sending the request.
- **Response scripts**: `$done({})` returns the response as it is;
  `$done({ status, headers, body })` changes the status, headers, or body.
- **Scheduled scripts**: `$done()`. **Panel scripts**: `$done({ title, content })`,
  which the panel shows.

A script that never calls `$done` waits until it times out. Every module's
scripts share `$persistentStore`, so give your keys a prefix of your own to keep
them apart from other modules'.

### Debugging

1. **Check module details first.** Lines with mistakes or unsupported syntax
   go to **Skipped**, each with its reason. A script that could not be
   downloaded says why too, for example "This script couldn't be downloaded:
   the server couldn't be reached."
2. **Turn on log recording.** In Activity, switch to **Logs**, open **Log
   Settings** from ⋯ at the top right, and turn on **Record Logs** (off by
   default). From then
   on, what `console.log` writes is recorded, marked `[script]` with the
   script's name; a run that fails is marked `[Script Aborted]`, and one that
   times out `[Script Timeout]`. **Logs** shows only the latest lines; export the
   log to see earlier ones.
3. **When a panel does not update**, it says why: "Connect to refresh", "It
   didn't refresh; try again", or "Not Available Yet" while its script has not
   been downloaded.
4. **After changing a module or a script**, touch and hold the module on
   Modules (Control-click on Mac) and choose **Update**; Clash downloads it
   again. A module you created by hand has no **Update**; change it with
   **Edit** in its details.

### Examples

These three examples go from simple to more involved. The modules and scripts
are hosted on clash.md, so you can add them directly: tap **Add to Clash**, or
paste the module link into **Add Module**. When you are done, delete them.

#### Example 1: a rule with a setting

No HTTPS decryption needed. The module's **Settings** has a **Domain**,
`example.com` by default; that domain and its subdomains connect directly,
skipping the proxy.

[Add to Clash](clash://install-module?url=https%3A%2F%2Fclash.md%2Fmodules%2Fexamples%2Frule-en.txt) · Module link: `https://clash.md/modules/examples/rule-en.txt`

<<< @/public/modules/examples/rule-en.txt{ini}

**Check it works**: visit example.com, and Activity › Connections shows it
matching this `DOMAIN-SUFFIX` rule and going direct. Change the domain in
**Settings**, then search for it in **Rules** › **Active Rules**: the rule now
has the new domain. The **Rules** section in module details shows the module
as written, so <code v-pre>{{{Domain}}}</code> there does not change.

#### Example 2: rewrite a page with a response script

Needs HTTPS decryption. The script replaces "Not rewritten yet" on the
[test page](https://clash.md/modules/examples/try) with the **Text** in
**Settings**.

[Add to Clash](clash://install-module?url=https%3A%2F%2Fclash.md%2Fmodules%2Fexamples%2Frewrite-en.txt) · Module link: `https://clash.md/modules/examples/rewrite-en.txt`

<<< @/public/modules/examples/rewrite-en.txt{ini}

The script, `rewrite-en.js`:

<<< @/public/modules/examples/rewrite-en.js

**Check it works**:

1. Install and trust the certificate as in [HTTPS decryption](#https-decryption),
   and make sure **HTTPS Decryption** is on.
2. Open the test page `https://clash.md/modules/examples/try` in Safari; the
   line now reads "This line was rewritten by a Clash module".
3. With log recording on, **Logs** has a line
   `Rewrote https://clash.md/modules/examples/try`.

This module adds clash.md to the sites that get decrypted; delete it when you
are done.

#### Example 3: a scheduled script, a notification, and a panel

No HTTPS decryption needed. Each time the scheduled script runs, it stores the
count and time and posts a notification; the panel script reads them back and
shows them under **Panels** in module details. The two scripts pass the data
through the same keys in `$persistentStore`.

[Add to Clash](clash://install-module?url=https%3A%2F%2Fclash.md%2Fmodules%2Fexamples%2Freminder-en.txt) · Module link: `https://clash.md/modules/examples/reminder-en.txt`

<<< @/public/modules/examples/reminder-en.txt{ini}

The scheduled script, `reminder-en.js`:

<<< @/public/modules/examples/reminder-en.js

The panel script, `reminder-panel-en.js`:

<<< @/public/modules/examples/reminder-panel-en.js

**Check it works**:

1. After you add it, Clash asks for notification permission; choose **Allow**.
2. In **Settings** in module details, change **Schedule** to `* * * * *`
   (every minute).
3. Keep Clash open and connected; a **Reminder** notification arrives every
   minute. Can't wait? Under **Scripts**, swipe left on **Reminder** or touch
   and hold it (on Mac, click **Run Now** under it) to run it once now.
4. Under **Panels** in module details, tap ↻; the panel shows how many times it
   ran and when it last ran.
5. When you are done, change **Schedule** back to `0 9 * * *`, or delete the
   module.

## Before you start

- Add modules only from sources you trust. A module can rewrite web content and
  run scripts, and those scripts can make network requests of their own.
- The certificate is generated on your device, and decryption happens only on
  your device, inside Clash's VPN tunnel. See the
  [privacy model](/guide/privacy-model).
- When you no longer need HTTPS decryption, turn the switch off; on iPhone and
  iPad you can also turn off trust for the certificate in Certificate Trust
  Settings.
