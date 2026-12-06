# Release procedure

The final version number is staged on main; a stable tag is not yet published.

## Build and verify

1. Identify the exact source commit. Run the existing CI workflow on that commit.
2. Require the unit/syntax/asset-integrity job and all three browser matrix jobs to pass, including update regression.
3. Download the qualification archives from the packaging job. Check SHA256SUMS against the ZIP files. The packaging script verifies that each extracted ZIP member equals the committed source and creates deterministic ZIP metadata.
4. Confirm successful Pages deployment for the same commit and inspect the live application.
5. Complete and record the manual gates in MANUAL_QA.md and RELEASE_CHECKLIST.md. Review known limitations and unresolved defects.

To generate equivalent ZIPs locally from a clean checkout with Git and Python 3:

```sh
python3 scripts/package-release.py --commit HEAD --out dist
cd dist
sha256sum -c SHA256SUMS
```

The web ZIP contains the complete runtime shell plus the worker, license and documentation. Unzip into a directory and host it on HTTPS or localhost. The source ZIP includes all tracked files for development and audit. Neither archive includes browser-test dependencies or personal progress data.

## Publish only after qualification

Create the annotated `v1.0.0` tag on the exact tested commit, not on an untested subsequent documentation commit. Publish the verified ZIPs and SHA256SUMS with release notes that link to the CI and Pages evidence and manual review records. A stable software release is not medical, engineering or academic certification.

If any gate fails, fix the issue, use a new cache version where cached application bytes change, regenerate the manifest, and qualify the new exact commit. Do not force-update an existing published tag.
