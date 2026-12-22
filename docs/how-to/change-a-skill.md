# Add or update a skill

To change a skill, you need Node 22 or later and write access to this repository.

## Change a Benskin skill

1. Edit its folder under `skills/`. A new skill is a new folder with a `SKILL.md`.
2. Update [the skills reference](../reference/skills.md) in the same pull request.
3. Run the checks listed in `AGENTS.md`.

## Update an outside skill

1. Read what changed in the source repository since the commit in `sources.json`. A skill is
   an instruction to every agent, so review it like code.
2. Replace `ref` in `sources.json` with the new full commit SHA.
3. Run `node bin/install.mjs --dry-run`, then install in a scratch repository.

## Use the change in another repository

1. Merge the pull request here and note the commit SHA.
2. Replace the SHA in the `skills` recipe of the other repository's `justfile`.
3. Run `just skills` there.
