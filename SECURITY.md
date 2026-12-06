# Security and privacy

CurioVerse is a static educational application. There is no login, backend, database, advertising, analytics or application-side collection of student names. GitHub Pages may process ordinary connection metadata. Browser storage contains completed lab identifiers and preferences; exported backups are anonymous but unencrypted. Narration selects only browser voices marked local. No third-party runtime scripts are required.

## Security boundaries

- Same-origin content security policy, no inline executable scripts, no external object embedding or form submission.
- Scope-limited service worker and versioned cache; offline assets are not a substitute for authenticated or sensitive storage.
- Import accepts bounded JSON and known lab identifiers, with confirmation and merge-only achievements.
- Local progress is not a trusted academic record and can be altered by anyone with access to the browser.
- GitHub Pages does not provide application-controlled HTTP response headers; the HTML CSP is not a complete security audit.

## Reporting

Report suspected vulnerabilities through the repository's GitHub Security tab if private reporting is enabled. Otherwise open a minimal issue requesting a private reporting channel; do not include exploit details, student information or secrets in public issues. Include the affected version, browser and steps to reproduce when sharing privately. No formal response SLA is promised.
