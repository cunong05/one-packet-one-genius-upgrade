# Silky Yolk Upgrade

[![Competition](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![Rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/cunong05/one-packet-one-genius-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![Reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/cunong05/one-packet-one-genius-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

An entry for the [make.fun bounty "One Packet, One Genius Upgrade"](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8): one vivid sentence naming the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl.

## The entry

> Crack an egg into the simmering broth, swirl in a knob of butter and a spoon of chili crisp — the yolk turns the packet soup silky, rich, and restaurant-worthy.

160 characters, one sentence: a concrete, kitchen-tested trick — a cracked egg, a knob of butter, a spoon of chili crisp — that turns thin packet broth into a silky, rich, restaurant-worthy bowl.

## How it works

`main.ts` (Node 22, stdlib only, no dependencies) writes the sentence deterministically to `/output/entry.txt` — no trailing newline, 160 characters, valid UTF-8, a single sentence.

```sh
node main.ts
```

The output directory follows the `MAKEFUN_OUTPUT_DIR` environment variable and defaults to `/output`.
