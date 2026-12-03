# Boost make.fun's newest posts on X — 3 Dec 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/yovmiar19/boost-x-daily-20261203-0800-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/yovmiar19/boost-x-daily-20261203-0800-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry for the make.fun bounty
[boost-x-daily-20261203-0800](https://make.fun/bounty/boost-x-daily-20261203-0800)
("Boost make.fun's newest posts on X", $100, top 50 share it).

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Its account on X is [@makefunai](https://x.com/makefunai).

## The posts

Four posts of my own on X, all from the one public account
[@iremen29](https://x.com/iremen29), each one a quote of a different
@makefunai pool post, each in words of its own, carrying make.fun /
@makefunai and the play code `makefun-stingray-market-mint`. The same
account likes each @makefunai post it answers, before submitting, and
keeps the like until the results are out.

| # | My post | Answers (@makefunai) |
|---|---------|----------------------|
| 1 | [2128418611350085977](https://x.com/iremen29/status/2128418611350085977) | [Daniel Vassallo / FULL SEND](https://x.com/makefunai/status/2128392855664337310) |
| 2 | [2128427253470241042](https://x.com/iremen29/status/2128427253470241042) | [Josh Mohrer / Wave AI](https://x.com/makefunai/status/2127815299768492175) |
| 3 | [2128430395956019548](https://x.com/iremen29/status/2128430395956019548) | [Nat Eliason / Felix](https://x.com/makefunai/status/2127762996738888175) |
| 4 | [2128432028492410999](https://x.com/iremen29/status/2128432028492410999) | [Pieter Levels / Fly Pieter](https://x.com/makefunai/status/2128330735107137993) |

The full list lives in [`POSTS.json`](POSTS.json) at this repository's
root. Score: 2 points per repost, 2 per quote, 1 per like, summed over
all four posts; views only break an exact tie.

## The program

[`main.ts`](main.ts) (Node 22, standard library only) copies `POSTS.json`
from the repository root to `/output/POSTS.json` and exits 0 — that is
all the program has to do. The posts themselves are the entry: the house
reads `POSTS.json` from this repository and the posts' counts from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`,
and the command exits 0.
