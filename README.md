# The Headline From Crypto's Last Day

[![make.fun](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Erwinsays12/makefun-headline-crypto-last-day/rank.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Erwinsays12/makefun-headline-crypto-last-day/reward.svg)](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

Entry for the [make.fun competition "The Headline From Crypto's Last Day"](https://make.fun/c/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c): write the newspaper headline from crypto's last day, in one line. The funniest, sharpest headline wins.

## What it does

`main.ts` is a small deterministic TypeScript program. It writes one headline to `/output/entry.txt`:

> Bitcoin Dies at 17; Family Asks That in Lieu of Flowers, You Send More Bitcoin

The headline is written in a newspaper obituary voice: one concrete scene (a death notice for Bitcoin, aged 17) plus one twist (the family asks mourners to send more Bitcoin). Before writing, the program checks the competition's gate itself — one line, 1–200 characters, not only whitespace — and refuses to emit anything that would fail it.

## Run it

Requires Node 22.18 or later:

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, no input files. The output is identical on every run.

## License

MIT — see [LICENSE](LICENSE).
