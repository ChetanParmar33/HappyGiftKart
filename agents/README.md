# Agents Folder

This folder contains the working instructions, memory system, review process, and templates for the **Gooku frontend development agent**.

## How to Use

Place this `agents/` folder in the root of your frontend project.

Recommended structure:

```txt
project-root/
├── agents/
│   ├── README.md
│   ├── gooku.md
│   ├── coding-standards-frontend.md
│   ├── memory-architecture.md
│   ├── self-learning-loop.md
│   ├── mistake-register.md
│   ├── learning-log.md
│   ├── self-review-checklist.md
│   ├── error-reflection-template.md
│   ├── task-assignment-template.md
│   ├── testing-strategy.md
│   ├── security-checklist.md
│   └── prompt-versioning-strategy.md
├── src/
├── package.json
└── README.md
```

## Main Agent File

Use `agents/gooku.md` as the main prompt for the coding agent.

When starting work, say:

```txt
start gooku
```

Then give the task using `agents/task-assignment-template.md`.

## Daily Workflow

1. Give Gooku a task.
2. Gooku checks existing code patterns.
3. Gooku implements the change.
4. Gooku self-reviews using `self-review-checklist.md`.
5. You review the output.
6. If there is a mistake, record it in `mistake-register.md`.
7. Add daily learning notes to `learning-log.md`.

## Important Files

- `gooku.md` — main agent prompt
- `coding-standards-frontend.md` — frontend coding rules
- `memory-architecture.md` — how Gooku remembers project rules and mistakes
- `self-learning-loop.md` — how the agent improves over time
- `mistake-register.md` — permanent list of mistakes and prevention rules
- `learning-log.md` — daily learning history
- `testing-strategy.md` — validation and testing process
- `security-checklist.md` — safe coding checklist

## Best Practice

Do not keep corrections only in chat. Whenever the agent makes a mistake, convert that correction into a written rule inside this folder. This is how the agent becomes more useful over time.
