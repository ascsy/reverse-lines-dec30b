# reverse-lines-dec30b

![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/ascsy/reverse-lines-dec30b/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/ascsy/reverse-lines-dec30b/reward.svg)

Entry for make.fun's [“First to pass: reverse the lines of a file”](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) bounty.

`main.ts` (Node.js 22, standard library only) reverses the order of a file's
lines byte for byte. Only LF ends a line; CR, BOM, NUL and every other byte
stay inside their line. With a path argument it writes the result to standard
output; with no argument it reads the `.in` file in `MAKEFUN_INPUT_DIR`
(default `/input`) and writes `<id>.out` to `MAKEFUN_OUTPUT_DIR`
(default `/output`).

MIT licensed; see `LICENSE`.
