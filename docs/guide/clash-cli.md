---
title: clash-cli command-line tool
description: clash-cli comes built into Clash for Mac. Check status, switch nodes, inspect connections, and see which rule a site will use from Terminal — control Clash on your iPhone, iPad, and Apple TV from your Mac, or let an agent do it for you.
keywords:
  - clash-cli
  - Clash command line
  - Clash Terminal
  - Clash External Controller
  - Clash AI agent
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: How to control Clash from Mac Terminal with clash-cli
  description: Turn on the External Controller, install clash-cli, then paste the terminal command to check and control Clash from Terminal.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Turn on the External Controller
      text: In Clash, open More › Client Settings › External Controller and choose This Device.
    - "@type": HowToStep
      position: 2
      name: Install clash-cli
      text: Copy the install command under Command-Line Tool on the same page and run it once in Terminal.
    - "@type": HowToStep
      position: 3
      name: Start using it
      text: Copy the Terminal Command and run it in Terminal.
---

# clash-cli command-line tool

Drive Clash without leaving Terminal: check status, switch nodes (proxy
servers), inspect connections, and see which rule a site will use. From your
Mac, you can also control Clash on the iPhone, iPad, and Apple TV around your
home, or hand the whole job to a script or an agent.

clash-cli comes built into Clash for Mac and updates with the app. Nothing
else to download.

## Get started in three steps {#get-started}

1. **Turn on the External Controller**: in Clash, open **More › Client
   Settings › External Controller** and choose **This Device**.
2. **Install clash-cli**: under Command-Line Tool on the same page, choose
   **Copy** next to Install Command and run it once in Terminal. From then on,
   `clash-cli` works from any folder, and app updates never mean reinstalling.
3. **Start using it**: choose **Copy** next to Terminal Command and run it in
   Terminal. The address and secret are already filled in, so you see the
   current mode, the node selected in each policy group, and live traffic
   right away. After that, just type `clash-cli` commands in the same Terminal
   window.

The address, certificate fingerprint, and secret each have their own copy
button if you need them on their own. The External Controller only works
while Clash is connected, so stay connected while you use it.

## Control iPhone, iPad, Apple TV, and other Macs {#other-devices}

On the device you want to control, open the External Controller and choose
**Local Network**. On iPhone, iPad, and Mac it is under **More › Client
Settings › External Controller**; on Apple TV, under **More › External
Controller**.

- **iPhone, iPad, and Mac**: on iPhone and iPad, tap **Copy Terminal Command**;
  on Mac, choose **Copy** next to Terminal Command. Then run it in Terminal on the Mac in front of you. The address, secret, and
  certificate fingerprint are already in it. With Universal Clipboard, copy on
  iPhone or iPad and paste straight on your Mac.
- **Apple TV**: type the address and secret shown on the TV into Terminal on
  your Mac, for example:

  ```sh
  export CLASH_API=https://192.168.1.20:9443 CLASH_SECRET=<the TV's secret>
  clash-cli status
  ```

  The first time you connect, Terminal shows the TV's certificate fingerprint.
  If it matches the one on the TV, type `y`, and clash-cli remembers it from
  then on.

Both devices need to be on the same local network. An iPhone or iPad may pause
Wi-Fi when locked, so keep its screen on or plug it in while you control it.

## Command reference {#commands}

Every clash-cli command is listed below. `<…>` is required and `[…]` is
optional. Run `clash-cli help` in Terminal to see the same list any time.

### Status and mode {#status}

| Command | What it does |
| --- | --- |
| `clash-cli status` | Everything at a glance: core version, outbound mode, memory, live traffic, connection count, and the node selected in each policy group |
| `clash-cli mode` | Show the current outbound mode |
| `clash-cli mode rule\|global\|direct` | Switch to Rule, Global, or Direct mode |
| `clash-cli configs` | Show the running settings, such as ports, TUN, and DNS |
| `clash-cli version` | Show the clash-cli version, plus the device's core version when connected |

### Policy groups and nodes {#proxies}

| Command | What it does |
| --- | --- |
| `clash-cli proxies` | List every policy group and its nodes |
| `clash-cli proxies <group>` | Show one policy group: its type, current selection, and all members |
| `clash-cli proxy get <group>` | The node currently selected in a policy group, and the members to choose from |
| `clash-cli proxy set <group> <node>` | Switch nodes. Any member of the group works, including nested policy groups and `DIRECT` |
| `clash-cli group unfix <group>` | Clear a manually fixed choice so an auto-test group picks on its own again |

Node names must match what the app shows, emoji and spaces included. Put
quotes around names with spaces, for example
`clash-cli proxy set PROXY "Hong Kong 01"`.

### Latency tests {#latency}

| Command | What it does |
| --- | --- |
| `clash-cli test <node> [test URL] [timeout ms]` | Test one node's latency |
| `clash-cli speed <node\|group\|DIRECT>` | Measure how fast one node downloads, using up to 5 MB of data (1.0.23 and later) |
| `clash-cli grouptest <group> [test URL] [timeout ms]` | Test each member of a policy group in turn |
| `clash-cli group test <group> [test URL] [timeout ms]` | Test the group the way it tests itself (see the note below) |
| `clash-cli provider test <proxy provider>` | Run one health check on a proxy provider |

The test URL defaults to `https://www.gstatic.com/generate_204` and the timeout
to 5000 ms. `test`, `speed`, and `grouptest` only measure; they never touch a selection.
`group test` first clears the fixed choice of auto-test groups (URLTest and
Fallback), so if you just want to see latency, use `grouptest`.

### Connections {#connections}

| Command | What it does |
| --- | --- |
| `clash-cli connections [count]` | Active connections: destination, the policy groups and node used, the matched rule, and upload and download totals. Shows the first 20 by default |
| `clash-cli connections -f` | Keep showing connection changes: `+` for a new connection, `-` for a closed one |
| `clash-cli conn close <connection ID>` | Close one connection; the ID comes from `connections`. You are told if no such connection exists |
| `clash-cli conn close all` | Close every connection; downloads and SSH sessions in progress are interrupted |

### Rules {#rules}

| Command | What it does |
| --- | --- |
| `clash-cli rules [count]` | List rules, the first 10 by default; `0` lists all |
| `clash-cli rule match <URL\|domain\|IP> [conditions]` | Check which rule a connection would match and which policy group and node it would use. See the next section |

### Which rule will this site use? {#rule-match}

```sh
clash-cli rule match https://example.com
clash-cli rule match 1.1.1.1 port=53 network=udp
clash-cli rule match example.com --resolve
```

clash-cli tells you which rule the address matches and which policy group and
node it would use. It only looks: no connection is opened and no setting
changes. Site not going through the proxy the way you expect? Start here.

Add these conditions to get closer to the real thing:

| Condition | Meaning |
| --- | --- |
| `port=port` | Destination port. When omitted, the port in the address is used; `http://` uses 80, everything else 443 |
| `network=tcp\|udp` | Connection type |
| `src=IP` | Source address; this device when omitted |
| `process=name` | Name of the program making the connection; Mac only |
| `--resolve` | Resolve the domain first so IP-based rules take part; without it, those rules are marked undecided |

If a rule needs information you didn't give, the result is marked undecided.
The node shown is each policy group's current pick, which can change after a
latency test or a manual switch.

### DNS {#dns}

| Command | What it does |
| --- | --- |
| `clash-cli dns query <domain> [record type]` | Look up a domain through Clash's DNS and list each answer's name, type, TTL, and data. The record type defaults to A; AAAA, CNAME, and others also work |
| `clash-cli dns explain <domain> [record type]` | Explain which group of DNS servers this lookup would use, the candidate servers, and whether the cache answers it |
| `clash-cli flush dns` | Clear the DNS cache |
| `clash-cli flush fakeip` | Clear Fake IP records; some apps may need to reconnect afterward |

### Providers {#providers}

| Command | What it does |
| --- | --- |
| `clash-cli provider list` | List the proxy providers and rule providers in the configuration |
| `clash-cli provider update proxy <name>` | Download this proxy provider again |
| `clash-cli provider update rule <name>` | Download this rule provider again |

`provider update` reports the result: updated (with the entry count before and
after), unchanged, or will apply once you open Clash. It only exits with a
non-zero status when the update fails, and then it prints the reason.

### Traffic and logs {#traffic-logs}

| Command | What it does |
| --- | --- |
| `clash-cli traffic [seconds]` | Live upload and download speed, plus totals, one line per second |
| `clash-cli logs [seconds] [level]` | Live logs; level is `debug`, `info` (default), `warning`, or `error` |

Each `logs` line starts with the time it arrived.

`traffic`, `logs`, and `connections -f` keep streaming. Give a number of
seconds to watch for that long; otherwise they run until you press Ctrl-C, and
so does anything with `-f`.

### Remembered devices {#devices}

| Command | What it does |
| --- | --- |
| `clash-cli forget <address:port>` | Forget a device's certificate fingerprint; the device's `https://` address works too. The next connection asks you to confirm again. This command does not connect to any device |

### Profiles, modules, and settings {#app}

Available in the Mac beta, 1.0.23 (229) or later, for this Mac and other Macs on your
local network; not for iPhone or iPad for now. Connect the Mac in Agent first; see
[Agent](/guide/ai-agent#connect).

| Command | What it does |
| --- | --- |
| `clash-cli pair` | Connect a device. You don't write this yourself: on its Home, open the Agent card, choose **Copy**, and paste the whole message to your agent |
| `clash-cli devices` | List the connected devices |
| `clash-cli unpair <name>` | Forget a connected device |
| `clash-cli app tools` | List what can be done |
| `clash-cli app help <tool>` | Show how to use one tool |
| `clash-cli app call <tool> [action] [parameter=value …]` | Use a tool; the result is one line of JSON |
| `clash-cli check - < <profile>` | Check a profile without saving it |
| `clash-cli mcp` | For agents that support MCP; you don't run it yourself |

Clash has to be open on that Mac for these. If it isn't, a command you type in Terminal waits 45 seconds and carries on once
you open it. Scripts and agents wait 10 seconds at most, then get exit code 7,
and nothing has been changed.

With the VPN connected, checking the status, switching nodes or the outbound
mode, closing connections, and clearing the DNS cache work without opening Clash.

### Not in clash-cli {#not-provided}

There is no `clash-cli reload`. To switch profiles in 1.0.23 (229) or later, use
`clash-cli app call clash_switch configuration id=<profile id>`, with the ID that
`clash-cli app call clash_list configurations` shows, or switch in the Clash app.

### Common options {#options}

Put any option before the command, or set its environment variable once and
stop typing it.

| Option | Environment variable | What it does |
| --- | --- | --- |
| `-u`, `--url <address>` | `CLASH_API` | The device to connect to; `http://127.0.0.1:9090` (this Mac) by default. For another device, use the address on its External Controller page |
| `--secret <secret>` | `CLASH_SECRET` | The secret from the External Controller page |
| `--secret-stdin` | — | Read the secret from standard input so it stays out of your shell history |
| `--fingerprint <fingerprint>` | `CLASH_FINGERPRINT` | The other device's certificate fingerprint. After one successful connection it's remembered, so you can leave this out. If you leave it out the first time, clash-cli asks you to confirm the fingerprint, then remembers it |
| `--device <name>` | — | Which connected device to use; this Mac when omitted. It carries the address, secret, and fingerprint, so it can't be combined with the options above. 1.0.23 or later |
| `--json` | — | Output results as JSON for scripts |
| `--timeout <duration>` | `CLASH_TIMEOUT` | Timeout for each request, 8 seconds by default; write `8`, `8s`, or `500ms` |
| `-h`, `--help` | — | Show help |

## Agents and scripts {#ai}

Run `clash-cli skill` to get a ready-made skill file. Hand it to your
agent to install, and you can just ask, in plain words, to check status,
switch nodes, or look into a rule. To let it change profiles and write modules
too, see [Agent](/guide/ai-agent).

```sh
clash-cli skill > SKILL.md
```

On iPhone and iPad, choosing This Device also lets an agent on the same
device control Clash through the External Controller.

For scripts, add `--json`. Every command prints one line of JSON: `ok` is
`true` with `data` on success, or `false` with `error` on failure. Streaming
commands print one such line per update. Or check the exit code:

| Exit code | Meaning |
| --- | --- |
| 0 | Success |
| 1 | Clash returned an error, or a profile did not pass the check |
| 2 | The command or its arguments are written incorrectly |
| 3 | Could not reach the device |
| 4 | Wrong secret, or the secret has been changed |
| 5 | Something other than Clash answered at that address, or clash-cli doesn't offer that command |
| 6 | The certificate fingerprint does not match or has not been confirmed |
| 7 | Clash isn't open on that device; nothing was changed (1.0.23 or later) |
| 8 | The connection dropped partway, so it's unclear whether the change was made; read it again first (1.0.23 or later) |

In a script, streaming commands such as `traffic` and `logs` stop after 3
seconds unless you give a number of seconds. clash-cli doesn't ask for
confirmation when a script connects to another device, so use the terminal
command copied from the External Controller page (it includes the
fingerprint), or connect once by hand in Terminal first.

## Security {#security}

- **Anyone with the secret can fully control Clash**, including LAN sharing and
  the outbound mode. Guard it like a password.
- Think the secret leaked? Choose **Make New Secret** on the External
  Controller page. The old secret stops working at once, and any streaming
  command still using it stops and tells you the secret changed. The
  certificate fingerprint stays the same.
- Think the certificate leaked? Choose **Make New Certificate** in the
  Certificate Fingerprint row under **Local Network**. After that, clash-cli on
  any Mac warns that the fingerprint changed and won't send the secret.
- With Local Network, the connection is encrypted and accepts only devices on
  the same local network.
- When connecting to another device, clash-cli won't send the secret unless
  the certificate fingerprint matches; if it doesn't, clash-cli stops and tells
  you. Copy the Terminal Command again from that device's External Controller
  page (it carries the new fingerprint) and run it once, or run
  `clash-cli forget <address:port>` and confirm the new fingerprint when you
  connect again.
- Done with it? Set the External Controller back to **Use Configuration**.

## FAQ {#faq}

### It says it can't connect?

Make sure Clash is connected and the External Controller is set to This Device
or Local Network. When controlling another device, also check that your Mac
and the device are on the same local network, and that the address and port
match the device's page.

### It says the secret is wrong?

It may have been copied wrong, or a new secret was made. Copy it again from
the External Controller page.

### It says it's not talking to Clash?

Another program is using that address and port. Check the address and port,
or pick a different port on the External Controller page.

### The External Controller page says "This build doesn’t include clash-cli"? {#the-external-controller-page-says-this-build-doesn-t-include-clash-cli}

Update Clash for Mac to the latest version.
