# Security Checklist

## Purpose

This document helps Gooku avoid unsafe frontend code and risky project changes.

## Dependency Safety

- [ ] Do not add new packages without approval.
- [ ] Do not update lock files unless required.
- [ ] Do not use unknown packages for simple tasks.
- [ ] Prefer existing project dependencies.
- [ ] Check for vulnerable packages when dependency changes are required.

## Secret Safety

- [ ] Never hardcode API keys.
- [ ] Never hardcode tokens.
- [ ] Never expose private credentials in frontend code.
- [ ] Use environment variables through the project’s existing configuration.
- [ ] Do not log secrets in console.

## API Safety

- [ ] Do not expose private backend URLs unless already public in config.
- [ ] Validate user input before sending where appropriate.
- [ ] Handle failed requests safely.
- [ ] Do not show raw server errors directly to users unless the project already does this.

## Authentication Safety

- [ ] Do not change auth flows unless the task requires it.
- [ ] Do not store sensitive auth data in unsafe local storage patterns.
- [ ] Follow existing token handling.
- [ ] Preserve logout and session expiration behavior.

## UI Safety

- [ ] Do not render unsafe HTML unless sanitized by an approved existing method.
- [ ] Avoid `dangerouslySetInnerHTML` unless explicitly required and safe.
- [ ] Escape or sanitize user-generated content where needed.

## Form Safety

- [ ] Trim inputs where required.
- [ ] Prevent whitespace-only values where invalid.
- [ ] Validate email, phone, URL, and numeric inputs according to existing rules.
- [ ] Do not trust frontend-only validation as final security.

## Code Safety

- [ ] Do not remove error handling.
- [ ] Do not remove permissions checks.
- [ ] Do not weaken TypeScript types.
- [ ] Do not suppress lint rules without explanation.
- [ ] Do not leave debug code in production files.

## Final Security Rule

When in doubt, preserve the existing security pattern and ask for explicit approval before changing authentication, authorization, dependency, environment, or sensitive data handling.
