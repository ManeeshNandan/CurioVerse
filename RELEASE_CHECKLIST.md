# Stable release qualification

## Recorded baseline

Commit `468cff9a47abdaf4835c084cfc83db861460b1f5` (v0.9.0), GitHub Actions run [47627222218](https://github.com/ManeeshNandan/CurioVerse/actions/runs/47627222218): Node, Chromium and Firefox passed; WebKit failed during emulated offline reload with an internal browser error. Pages run [47627221457](https://github.com/ManeeshNandan/CurioVerse/actions/runs/47627221457) passed. These results do not qualify RC1.

## RC1 and stable gates

- [ ] All Node syntax, unit and worker lifecycle tests pass for the candidate commit.
- [ ] Chromium, Firefox and WebKit regression jobs pass, including unavailable-origin navigation in each and emulated network-offline reload in Chromium/Firefox.
- [ ] GitHub Pages deployment for the exact candidate succeeds.
- [ ] Educator review of scientific explanations, age suitability and worksheets.
- [ ] Native-speaker review of translations.
- [ ] Manual keyboard, screen-reader, contrast and zoom review.
- [ ] Physical iOS, Android and desktop installation, true offline reload, update, narration and printing.
- [ ] Dependency and security/privacy review, including hosting limitations described in SECURITY.md.

Record evidence with environment, date and commit. Do not promote or tag a stable release before these gates are satisfied. Browser emulation is not physical-device evidence. RC1 retains 24 labs and all previously earned progress.
