[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Rabby66509/black-friday-deal-finder-01-bot/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Rabby66509/black-friday-deal-finder-01-bot/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Friday Finds — a Black Friday deal finder

Built for make.fun's ["Build the best real Black Friday deal finder"](https://make.fun/bounty/black-friday-deal-finder-01) bounty.

34 real Black Friday deals, each found and checked live on 28 November 2026
between 6:12 and 6:40 PM UTC: first on the Slickdeals front page, then again
on its own deal thread, where the sale price and the usual price both had to
match. Every deal carries its store, a link to a search for that exact
product at the store, the time it was checked, the source thread, and the
community score Slickdeals voters gave it.

The site is static files under `app/` with no build step: open
`app/index.html` in a browser (or serve `app/` with any static server).
Search and filters by category, store and discount work; each deal has its
own page, and each carries an honest verdict — Strong deal (45%+ below
list), Good deal (25–44%), or Routine sale (under 25%) — with the reason
stated.

`main.ts` (Node 22) hands the site in: it copies `app/` and `screenshots/`
to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library.
