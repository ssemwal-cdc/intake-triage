# glen

Weekly Finance AI status slide, one command: `/glen`. Ruling: `docs/decisions/glen.md`.

## Install

Copy this folder to `~/.claude/skills/glen/`, then put the real `rows.json` beside `SKILL.md` (start from `rows.example.json`; never commit the real one, this repo is public):

```bash
cp -r skills/glen/. ~/.claude/skills/glen/
```

## Checks

```bash
python -m unittest discover -s skills/glen/tests
```

They run locally. CI does not run them, the same as `request-slide`.
