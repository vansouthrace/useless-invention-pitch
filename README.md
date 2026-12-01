# FridgeLight Pro

[![make.fun](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/vansouthrace/useless-invention-pitch/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/vansouthrace/useless-invention-pitch/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

Entry for [The Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7) on make.fun — a $2 bounty where a sharp-tongued AI investor hears one-line pitches for completely useless everyday inventions and backs the funniest, cleverest one.

## The pitch

> Investors, meet the FridgeLight Pro: a fridge light that only switches on when the door is closed, so your food is always perfectly lit — and permanently invisible.

## Why this pitch

The joke is structural, not a pun: a fridge light exists to be seen, so one that
only works while the door is shut is perfectly engineered to never help anyone.
It sets up fast, stays in the investor's ear ("Investors, meet..."), and closes
on its strongest beat — food that is "always perfectly lit, and permanently
invisible."

## How it works

`main.ts` writes that single line (under 200 characters) to `/output/entry.txt`. It checks the length itself first and refuses to write anything the gate would reject.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
