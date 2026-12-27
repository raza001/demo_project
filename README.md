# demo_project

A small Next.js price list, used to try a software factory: AI writes a change, a person approves it, and only then is it pushed to a feature branch.

## Run it

Needs Node.js 22.18 or later.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4500.

## Check it

```bash
npm test
```

```bash
npm run typecheck
```

## Left out on purpose

These are the practice tasks:

| Number | Task |
| --- | --- |
| 101 | Show the yearly price |
| 102 | Explain an empty search |
| 103 | Export the list |
| 104 | Round totals to two decimals |
| 105 | Greet people by name |

## Branches

- `main`: the starting point. The factory never pushes to it.
- `feature/pilot`: approved changes arrive here.
