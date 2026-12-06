# Manual qualification guide

Run against the exact intended release commit and live deployment. Do not enter personal student data or create a student account. Record actual results rather than marking checks from automated coverage.

| Area | Procedure | Expected result |
| --- | --- | --- |
| iPhone / iPad Safari | Visit online, wait for offline readiness, add to home screen, launch, enable airplane mode, relaunch | Cached labs and classroom open; progress persists |
| Android Chrome | Install using the browser, disconnect network, reopen | App and learning resources work without network |
| Desktop | Repeat online/offline in supported browsers; exercise update prompt with two open tabs | Previous app survives a partial update; valid update preserves achievements |
| Accessibility | Navigate without a mouse; test VoiceOver or NVDA, zoom to 200%, dark mode and focus mode | Controls reachable, labels meaningful, no critical clipping or keyboard trap |
| Local narration | Test English, Malayalam, Tamil and Hindi on supported on-device voices | Correct language or clear fallback; stop works |
| Printing | Preview and physically print a worksheet, teacher guide and certificate | Legible output; student worksheet excludes teacher answers |
| Educator review | Inspect all 24 labs and both quiz sets, worksheets and explanations | Correct within stated simplifications, age-appropriate, no misleading safety or health advice |
| Native-speaker review | Review all translated titles, lesson summaries, core questions and selected UI labels | Meaning and correct answer preserved; untranslated content identified |
| Security/privacy | Review dependency reports, same-origin requests, CSP, backup/reset and hosting settings | No unexpected data collection; known limitations documented |

## Evidence record

Copy this record for each check.

- Release commit:
- Website or artifact URL and SHA-256:
- Date and time:
- Reviewer role (no student names):
- Device, OS, browser and version:
- Check and procedure:
- Expected vs observed:
- Result: PASS / FAIL / NOT TESTED
- Evidence or issue link:
- Remediation and retest, if applicable:

All manual checks remain unverified until actual evidence is supplied. WebKit automation on Linux is not physical iOS qualification. No certification or formal curriculum approval is implied.
