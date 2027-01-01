---
title: "Agent: let Claude Code run Clash"
description: Copy a message from Clash, paste it to an agent such as Claude Code, and it can write profiles and modules, switch nodes, and read logs for you. Anything that fails the check isn't saved, and you can always go back.
keywords:
  - Clash AI
  - Clash MCP
  - Clash Skill
  - Claude Code Clash
  - AI Clash configuration
---

# Agent: let Claude Code run Clash

Write a profile, change a rule, find out why a site is slow: tell your
agent, and it does the work in Clash for you. You bring the agent, such
as Claude Code. Clash has no AI of its own and never asks
for an API key.

::: info Requirements
Available in the Mac beta, 1.0.23 (229) or later. Not on iPhone, iPad, or Apple TV
for now. The agent has to be able to run commands on a Mac, as Claude Code does. So far, Claude Code
is the only one we have connected from start to finish.
:::

::: warning Before you connect one
Once connected, the agent can read your profiles and logs as they are, servers and
passwords included, and what it reads also goes to the AI service behind it. If
you don't trust that service, don't paste the message to it.
:::

## Connect an agent {#connect}

1. **Copy**: on Clash's Home, open the **Agent** card and choose **Copy**.
2. **Paste**: paste the message into your agent and send it. If it asks
   whether it may run a command, allow it.

It connects itself, then tells you so and says what you can ask for. Carry on in
the same conversation. From here on, you don't type any commands. If a new
conversation doesn't know about Clash, paste the message again.

The message contains secrets. Paste it only to your own agent, and don't
share it with anyone else.

**Agent** is on by default, so there is nothing to turn on first. Until you
copy the message, no agent can connect through it and your settings stay as
they are. If you don't want it, you don't need to do anything.

The first time you choose **Copy**, Clash also sets the External Controller for
you: Use Configuration switches to This Device. The port and the secret are inside the **Agent** card if you
ever need them.

To let agents on other Macs on your local network control this Mac too, set
**Connect From** in the card to **Local Network** before you copy.

## Try asking {#try}

Once connected, just say what you want. Here are some ideas; put in your own region,
node, and site:

| For | Say |
|---|---|
| Nodes | "Switch Clash to a node in Singapore."<br>"Go back to picking the fastest node automatically." |
| Troubleshooting | "ChatGPT is really slow, one word at a time. Everything else is fine."<br>"Reddit won't open. It worked yesterday, and everything else is fine." |
| Routing | "Send ChatGPT through US 01 and leave everything else alone." |
| DNS leaks | "I tested with browserleaks, and the DNS servers are all from my home network. Stop the leak." |
| Updates | "Update my Clash profile." |
| Modules | "Turn off the Clash module for example.com and leave the others alone." |
| Undo | "Put back everything you changed today." |

Once a DNS leak is stopped, some local websites may load a little more slowly.

## What it can do {#can-do}

| Area | What it can do |
|---|---|
| Profiles and nodes | View, create, edit, switch, update, and delete |
| Policy groups and rules | Switch nodes, test latency and the speed of a single node, add, edit, and delete, and check which rule a site matches |
| Modules and override scripts | View, write, edit, and delete, and turn modules, or single scripts in them, on or off |
| Connection | Connect and disconnect the VPN, switch the outbound mode, view connections and traffic, look up DNS, and read logs |
| Settings and backups | Change app settings, back up, and restore |

Three things it can't do. Those are up to you:

- Erase all of Clash's data.
- Change the External Controller, or turn Agent on or off.
- Install and trust the HTTPS decryption certificate.

Keep Clash open; closing its window is fine. Profiles can be changed without
the VPN connected. Latency tests, DNS lookups, and the exit IP need it
connected.

## If something goes wrong {#undo}

- **What fails the check isn't saved**, and your profile stays as it was.
  Passing only means that Clash can use the profile. Whether its nodes connect
  is still to be tried.
- **A backup comes first**: before the agent starts making changes, Clash
  makes a backup, and it keeps the last three. To go back, open the **Agent** card on Home and choose **Before Agent Changes** by its time, or ask the
  agent to restore it. Restoring puts everything back, so anything you
  changed yourself after that is undone too.
- **See what it changed**: open the **Agent** card and choose **History**. It lists
  each change by day and what it was changed to, along with anything that didn't
  work.
- **Nothing is overwritten silently**: if you are editing a profile's source and
  the agent changes the same profile, Clash asks you before it saves
  yours. When the agent updates a rule scheme you have changed, your changes stay
  too. If the link changed the same thing, the scheme isn't updated, and the agent
  is told what you would lose.

Clash marks these as risky, so an agent normally asks you first:

- Deleting anything, or restoring a backup.
- Switching to another profile, editing a profile's source, updating a profile, or
  changing app settings.
- Disconnecting or reconnecting the VPN, or closing connections.

Switching nodes, switching the outbound mode, and adding rules aren't among them.
Whether it asks is up to the agent. To be safe, set it to ask every time.

## When you're not using it {#turn-off}

- **Just turn it off**: open the **Agent** card and turn off the switch inside.
  The External Controller goes back to what it was set to before. Turn it back on
  in the same place.
- **If you had the External Controller on yourself**: the agent can no longer
  read or change profiles, modules, and settings, but it can still check status
  and switch nodes. To cut it off completely, also set the External Controller
  back to **Use Configuration**.
- **If someone else has seen the message**: open the **Agent** card and
  choose **Make New Secret**. The old one stops working at once. Then copy the
  message again and paste it to your agent.

## FAQ {#faq}

### There's no Agent card on Home? {#no-card}

Check that you have 1.0.23 (229) or later. If you do, you may have removed the card
from Home; add it back in **Customize Home**.

### The agent asks me to open Clash? {#open-clash}

Clash has quit, and what you asked for needs it open. Nothing has been changed.
Open Clash and ask the agent to try again.

### The agent says the secret or certificate is wrong? {#connect-again}

The message is out of date. Open the **Agent** card, choose **Copy** again, and
paste the new one. It stays the same Mac; you won't get a second one.

### The agent says it can't run commands? {#cannot-run}

An AI you chat with on a website usually can't reach your Mac. Use one that can
run commands on a Mac, such as Claude Code, and paste the message there.

### The agent isn't sure whether a change was made? {#unknown}

The connection dropped partway. Have it read the current state again before it
decides whether to redo the change.

### I want to use MCP, or set it up myself? {#mcp}

Once connected, the agent is told how to add MCP, and you can ask it to do
that for you. To add it yourself, put this in the agent's MCP settings. Most
of them look like this; check the agent's own instructions:

```json
{
  "mcpServers": {
    "clash": {
      "command": "/Applications/Clash.app/Contents/Helpers/clash-cli",
      "args": ["mcp"]
    }
  }
}
```

For Claude Code, this one command does it:

```sh
claude mcp add --scope user clash -- /Applications/Clash.app/Contents/Helpers/clash-cli mcp
```

Then start a new conversation and paste the message. With MCP added, the agent
can connect without running any commands.

### I just want to type commands myself? {#cli}

See [clash-cli command-line tool](/guide/clash-cli).
