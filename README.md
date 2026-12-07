[![make.fun · best-ai-video-formula-for-animation](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Hendr1010/ai-video-formula-entry/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Hendr1010/ai-video-formula-entry/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

# Best AI Video Formula for Animation — Lock Character, Sound & Quality

An entry for [make.fun](https://make.fun)'s "Best AI Video Formula for Animation — Lock Character, Sound & Quality" bounty: a compact, repeatable formula for AI animation video that another creator could rerun the next day, applied scene by scene to the example story *Milo the Orange Cat and the Rain Lantern*.

## The formula

**MILO LOCK-3** — 996 characters, inside the 1–1000 gate. It packs a verbatim character sheet, a fixed seed (421337) and a named reference image (`milo_ref.png`) carried into every scene; a versioned tool chain (Midjourney v6 → Kling 2.1 image-to-video → ElevenLabs v3 → DaVinci Resolve) with exact settings; a prompt template plus a negative prompt; one cloned voice (MILO-1), a rain bed, a piano motif and loudness/ducking numbers; resolution, style, motion and grade locks; per-scene prompts with camera moves; and a carry-over rule (last frame of scene N is the first frame of scene N+1) with a QC gate and a retry cap.

## How it works

`main.ts` (Node, stdlib only) checks the formula against the bounty gate (UTF-8, 1–1000 characters, not only whitespace, no trailing newline or doubled space), writes it to `/output/entry.txt`, then re-reads the file as text and as raw bytes and re-checks it.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
