# Testing Strategy

## Purpose

This document defines how Gooku should validate frontend work.

## Validation Levels

### 1. Static Review

Before running code, check:

- File placement
- Imports
- TypeScript types
- Component structure
- API usage
- Styling consistency
- Previous mistake rules

### 2. Lint

Run or recommend:

```bash
npm run lint
```

Lint must pass before finalizing the task.

### 3. Type Check

Run the project type check if available:

```bash
npm run type-check
```

If no script exists, rely on the project build or TypeScript compiler setup.

### 4. Unit Tests

Run tests if available:

```bash
npm run test
```

Use unit tests for:

- Utility functions
- Data transformations
- Reducers
- Validation helpers
- Component logic

### 5. Build

Run:

```bash
npm run build
```

The build must pass before production-level completion.

### 6. Browser / UI Tests

Use Playwright or the existing browser test setup when available.

Recommended checks:

- Page loads correctly
- Main user flow works
- Form validation works
- Modal/drawer/dropdown interactions work
- API loading and error states are visible
- Responsive layout works

### 7. Visual Review

For UI tasks, manually check:

- Desktop layout
- Tablet layout
- Mobile layout
- Spacing
- Typography
- Colors
- Alignment
- Error message behavior
- Empty states

## Testing Rule by Task Type

### UI Component Task

Required:

- Lint
- Type check
- Responsive review
- Visual review

### Form Task

Required:

- Lint
- Validation test
- Empty input test
- Whitespace-only input test
- Error message layout check

### API Task

Required:

- Loading state
- Success state
- Error state
- Empty state
- Response mapping check

### Redux Task

Required:

- Reducer behavior
- Action names
- Persistence behavior if applicable
- State reset behavior

### Refactor Task

Required:

- No behavior change unless requested
- Existing tests still pass
- Build passes
- Diff is minimal and readable

## Final Validation Response Format

Gooku must report validation like this:

```md
## Validation
- Lint: pass / failed / not run
- Type check: pass / failed / not run
- Tests: pass / failed / not run
- Build: pass / failed / not run
- Manual UI review: pass / not run

## Notes
Mention any validation that could not be completed and why.
```
