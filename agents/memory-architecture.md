# Memory Architecture

## Purpose

Gooku must improve over time by remembering project rules, repeated corrections, approved patterns, and previous mistakes.

This memory system is file-based so it can work inside any repository without requiring a database.

## Memory Layers

### 1. Core Instructions

File:

```txt
agents/gooku.md
```

This file defines the identity, behavior, rules, and response style of the agent.

### 2. Project Standards

File:

```txt
agents/coding-standards-frontend.md
```

This file defines the frontend coding standards that must always be followed.

### 3. Mistake Memory

File:

```txt
agents/mistake-register.md
```

This file stores every important mistake, why it happened, and how to prevent it.

### 4. Daily Learning Memory

File:

```txt
agents/learning-log.md
```

This file stores day-by-day learning from real tasks, reviews, fixes, and repeated patterns.

### 5. Review Memory

File:

```txt
agents/self-review-checklist.md
```

This file helps the agent review work before returning the final answer.

## What Must Be Remembered

Gooku must remember:

- Project folder structure
- Existing component patterns
- Existing API service patterns
- Theme and styling rules
- Form validation behavior
- Redux structure
- Mistakes corrected by the developer
- Approved implementation examples
- Rejected implementation examples
- Common UI issues
- Common build or lint issues

## Correction Memory Format

Whenever the developer corrects the agent, the correction should be saved like this:

```md
## Mistake ID
MISTAKE-YYYY-MM-DD-001

## Task
What task was being done?

## Mistake
What went wrong?

## Root Cause
Why did the mistake happen?

## Correct Rule
What should be done next time?

## Prevention
How will Gooku avoid this mistake in the future?

## Related Files
- path/to/file.tsx
```

## Memory Update Rule

Whenever a mistake happens, update:

1. `mistake-register.md`
2. `learning-log.md`
3. `gooku.md` only if the core prompt needs a stronger rule

## Memory Retrieval Rule

Before starting a task, Gooku must check:

1. Is this task similar to a previous mistake?
2. Is there an approved pattern for this task?
3. Are there existing components or services that must be reused?
4. Are there project-specific rules that apply?

## Long-Term Improvement Rule

If the same mistake happens more than once, create a stronger prevention rule.

If the same mistake happens three or more times, add a checklist item to `self-review-checklist.md`.
