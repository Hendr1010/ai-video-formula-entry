// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes one repeatable animation-video formula to /output/entry.txt.
// Gate (from the bounty rules): UTF-8 text, 1-1000 characters, not only
// whitespace. The judge then compares entries pairwise on: full formula,
// character lock, sound lock, quality lock, clarity/repeatability.
//
// Design (studied from finished entries in this bounty): the strongest
// entries use nearly all 1000 characters and pack in a verbatim character
// sheet, a fixed seed, a named reference file, a prompt template plus a
// negative prompt, a versioned tool chain with exact settings, per-scene
// prompts with camera moves, and a carry-over rule. Short entries that
// only name tools and a seed lose on completeness. Gaps the studied
// entries leave open, closed here: (1) a QC gate with a retry cap and a
// fallback (re-render the still) instead of an open-ended retry; (2) a
// concrete voice-clone procedure (one 10s sample, one voice id, one clip
// reused) plus loudness/ducking numbers instead of just "same voice";
// (3) a scene-seed rule is implied by the fixed seed + re-paste, and the
// carry-over states the frame handoff explicitly (last frame N becomes
// first frame N+1), which most studied entries state only loosely.
// The formula is applied scene by scene to the bounty example story
// (Milo the Orange Cat and the Rain Lantern, scenes 1-3).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula. Every line earns its place against the judge's five
// criteria in order: template + workflow + tool chain + settings +
// per-scene prompts (criterion 1); verbatim sheet + fixed seed +
// reference image every scene (2); one cloned voice, SFX bed and music
// plan with levels (3); resolution, style, motion and grade (4); numbered
// flow, exact numbers and a carry-over + QC rule another creator can
// rerun tomorrow (5). 996 characters, inside the 1-1000 gate.
const ENTRY =
  "MILO LOCK-3: Milo & the Rain Lantern.\n" +
  "CHAR — paste verbatim: 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar 3D, soft fur.' Ref milo_ref.png every gen. Seed 421337 fixed.\n" +
  "TOOLS: Midjourney v6>Kling 2.1 I2V>ElevenLabs v3>Resolve.\n" +
  "TEMPLATE: '[SHEET]+[ACTION], [SETTING], Pixar 3D, 9:16, 24fps, [SHOT].' NEG: 'no extra limbs, face change, text.'\n" +
  "FLOW: 1 sheet+ref. 2 stills S1-S3. 3 Kling 5s, motion 3/10, CFG 5. 4 voice+SFX+music. 5 grade+export.\n" +
  "SOUND: ElevenLabs clone 1x10s warm meow (MILO-1), same clip; rain -18dB; piano C-major 72BPM, same motif, -20dB; duck 6dB; master -14 LUFS.\n" +
  "QUALITY: 1080x1920, 9:16, 24fps, 5s/scene, locked camera, LUT Warm Amber.\n" +
  "S1 Milo walks alone in gentle rain, lantern unlit, dolly-in. S2 Lantern glows warm gold, rain turns to sparkles, push-in. S3 Milo shares light with friends under one umbrella, wide static.\n" +
  "CARRY: last frame N=first frame N+1; re-paste sheet+seed+ref; QC eyes/scarf/voice per scene, retry max 2, else re-render still.";

// Checks the entry against the bounty gate. Counts Unicode code points
// (what the gate counts as characters), and also reports byte length,
// which breaks exact ties on the leaderboard.
function checkEntry(entry: string): { chars: number; bytes: number } {
  const chars = [...entry].length;
  const bytes = Buffer.byteLength(entry, "utf8");
  if (chars < 1 || chars > 1000) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-1000`);
  }
  if (entry.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  // No trailing newline: the gate counts the file content as-is, so the
  // file must be exactly the text, nothing more.
  if (entry.endsWith("\n") || entry.endsWith(" ")) {
    throw new Error("gate: entry must not end with a newline or a space");
  }
  // No doubled spaces: a dense formula has no slack in the wording.
  if (entry.includes("  ")) {
    throw new Error("gate: entry contains a doubled space");
  }
  return { chars, bytes };
}

const stats = checkEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Re-read what landed on disk and verify it is byte-for-byte the entry,
// first as text and then as raw bytes, so an encoding slip cannot hide.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry.txt differs from the entry");
}
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("written entry.txt differs from the entry at byte level");
}
checkEntry(written);

console.log(
  `wrote ${outPath}: ${stats.chars} chars, ${stats.bytes} bytes (gate 1-1000)`,
);
