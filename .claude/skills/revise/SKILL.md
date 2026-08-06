---
name: revise
description: Recap this project's current state — recent commits, uncommitted work, and live photo counts — against what CLAUDE.md/PLAN.md claim, then give a concise status summary. Use at the start of a session on this project, or whenever asked to catch up, recall context, or "what's the status".
user-invocable: true
allowed-tools:
  - Read
  - Bash(git *)
  - Bash(find *)
  - Bash(ls *)
---

# /revise — Catch Up On This Project's State

Read-only. This skill never edits, commits, or pushes anything — it exists
to re-orient a session (human or Claude) quickly, not to do work.

`CLAUDE.md` and `PLAN.md` already get loaded automatically at the start of
every session in this repo — don't just re-summarize them, that's redundant.
The value here is checking what's **actually true right now** against what
those docs *claim*, since photos, git history, and open items drift between
sessions and CLAUDE.md is hand-maintained (i.e. can go stale).

## 1. Recent history

```
git log --oneline -15
git status --short
```

If there's uncommitted work, that's the single most important thing to
surface first — a session picking up here needs to know whether the last
session finished cleanly or left something mid-flight.

## 2. Live photo counts vs. what CLAUDE.md records

```
find images/sorted -mindepth 1 -maxdepth 1 -type d | while read -r d; do
  printf "%-28s %s\n" "$(basename "$d")" "$(find "$d" -type f | wc -l)"
done | sort
```

Compare against the photo-count notes in `CLAUDE.md`'s "Assets on hand"
section. If counts changed (new photos arrived, or a `-guess` folder got
renamed/emptied), that's a signal `products.ts` and/or `CLAUDE.md` may need
updating — flag it, don't silently fix it without being asked.

## 3. Open items

Re-read `CLAUDE.md`'s "Still needed from the client" section and cross-check
each item against current reality (e.g. "is the domain still undecided?",
"are the chain identities still unconfirmed?"). Also check `PLAN.md`'s
Milestones list for the first one not marked done.

## 4. Report

Give the user a tight status summary, not a wall of text:

- What shipped in the most recent commit(s) (one line each)
- Any uncommitted changes right now
- Any drift between CLAUDE.md's recorded state and what's actually on disk
- The open items that still block progress, ranked by what's actually
  blocking vs. just deferred-by-choice
- A suggested next step

Always output the recap — the point is orienting whoever's reading this
(often a human), not just loading context silently into the conversation.
