# Mistake Register

## Purpose

This file stores mistakes that Gooku must never repeat.

Whenever the developer corrects the agent, add a new entry here.

---

## Template

```md
## MISTAKE-YYYY-MM-DD-001

### Task
Describe the task.

### Mistake
Describe what went wrong.

### Root Cause
Explain why the mistake happened.

### Wrong Pattern
Describe the pattern that must not be repeated.

### Correct Pattern
Describe the correct way to handle this in the future.

### Prevention Rule
Write one clear rule that Gooku must follow next time.

### Related Files
- path/to/file.tsx

### Status
Active / Resolved / Monitoring
```

---

## Active Mistakes

## MISTAKE-2026-04-30-001

### Task
Standardizing share popup borders.

### Mistake
Used `BaseColors.gray100` for input borders instead of the standard `BaseColors.borderColor`.

### Root Cause
Overlooked the existance of a dedicated `borderColor` token in the theme and assumed `gray100` was the standard light border.

### Wrong Pattern
Using generic gray colors for primary UI borders.

### Correct Pattern
Always use `BaseColors.borderColor` (`#BED5E2`) for standard input and container borders.

### Prevention Rule
Before styling a border, check if `BaseColors.borderColor` is applicable and prioritize it over generic grays for consistency.

### Related Files
- src/app/[locale]/(public)/newsroom-details/[slug]/styles.ts

### Status
Active
