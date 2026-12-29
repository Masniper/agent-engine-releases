# Agent Engine: shared project memory for Claude Code and Codex

[![Agent Engine. New agent. Same memory.](docs/assets/share-en.png)](https://masniper.github.io/agent-engine-releases/)

[![Latest release](https://img.shields.io/github/v/release/Masniper/agent-engine-releases?label=release&color=17413a)](https://github.com/Masniper/agent-engine-releases/releases/latest)
![Windows and Linux, x86-64](https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20x86--64-17413a)
![Works with Claude Code, Codex and MCP clients](https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex%20%7C%20MCP-17413a)
![60 offline experts](https://img.shields.io/badge/offline%20experts-60-17413a)

**Correct your coding agent once. The next session still knows.**

You tell Claude Code to keep the ticket IDs and drop the phone numbers. Tomorrow you open Codex, or a fresh chat, and the rule is gone. Agent Engine is a local program that keeps your request, every correction, the open steps and the checks that ran, in a SQLite ledger on your own computer. Claude Code and Codex both read and write it, so either one can pick up the work.

**[Get started](https://masniper.github.io/agent-engine-releases/start/)** · [Download](https://github.com/Masniper/agent-engine-releases/releases/latest) · [Documentation](https://masniper.github.io/agent-engine-releases/guide/) · [60 experts](https://masniper.github.io/agent-engine-releases/experts/) · [Benchmarks](https://masniper.github.io/agent-engine-releases/benchmarks/) · [What's new](https://masniper.github.io/agent-engine-releases/releases/#whats-new) · **[راهنمای فارسی](README.fa.md)**

> This repository holds the installers, checksums and public documentation. The source code of Agent Engine is private.

## Contents

- [What it does for you](#what-it-does-for-you)
- [How it works](#how-it-works)
- [The engines, one by one](#the-engines-one-by-one)
- [Offline experts](#offline-experts)
- [Install on Windows or Linux](#install-on-windows-or-linux)
- [How it compares](#how-it-compares)
- [Data and privacy](#data-and-privacy)
- [Questions and answers](#questions-and-answers)

## What it does for you

- **Pick up where you stopped.** Start a task in Claude Code and finish it in Codex, or come back after a week. The next agent gets the latest correction, the reason for a decision and the step that is still open.
- **Ask while work runs.** A question in the chat does not throw away what a worker is doing. When you change the task, unfinished results of the old request are not accepted.
- **Tell a checked result from a claim.** The record shows which check ran on which version of the request. Only you accept a result.
- **Bring in the right expert.** 60 offline guides cover languages, databases, design, writing, games and more. Say "do not use X" and X stays out.
- **Ask in Persian, find the English note.** Search runs on your computer, in both directions.

## How it works

The history of one task is a **mission**. Every correction adds a **revision** to it, and the first request stays readable.

```mermaid
flowchart LR
    A["Your message<br/>in Claude Code or Codex"] --> B["Prompt Engine<br/>records it"]
    B --> C["Mission Engine<br/>request and corrections"]
    C --> D["Routing and Skill Engine<br/>the right expert"]
    D --> E["Your agent<br/>does the work"]
    E --> F["Verification Engine<br/>which revision passed"]
    F --> G["You accept<br/>or correct"]
    G -->|correction| C
    C <--> H[("SQLite ledger<br/>on your computer")]
    H --> I["Continuity Engine<br/>next chat, next agent"]
```

Your agent still supplies the model and edits the files. Agent Engine keeps the request, helps to choose an expert and holds the evidence. Messages are recorded through project hooks that you approve yourself.

## The engines, one by one

Agent Engine has 19 areas with 55 commands, 40 subcommands and 28 MCP tools. Each name links to its commands.

### Remember and continue

| Engine | What it is for |
| --- | --- |
| [Prompt Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-prompt) | Records each message once in the right chat, even after a retry. `capture-check` proves that a new chat is recorded. |
| [Mission Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-missions) | Keeps the first request beside every correction. A message that arrives in the middle of work is not lost. |
| [Continuity Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-continuity) | Hands an open task to another agent or a fresh chat with the last check and the next step. |
| [Memory Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-memory) | Saves a decision with its reason and version. You can read it as it stood last week. |
| [Retrieval Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-retrieval) | Finds notes, earlier chats and reports, across Persian and English, and leads back to the source. |
| [Shared Memory](https://masniper.github.io/agent-engine-releases/product/#catalog-shared) | Offers a reviewed note to another project. The owner of that project decides whether to use it. |

### Choose the expert and do the work

| Engine | What it is for |
| --- | --- |
| [Skill Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-methods) | Packs a checklist or guide as a skill and approves one exact version of it. |
| [Routing Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-routing) | Shows which approved skills fit a request, respects a refusal and names what is missing. |
| [Task Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-tasks) | Splits work into steps that wait for each other, and shows who has claimed which step. |
| [Agent Execution](https://masniper.github.io/agent-engine-releases/product/#catalog-agents) | Runs workers in separate Git worktrees and limits how often they may try. |

### Check, permit and improve

| Engine | What it is for |
| --- | --- |
| [Verification Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-verification) | Ties a check to the revision that passed it. Accepting the result stays with you. |
| [Permission Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-operations) | Previews a typed change, asks for permission once and shows what happened after an interruption. |
| [Feedback & Improvement](https://masniper.github.io/agent-engine-releases/product/#catalog-feedback) | Links a failed attempt to its repair and compares the costs that agents report. |

### Connect, store and move

| Engine | What it is for |
| --- | --- |
| [Installation Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-setup) | Shows which files setup would touch before it changes one, and removes only what it owns. |
| [Integration Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-hooks) | Connects Claude Code and Codex with hooks, and other clients over MCP. |
| [Database Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-database) | Keeps the records in SQLite. A one-way copy to PostgreSQL is optional. |
| [Workspace Engine](https://masniper.github.io/agent-engine-releases/product/#catalog-workspace) | Moves the history of a project to a new installation, or previews a patch apart from your files. |
| [Website & Documentation](https://masniper.github.io/agent-engine-releases/product/#catalog-website) | Guides in eight languages with a sample handoff to follow. |
| [Build & Release](https://masniper.github.io/agent-engine-releases/product/#catalog-release) | Windows and Linux archives with SHA-256 checksums. |

## Offline experts

An expert is a guide with sources, examples and checks that your agent reads only when the task needs it. All 60 are in the download and work without internet access. Five names install a whole field:

| Field | Command | See what it made |
| --- | --- | --- |
| Web: interface design, React, Next.js, Vue, Node.js, Python, Go, databases, Docker and more | `assist init experts --install web` | [Five sites to try](https://masniper.github.io/agent-engine-releases/experts/web/#gallery) |
| Games: design, art, effects, combat, levels, sound, Godot, Unity and Unreal | `assist init experts --install game` | [Seven games to play](https://masniper.github.io/agent-engine-releases/experts/game/#gallery) |
| Content: scripts, animated films, video editing, captions | `assist init experts --install content` | [Four films](https://masniper.github.io/agent-engine-releases/experts/content/#gallery) |
| Mobile: interface design, iOS and Android rules, Android, Swift, Flutter, React Native, Expo, App Store privacy check | `assist init experts --install mobile` | [Two apps to try](https://masniper.github.io/agent-engine-releases/experts/mobile/#gallery) |
| Product design: research, flows, psychology, platform rules, interface design | `assist init experts --install design` | [Two designs to click through](https://masniper.github.io/agent-engine-releases/experts/design/#gallery) |

`assist init experts --recommended` adds only what fits the project it finds. [Browse all 60 experts](https://masniper.github.io/agent-engine-releases/experts/)

[![Duskwatch, a browser game made with the game expert](docs/assets/experts/game/duskwatch.webp)](https://masniper.github.io/agent-engine-releases/experts/game/#gallery)

*Duskwatch, a browser game that Claude built from one request with the game expert. Play it on a computer with a keyboard.*

## Install on Windows or Linux

You need an x86-64 computer with Windows, or Linux with glibc 2.34 or later, and Claude Code, Codex or another MCP client. Installing experts needs Python 3.11 or later. There is no macOS package yet.

1. Download the ZIP for your system and `SHA256SUMS` from the [latest release](https://github.com/Masniper/agent-engine-releases/releases/latest).
2. Check the ZIP before you open it.

   ```powershell
   # Windows (PowerShell): compare the output with the line for this file in SHA256SUMS
   (Get-FileHash .\agent-engine-windows-x86_64.zip -Algorithm SHA256).Hash.ToLower()
   ```

   ```sh
   # Linux
   sha256sum --ignore-missing -c SHA256SUMS
   ```

   If the hash does not match, delete the file and download it again.

3. Extract it to a folder that you will keep, add that folder to `PATH` and leave the companion files beside the program.
4. Run these commands in a Git repository. `preview` changes nothing. It prints the approval that `install` needs for each hook file.

   ```sh
   assist --version    # Agent Engine 1.18.0
   assist preview
   assist install
   ```

5. Run `assist capture-check --host claude` or `--host codex` and send its question in a fresh chat. This shows whether your chats are recorded. Codex asks you to trust the project hooks first.

The [guided setup](https://masniper.github.io/agent-engine-releases/start/) has the full commands for each system.

**Upgrading?** Stop everything that writes to the ledger, and back up the state directory and every project that shares it. Then run `preview` and `install` with the new program, trust the changed hooks in Codex and run `assist init experts --update`.

## How it compares

We ran these tools ourselves on small tests that we wrote. They describe one kind of task on one machine and do not rank the products.

| Right note first, 25 December 2026 | All 46 questions | Same language, 30 | Other language, 16 |
| --- | ---: | ---: | ---: |
| Agent Engine 1.13, project search | 38 | 23 | 15 |
| Engram 3.9.0, default search | 26 | 26 | 0 |
| MCP Memory 2.2.4 | 13 | 13 | 0 |

Engram did better when the question and the note shared a language. Agent Engine's whole lead comes from questions in the other language. [All results, including the ones we lost, and a test against SpannerCG and Graphify](https://masniper.github.io/agent-engine-releases/benchmarks/)

## Data and privacy

- Requests, corrections, notes and results stay in a folder on your computer, outside your repository.
- The search model for Persian and English ships with the program and runs on your processor.
- Agent Engine runs no model service and needs no account. Your coding agent still sends what it reads to its own provider.
- Another project cannot open your notes unless you share one on purpose.

[What stays on your machine](https://masniper.github.io/agent-engine-releases/trust/)

## Questions and answers

**Do I need both Claude Code and Codex?** No. One of them is enough. The record is the same when you add the other one later.

**Does it work with Cursor or another client?** Any client that supports local MCP servers can use the 28 tools. Automatic recording of chats through hooks exists for Claude Code and Codex.

**Is it a replacement for `CLAUDE.md` or `AGENTS.md`?** No. Those files hold standing rules. Agent Engine keeps the course of each task: what you asked, what you changed, what was checked and what is open.

**Is it open source?** No. The source is private. This repository holds the public files.

**Where was it tested?** On Windows and on Ubuntu 24.04 in WSL. Real chats in Claude Code and Codex were checked on Windows only.

**How do I remove it?** `assist remove` takes away the files it owns, leaves files that you changed and keeps your history.

## New in 1.18.0

One command now brings everything for a phone app, and one more for product design. In a blind trial the design pack won 8 of 8 comparisons with Claude without it. The mobile pack won 5 of 8, below the 6 we had asked for, so we do not claim better looking apps, but it answers questions about current phone tools far better. The judges were two AI models that looked at pictures. [Changelog](CHANGELOG.md) · [All releases](https://github.com/Masniper/agent-engine-releases/releases)

## Help

Found a problem or a sentence that is not clear? [Open an issue](https://github.com/Masniper/agent-engine-releases/issues). Leave out private project data, keys and chat contents.
