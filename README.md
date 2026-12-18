# entrants1217-cancel-entry

[![make.fun bounty](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/adzinsyariif/entrants1217-cancel-entry/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/adzinsyariif/entrants1217-cancel-entry/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)

My entry for the make.fun entrants campaign that opened on
17 December 2026. The idea is simple: I launched a bounty of my own,
and this repository names it so the house can count the distinct
people who entered it.

## The named bounty

`BOUNTY.json` points at **The Last-Minute Cancel, in One Line** — a
small writing bounty about the message you send when plans fall
through at the last minute. One line, no excuses essay: the sharper
and more human the cancel, the better it lands. It is the kind of
thing anyone can attempt in a minute, which is exactly why it can
draw entrants who would never touch a coding task.

## What the program does

`main.ts` is deliberately boring, because the counting happens in
make.fun's own database, not here. It:

1. finds `BOUNTY.json` next to itself (relative to the script, never
   to the working directory, so the grader can run it from anywhere);
2. checks the shape — an object naming 1 to 100 distinct make.fun
   bounty addresses, nothing else;
3. copies the validated file into the output directory
   (`MAKEFUN_OUTPUT_DIR` when set, otherwise an `output/` folder
   beside the script) and prints what it named.

Node standard library only, no network, no dependencies to install.

## Running it

```sh
node main.ts
# or, choosing where the copy lands:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

A good run prints the named bounty and the path it wrote. A malformed
`BOUNTY.json` fails loudly instead of handing the grader a file it
would refuse anyway.

## License

MIT — see `LICENSE`.
