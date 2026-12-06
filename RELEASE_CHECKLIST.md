# Stable release qualification

## Recorded baseline

Commit `468cff9a47abdaf4835c084cfc83db861460b1f5` (v0.9.0), GitHub Actions run [47627222218](https://github.com/ManeeshNandan/CurioVerse/actions/runs/47627222218): Node, Chromium and Firefox passed; WebKit failed during emulated offline reload with an internal browser error. Pages run [47627221457](https://github.com/ManeeshNandan/CurioVerse/actions/runs/47627221457) passed. These results do not qualify RC1.

## RC1 qualification evidence

Commit `7b9df7957ca04017aecd7cfe151ad3c2d9ad7d49` (RC1), [CI run 47627668816](https://github.com/ManeeshNandan/CurioVerse/actions/runs/47627668816): Node, Chromium, Firefox and WebKit jobs all completed successfully. [Pages run 47627668177](https://github.com/ManeeshNandan/CurioVerse/actions/runs/47627668177) succeeded. WebKit passed unavailable-origin navigation, not emulated airplane mode. Evidence is for RC1 only.

## RC2 and stable gates

- [ ] All Node syntax, unit and worker lifecycle tests pass for the candidate commit.
- [ ] Chromium, Firefox and WebKit regression jobs pass, including unavailable-origin navigation in each and emulated network-offline reload in Chromium/Firefox.
- [ ] Every mission and both quizzes completed through browser controls; final level and sequential cross-tab reset/update pass.
- [ ] GitHub Pages deployment for the exact candidate succeeds.
- [ ] Educator review of scientific explanations, age suitability and worksheets.
- [ ] Native-speaker review of translations.
- [ ] Manual keyboard, screen-reader, contrast and zoom review.
- [ ] Physical iOS, Android and desktop installation, true offline reload, update, narration and printing.
- [ ] Dependency and security/privacy review, including hosting limitations described in SECURITY.md.

Record evidence with environment, date and commit. Do not promote or tag a stable release before these gates are satisfied. Browser emulation is not physical-device evidence. RC2 retains 24 labs and all previously earned progress.
