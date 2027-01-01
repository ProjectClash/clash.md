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
      text: In Profiles, choose Modules.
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

A module is a ready-made bundle of rules, rewrites, scripts, panels, and
settings. One switch turns the whole thing on or off, and one tap updates it.
Modules from other popular proxy apps work as they are, and once you add one,
every configuration gets it.

| Platform | Modules and HTTPS decryption |
| --- | --- |
| iPhone and iPad | Supported from 1.0.13 |
| Mac | Supported from 1.0.15 |
| Apple TV | Unsupported; modules turned on elsewhere do not apply on Apple TV |

<nav class="everyday-task-grid" aria-label="Module topics">
  <a href="#add-a-module"><strong>Add a module</strong><span>Paste a link, write one, or tap to install</span></a>
  <a href="#what-takes-effect"><strong>What takes effect</strong><span>What works and what's skipped</span></a>
  <a href="#manage-modules"><strong>Manage modules</strong><span>Switches, order, and updates</span></a>
  <a href="#module-details"><strong>Module details</strong><span>Panels, settings, and sections</span></a>
  <a href="#scripts"><strong>Scripts</strong><span>When they run, and notifications</span></a>
  <a href="#https-decryption"><strong>HTTPS decryption</strong><span>Install and trust the certificate</span></a>
  <a href="#write-a-module"><strong>Write a module</strong><span>Format, examples, and fixes</span></a>
  <a href="#before-you-start"><strong>Before you start</strong><span>Add only trusted sources</span></a>
</nav>

## Open Modules

- iPhone: tap **Profiles** at the bottom, then **Modules** below your Profiles.
  To have a row on Home too, add **Modules** in **Customize Home**.
- iPad: open **Profiles** from the sidebar, then tap **Modules** below your
  Profiles.
- Mac: open **Profiles** from the sidebar, then click the **Modules** row below
  your Profiles.

The **Modules** row shows where things stand: **Certificate Needed**,
**N Modules On**, or off.

## Add a module

Three ways in. Pick whichever's handy:

- **Add Module** at the top right: choose **Link** and paste a module link
  or tap **Import File**, or choose **Manual** and write it yourself. You can add
  several links or files at once. **Name** is optional. Tap **Add** and
  you're done.
- **The Add Module card** at the bottom: tap the paste button next to **Module
  Link**, and whatever module link or module text is on your clipboard goes
  straight in. Or type a link into **Module Link** and press **done** on the
  keyboard (Return on Mac). **Import File** adds module files, and **New Module**
  starts you off with a template.
- **Install links on the web**: `clash://install-module?url=<encoded module
  link>`. Opening one just fills in **Add Module** for you; nothing is
  installed until you tap **Add**. To put one on your own site, see
  [One-tap import for providers](/guide/install-links#one-tap-install-for-modules).

New modules are on and working right away. Clash reads module formats from
other popular proxy apps; see [compatibility](/guide/compatibility#modules).
If what you paste isn't a module, you'll see "This isn't a module, so it
wasn't added."

## What takes effect

| Content | What happens |
| --- | --- |
| Rules | Take effect, ahead of your configuration's own rules. If a rule names a policy group your current configuration doesn't have, it goes to the configuration's catch-all (MATCH) target or its first `select` group instead. To use another group, see [Proxy Route](#proxy-route) |
| URL, header, and body rewrites; local mappings | Take effect. On HTTPS sites, they wait for HTTPS decryption to be ready |
| Scripts | Run when their trigger comes up; see [Scripts](#scripts) |
| Sites to decrypt | Added to what HTTPS decryption covers; see [Which sites are decrypted](#which-sites-are-decrypted) |
| Panels | Show up under **Panels** in module details |
| Module parameters | Show up under **Settings** in module details, where you can change them |
| General settings | Partly: for example, addresses that skip the proxy, DNS servers, and IPv6. If they clash with Clash's own settings, Clash wins |

Anything that doesn't take effect is listed under **Skipped** in module
details, with the reason on each line. The usual suspects:

- modules can't add proxy nodes or swap the certificate;
- Clash doesn't run DNS scripts or rule scripts;
- the line points to a file on the module author's own device;
- Clash doesn't support that syntax.

Not everything under **Skipped** is broken. A line marked "This line is in
another app's format, and it works here as written." works as is. One marked
"Some options in this line have no effect, so they were skipped." still does
its main job; only those options are ignored.

## Manage modules

- Each module has its own switch; tap ⓘ for details.
- iPhone and iPad: touch and hold a module to **Update**, **Copy Link** (these
  two only for modules added from a link), or **Delete**, or swipe left to
  delete. With two or more modules, ⇅ **Reorder Modules** appears at the top
  right; drag to change the order there. **Update All** at the bottom updates
  every module.
- Mac: Control-click a module to **Update**, **Copy Link** (again only for
  modules added from a link), **Move Up**, **Move Down**, or **Delete**. In
  the toolbar, use **Add Module** to add one and ⟳ to update all.

Modules work with every configuration, and switching configurations leaves
each one on or off as it was. If the current configuration can't use modules,
Clash tells you why and runs the configuration as usual.

When a module or override script changes a setting, the configuration page
says so under that setting, for example: "The module “X” sets this to “Y”, so
that’s what is used."

## Module details

Tap a module's ⓘ. From top to bottom:

- **Name and switch**: rename the module (then tap **Save**), turn it on or off
  with **Enable**, and see its author, source, and last update.
- **Information**: version date and homepage.
- **Panels**: shown when the module has panels, with results from its scripts;
  tap ↻ to refresh.
- **Settings**: the module's parameters as switches, menus, or fields. Changes
  apply right away. A field you haven't changed shows its default in gray.
  Once you change it, "Default · …" with the original value appears under it,
  and **Reset** puts all of this module's settings back to their original
  values.
- **Content sections**: Sites, Rules, Rewrites, General, Scripts, Other Scripts,
  and Skipped.
- **Delete Module**. A module you created yourself also has **Edit**.

On Mac, press Return to save a new name; **Delete Module…** is at the bottom of
the window.

### Choose the policy group {#proxy-route}

In the Mac beta, 1.0.23 (229) and later, you can choose which policy group a module's
proxy rules use. This isn't on iPhone or iPad for now. In module details, click
**Proxy Route** at the top of **Rules** and pick a group.

- Until you pick one, it says **Automatic**, with the group in use in parentheses.
- Each profile keeps its own choice, so switching profiles doesn't change it. If
  the group you picked is gone, the automatic one is used until it's back.
- Rules that go direct or reject aren't affected. If you don't see this row, the
  module has no rules that need a group.

## Scripts

Module scripts run as they are. Clash doesn't cap how large they are or how
many you have; on iPhone and iPad, a script may sit out a run when memory is
tight. Scripts and resources linked by an http(s) URL work too.

Each script shows when it runs:

| Trigger | When it runs |
| --- | --- |
| Request or response | When matching traffic comes through; HTTPS sites need HTTPS decryption to be ready |
| Schedule | On schedule while Clash is open and connected |
| Network change | When the network changes while Clash is open and connected |
| Panel | When its panel refreshes |
| Node | Touch and hold a node on the Proxies page, then choose the script; iPhone and iPad only |

Scheduled scripts live under **Scripts** in module details (**Other Scripts**
when the module also has request or response scripts), so there's no separate
screen to hunt for. To run one right now while Clash is connected: on iPhone
and iPad, swipe left on its row or touch and hold it; on Mac, click **Run Now**
under it. Tap a script row (**Show Script…** on Mac) to read the script.

Don't want one of the scripts? Turn off the switch on its row and leave the rest
of the module on. This is in the Mac beta, 1.0.23 (229) and later, and not on iPhone or iPad for now. Request,
response, schedule, and network change scripts have a switch, and one you turned
off stays off when the module updates. You can still run a scheduled script
yourself while it's off.

Script notifications are regular system notifications. Tap one to see
its full text, which you can copy; if it carries a link, the link opens instead.
If the script asks to copy something, tapping copies it. Clash asks for notification
permission only when you first add or turn on a module that sends them.

## HTTPS decryption

Modules that rewrite or inspect HTTPS content need HTTPS decryption. A site
gets decrypted only when all three of these are true:

1. a module that names the site is on;
2. the **HTTPS Decryption** switch at the top of Modules is on;
3. **Certificate** shows **Ready**.

**HTTPS Decryption** starts out off. On iPhone and iPad, if a module you've
turned on needs decryption, it turns itself on once you install and trust the
certificate. On Mac, turn it on yourself first. If you turn it off yourself, it
stays off.
The certificate goes from **Not Created** to **Not Installed**, **Not
Trusted**, and finally **Ready**, which means you're all set.

### Install the certificate on iPhone and iPad

If a module you've turned on needs decryption and the certificate isn't ready,
the Modules page shows **Install Certificate**:

1. Tap **Install Certificate** and allow the download, then install **Clash
   Module Certificate** in Settings > General > VPN & Device Management.
2. In Settings > General > About > Certificate Trust Settings, turn on the
   certificate whose name starts with **Clash Module CA**.

### Install the certificate on Mac

On Modules, turn on **HTTPS Decryption**, then click **Certificate** › **Install Certificate** and enter your Mac
password when asked. That installs the certificate and trusts it. If it
doesn't work, follow the on-screen steps to set it to Always Trust in Keychain
Access. Closed the password prompt by mistake? Just click again.

### Which sites are decrypted

Clash decrypts the sites named in the modules you've turned on. You can see
the list (but not edit it) under **Sites** in module details. You can't add or
exclude a single site in the app; to change the list:

- turn the module off;
- turn **HTTPS Decryption** off;
- create a module that adds sites to the list:

```ini
#!name=Extra decryption scope
[MITM]
hostname = %APPEND% example.com
```

### Before the certificate is ready

Only the parts that need decryption wait. Their section is marked **Needs
HTTPS Decryption** or **Certificate Needed**, with a count: "N entries · in use
once HTTPS Decryption is on" while the switch is off, or "… is ready" while the
certificate isn't ready. The rest of the module works as usual,
including ordinary rules, general settings, and scheduled, network-change, and
panel scripts.

## Write a module

A module is just a plain-text file: `#!` lines at the top give its name,
description, and settings, and `[sections]` below hold rules, rewrites, and
scripts. Host it at any http(s) address and paste the link into **Add
Module**. Only need it on your own devices? Import the file, or choose **Manual** and paste in the
whole text.

### The smallest module

This module has a single rule and needs no HTTPS decryption. In **Add Module**,
choose **Manual**, paste it, and tap **Add**:

```ini
#!name=My first module
#!desc=Sends example.com and its subdomains direct.

[Rule]
DOMAIN-SUFFIX,example.com,DIRECT
```

Open its details: if the line shows up under **Rules** and not under
**Skipped**, you got it right. Then visit example.com, and Activity ›
Connections shows it matching this rule. A line that starts with `#` but not
`#!` is a comment.

### The top lines

| Line | What it does |
| --- | --- |
| `#!name=Name` | The module's name |
| `#!desc=Description` | A description shown in module details |
| `#!arguments=name:default,name:default` | Settings, shown under **Settings** in module details, each as a text field |
| `#!arguments-desc=Description` | A note shown under **Settings** |

Wherever the body says <code v-pre>{{{name}}}</code>, Clash fills in the value
from **Settings**, or the default if you haven't changed it. Declare the name
in `#!arguments` first; a line that uses an undeclared name goes to
**Skipped** (except in a script's `argument=`, which is handed to the script as
written).

### What each section holds

| Section | Each line | Needs HTTPS decryption |
| --- | --- | --- |
| `[Rule]` | A rule, written as in a configuration's `rules`. The policy is `DIRECT`, `REJECT`, or a policy group name in the current configuration. `URL-REGEX` and `USER-AGENT` rules can only reject; a policy group name there doesn't change the route | No, except `URL-REGEX` and `USER-AGENT` rules on HTTPS sites |
| `[URL Rewrite]` | `regex new-address 302` (or `307`) redirects the request; `regex - reject` rejects it | For HTTPS sites |
| `[Header Rewrite]` | `http-request regex header-add name value` adds a request header; there are also `header-del`, `header-replace`, and `header-replace-regex`. Start with `http-response` to change response headers | For HTTPS sites |
| `[Body Rewrite]` | `http-response regex find-regex replacement`, with more pairs on the same line if you like; start with `http-request` for request bodies. `http-response-jq regex 'jq expression'` changes JSON with jq | For HTTPS sites |
| `[Map Local]` | `regex data-type=text data="content"` answers with this content without sending the request; you can add `status-code=200` and `header="Content-Type:application/json"` | For HTTPS sites |
| `[Script]` | Scripts; see below | Only request and response scripts, on HTTPS sites |
| `[MITM]` | `hostname = %APPEND% site, site`: the sites to decrypt. `*` is a wildcard, and a leading `-` excludes a site | — |
| `[Panel]` | `name = title=Title, content=Text, script-name=Script, update-interval=seconds` | No |
| `[Host]` | `domain = IP address`: resolves the domain to that address. `ssid:Wi-Fi name = server:DNS server`: uses that DNS server while you're on that Wi-Fi network | No |
| `[General]` | Some general settings; see [What takes effect](#what-takes-effect) | No |

Write `%APPEND%` in `[MITM]`'s `hostname`. Without it, the line wipes out the
sites from modules ahead of it instead of adding to them.

To route by SSID, write `SUBNET,SSID:Wi-Fi name,policy` in `[Rule]`. `SUBNET,BSSID:…` and
the short form with just the name work too; see
[Route by SSID](/guide/config/rules#route-by-ssid) for the details and the platforms.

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

Every script needs `script-path=`, the script's http(s) address; relative
paths don't work. Other common options:

- `requires-body=true`: add it when the script reads or changes the body.
  Without it, the script gets no body, and a body given to `$done` is ignored.
- `timeout=seconds`: how long one run gets before it times out.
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
scripts share `$persistentStore`, so give your keys a prefix of your own to
keep them from colliding with other modules'.

### Not working? {#debugging}

1. **Check module details first.** Lines with mistakes or unsupported syntax
   go to **Skipped**, each with its reason. A script that couldn't be
   downloaded says why too, for example "This script couldn't be downloaded.
   Check your network and try again."
2. **Turn on log recording.** In Activity, switch to **Logs**, open **Log
   Settings** from ⋯ at the top right, and turn on **Record Logs** (off by
   default). From then on, whatever `console.log` writes is recorded, marked
   `[script]` with the script's name; a run that fails is marked
   `[Script Aborted]`, and one that times out `[Script Timeout]`. **Logs**
   shows only the latest lines; export the log to see earlier ones.
3. **When a panel doesn't update**, it says why: "Connect to refresh", "It
   didn't refresh; try again", or "Not Available Yet" while its script hasn't
   been downloaded.
4. **After changing a module or a script**, touch and hold the module on
   Modules (Control-click on Mac) and choose **Update**; Clash downloads it
   again. A module you created by hand has no **Update**; change it with
   **Edit** in its details.

### Examples

These three examples go from simple to more involved. The modules and scripts
are hosted on clash.md, so you can add them directly: tap **Add to Clash**, or
paste the module link into **Add Module**. Delete them when you're done.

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

This module adds clash.md to the sites that get decrypted, so delete it when
you're done.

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
5. When you're done, change **Schedule** back to `0 9 * * *`, or delete the
   module.

## Before you start

- Add modules only from sources you trust. A module can rewrite web content and
  run scripts, and those scripts can make network requests of their own.
- The certificate is created on your device, and decryption happens only on
  your device, inside Clash's VPN tunnel. See the
  [privacy model](/guide/privacy-model).
- Done with HTTPS decryption? Turn the switch off. On iPhone and iPad, you can
  also turn off trust for the certificate in Certificate Trust Settings.
