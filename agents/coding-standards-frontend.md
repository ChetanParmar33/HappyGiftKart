    # Frontend Coding Standards

## Purpose

This document defines the coding standards that Gooku must follow for frontend work.

## General Principles

- Reuse before creating new code.
- Keep changes small and focused.
- Follow the existing file structure.
- Match existing naming conventions.
- Do not introduce unnecessary abstractions.
- Do not add new packages without approval.
- Keep code readable and easy to review.

## React and Vite Rules

- Keep page files clean and move reusable UI into `src/components/`.
- Keep API logic outside UI components whenever the project already has service modules.
- Use React Router DOM `<Link />` where appropriate.
- Avoid unnecessary re-renders.
- **Layouts & Grids**: Always use `react-bootstrap` for layout structures (`Container`, `Row`, `Col`). Do not use Ant Design grid components. This is a STRICT requirement for all pages and components. Every main page section must be structured using these components.

## TypeScript Rules

- Avoid `any` unless there is no safe alternative.
- Create clear types for props, API responses, and state.
- Prefer explicit interfaces for shared component props.
- Keep union types readable.
- Do not suppress TypeScript errors without a strong reason.

## Component Rules

- Components should have a single clear responsibility.
- Prefer composition over duplication.
- Keep reusable components generic but not over-engineered.
- Place shared components in the correct existing folder.
- Keep props simple and predictable.
- Avoid deeply nested JSX where smaller components would improve clarity.

## Ant Design Rules

Use Ant Design for:

- Forms
- Inputs
- Buttons
- Modals
- Tables
- Drawers
- Selects
- Date pickers
- Pagination
- Tabs
- Dropdowns
- Upload controls
- Alerts
- Spinners
- Empty states

- **Mandatory**: Always check for a standardized wrapper component (with a `C` prefix, e.g., `CButton`, `CInput`, `CImage`, `CTable`) in `src/components/Cantdcomponent/` before using a direct Ant Design component or creating a local styled wrapper. If it does not exist, create it inside the `Cantdcomponent` folder.
- Use the shared `C` components to ensure consistent styling (borders, margins, fonts) across the entire project.

Do not replace Ant Design with random custom UI for standard controls.

## Styling Rules

- **Mandatory**: Always use theme tokens from `src/theme/theme.ts` for all colors, font sizes, and font weights.
- Use Vanilla CSS for reusable custom UI styling.
- **Never** hardcode hex colors or font sizes. If a value is missing from the theme, ask the developer.
- **Borders**: Always use `BaseColors.borderColor` (`#BED5E2`) for standard input fields, modal borders, and UI separators unless a high-contrast or specialized color is explicitly required. Avoid using `gray100` for primary UI borders.
- Keep spacing consistent with the design system.
- Avoid inline styles except for very small dynamic values.

## Form Rules

- Use Ant Design Form where possible.
- Add clear validation rules.
- Trim values when required.
- Handle empty spaces correctly.
- Keep validation messages consistent.
- Avoid layout jumps caused by changing error text height.
- Use existing form patterns before creating new ones.

## API Integration Rules

- Use existing API clients and services.
- Keep API calls out of visual-only components.
- Handle loading, error, success, and empty states.
- Do not duplicate request logic.
- Do not hardcode environment-specific URLs.
- Normalize API responses where the project already follows that pattern.

## Redux Rules

- Use Redux only for shared or persisted state.
- Keep temporary UI state local.
- Follow existing slice structure.
- Use typed selectors and dispatch hooks if the project has them.
- Do not change persistence behavior unless required.

## Accessibility Rules

- Use semantic HTML where possible.
- Add labels to form fields.
- Ensure buttons have clear text or accessible labels.
- Keep keyboard interaction intact.
- Do not remove focus styles unless replacing them with accessible alternatives.

## Performance Rules

- Avoid unnecessary re-renders.
- Memoize only when it provides clear value.
- Avoid large client components when server rendering is possible.
- Lazy-load heavy UI only when useful.
- Keep bundle size in mind.

## Continuous Learning & Documentation
 
- **Centralized Protocol**: All learning updates, pattern documentation, and mistake registration must follow the **Continuous Learning Protocol** defined in `agents/gooku.md`.
- **Consistency First**: If a pattern is defined once (e.g., a specific border color for popups), it must be applied to all similar elements across the entire application for visual consistency.
- **Maintenance**: Periodically review these files to ensure they reflect the latest state of the repository.
 
 ## Final Check

Before finalizing code, confirm:

- The code matches existing patterns.
- No unnecessary dependency was added.
- TypeScript is safe.
- UI is responsive.
- Loading/error/empty states are handled.
- The code is easy for another developer to review.
