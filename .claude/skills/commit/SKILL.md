---
name: commit
description: Safely commit pending changes in this repo — scans for secrets and files that shouldn't be pushed, updates .gitignore, then commits. Use whenever the user asks to commit in the goyalsilverart project (e.g. "commit this", "commit the scaffold").
user-invocable: true
allowed-tools:
  - Read
  - Edit
  - Write
  - Bash(git *)
  - Bash(grep *)
  - Bash(find *)
  - Bash(ls *)
  - Bash(du *)
---

# /commit — Safety-Checked Commit for goyalsilverart

Arguments passed: `$ARGUMENTS` (optional — a hint for the commit message; if empty, write one from the diff).

**Never skip the scan to save time, even for a small change.** A single leaked
key is worse than a slow commit.

## 1. See the full picture

```
git status
git diff HEAD
```

If nothing is staged yet, that's fine — this skill checks the working tree,
not just the index. Don't run `git add -A` yet; decide what belongs in the
commit first (see step 3).

## 2. Scan for secrets (content-based — never auto-fix, always stop and ask)

Grep the diff/working tree for the kind of thing that should never reach
GitHub, even in a private repo:

- Private key headers: `BEGIN (RSA|OPENSSH|PRIVATE|EC) KEY`
- Cloud/API credentials: `AKIA[0-9A-Z]{16}`, `ghp_`, `gho_`, `sk-`, `sk-ant-`,
  `AIza`, `xox[baprs]-`, generic `api[_-]?key`, `secret`, `password`,
  `token` assigned to a literal-looking value (not a variable reference or
  placeholder like `<your-key-here>`)
- `.env`, `.env.local`, `.env.production` etc. with real-looking values (not
  `.env.example`)
- Any file under this project matching `*credentials*`, `*.pem`, `*.key`,
  `id_rsa*`, `*serviceAccount*.json`

If any of these show up **staged or about to be staged**, stop. Tell the user
exactly what was found and where, and do not commit until they've confirmed
removal (or confirmed it's a false positive — e.g. a placeholder in
documentation). Never silently gitignore-and-commit a real secret that's
already in the working tree without the user knowing it was ever there —
`.gitignore` only stops *future* tracking, it does not undo a commit.

## 3. Check for files that shouldn't be pushed (filename-based — safe to auto-fix)

Look for anything that matches these patterns and isn't already ignored:

- `node_modules/`, `.next/`, `.vercel/`, `dist/`, `build/`, `coverage/`
- `.env*` (except `.env.example`)
- OS/editor junk: `.DS_Store`, `Thumbs.db`, `ehthumbs.db`, `Desktop.ini`,
  `.idea/`
- `.claude/settings.local.json` (machine-local, not shared)
- `*.log`, `*.tsbuildinfo`, `npm-debug.log*`, `.pnpm-debug.log*`
- Anything clearly a build artifact or generated file that's also in
  `.gitignore`'s spirit but slipped through

For each match:
1. Add the pattern to `.gitignore` if it's not there already (append under a
   sensible heading, don't duplicate existing entries).
2. If the file is already tracked by git (check with
   `git ls-files --error-unmatch <file>`), run `git rm --cached <file>` so it
   stops being tracked without deleting it from disk.

Report what you added/untracked in one short line — don't make this a wall of
text if nothing unusual was found.

## 4. Stage the real changes

`git add -A` (now that step 3 has cleaned up `.gitignore`, this won't
accidentally stage junk). Run `git status --short` once more and eyeball it —
if anything still looks like it shouldn't be there, stop and ask rather than
guessing.

## 5. Commit

Write a clear, meaningful commit message (imperative mood, one-line summary,
body only if the change needs explaining — don't pad it). Use `$ARGUMENTS` as
the summary if the user gave one; otherwise derive it from the diff. Follow
whatever commit-message trailer conventions are already configured for this
session (co-author line, session link, etc.) — this skill doesn't override
those, it runs before them.

Do **not** push. Pushing is a separate, explicit ask.
