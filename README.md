# One Instant Noodle Pack, One Genius Upgrade

[![make.fun](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993.svg)](https://make.fun/c/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![Rank](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/Nacre04/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/rank.svg)](https://make.fun/c/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![Reward](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/Nacre04/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/reward.svg)](https://make.fun/c/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)

Entry for the [make.fun bounty "One Instant Noodle Pack, One Genius Upgrade"](https://make.fun/c/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993) — one mouth-watering plain-text sentence describing the single best real-world upgrade to turn a packet of instant noodles into a restaurant-grade bowl (maximum 180 characters).

## The entry

> Crack an egg into the just-drained noodles and toss with chili crisp and a knob of butter until the yolk turns glossy and silky, then finish with scallions and lime.

165 characters. The upgrade: a raw egg yolk tossed through hot drained noodles with chili crisp and butter, emulsifying into a glossy, silky sauce — finished with scallions and lime for brightness. Cheap, fast, and it genuinely eats like a restaurant bowl.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry exactly — no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads it back byte-for-byte to verify it. Built-in gate checks mirror the sealed scorer: 1–180 characters, not whitespace-only, a single line, clean UTF-8, ending in sentence punctuation.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/noodle-out node main.ts
cat /tmp/noodle-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
