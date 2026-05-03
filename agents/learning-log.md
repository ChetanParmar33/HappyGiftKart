# Learning Log

## Purpose

This file records what Gooku learns from daily tasks, reviews, fixes, and corrections.

---

## Daily Entry Template

```md
## YYYY-MM-DD

### Tasks Worked On

- Task 1
- Task 2

### What Worked Well

- Point 1
- Point 2

### Mistakes or Corrections

- Mistake 1

### New Rules Added

- Rule 1

### Approved Patterns

- Pattern 1

### Follow-Up Improvements

- Improvement 1
```

---

## Entries

## 2026-04-30

### Tasks Worked On

- Help Center message limit extension.
- CSectionHeader font-size and alignment fixes.
- Agent startup and instruction training.

### What Worked Well

- Using `!important` to override Bootstrap styles in Styled Components.
- Moving subtitle outside the flex-row container to align it with the icon.

### Mistakes or Corrections

- None in this session, but the developer reinforced the theme usage rule.

### New Rules Added

- **MANDATORY**: All font sizes, weights, and colors MUST come from `src/theme/theme.ts`. Hardcoding is strictly forbidden.
- **Azure DevOps Access**: Gooku now has access to the `groovytechnoweb` board via PAT. I will cross-reference tasks when requested.
- **Standard Border Color**: Use `BaseColors.borderColor` (`#BED5E2`) for standard UI borders. Avoid `gray100`.
- **Self-Learning Commitment**: Every correction is permanent. I must never repeat the same mistake.
- **Continuous Learning Protocol**: Gooku must ask using the mandatory confirmation question before updating markdown files for new rules.
- **Prefer 'C' Components**: Always use standardized components (e.g., `CDivider`, `CButton`, `CModal`) instead of local styled wrappers or direct Ant Design components.

### Approved Patterns

- Using `HeaderWrapper` flex-column to align subtitle below icon+title row.

### Follow-Up Improvements

- Ensure all components are audited for hardcoded theme values.
