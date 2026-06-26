# Practice Rubric

Score yourself like a reviewer.

## Diagnostic depth - 25 points

- 0-10: Found symptoms only.
- 11-18: Found real issues but weak root cause explanations.
- 19-25: Clearly explained root cause, trigger path, and impact.

## Solution quality - 25 points

- 0-10: Broad rewrites or unrelated changes.
- 11-18: Mostly correct fixes with some unnecessary churn.
- 19-25: Minimal, surgical, well-tested fixes.

## Backward compatibility - 15 points

- 0-5: Changed public API behavior without explanation.
- 6-10: Mostly preserved behavior.
- 11-15: Preserved behavior, documented unavoidable changes.

## Documentation - 15 points

- 0-5: Vague or missing notes.
- 6-10: Explains what changed.
- 11-15: Explains problem, root cause, impact, fix, validation.

## Systems thinking - 20 points

- 0-8: Local bug fixes only.
- 9-15: Mentions scale/security implications.
- 16-20: Discusses migration path, operational tradeoffs, and long-term maintainability.

## Strong practice target

In 90 minutes, aim for:

- 3 atomic commits.
- 3 concise justifications.
- API tests for at least 1 security fix.
- Final note listing important unfixed issues.
