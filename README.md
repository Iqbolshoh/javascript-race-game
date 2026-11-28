# Race — typing game

A typing race for the browser: a car drives through a night city, barriers come at it,
each one carrying a word. Type the word and the car swerves past; type fast and the car
speeds up (the road rushes by, the speedometer climbs); stop or stumble and the barrier
gets there first. Three hearts per run.

This is the standalone version of the **Race** game from [itfast.uz/games](https://itfast.uz/games),
written in plain HTML, CSS and JavaScript: no build step, no framework, no dependencies
(only the Inter and JetBrains Mono web fonts are loaded from Google Fonts).

## Features

- 6 levels in two stages (6, 8, 10, 10, 12 barriers, then an endless grand prix)
- Latin or Cyrillic (Uzbek) words, from short words up to long IT terms
- Live speedometer gauge in km/h, score, hearts, sparks, crash shake and nitro flame
- Stars per level (by hearts left), unlocking, best score — saved in `localStorage`
- Sound effects made with the Web Audio API (toggle in the top bar), fullscreen mode
- Interface in Uzbek, Russian and English
- Works on phones: tap the road to bring up the keyboard

## How to run

Open `index.html` in a browser: it works straight from disk (`file://`).
Or serve the folder over HTTP:

```sh
python3 -m http.server 8000
# then open http://127.0.0.1:8000/
```

Any static host works as well (GitHub Pages, Netlify, nginx...).

## Links

- `?level=N` (or `#N`) opens level N directly, e.g. `index.html?level=3`
- `?lang=uz|ru|en` picks the language (default `uz`); the choice is remembered

## Structure

```
index.html        page shell: top bar (exit, title, language, sound, fullscreen) and the stage
css/style.css     design tokens, buttons and the game's gm-* styles
js/core.js        shared helpers: strings, DOM builder, storage, icons, sound, routing, dialogs, level board
js/race.js        the game: words, levels, canvas drawing, typing logic
js/i18n.js        generated bundle of i18n/*.json (loaded with <script>, so file:// works)
tools/build_i18n.py  rebuilds js/i18n.js; --check fails if it is out of date
i18n/uz.json      Uzbek texts
i18n/ru.json      Russian texts
i18n/en.json      English texts
```

Progress is stored under the `itf_games_*` keys (`race_levels`, `race_best`, `race_script`,
`last_level_race`, `sound_enabled`, `lang`).

## Languages

Uzbek (default), Russian and English. Switch with the UZ / RU / EN buttons in the top bar.

The texts live in `i18n/*.json`. After editing them, rebuild the bundle:

```sh
python3 tools/build_i18n.py          # writes js/i18n.js
python3 tools/build_i18n.py --check  # verifies js/i18n.js is up to date
```

## Credits

Part of IT House (itfast.uz) games.

## License

MIT, see [LICENSE](LICENSE).
