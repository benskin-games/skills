# Agent guide: Benskin skills

`CLAUDE.md` is a symlink to this file. Edit `AGENTS.md` only.

This repository holds the agent skills of every Benskin repository, one folder each under
`skills/`. It also pins the outside skills they use, in `sources.json`.

## How we work

This repository follows AA-SSDLC. Load the `aa-ssdlc` skill before any change. Install the
skills with `node bin/install.mjs`.

Rules of this repository that override the skills:

1. No generated file enters git. Do not commit installed skills or `skills-lock.json`, even
   where `aa-ssdlc` says to. The SHA in `sources.json` is the pin.
2. Outside skills are installed, never copied here.
3. A change to a skill updates `docs/reference/skills.md` in the same pull request.

## Checks

```sh
node --test
node skills/benskin-no-generated-files/scripts/check-vcs.mjs
node .agents/skills/aa-context-budget/scripts/context-budget.mjs --strict
node .agents/skills/aa-plain-language/scripts/prose-check.mjs --strict README.md AGENTS.md docs/*/*.md skills/*/SKILL.md
```

## Commits

Conventional Commits: `<type>[(scope)]: <description>`, the scope being the skill's name.
