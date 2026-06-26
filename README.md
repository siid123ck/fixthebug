# Fitxaa Platform Assessment Practice

This is a 90-minute full-stack platform audit practice repo inspired by real assessment formats for senior/full-stack platform engineering roles.

You are given a small Fitxaa ecommerce application with issues across:

- Security
- Performance
- Reliability
- Developer tooling
- Backward compatibility

Your job is not to build new features. Your job is to audit, diagnose root causes, and make minimal targeted fixes without breaking existing behavior.

## Product context

Fitxaa is a fitness clothing ecommerce brand: **Performance gym wear built for everyday athletes.**

MVP features represented in this repo:

- Product catalogue
- Product details
- Cart and checkout
- Customer login
- Order history
- Admin order management
- Payment webhook

## Stack

- pnpm monorepo
- API: Node.js, Express, TypeScript
- Web: React, Vite, TypeScript
- Tests: Vitest, Supertest, Testing Library
- Data: in-memory seed data to keep the exercise self-contained

## Setup

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm build
```

Run the API:

```bash
pnpm --filter @fitxaa/api dev
```

Run the web app:

```bash
pnpm --filter @fitxaa/web dev
```

Default login accounts:

```txt
admin@fitxaa.dev / Password123!
maya@example.com / Password123!
zade@example.com / Password123!
```

## Assessment instructions

Time limit: **90 minutes**

Deliverables:

1. Atomic commits, one issue per commit.
2. Brief written justification for each fixed issue.
3. Notes for important issues you found but did not fix.
4. Evidence that tests/build/typecheck were run.

## What to look for

| Area | What to look for |
|---|---|
| Security | auth bypass, weak JWT/session handling, exposed secrets, missing input validation, unsafe CORS, SQL/NoSQL injection, XSS, CSRF, IDOR |
| Performance | N+1 queries, unnecessary re-renders, missing pagination, repeated API calls, blocking async code, unbounded loops |
| Reliability | missing error handling, race conditions, bad retries, non-idempotent APIs, silent failures, broken edge cases |
| Developer tooling | broken scripts, missing env validation, flaky tests, bad TypeScript config, failing CI-like checks |
| Backward compatibility | fixes should preserve public API behavior unless the behavior is unsafe or explicitly broken |

## Candidate workflow

Suggested 90-minute split:

1. **0-10 min:** install, run tests, inspect architecture.
2. **10-25 min:** identify highest-impact issues.
3. **25-70 min:** fix 2-4 issues surgically.
4. **70-85 min:** run test/typecheck/build verification.
5. **85-90 min:** finalize notes.

## Documentation template

Use this for each fix:

```md
## fix(scope): short title

### Problem
What was broken?

### Root Cause
Why did it happen?

### Impact
Security/performance/reliability/developer impact.

### Fix
What changed and why this is the minimal safe fix.

### Validation
Commands/tests/manual checks run.
```

## Important rule

Do not rewrite the app. Make minimal, targeted fixes. A strong solution to 2-4 high-impact issues is better than a shallow pass over 10 issues.
