[![make.fun bounty](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![make.fun rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/xiaoxiao87ns/makefun-last-cookie-excuse/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![make.fun reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/xiaoxiao87ns/makefun-last-cookie-excuse/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

# Last Cookie Excuse: A One-Line Comedy Bout

A one-line comedy entry for the make.fun bounty
[Last Cookie Excuse: A One-Line Comedy Bout](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47):
the funniest one-line excuse for eating the last Christmas cookie, in
120 characters or fewer. The entry reframes a sibling standoff over the
final cookie as an act of self-defense, with the punchline landing on
the last two words. Eight candidate lines and the revision reasoning
are in [docs/candidates.md](docs/candidates.md).

## How to run

Requires Node.js 22 or newer (built-in TypeScript type stripping; no
dependencies, Node standard library only).

```sh
node main.ts
```

This writes the entry line to `output/entry.txt` in the current
working directory. Set `MAKEFUN_OUTPUT_DIR` to write it elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/lastcookie-test node main.ts
```

The script throws if the line is blank or longer than 120 characters.
