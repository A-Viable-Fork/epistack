// Role: the oracle for the pin tools a kernel repository copies from scaffolder/pin/: vendor-substrate pins
//   epistack's kernel/ at one commit, check-substrate holds the copy to the lock, extract reproduces receipt text.
// Contract: `node build/check-pin.mjs` exits non-zero on any failure. It builds a throwaway source repository
//   from this tree's kernel/ and LICENSE and a throwaway consumer, so nothing here writes to this tree.
// Invariant: every fixture is made here. A pinned consumer's kernel_hash equals the source's, so a snapshot's
//   gate record names the same gate whether epistack or a kernel that pins it produced the snapshot, and a
//   pinned math kernel's snapshot_hash equals the one this tree emits.
"use strict";
import { mkdtempSync, cpSync, mkdirSync, writeFileSync, appendFileSync, readFileSync, rmSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gateIdentity, emitSnapshot } from "./emit-snapshot.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const tmp = mkdtempSync(join(tmpdir(), "epistack-pin-"));
const git = (cwd, ...a) => execFileSync("git", a, { cwd, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
const run = (cwd, script, ...a) => spawnSync(process.execPath, [script, ...a], { cwd, encoding: "utf8" });

try {
  // a source repository holding exactly this tree's kernel/ and LICENSE, committed
  const src = join(tmp, "src");
  mkdirSync(src);
  cpSync(join(ROOT, "kernel"), join(src, "kernel"), { recursive: true });
  cpSync(join(ROOT, "LICENSE"), join(src, "LICENSE"));
  mkdirSync(join(src, "build"));
  for (const f of ["emit-snapshot.mjs", "vendor-kernel.mjs"]) cpSync(join(ROOT, "build", f), join(src, "build", f));
  git(src, "init", "-q");
  git(src, "-c", "user.name=t", "-c", "user.email=noreply@anthropic.com", "add", "-A");
  git(src, "-c", "user.name=t", "-c", "user.email=noreply@anthropic.com", "commit", "-q", "-m", "s");
  const commit = git(src, "rev-parse", "HEAD");

  // a consumer that copies the pin tools into its own build/
  const con = join(tmp, "con");
  mkdirSync(join(con, "build"), { recursive: true });
  for (const f of ["vendor-substrate.mjs", "check-substrate.mjs", "extract.mjs"]) cpSync(join(ROOT, "scaffolder", "pin", f), join(con, "build", f));

  // [1] vendoring writes a lock that names the commit and a hash per file, and the check passes
  const v = run(con, "build/vendor-substrate.mjs", "--from", src, "--upstream", "A-Viable-Fork/epistack");
  ok(v.status === 0, `[1] vendor-substrate failed: ${v.stdout}${v.stderr}`);
  const lock = JSON.parse(readFileSync(join(con, "substrate.lock.json"), "utf8"));
  ok(lock.commit_hash === commit, "[1] the lock names the source commit");
  ok(lock.upstream.url === "https://github.com/A-Viable-Fork/epistack.git", "[1] --upstream sets the upstream url");
  ok(Object.keys(lock.extracted_files).includes("kernel/gate/gate.mjs"), "[1] the lock lists the gate");
  ok(run(con, "build/check-substrate.mjs").status === 0, "[1] check-substrate passes on a fresh vendor");
  ok(run(con, "build/check-substrate.mjs", "--anchor", src).status === 0, "[1] the anchored check passes against the source");

  // [2] the pinned copy names the same gate as the source
  ok(gateIdentity(join(con, "vendor", "epistack")).kernel_hash === gateIdentity(src).kernel_hash, "[2] the vendored kernel_hash equals the source's");
  ok(gateIdentity(src).kernel_hash === gateIdentity(ROOT).kernel_hash, "[2] the source kernel_hash equals this tree's");

  // [3] a local edit, an unlisted file and a missing file each fail
  const gate = join(con, "vendor", "epistack", "kernel", "gate", "gate.mjs");
  const orig = readFileSync(gate);
  appendFileSync(gate, "\n// local edit\n");
  ok(run(con, "build/check-substrate.mjs").status === 1, "[3] a local edit to the vendored gate fails");
  writeFileSync(gate, orig);
  writeFileSync(join(con, "vendor", "epistack", "kernel", "extra.mjs"), "");
  ok(run(con, "build/check-substrate.mjs").status === 1, "[3] an unlisted vendored file fails");
  rmSync(join(con, "vendor", "epistack", "kernel", "extra.mjs"));
  rmSync(gate);
  ok(run(con, "build/check-substrate.mjs").status === 1, "[3] a missing locked file fails");
  writeFileSync(gate, orig);
  ok(run(con, "build/check-substrate.mjs").status === 0, "[3] restoring the file passes again");

  // [4] the anchor catches a lock whose hashes no longer match the locked commit
  const forged = JSON.parse(readFileSync(join(con, "substrate.lock.json"), "utf8"));
  forged.extracted_files["kernel/gate/gate.mjs"] = "0".repeat(64);
  writeFileSync(join(con, "substrate.lock.json"), JSON.stringify(forged, null, 2) + "\n");
  ok(run(con, "build/check-substrate.mjs", "--anchor", src).status === 1, "[4] the anchored check fails on a forged lock hash");
  writeFileSync(join(con, "substrate.lock.json"), JSON.stringify(lock, null, 2) + "\n");

  // [5] a dirty source is refused, so a lock always names a commit holding exactly its files
  appendFileSync(join(src, "kernel", "gate", "gate.mjs"), "\n// dirty\n");
  ok(run(con, "build/vendor-substrate.mjs", "--from", src).status === 1, "[5] vendoring from a dirty kernel/ is refused");
  ok(JSON.parse(readFileSync(join(con, "substrate.lock.json"), "utf8")).commit_hash === commit, "[5] a refused vendor leaves the lock as it was");

  // [6] extraction is deterministic per method, and an unknown method is refused
  const { extract, jsonAt } = await import(pathToFileURL(join(con, "build", "extract.mjs")).href);
  ok(extract("text-v1", Buffer.from("  a\n\tb  c ")) === "a b c", "[6] text-v1 collapses whitespace");
  ok(extract("html-text-v1", Buffer.from("<p>A&amp;B</p><script>x()</script><style>p{}</style> &#x41;&#66;")) === "A&B AB", "[6] html-text-v1 strips script and style and decodes entities");
  ok(jsonAt(Buffer.from('{"a":{"b":[1,{"c":"z"}]}}'), "a.b.1.c") === "z", "[6] jsonAt reads a dotted path with indices");
  let threw = false; try { extract("nope-v1", Buffer.from("x")); } catch { threw = true; }
  ok(threw, "[6] an unknown extraction method is refused");

  // [7] a kernel repository that pins epistack emits the same snapshot as epistack's own tree: the math
  //     kernel, its corpus copied and its builder pointed at the pinned kernel, the emitter run from the pin
  const pinned = join(tmp, "pinned");
  mkdirSync(join(pinned, "build"), { recursive: true });
  cpSync(join(ROOT, "scaffolder", "pin", "vendor-substrate.mjs"), join(pinned, "build", "vendor-substrate.mjs"));
  git(src, "checkout", "-q", "--", "kernel");
  ok(run(pinned, "build/vendor-substrate.mjs", "--from", src, "--with-emit").status === 0, "[7] vendoring with the emitter");
  const plock = JSON.parse(readFileSync(join(pinned, "substrate.lock.json"), "utf8"));
  ok("build/emit-snapshot.mjs" in plock.extracted_files && "build/vendor-kernel.mjs" in plock.extracted_files, "[7] the lock lists the emitter");
  cpSync(join(ROOT, "corpora", "math"), join(pinned, "corpora", "math"), { recursive: true });
  writeFileSync(join(pinned, "build", "math-build.mjs"), readFileSync(join(ROOT, "build", "math-build.mjs"), "utf8").split('"../kernel/').join('"../vendor/epistack/kernel/'));
  const out = join(tmp, "pinned-math.json");
  const e = run(pinned, "vendor/epistack/build/emit-snapshot.mjs", "math", out, "--root", pinned);
  ok(e.status === 0, `[7] the pinned emit ran: ${e.stdout}${e.stderr}`);
  const theirs = JSON.parse(readFileSync(out, "utf8"));
  const ours = (await emitSnapshot("math", join(tmp, "tree-math.json"))).snapshot;
  ok(theirs.snapshot_hash === ours.snapshot_hash, `[7] snapshot_hash matches: pinned ${theirs.snapshot_hash}, tree ${ours.snapshot_hash}`);
  ok(theirs.gate.kernel_hash === ours.gate.kernel_hash, "[7] the gate record's kernel_hash matches");
} finally {
  rmSync(tmp, { recursive: true, force: true });
  // vendor-kernel stages vendor/math/kernel-snapshot.json in this tree; it is not a committed artifact
  rmSync(join(ROOT, "vendor", "math", "kernel-snapshot.json"), { force: true });
  try { rmSync(join(ROOT, "vendor", "math"), { recursive: false }); } catch (e) { void e; } // only if now empty
}

for (const f of fails) console.log(`  FAIL ${f}`);
console.log(`check-pin: ${fails.length ? "FAIL" : "OK"}`);
process.exit(fails.length ? 1 : 0);
