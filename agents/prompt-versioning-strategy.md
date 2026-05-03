# Prompt Versioning Strategy

## Purpose

This file explains how to safely improve Gooku's prompts over time.

## Versioning Rule

Every major update to `gooku.md` should have a version entry.

Use this format:

```md
## Version X.Y.Z — YYYY-MM-DD

### Reason for Change
Explain why the prompt changed.

### Changes Made
- Change 1
- Change 2

### Mistakes Prevented
- Mistake 1

### Expected Improvement
Explain what should improve.

### Rollback Note
Explain how to undo this if it causes worse output.
```

## When to Update `gooku.md`

Update the main prompt when:

- The agent repeats the same mistake.
- A project rule was missing.
- A coding standard needs stronger wording.
- A new workflow becomes permanent.
- The developer gives a correction that should apply to all future tasks.

## When Not to Update `gooku.md`

Do not update the main prompt for:

- One-time task details
- Temporary design decisions
- API values that may change
- Experimental ideas
- Very small corrections that belong only in `mistake-register.md`

## Prompt Improvement Process

1. Identify the issue.
2. Add the mistake to `mistake-register.md`.
3. Add daily learning to `learning-log.md`.
4. Decide whether the main prompt needs updating.
5. If yes, update `gooku.md` and add a version entry here.
6. Test the new prompt on similar tasks.

## Current Version

## Version 1.0.0 — Initial Setup

### Reason for Change
Initial production-ready setup for the Gooku frontend development agent.

### Changes Made
- Added senior frontend agent identity.
- Added frontend coding standards.
- Added self-learning loop.
- Added mistake memory system.
- Added testing and security checklists.

### Mistakes Prevented
- Generic code generation without checking project patterns.
- Repeating developer corrections.
- Adding unnecessary dependencies.
- Ignoring design system rules.

### Expected Improvement
Gooku should produce more consistent frontend code and improve over time through written memory.
