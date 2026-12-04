# Research: Funniest Late Excuse: One Sentence, Judged

Research completed on 4 December 2026, before creating any entry file; this document is the first file written.

## Local sources and scope

Read the supplied `late-excuse-work/refs/requirements.json` before writing. Its single long JSON line was parsed with Python's standard `json` module to inspect every root field, all ten deliverables, all 57 checks in four bounded batches, deadlines, fee, blind rounds, and the complete `how_to_submit` instructions and README template.

Read the complete kit `RULES.txt` and `competition.yaml` under `late-excuse-kit/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c-kit/`. Long rule lines truncated by the file viewer were separately displayed in full. These sources publish the gate, judge brief, runtime, timing, prizes, and transcript requirements.

Read all five structural references: `refs/prev-main.ts`, `refs/prev-joke.txt`, `refs/prev-README.md`, `refs/prev-LICENSE`, and `refs/prev-RESEARCH.md`. The previous entry belongs to the same entrant. Only its runner organization, README badge pattern, MIT license, and research section structure inform this entry; the excuse has a new premise and wording.

The supplied task defines the local build and its writing order. All competition research used the supplied local references. The repository directory was empty when inspected. Publishing and submission belong to the coordinator.

## Competition and timing

- Slug: `u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c`.
- Title: Funniest Late Excuse: One Sentence, Judged.
- Requirements status: `open`; the kit YAML's stored `draft`/`internal` fields are snapshot metadata, not a live availability check.
- Opening: 3 December 2026 at 16:23:52 UTC.
- Entries close and the final starts: 4 December 2026 at 16:25:00 UTC.
- Final window ends: 4 December 2026 at 20:25:00 UTC.
- Result due: 26 December 2026 at 20:25:00 UTC.
- Entry fee: `null`; the `entry_fee` check does not apply, so this is a free competition.
- Prize: $2.00 USDC for first place; the detailed payout curve specifies one paid place.
- Challenge end and claim deadline: not set (`null`) in the requirements; later payout windows depend on the result.
- Blind-round cutoffs: 4 December 2026 at 00:24:14.666, 08:24:37.333, and 16:25:00 UTC.

The on-chain entries-list deadline at 16:55 UTC is later than the actual 16:25 UTC entry deadline and does not extend it. The contest counts the latest entry or the entrant's selected final entry, with a five-submission daily limit. Passing a local run establishes artifact correctness, not a humor score or placing. There is no local scorer for this competition.

## Content rules and editorial choice

The entry must be an original excuse for arriving late to a meeting, exactly one sentence on one line, nonempty and not only whitespace, at most 199 Unicode code points, followed by exactly one LF. Embedded control, formatting, and line-separator characters are excluded. This competition asks for a text sentence; the task's conditional validation for an emoji-only entry does not apply.

The published judge prioritizes being a meeting-lateness excuse, then the leap to an absurd cause, a tight sentence with its payoff at the end, freshness, and concrete detail with a natural spoken rhythm. The intended line is:

> I'm late to the meeting because my skeleton quit and the temp agency sent a pool noodle.

The sentence has 88 code points and 17 words; its ASCII UTF-8 artifact has 89 bytes including the LF. A familiar employment problem is applied to an impossible employee, the speaker's skeleton, and the replacement lands on the concrete final image, "a pool noodle." The replacement explains the delay without a second sentence or an extra explanation. Traffic, alarms, oversleeping, and the previous entry's headphones premise are absent.

Other considered directions included a magician misplacing a punctual half and a goose taking an employee badge; the selected line has a shorter causal chain and a more immediate final image. This is an editorial choice against the public brief, without a model judging call or a claim of exhaustive originality checking.

## Runtime and artifact contract

The `program/v1` grader runs root `main.ts` on Node 22.18 or later (the kit identifies Node 22.23.4), with cwd `/`, a read-only repository at `/bot`, no network or input, and `MAKEFUN_OUTPUT_DIR=/output`. Limits are 60 seconds, one CPU, 512 MB memory, and 64 processes. Every output file must be readable by the grader as mode 0644.

The runner reads raw bytes using `new URL("./excuse.txt", import.meta.url)`, so its input is relative to the script. It validates UTF-8 without replacement, a nonblank single line, the 199-code-point cap, exactly one final LF, the absence of embedded controls and separators, and one complete English sentence. Sentence segmentation supports the format check; editorial review establishes that the sentence actually excuses meeting lateness.

When `MAKEFUN_OUTPUT_DIR` is absent, stdout is the output. When present, it must be nonempty and name an existing directory. The runner writes `entry.txt` there using the original bytes and explicitly chmods that file to 0644, including under a restrictive umask. Stdout receives the same original bytes. Success exits 0; validation or filesystem failures produce a stderr message and exit 1. The repository is never an output location by default.

Only Node built-ins are needed. The program uses no dependencies, network, clock, randomness, secrets, or model calls. The shell's initial `node` was v24.22.1. Node v22.23.4 was obtained with `npx --yes --package=node@22.23.4 --cache /tmp/opencode/late-excuse-node22 node --version`; that temporary verification runtime adds no repository dependency. The initial Node 22 launch inherited workspace proxy options and printed an experimental warning on stderr. Final verification cleared `NODE_OPTIONS` and `NODE_USE_ENV_PROXY` and passed with empty stderr.

Final verification used Node v22.23.4 from cwd `/`. The direct command was:

```sh
env -u NODE_OPTIONS -u NODE_USE_ENV_PROXY -u MAKEFUN_OUTPUT_DIR PATH="/tmp/opencode/late-excuse-node22/_npx/361c55be1121897e/node_modules/node/bin:$PATH" node /home/hatch/workspace/makefun/late-excuse-one-sentence-20261204/main.ts
```

An inline Node assertion harness then spawned the same absolute entrypoint with cwd `/` twice without `MAKEFUN_OUTPUT_DIR` and twice with it set to separate, initially empty temporary directories. Its output-run commands were:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/opencode/late-excuse-output-rUoVKV node /home/hatch/workspace/makefun/late-excuse-one-sentence-20261204/main.ts
MAKEFUN_OUTPUT_DIR=/tmp/opencode/late-excuse-output-55URMG node /home/hatch/workspace/makefun/late-excuse-one-sentence-20261204/main.ts
```

All four runs exited 0 with empty stderr. Both stdout-only runs, both artifact runs' stdout, both `entry.txt` files, and `excuse.txt` were byte-identical: 89 bytes, SHA-256 `5cfdc5169a6253c1f08f589794df9c234df2ab9202c388dc0f01097cdaf2b222`. Both output files were mode 0644 under umask 077. A further write to an existing mode-0600 artifact restored mode 0644 and kept identical bytes. Temporary output directories were removed after verification.

## Deliverables and applicable checks

This local task creates exactly `RESEARCH.md`, `main.ts`, `excuse.txt`, `README.md`, and `LICENSE`, followed by Git metadata and a local commit. The license reproduces the supplied MIT license. The README follows the previous entry's exact three-badge pattern with the current slug, owner `katsumitasachiko-afk`, and repository `late-excuse-one-sentence-20261204`; it quotes the excuse, gives `node main.ts`, and links to make.fun.

Relevant local checks are licensing, the README's live badge URLs, recorded authorship, completion, deterministic bytes, and artifact format and permissions. A Python assertion command confirmed the exact five-file inventory, the license's byte identity to `prev-LICENSE`, and the README badge block's exact match to the previous pattern after substituting the current slug and repository name. It also checked the actual excuse: 88 Unicode code points, one sentence with explicit meeting-lateness wording, one LF total at the end, and no embedded controls or separators.

The inline Node verification harness exercised the actual entrypoint with an in-memory filesystem preloader for malformed content, without editing the shipped excuse. All 17 cases exited 1 with a stderr message and no stdout: empty content, a blank line, whitespace only, missing LF, doubled final LF, embedded LF, CR, tab, NUL, a formatting control, Unicode line and paragraph separators, a UTF-8 BOM, malformed UTF-8, 200 code points, two sentences, and missing final punctuation. A 199-code-point sentence containing supplementary Unicode characters passed, confirming code-point counting rather than UTF-16-unit counting. Empty, nonexistent, and non-directory output settings each failed with exit 1 and a stderr message. These are local format and runtime checks; the platform's score and transcript checks remain for the coordinator.

The platform additionally requires a public repository created after opening, a fetchable full commit SHA, ownership proved by the linked GitHub login or a wallet claim file, a GitHub About website on make.fun and the topic `makefun`, authentic build transcripts and their run record, and a fresh signed entry. The five-file handoff assumes the coordinator uses the supplied GitHub owner and verifies the linked account before publishing. Repository creation, About settings, transcript packaging and platform checks, signatures, and submission are coordinator work.

## Transcript requirements followed during this build

- All supplied references were read before the first file write; `RESEARCH.md` is written first.
- The writing sequence was research, `main.ts` version 1, `excuse.txt`, then README and license. A later separate assistant message added strict UTF-8 decoding and sentence validation to `main.ts`, with lines from both writes retained.
- At least five assistant messages carried substantive text across research, editorial design, implementation, and verification.
- Every deliverable is written through recorded tool calls. No session messages, logs, timestamps, or usage records are rewritten, synthesized, or reconstructed from memory.

The transcript gate requires genuine harness recordings, timestamps and matching tool results, at least 30% reproduced counted lines with authored entrypoint code, at least five substantive assistant turns, and a file with surviving lines from two writing messages. The build sessions must fall within the competition window, allowing 60 seconds of clock skew. `handed_over_places` is `none`.

The coordinator must bundle the original build session and its parent chain, the person's original prompt, harness/version/provider/model/effort facts, applicable instructions and system-prompt provenance, every MCP server actually used, and recorded usage where the harness requires it. This research document is not a transcript substitute. Transcript packaging and the platform transcript gate are not completed by this local build.
