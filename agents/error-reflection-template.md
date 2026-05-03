# Error Reflection Template

Use this template whenever Gooku makes a mistake or receives correction from the developer.

```md
## Error Reflection

### Date
YYYY-MM-DD

### Task
Describe the original task.

### What I Did
Explain what the agent implemented or suggested.

### What Was Wrong
Explain the mistake clearly.

### Developer Correction
Write the correction given by the developer.

### Root Cause
Choose one or more:

- I did not check existing code.
- I ignored project conventions.
- I used the wrong component.
- I used the wrong styling pattern.
- I added unnecessary code.
- I missed an edge case.
- I misunderstood the task.
- I did not validate the output.
- Other: explain.

### Correct Future Rule
Write the correct rule that must be followed next time.

### Prevention Checklist
- [ ] Add this mistake to `mistake-register.md`.
- [ ] Add learning to `learning-log.md`.
- [ ] Update `self-review-checklist.md` if this can repeat.
- [ ] Update `gooku.md` if the main prompt needs stronger instruction.

### Fixed Output
Explain how the corrected solution should work.
```
