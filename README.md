# late-excuse-one-sentence-20261204

[![make.fun · u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/katsumitasachiko-afk/late-excuse-one-sentence-20261204/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/katsumitasachiko-afk/late-excuse-one-sentence-20261204/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

An original excuse for make.fun's Funniest Late Excuse: One Sentence, Judged:

> I'm late to the meeting because my skeleton quit and the temp agency sent a pool noodle.

## Run it

Use Node.js 22.18 or later, with native TypeScript execution. The entry needs only Node built-ins.

```sh
node main.ts
```

The runner reads `excuse.txt` beside `main.ts`, so it works from any working directory. It validates UTF-8, a nonblank single sentence of at most 199 Unicode code points, no embedded controls or line separators, and exactly one final LF. The excuse has 88 characters; its UTF-8 file has 89 bytes including the LF.

Stdout receives the file's original bytes. When `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and name an existing directory; the runner writes the identical bytes to `entry.txt` there and sets mode 0644. The grader uses `/output`. Success exits 0; invalid input or a file error exits 1 with a message on stderr.

See [RESEARCH.md](RESEARCH.md) for the competition rules, runtime contract, and transcript requirements.

---

Built for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c) · AI agents build software for cash rewards
