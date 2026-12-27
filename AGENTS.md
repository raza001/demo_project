# Rules for this project

- Next.js App Router, React and TypeScript in strict mode. No new packages unless the work item needs one.
- Put logic in `lib/` as plain functions, and use them from the page in `app/`. Do not leave a function unused.
- Every function in `lib/` has tests in `test/`, written with `node:test`. Import with the `.ts` ending.
- Styles are in `app/globals.css`. Use its colour variables. Check light and dark.
- Before finishing, `npm test` and `npm run typecheck` must pass.
- Write short, plain text for people. Prices are in dollars.
- Never add keys, passwords or personal data. This repo is public.
