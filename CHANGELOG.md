# Changelog

## 1.0.0 (release staging; not yet tagged)

- Promoted the qualified RC4 source to the final version number without changing the science models, UI behavior or achievement format.
- Updated offline shell version and verified asset hashes through the existing CI gate.
- Added reproducible source and static-site ZIP packaging, SHA-256 checksums and archive-content verification after all automated test jobs pass.
- Added release and manual qualification instructions. Stable publication remains blocked by exact-commit and manual qualification.

## 1.0.0-rc.4

- Fixed the progress header on every initial or reloaded route, including direct lab and classroom links. The previous update regression showed the default zero-star header even with saved achievements.
- Preserved the full three-engine update regression and added storage assertions and direct-route reload coverage.
- Regenerated the SHA-256 shell manifest for the changed assets. No new labs or stable tag.

## 1.0.0-rc.3

- Added embedded SHA-256 validation for all 17 shell assets, independently verified by Node in CI.
- Reject corrupted or mixed-version offline cache installation without deleting the prior release cache.
- Added deterministic manifest regeneration/check script and three integrity regression tests.
- Added three-engine real service-worker update test covering partial-deployment rejection, coherent update acceptance and cross-tab progress retention.

## 1.0.0-rc.2

- Recorded RC1's successful three-engine CI and Pages deployment.
- Read current saved progress before adding missions, quizzes or importing backups; refresh other open tabs on storage changes, including reset. Exactly simultaneous localStorage writes remain non-transactional.
- Added five progress synchronization tests and full browser completion coverage for all 24 missions, 48 questions, final achievement and sequential two-tab reset/updates.
- Updated release version and qualification checklist; no new labs or stable tag.

## 1.0.0-rc.1

- Feature-frozen release candidate; no new science labs.
- Added explicit release-shell version validation and cache completeness messages before offline readiness is shown.
- Added seven release-policy and worker lifecycle tests.
- Addressed WebKit browser-internal offline reload failure by requiring successful navigation with an unavailable HTTP origin for all engines; retain emulated network-offline reload in Chromium and Firefox. Physical Safari offline qualification remains open.
- Documented prior exact-commit validation evidence and security/privacy reporting.

## 0.9.0

- Localized all 24 core quizzes in Malayalam, Tamil and Hindi with selected learner navigation labels and companion feedback.
- Added controllable pendulum motion and keyboard skip-link routing improvements.
- Scoped offline caches to the repository and added controlled-tab reload on updates.
- Added three localization tests, three-engine browser matrix and release checklist.

## 0.8.0

- Added 24 lab-specific lesson plans, printable student worksheets and teacher guides, five guided learning paths and a searchable 30-term glossary.
- Added 24 optional practice questions without changing the original achievement score.
- Included classroom resources in the offline cache; added seven classroom unit tests and expanded Chromium coverage.
- Classroom resources are English drafts, not an accredited curriculum.

## 0.7.0

- Added install manifest, PNG app icons, repository-scoped versioned offline service worker and explicit update control.
- Added validated anonymous JSON backup/merge, focus mode and optional native fullscreen.
- Added CSP and referrer policy, ten backup/PWA tests and Chromium regression workflow.
- Offline use requires first successful online setup and retained browser storage.

## 0.6.0

- Added 72 concise companion translations for all 24 labs in Malayalam, Tamil and Hindi, including localized titles and search.
- Added opt-in narration using matching on-device voices only, persistent dark theme and larger reading text.
- Added seven automated language/preference/voice-selection tests. Full UI and quizzes remain English; translations await human review.

## 0.5.0

- Added one knowledge-check quiz per lab with explanatory feedback.
- Added local progress dashboard, six explorer titles, four milestones and anonymous printable certificate unlocked after five fully completed labs.
- Added search, subject and completion filters and confirmed reset of local progress.
- Preserved legacy mission storage, added seven learning tests, updated README and CI.

## 0.4.0

- Added seven engineering labs: virtual rocket, ball flight, gears, pendulum, bridge, balance and collisions.
- Added seven model tests and seven mission/scene checks; preserved achievement identifiers.
- Updated navigation, documentation and CI. All seven new scenes update with controls and are not time-stepped animations.

## 0.3.0

- Added six labs: heart, breathing, chemistry, sound, digestion and butterfly life cycle.
- Preserved existing achievement identifiers and browser-only storage.
- Added six calculation tests and eleven mission reachability/scene smoke tests for the Earth and life science modules.
- Updated the homepage, documentation and CI.

## 0.2.0

- Added volcano, weather, water cycle, earthquake and ocean labs with five discovery missions.
- Preserved existing lab progress keys and browser-only storage.
- Added five model tests, including water conservation over the allowed input grid.
- Documented model limitations and linked the GitHub Pages site.

## 0.1.0

- Initial six science labs, missions, responsive UI and CI.
