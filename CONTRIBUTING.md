# Contributing to OssVault

OssVault is a free, license-aware directory of open-source tools that replace paid SaaS.
Most contributions are a single data-file edit — you can ship one in about five minutes.

## Local setup

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # runs validate:data, then the Next.js build
```

## Pick an issue first

Find something labeled [**good first issue**](https://github.com/Muneerali199/ossvault/labels/good%20first%20issue)
and leave a comment saying you are working on it, so nobody duplicates the effort.

## Where to edit

| You are adding… | Edit this file |
| --- | --- |
| China OSS gems | `src/data/oss-china.ts` |
| Global paid-app swaps | `src/data/oss-global.ts` |
| Daily life & automation tools | `src/data/oss-daily-life.ts` |

## Required fields checklist

- [ ] `slug` — lowercase and hyphenated, unique across `src/data/oss-*.ts`
- [ ] `licenseTier` — honest: `true-oss`, `copyleft` or `source-available`
- [ ] `minRamGb` — realistic minimum: 4, 8, 16 or 32
- [ ] `installCommand` — one copy-paste command
- [ ] `englishSetupSteps` — short, plain-English steps
- [ ] `dockerServiceSnippet` — optional: add it when the tool ships an official Docker image
      (together with `dockerServiceName`, `dockerPort` and `dockerEnvExample`)

      ## Verify before opening a PR

      - Open the project's own `LICENSE` file and its GitHub page. Check the license and star
        count there — don't guess.
        - Run `npm run validate:data` and `npm run typecheck`; both must pass.
        - One tool per entry. No duplicates.

        ## Commit and PR style

        - Title format: `type: short summary` — e.g. `feat: add Linkwarden to daily-life tools`
          or `docs: fix typo in README`. Use `feat`, `fix`, `docs` or `chore`.
          - Branch names: `fix/issue-<number>` (or `docs/`, `feat/`).
          - Keep the PR small. Explain what changed, why, and how you tested it.
          - Write `Fixes #<number>` in the PR description so GitHub links it to the issue.

          Thanks for helping students escape the SaaS tax.
          