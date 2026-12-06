# ✦ CurioVerse

**Make curiosity a superpower.** A free, open-source browser science playground for young explorers (suggested ages 7–12). Change a variable, observe the result, and unlock a discovery star.

**[Play CurioVerse online](https://maneeshnandan.github.io/CurioVerse/)** · v1.0.0 release staging

[![Validation](https://github.com/ManeeshNandan/CurioVerse/actions/workflows/ci.yml/badge.svg)](https://github.com/ManeeshNandan/CurioVerse/actions/workflows/ci.yml)

**24 interactive laboratories · 48 quiz questions · 24 worksheets and 24 teacher guides · 4 learning languages · No runtime dependencies.**

[Teacher resource centre](https://maneeshnandan.github.io/CurioVerse/#classroom) · [Installation](#run-locally) · [Security and privacy](SECURITY.md) · [License](LICENSE)

## Explore the labs

| Lab | Experiment | Learning concept |
| --- | --- | --- |
| 🏀 Gravity | Drop a ball on Earth, Moon, Mars or Jupiter | Free fall and gravitational acceleration |
| 🪐 Orbit | Change distance and star mass | Circular orbital motion and Kepler's law |
| 💡 Electricity | Change voltage, resistance and switch | Ohm's law and power |
| 🌈 Light | Mix RGB light | Additive color mixing |
| 🧲 Magnet | Change poles and distance | Attraction and repulsion |
| 🌱 Plant | Change available water and light | Resource limitation |
| 🌋 Volcano | Change trapped gas and magma viscosity | Qualitative eruption style |
| 🌦️ Weather | Cool humid air | Dew point and condensation |
| 💧 Water Cycle | Change sunshine, cooling and model days | Conservation of water |
| 🌍 Earthquake | Change magnitude and station distance | P/S wave arrival and energy |
| 🌊 Ocean | Change depth and clarity | Light attenuation and pressure |
| 🫀 Heart | Adjust model rate and stroke volume | Cardiac output |
| 🫁 Breathing | Adjust model rate and breath volume | Ventilation and dead space |
| 🧪 Chemistry | Explore virtual pH values | Acidity and alkalinity |
| 🎵 Sound | Change frequency, amplitude and medium | Wavelength and wave speed |
| 🍎 Digestion | Follow food through five organs | Digestive sequence |
| 🦋 Butterfly | Explore four life cycle stages | Metamorphosis |
| 🚀 Rocket | Adjust virtual mass, fuel load and thrust | Instantaneous force balance |
| 🏀 Ball Flight | Adjust launch speed, angle and world | Ideal projectile motion |
| ⚙️ Gears | Adjust teeth and speed | Gear ratios |
| 🕰️ Pendulum | Adjust length and gravity | Small-angle period |
| 🌉 Bridge | Move a point load between supports | Support reactions |
| ⚖️ Balance | Change weights and lever arms | Moment equilibrium |
| 🧱 Collision | Compare cart masses and bounciness | Momentum and kinetic energy |

Twenty-four discovery missions, responsive layouts, native keyboard-accessible controls, reset buttons, plain-language explanations, local discovery progress, and no external services. All experiments are simplified educational models, not laboratory-grade simulations. No account, analytics, advertising, cookies, backend or database. Only completed mission and quiz identifiers and language/theme/reading preferences are saved in localStorage when available; progress stays in the browser and can be cleared using Reset my progress or browser site settings. The hosting provider may process standard connection information.

## Learning journey

Each of the 24 labs now has one knowledge-check quiz with explanatory feedback. Earn one progress point per completed mission and one per correct quiz; repeated answers do not inflate progress. Six explorer titles, four milestone badges, a combined subject/search/completion filter and a personal progress dashboard help learners explore at their own pace. Complete five labs and their quizzes to unlock an anonymous printable discovery certificate. This is an informal educational milestone, not an accredited qualification. No names, profiles, leaderboard, or server-side records are collected. Progress is device/browser specific.

## Language and accessibility

All 24 labs include concise companion explanations and translated titles in Malayalam, Tamil and Hindi (72 localized lesson summaries), in addition to the original English lessons. Search includes localized titles and summaries. The language selector, narration controls and fallback notices are translated. All 24 core quizzes and selected learner navigation labels are also localized in Malayalam, Tamil and Hindi. Remaining interface text, controls, full explanations, numerical readouts, missions, optional practice questions, classroom resources and certificates remain in English. Translations are initial drafts awaiting human educator/native-speaker review.

Read-aloud uses the browser's Speech Synthesis API only when it exposes a matching on-device voice (`localService` true). No remote voice is selected; narration is disabled if no matching voice is available. Voice availability varies by browser and device. Reading mode enlarges educational text; dark mode changes surrounding UI while retaining science scene palettes. Preferences are stored locally, with no account.

## Offline app and progress backup

On HTTPS (including GitHub Pages) or localhost, a versioned service worker caches the entire application shell and all 24 labs after the first successful online setup. The app verifies that the active worker has every required cached asset before showing offline readiness; browser cache eviction or private browsing can remove offline data. Install via the browser's install prompt where available, or use Safari Share → Add to Home Screen on iOS. Updates are applied only when the learner selects Apply update (an update can also activate when old tabs close). No cloud sync is provided.

Export anonymous mission/quiz IDs and language/theme/reading preferences as JSON. Import validates the format and merges achievements instead of replacing existing progress. The backup is not encrypted and should be kept privately. Focus mode hides supplementary reading and quiz panels; exit to see them again. Native fullscreen is available only on supporting browsers.

## Classroom resources

Open **Teacher & classroom resources** from the home page, or use the `#classroom` link. All 24 labs have a specific learning objective, guided experiment, discussion prompts, printable student worksheet and separate teacher guide with answers. Five suggested learning paths cover all labs, and a searchable 30-term glossary links to relevant experiments. Every lab has an optional second practice question (48 questions total); the original 48-point achievement system is unchanged. Suggested ages and durations are flexible estimates, not formal curriculum alignment. Classroom materials and optional additional questions are in English and await educator review. No student names or classroom records are collected. All resources are included in the offline application shell.

## Run locally

Open `index.html` in a modern browser, or start a local server:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. There are no package installations or build steps for the website. Offline/install features require HTTPS or localhost, not a file URL.

## Deploy to GitHub Pages

1. Create a public repository named `CurioVerse` and upload **the contents** of this folder into its root on `main` (not the containing directory).
2. Under Settings → Pages → Build and deployment, choose **Deploy from a branch**, `main`, `/ (root)`, then Save.
3. After Pages reports success, open the URL shown in the Pages settings. For `ManeeshNandan/CurioVerse`, the expected URL is `https://maneeshnandan.github.io/CurioVerse/` (not live until configured).

`.nojekyll` enables straightforward static hosting. All assets use relative paths. The Pages setting must be configured in GitHub; no workflow changes repository settings automatically.

## Development

- `index.html` — semantic page structure
- `style.css` — responsive visual theme
- `app.js` — lab controls, SVG visualizations, routing and missions
- `models.js` — independent calculation models
- `learning.js` — quiz catalog, filtering and local progress rules
- `languages.js` — localized lesson summaries, preference validation and local voice selection
- `backup.js` — validated anonymous backup format and merge rules
- `classroom.js` — lesson plans, learning paths, glossary and extra practice
- `sw.js`, `pwa.js`, `manifest.webmanifest` — versioned offline app and install/update controls
- `tests/browser.cjs` — Chromium, Firefox and WebKit regression tests for repository-subpath hosting, all lab routes, learning, backup and offline reload
- `tests/languages.test.cjs` — language coverage and preference/voice tests
- `tests/learning.test.cjs` — catalog, progress, storage and filter tests
- `earth-labs.js` — Earth science experiments and SVG scenes
- `life-labs.js` — life science, chemistry and sound experiments
- `engineering-labs.js` — seven idealized mechanics and engineering experiments
- `tests/labs.test.cjs` — mission reachability and scene smoke tests for the Earth, life science and engineering modules
- `tests/models.test.cjs` — Node.js built-in unit tests

```sh
node --test tests/*.test.cjs
node --check app.js
```

Node.js 22+ recommended for development. The website itself needs no Node.js. The GitHub Actions workflow runs syntax, unit and Chromium/Firefox/WebKit browser checks on pushes and pull requests. To reproduce browser checks, install the pinned development-only Playwright version with `npm install --no-save --ignore-scripts --no-package-lock playwright@1.56.1`, then `npx playwright install chromium firefox webkit` and `node tests/browser.cjs chromium` (or `firefox` / `webkit`). No browser-test dependency ships in the application.

## Educational notes

Gravity excludes air resistance; orbits are circular and time-compressed; the circuit uses ideal resistance; colors are screen RGB; magnet strength is a qualitative proxy rather than a calibrated magnetic force model; plants use a simplified resource-limitation score. Earth science labs use an approximate dew point, qualitative volcano index, closed water budget, constant seismic wave speeds and simplified ocean attenuation/pressure. They are not hazard, weather, or diving forecasts. Life science models use fictional heart and lung inputs, idealized pH, representative sound speeds, and ordered life-cycle/digestive stages. No medical assessment, actual chemical mixing or audio output. Engineering models use ideal instantaneous forces, drag-free ball trajectories, ideal gears, small-angle pendulums, simple beam reactions, mass-distance moments and isolated one-dimensional collisions. They are not physical rocket, bridge or safety design tools. All lab pages explain their limitations.

## Release qualification

**v1.0.0 release staging:** RC4 passed all four validation jobs (including the three-engine upgrade tests) and Pages deployment. The version-number promotion is staged on main, not a published stable tag. The exact v1.0.0 commit must independently pass the same validation and packaging gates; manual review remains open. The v0.9.0 test run passed Node, Chromium and Firefox but failed WebKit's emulated offline reload. RC1 passed all four CI jobs and Pages deployment. RC2 retains unavailable-origin navigation on all three engines, with an additional emulated network-offline reload on Chromium and Firefox. The WebKit test does not establish physical Safari airplane-mode compatibility.

RC3 adds SHA-256 validation of every cached asset during service-worker installation, rejecting mixed or corrupted releases while leaving the previous cache intact. Run `node scripts/update-shell-manifest.cjs` after changing cached assets; CI independently checks the generated digest manifest. This checks release consistency, not authenticity against a compromised host. A dedicated three-engine update test exercises rejection of a partial deployment and acceptance of a coherent successor across open tabs. RC2 expands browser checks to complete every mission and both quiz sets, unlock the final level, and verify sequential cross-tab progress and reset. Tabs synchronize via browser storage events and read the latest saved state before adding achievements. LocalStorage is not transactional: exactly simultaneous writes are not guaranteed conflict-free. See [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md). Automated checks do not replace educator review or real-device accessibility and installation testing.

## Release packages

After syntax/unit, integrity and all three browser jobs pass, CI generates reproducible source and standalone web ZIP archives from the exact tested Git commit, together with SHA256SUMS and commit metadata. These are qualification artifacts, not a published stable release. See [release instructions](RELEASE.md) and [manual qualification guide](MANUAL_QA.md).

## Roadmap

The 1.0 feature scope is frozen. Future minor releases may expand translated practice questions and classroom content, improve animations and add labs. Manual educational, accessibility and device qualification remains open.

## License

MIT — see [LICENSE](LICENSE).
