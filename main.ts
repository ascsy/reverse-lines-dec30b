// Reverse the order of lines in a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte (CR, BOM, NUL, VT, FF,
// U+0085, U+2028, U+2029, ...) stays inside its line and is copied as-is.
// A trailing LF ends the last line without adding an empty one; a last
// line without LF gains one in the output; an empty file stays empty.

const fs = require("node:fs");
const path = require("node:path");

function reversed(data) {
  const len = data.length;
  if (len === 0) return data;

  // Record the start offset of every line.
  let starts = new Int32Array(1024);
  let count = 0;
  starts[count++] = 0;
  for (let i = 0; i < len; i++) {
    if (data[i] === 0x0a && i + 1 < len) {
      if (count === starts.length) {
        const bigger = new Int32Array(starts.length * 2);
        bigger.set(starts);
        starts = bigger;
      }
      starts[count++] = i + 1;
    }
  }

  // Copy lines back to front into one preallocated buffer. The output is
  // the input size, plus one LF when the input does not end with LF.
  const out = Buffer.allocUnsafe(len + (data[len - 1] === 0x0a ? 0 : 1));
  let pos = 0;
  for (let k = count - 1; k >= 0; k--) {
    const start = starts[k];
    const end = k + 1 < count ? starts[k + 1] : len;
    data.copy(out, pos, start, end);
    pos += end - start;
    if (data[end - 1] !== 0x0a) out[pos++] = 0x0a;
  }
  return out;
}

const arg = process.argv[2];
if (arg) {
  // Brief form: path argument in, result to standard output.
  process.stdout.write(reversed(fs.readFileSync(arg)));
} else {
  // Grader form: the only .in file in the input dir, answer beside it
  // as <id>.out in the output dir.
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = fs.readdirSync(inDir).find((n) => n.endsWith(".in"));
  const id = name.slice(0, -3);
  const data = fs.readFileSync(path.join(inDir, name));
  fs.writeFileSync(path.join(outDir, id + ".out"), reversed(data));
}
