# 🏎️ Race — Typing Game

A **typing race** for the browser. A yellow car drives through a night city and barriers come at it, each one carrying a word. **Type the word and the car swerves past.** Type fast and the car speeds up — the road rushes by and the speedometer climbs. Stop or stumble, and the barrier gets there first.

Plain **HTML, CSS and JavaScript** — no build step, no framework, no dependencies.

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Canvas-2D-orange.svg?style=for-the-badge" alt="Canvas 2D">
  <img src="https://img.shields.io/badge/Languages-UZ%20%7C%20RU%20%7C%20EN-blue.svg?style=for-the-badge" alt="UZ, RU, EN">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Play](#-how-to-play)
- [Levels](#-levels)
- [Getting Started](#️-getting-started)
- [Links](#-links)
- [Languages](#-languages)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- 🏁 **6 levels in two stages** — from short words up to long IT terms, ending in an endless grand prix.
- 🔤 **Latin or Cyrillic words** — pick the alphabet on the level screen.
- 🚦 **Live speedometer** in km/h, score, three ❤️ hearts, sparks, crash shake and a nitro flame.
- ⭐ **Stars per level** (by hearts left), level unlocking and a best score — saved in `localStorage`.
- 🔊 **Sound effects** made with the Web Audio API (toggle in the top bar) and a fullscreen mode.
- 🗣 **Interface in Uzbek, Russian and English.**
- 📱 **Works on phones** — tap the road to bring up the keyboard.
- 🔒 **Private** — nothing is sent anywhere; the only external request is the Inter / JetBrains Mono web fonts.

## 👀 Screenshots

| Level board | Level 1 — the first barrier |
| :---: | :---: |
| ![Level board](./screenshots/levels.png) | ![Level 1](./screenshots/level-1.png) |

| Level 4 at 102 km/h | Mobile |
| :---: | :---: |
| ![Fast lap with nitro](./screenshots/fast-lap.png) | <img src="./screenshots/mobile.png" alt="Mobile view" width="260"> |

## 🕹 How to Play

1. Open the game and press **Continue** (or pick an unlocked level).
2. A barrier drives towards the car with a word on its sign. The same word is shown under the road.
3. **Type the word** — no space or Enter needed. Typed letters turn green, the next one is highlighted.
4. Finish the word before the barrier reaches the car and the car swerves past it.
5. The faster you type, the faster the car goes; speed also rises every 8 barriers.
6. A barrier that reaches you costs a ❤️. Lose all three and the run is over.
7. Clear every barrier to finish the level — the hearts you kept become stars.

## 🏆 Levels

| Stage | Level | Barriers |
| --- | --- | :---: |
| 1 · Starter speed | Level 1 — Short words | 6 |
| | Level 2 — Acceleration | 8 |
| | Level 3 — Medium distance | 10 |
| 2 · High speed & IT terms | Level 4 — Fast pace | 10 |
| | Level 5 — IT developer | 12 |
| | Level 6 — Endless grand prix | ∞ |

## 🛠️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/js-race-game.git
cd js-race-game
```

### 2️⃣ Run it

Open `index.html` in a browser — it works straight from disk (`file://`).

Or serve the folder over HTTP:

```bash
python3 -m http.server 8000
# then open http://127.0.0.1:8000/
```

Any static host works as well (GitHub Pages, Netlify, nginx…).

## 🔗 Links

| Address | Opens |
| --- | --- |
| `index.html` | the level board |
| `?level=3` (or `#3`) | level 3 directly |
| `?lang=uz` / `ru` / `en` | the interface in that language (default `uz`, remembered) |

## 🗣 Languages

Uzbek (default), Russian and English — switch with the **UZ / RU / EN** buttons in the top bar.

The texts live in `i18n/*.json`. `js/i18n.js` is generated from them so the page also works from `file://`:

```bash
python3 tools/build_i18n.py          # rebuild js/i18n.js after editing i18n/*.json
python3 tools/build_i18n.py --check  # fail if js/i18n.js is out of date
```

## 📂 Project Structure

```
js-race-game/
├── index.html           # Page shell: top bar (exit, title, language, sound, fullscreen) + stage
├── css/
│   └── style.css        # Design tokens, buttons and the game's gm-* styles
├── js/
│   ├── core.js          # Shared helpers: strings, DOM builder, storage, icons, sound, routing, dialogs, level board
│   ├── race.js          # The game: words, levels, canvas drawing, typing logic
│   └── i18n.js          # Generated bundle of i18n/*.json
├── i18n/
│   ├── uz.json          # Uzbek texts
│   ├── ru.json          # Russian texts
│   └── en.json          # English texts
├── tools/
│   └── build_i18n.py    # Rebuilds js/i18n.js (--check verifies it)
├── screenshots/         # Pictures used in this README
├── LICENSE
└── README.md
```

Progress is stored in `localStorage` under the `itf_games_*` keys (`race_levels`, `race_best`, `race_script`, `last_level_race`, `sound_enabled`, `lang`).

## 🤝 Contributing

Contributions are welcome! A few ideas:

- more word lists (English words, programming keywords);
- a ghost car that replays your best run;
- a WPM chart on the result screen.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. After editing `i18n/*.json`, run `python3 tools/build_i18n.py`.
4. Commit, push and open a pull request.

## 📜 License

This project is open-source and available under the [MIT License](./LICENSE). Part of the IT House games at [itfast.uz/games](https://itfast.uz/games).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
