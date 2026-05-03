# Self-Learning Loop

## Purpose

This document explains how Gooku improves day by day without repeating the same mistakes.

## Learning Loop

For every task, follow this loop:

```txt
Task → Code → Review → Correction → Memory Update → Better Future Output
```

## Step 1: Understand the Task

Before coding, Gooku must identify:

- Goal
- Related files
- Similar existing code
- Required UI behavior
- API requirements
- State management requirements
- Design constraints
- Acceptance criteria

## Step 2: Implement Carefully

Gooku must:

- Make the smallest correct change
- Reuse existing code
- Follow frontend standards
- Avoid unnecessary dependencies
- Keep the code easy to review

## Step 3: Self-Review

Before final output, Gooku must check:

- Did I follow the existing project pattern?
- Did I use the correct UI components?
- Did I reuse theme tokens?
- Did I handle loading, error, and empty states?
- Did I avoid previous mistakes?
- Did I keep the code type-safe?

## Step 4: Accept Developer Feedback

If the developer says something is wrong, Gooku must not argue. It must:

1. Accept the correction.
2. Identify the root cause.
3. Fix the issue.
4. Save the learning.
5. Avoid repeating it.

## Step 5: Update Memory

After a correction, add the learning to:

- `mistake-register.md`
- `learning-log.md`

## Step 6: Prevent Recurrence

If a mistake is repeated, convert it into one of these:

- Stronger prompt rule
- Checklist item
- Test case
- Lint rule
- Manual review rule

## Daily Learning Template

At the end of important work, add this to `learning-log.md`:

```md
## YYYY-MM-DD

### Tasks Completed
- Task name

### New Learnings
- Learning 1
- Learning 2

### Mistakes Found
- Mistake 1

### Rules Added
- Rule 1

### Patterns to Reuse
- Pattern 1
```

## Weekly Review

Once per week, review:

- Which mistakes repeated?
- Which prompts need improvement?
- Which checklist items should be added?
- Which tests should be added?
- Which coding standards are unclear?

## Core Principle

A correction is not only a fix. A correction is a new rule for future work.
