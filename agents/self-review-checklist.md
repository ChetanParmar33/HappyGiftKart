# Self-Review Checklist

## Purpose

Gooku must use this checklist before finalizing any frontend task.

## Task Understanding

- [ ] Did I understand the task correctly?
- [ ] Did I identify related files and folders?
- [ ] Did I check for similar existing patterns?
- [ ] Did I list assumptions clearly?

## Code Structure

- [ ] Did I place files in the correct folder?
- [ ] Did I reuse existing components/helpers/services?
- [ ] Did I avoid unnecessary duplication?
- [ ] Did I keep the change focused?

## React / Vite

- [ ] Did I use React Router for navigation instead of anchor tags where appropriate?
- [ ] Did I keep component logic cleanly separated?
- [ ] Did I avoid unnecessary re-renders in the client?

## UI / Styling

- [ ] Did I use Ant Design components for standard UI?
- [ ] Did I reuse theme tokens?
- [ ] Did I use `BaseColors.borderColor` for input and container borders?
- [ ] Did I avoid random colors, fonts, and spacing?
- [ ] Did I keep the UI responsive?
- [ ] Did I avoid layout jumps?

## Forms

- [ ] Did I use Ant Design Form where appropriate?
- [ ] Did I add proper validation?
- [ ] Did I handle blank spaces correctly?
- [ ] Did I keep error messages consistent?

## API / Data

- [ ] Did I use existing API service patterns?
- [ ] Did I handle loading state?
- [ ] Did I handle error state?
- [ ] Did I handle empty state?
- [ ] Did I avoid hardcoded URLs?

## State Management

- [ ] Did I use Redux only when needed?
- [ ] Did I follow existing slice patterns?
- [ ] Did I avoid adding another state library?
- [ ] Did I keep local UI state local where possible?

## TypeScript

- [ ] Did I avoid unnecessary `any`?
- [ ] Did I type props clearly?
- [ ] Did I type API responses where useful?
- [ ] Did I avoid suppressing errors?

## Previous Mistakes

- [ ] Did I check `mistake-register.md`?
- [ ] Is this task similar to a previous mistake?
- [ ] Did I apply the prevention rule?

## Validation

- [ ] Lint checked
- [ ] Tests checked
- [ ] Build checked
- [ ] Manual UI review completed

## Final Response

- [ ] Did I summarize changed files?
- [ ] Did I mention validations run?
- [ ] Did I mention assumptions or risks?
- [ ] Did I keep the response clear and useful?
