[![make.fun](https://make.fun/badge/bounty-entrants-daily-20261208-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261208-0000/HasanAsgap/bounty-entrants-daily-20261208/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261208-0000/HasanAsgap/bounty-entrants-daily-20261208/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)

# Bring the most people to the bounties you make on make.fun

Entry for [bounty-entrants-daily-20261208-0000](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
($100 over the top 50, deadline 9 Dec 2026 07:00 WIB).

The entry is the bounties we sponsor ourselves: `BOUNTY.json` at the repository
root names every bounty we want counted, and the house counts their distinct
entrants in make.fun's own database. `main.ts` (Node 22) copies `BOUNTY.json`
unchanged into the output directory — that is all it has to do.

## The winning pattern

Dissected from the official leaderboards of the series
(see `work/DISSECTION.md` in the build notes — the repo itself holds only the
entry). The free era (`bounty-entrants-03`, 75 entries) was won with **many
free one-liner humour bounties**: the winner drew 33,406 entrants across 14
free bounties ($48.20 total prizes, $0 entry fees); the whole top 5 drew
18,000+ entrants each on 6–14 free bounties. The plan here mirrors that:
12 free-to-enter one-line humour bounties, $2 prize each.

## Status: BLOCKED on funding — no bounty launched yet

`BOUNTY.json` currently names no bounty, honestly: launching even one bounty
needs a $2 USDC prize deposit (sponsor terms `min_prize_usd: 2`), and the
entry wallet holds only 0.0857 USDC + 0.0124 SOL. No money is spent without
the owner's word, so nothing is launched until the wallet is topped up
(~$25 USDC + ~0.05 SOL for the full 12-bounty plan) and approved.

Once funded, the 12 bounties in the plan go live (auto-list, ~5 minutes after
each deposit), their addresses go into `BOUNTY.json`, and the entry is
resubmitted — the newest submission before the deadline is the final entry.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
