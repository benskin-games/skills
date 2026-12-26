---
name: benskin-no-generated-files
description: The rule that no build output enters git in a Benskin repository, where each kind of output lives instead, and the script that checks it. Images, 3D models and sounds are allowed, made by AI or not. Load before you commit a file that a tool wrote, add a tool that writes files, or install skills.
license: Apache-2.0
---

# No build output in git

Builds and everything else a tool makes again from the source stay out of git.

"Generated" does not mean "made by AI". Code that an agent writes is source. So are the
images, 3D models and sounds of the game, even when an AI made them: nobody can make the
same one twice. They belong in git once a person has chosen them.

## Where output lives

| Output | Its source in git | Where the output goes |
|---|---|---|
| Game builds | Code and workflows | A GitHub release of `benskin` |
| Lock files | Exact versions in `Cargo.toml` and `mise.toml` | The release of the build that used them |
| Installed skills | `sources.json` in the `skills` repository | `.agents/skills` and `.claude/skills`, ignored by git |
| Xcode and Gradle output | A hand-written project description | The build folder |
| Changelog, cost report | Commit messages | The release notes, the workflow run |

## Before you commit

1. Run the check:

   ```sh
   node .agents/skills/benskin-no-generated-files/scripts/check-vcs.mjs
   ```

2. When it reports a file, remove it from git and ignore its path.
3. Commit only the image, model or sound that a person chose, never the failed tries. Git keeps
   each version for ever, so replace a large file rarely.

[check-vcs.mjs](scripts/check-vcs.mjs) refuses lock files, output folders, builds,
unknown binary files and files marked as generated. Media files stop at 10 MB, other files at
200 kB. CI runs it on every change.
Never add an exemption to pass it.
