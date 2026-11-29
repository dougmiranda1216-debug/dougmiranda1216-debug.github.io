# Doug the Computer Guy — Apps

This is Doug Miranda’s public apps hub: a GitHub user site at
[https://dougmiranda1216-debug.github.io/](https://dougmiranda1216-debug.github.io/).

Doug the Computer Guy offers web design and computer services in Grant County, New Mexico. New apps should be added here so they live in one place.

## Apps listed today

- **[Vesper](https://dougmiranda1216-debug.github.io/vesper/)** — study chess with Stockfish. Source: [vesper](https://github.com/dougmiranda1216-debug/vesper). An earlier build also lives at [beam-spring-wave-civic.grok.me](https://beam-spring-wave-civic.grok.me/).
- **[Tape Measure](https://dougmiranda1216-debug.github.io/tape-measure/)** — camera-based AR measuring for Android Chrome. Source: [tape-measure](https://github.com/dougmiranda1216-debug/tape-measure).

This user site is the homepage only. Project sites under `/vesper/` and `/tape-measure/` are served from their own repositories and are not overwritten by this repo.

## Adding a new app

Cards are driven by [`apps.json`](./apps.json). You do not need to edit the HTML.

1. Add a screenshot or card image under `assets/` (a 1200×630 JPEG or PNG works well).
2. Optionally add a small square icon (SVG or PNG).
3. Append an object to the array in `apps.json`:

```json
{
  "id": "my-app",
  "name": "My App",
  "description": "One line about what it does.",
  "url": "https://dougmiranda1216-debug.github.io/my-app/",
  "image": "assets/my-app-card.jpg",
  "icon": "assets/my-app-icon.png",
  "tags": ["Optional label"]
}
```

Optional fields:

- `alternateUrl` and `alternateLabel` — a second text link under the Open button (Vesper uses this for the original grok.me build).
- `icon` and `tags` may be omitted.

4. Commit and push to `main`. GitHub Pages will update the homepage in a minute or two.

`id` is for your own reference; the page does not require it to be unique, but keeping it unique will help later.

## Local preview

```bash
python3 -m http.server 8080 --directory .
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).
