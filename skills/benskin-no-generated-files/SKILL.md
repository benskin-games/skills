---
name: benskin-no-generated-files
description: The rule that no generated file ever enters git in a Benskin repository, where each kind of output lives instead, and the script that checks it. Load before you commit, add a tool that writes files, export an image, mesh or sound, or install skills.
license: Apache-2.0
---

# No generated files in git

Git holds what a person or an agent wrote and a reviewer can read. Everything a tool can
make again is output, and output never enters git. This rule has no exception.

Code that an agent writes is source, not output: it is reviewed line by line.

## Where output lives

| Output | Its source in git | Where the output goes |
|---|---|---|
| Concept image, mesh, texture, sound | A recipe in `benskin-assets/recipes/` | A GitHub release of `benskin-assets` |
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
3. When a recipe is approved, write its version number in the recipe. The release holds the
   file and its checksum.

[check-vcs.mjs](scripts/check-vcs.mjs) refuses lock files, output folders, binary files,
media files, files over 200 kB and files marked as generated. CI runs it on every change.
Never add an exemption to pass it.
