# 🏎️ JS Race Game

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/Canvas-2D-orange?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)
![No build step](https://img.shields.io/badge/build-not_needed-lightgrey?style=flat-square)
![Languages](https://img.shields.io/badge/UI-UZ%20%7C%20RU%20%7C%20EN-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**JS Race Game** is a **typing game** for the browser. A yellow car drives through a night city while barriers roll towards it, each one carrying a word on a sign. **Type the word and the car jumps over the barrier.** Type fast and the car speeds up: the road rushes by, speed lines appear and the speedometer climbs to 220 km/h. Stop or make mistakes and the barrier gets there first. You have three hearts. It is plain **HTML, CSS and JavaScript** with a Canvas 2D scene: no framework, no build step, no server code, and it even runs straight from disk.

▶️ **Play it live:** [itfast.uz/games/race](https://itfast.uz/games/race)

![Endless race at full speed](./screenshots/mid-race.png)

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Play](#-how-to-play)
- [Levels and Scoring](#-levels-and-scoring)
- [Getting Started](#-getting-started)
- [Addresses](#-addresses)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## ✨ Features

- ⌨️ **Type to drive**: every barrier carries a word; finish it and the car hops over, sparks flying.
- 🚀 **Speed comes from you**: the speedometer shows your real typing speed (km/h = WPM × 2.2, up to 220), with speed lines and a nitro flame when you are fast.
- 💥 **Crashes that feel like crashes**: a missed barrier shakes the screen, flashes it red, knocks the car back and costs one of three hearts.
- 🏁 **Six levels**: from short three-letter words to long IT terms, plus an endless grand prix that keeps going until the last heart.
- ⭐ **Stars and records**: finish with 3, 2 or 1 hearts left for ⭐⭐⭐, ⭐⭐ or ⭐; your best score is saved and a new record gets its own trophy screen.
- 🔤 **Two alphabets**: Uzbek words in **Latin** or **Cyrillic**, switched on the level board.
- 🗣 **Three interface languages**: Uzbek (default, in the new Latin alphabet with ö, ğ, ş, ç), Russian and English.
- 📱 **Works on phones**: tap the road to bring up the keyboard; the scene scales to the screen.
- ⏸ **Fair pauses**: switching tabs pauses the race instead of crashing you.
- 🔒 **Private**: progress stays in the browser (`localStorage`); nothing is sent anywhere.
- 🔊 **Extras**: Web Audio sound effects with a mute button, fullscreen mode, Back/Forward navigation between levels.
- ⚡ **Zero dependencies**: open `index.html` and start typing.

## 📸 Screenshots

All screenshots come from real races typed in the browser.

| 🗂 Level board (Uzbek UI) | 🚦 Start of a level |
| :---: | :---: |
| ![Level board](./screenshots/levels.png) | ![Start of level 1](./screenshots/start.png) |
| 🔥 **Full speed: speed lines and nitro** | 💥 **Crash into a barrier** |
| ![Mid-race at 220 km/h](./screenshots/mid-race.png) | ![Crash](./screenshots/crash.png) |
| 🏆 **New high score** | 🛑 **Game over under the record** |
| ![New record](./screenshots/high-score.png) | ![Game over](./screenshots/game-over.png) |
| ⭐ **Level complete** | 🔠 **Cyrillic words (Russian UI)** |
| ![Level complete](./screenshots/level-complete.png) | ![Cyrillic race](./screenshots/cyrillic-race.png) |

### 📱 Mobile (390 px)

| Level board | Race |
| :---: | :---: |
| <img src="./screenshots/mobile-levels.png" alt="Mobile: level board" width="260"> | <img src="./screenshots/mobile-race.png" alt="Mobile: race" width="260"> |

## 🕹 How to Play

1. 🔀 Pick the interface language with **UZ / RU / EN** and the word alphabet with **Latin / Cyrillic** on the level board.
2. 📋 Choose a level, or press **Continue** to open the next one.
3. 👀 Read the yellow sign: it belongs to the nearest barrier. The same word is shown large under the road.
4. ⌨️ Type it letter by letter. No space or Enter is needed; the next word starts as soon as one is done.
5. ❌ A wrong key does not move you forward and costs speed (your last few good keys stop counting).
6. 💔 If a barrier reaches the car, you lose a heart. Three crashes end the race.
7. 🏁 At the end you see your score, top speed and accuracy, with **Next level**, **Try again** and **Lesson list**.

## 🎯 Levels and Scoring

| Level | Name | Goal |
| --- | --- | --- |
| 1 | Short words | 6 barriers |
| 2 | Acceleration | 8 barriers |
| 3 | Medium distance | 10 barriers |
| 4 | Fast pace | 10 barriers |
| 5 | IT developer | 12 barriers |
| 6 | Endless grand prix | as many as you can |

| Rule | Value |
| --- | --- |
| Hearts | 3 per race |
| ⭐⭐⭐ / ⭐⭐ / ⭐ | level finished with 3 / 2 / 1 hearts left |
| Unlocking | finishing a level opens the next one |
| Score | every word adds its length × the current speed level |
| Speed | barriers come faster on higher levels and every 8 cleared barriers |
| Accuracy | correct keys ÷ all keys |

The Latin words are Uzbek words without the new-alphabet letters ö, ğ, ş and ç, so all of them can be typed on a plain US QWERTY keyboard. The Cyrillic words need a Cyrillic (Uzbek or Russian) layout.

## 🚀 Getting Started

Open `index.html` in a browser. It works straight from disk (`file://`).

Or serve the folder with any static server:

```sh
git clone https://github.com/Iqbolshoh/javascript-race-game.git
cd javascript-race-game
python3 -m http.server 8000
# open http://127.0.0.1:8000/
```

It runs as is on GitHub Pages or any static host. The only external request is the optional Google Fonts stylesheet (Inter, JetBrains Mono).

`i18n/*.json` are the source of the interface strings. The bundle `js/i18n.js` is generated from them, so the page also works from `file://`, where `fetch()` is blocked:

```sh
python3 tools/build_i18n.py          # rebuild js/i18n.js after editing i18n/*.json
python3 tools/build_i18n.py --check  # fail if the bundle is out of date
```

## 🔗 Addresses

| Address | Opens |
| --- | --- |
| `index.html` | the level board |
| `?level=3` | level 3 straight away (`#3` works too) |
| `?lang=ru` | the interface in Russian (`uz`, `ru`, `en`) |

The browser's Back and Forward buttons move between the level board and levels.

## 🗂 Project Structure

```
javascript-race-game/
├── index.html        # top bar (exit, title, UZ/RU/EN, sound, fullscreen) + game stage
├── css/
│   └── style.css     # colour tokens, top bar, level board, HUD, race stage, result window
├── js/
│   ├── core.js       # shared helpers: t(), el(), storage, icons, stars, sounds, modal, level board, routing
│   ├── race.js       # word lists, levels, game loop, Canvas drawing, scoring
│   └── i18n.js       # generated from i18n/*.json
├── i18n/             # uz.json, ru.json, en.json interface strings
├── tools/
│   └── build_i18n.py # bundles i18n/*.json into js/i18n.js
└── screenshots/      # pictures used in this README
```

Saved data (`localStorage`): `itf_games_race_levels` (unlocked level, stars), `itf_games_race_best`, `itf_games_race_script`, `itf_games_last_level_race`, `itf_games_sound_enabled`, `itf_games_lang`.

## 🛠 Tech Stack

- 🧱 **HTML5**: one page with a top bar and a live game stage.
- 🎨 **CSS3**: custom properties, flexbox and grid, responsive layout for desktop and phones.
- 🖌 **Canvas 2D**: the night city, road, barriers, car, sparks and speed lines, drawn every frame with `requestAnimationFrame`.
- ⚙️ **Vanilla JavaScript**: no framework; Web Audio for sounds, the History API for routing, `localStorage` for progress.
- 🖼 **SVG**: icons from [Lucide](https://lucide.dev) (ISC) and the speedometer gauge.
- 🐍 **Python 3**: one small script that bundles the JSON strings.

Part of the IT House games at [itfast.uz/games](https://itfast.uz/games).

## 🤝 Contributing

Ideas and fixes are welcome: new word lists, more levels, a two-player mode, car skins.

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. 🔧 After editing `i18n/*.json`, rebuild the bundle with `python3 tools/build_i18n.py`.
4. 📬 Commit, push and open a pull request.

## 📄 License

MIT, see [LICENSE](LICENSE).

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
