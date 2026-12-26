# Skills reference

## Written here

| Skill | Covers |
|---|---|
| [`benskin-no-generated-files`](../../skills/benskin-no-generated-files/SKILL.md) | What may enter git, where output goes, and the check |
| [`benskin-encounters`](../../skills/benskin-encounters/SKILL.md) | Police checks, bandits, fleeing clients and money |
| [`benskin-concept-art`](../../skills/benskin-concept-art/SKILL.md) | Concept images, the look of the game, palette, colour checks, promotional clips |
| [`benskin-meshes`](../../skills/benskin-meshes/SKILL.md) | Meshy, Blender, the three files of a model, surfaces |
| [`benskin-story`](../../skills/benskin-story/SKILL.md) | Dialogue, jokes and places, in French and English |

## From other repositories

| Source | Skills | Covers |
|---|---|---|
| [`vaam-apps/aa-ssdlc`](https://github.com/vaam-apps/aa-ssdlc) | All | The life cycle of a change, its documents and its guardrails |
| [`apollographql/skills`](https://github.com/apollographql/skills) | `rust-best-practices` | Rust code |

## Installer

`npx --yes https://github.com/benskin-games/skills/archive/<commit>.tar.gz [--dry-run]` runs `npx skills add` once per
source. It installs for Claude Code and Codex, and writes no lock file. Each `ref` in
`sources.json` is a full commit SHA; the installer refuses anything else.

Use the archive, not `github:benskin-games/skills`: npm 10 fails on the short form.
