// usage: node scripts/stills.mjs out.png f1 f2 ...  -> 3-column contact sheet (scale 0.4) of ReactionTime frames
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [out, ...frames] = process.argv.slice(2);
const cache = path.join(os.tmpdir(), "rt-bundle");
const serveUrl = process.env.REBUNDLE === "0" && fs.existsSync(cache) ? cache : await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: cache });
const comp = await selectComposition({ serveUrl, id: "ReactionTime" });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "st-"));
let i = 0;
for (const f of frames) {
  await renderStill({ serveUrl, composition: comp, frame: Number(f), output: path.join(dir, `${String(i++).padStart(3, "0")}.png`), scale: 0.4 });
}
const rows = Math.ceil(frames.length / 3);
execSync(`ffmpeg -y -loglevel error -pattern_type glob -i '${dir}/*.png' -vf "drawtext=text='':fontsize=1,tile=3x${rows}:padding=4" -frames:v 1 ${out}`);
fs.rmSync(dir, { recursive: true });
console.log("ok", out);
