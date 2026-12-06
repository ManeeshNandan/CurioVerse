# ✦ CurioVerse

**Make curiosity a superpower.** A free, open-source browser science playground for young explorers (suggested ages 7–12). Change a variable, observe the result, and unlock a discovery star.

## Explore the labs

| Lab | Experiment | Learning concept |
| --- | --- | --- |
| 🏀 Gravity | Drop a ball on Earth, Moon, Mars or Jupiter | Free fall and gravitational acceleration |
| 🪐 Orbit | Change distance and star mass | Circular orbital motion and Kepler's law |
| 💡 Electricity | Change voltage, resistance and switch | Ohm's law and power |
| 🌈 Light | Mix RGB light | Additive color mixing |
| 🧲 Magnet | Change poles and distance | Attraction and repulsion |
| 🌱 Plant | Change available water and light | Resource limitation |

Six discovery missions, responsive layouts, native keyboard-accessible controls, reset buttons, plain-language explanations, local discovery progress, and no external services. All experiments are simplified educational models, not laboratory-grade simulations. No account, analytics, advertising, cookies, backend or database. Only completed lab identifiers are saved in localStorage when available; progress stays in the browser and can be cleared in browser site settings. The hosting provider may process standard connection information.

## Run locally

Open `index.html` in a modern browser, or start a local server:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. There are no package installations or build steps.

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
- `tests/models.test.cjs` — Node.js built-in unit tests

```sh
node --test tests/*.test.cjs
node --check app.js
```

Node.js 22+ recommended for development. The website itself needs no Node.js. The GitHub Actions workflow runs syntax and unit checks on pushes and pull requests.

## Educational notes

Gravity excludes air resistance; orbits are circular and time-compressed; the circuit uses ideal resistance; colors are screen RGB; magnet strength is a qualitative proxy rather than a calibrated magnetic force model; plants use a simplified resource-limitation score. All lab pages explain their limitations.

## Roadmap

Additional labs, teacher lesson plans, multilingual narration and installable offline web app support. These are not included in v0.1.0.

## License

MIT — see [LICENSE](LICENSE).
