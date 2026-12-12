# Dog Yelp Review

[![make.fun · u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/caplost199/dog-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/caplost199/dog-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

A deterministic program that writes one line (max 199 characters, no trailing
newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt`: a dog's Yelp review of living
with its human — rating, complaints from floor level, and the reason it stays.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dog-out node main.ts
cat /tmp/dog-out/entry.txt
```

If `MAKEFUN_OUTPUT_DIR` is not set, output goes to `/output/entry.txt`.
The program self-checks the line (1–199 characters, single line) and exits
with code 1 if the check fails.
