/*
 * Race — type the barrier's word before the car hits it.
 * Ported unchanged from itfast.uz/games (public/js/games.js, RaceGame);
 * the shared helpers come from js/core.js (window.ITF).
 */
(function () {
    'use strict';

    var t = window.ITF.t, el = window.ITF.el, store = window.ITF.store, icon = window.ITF.icon,
        stars = window.ITF.stars, Sound = window.ITF.Sound, setRoute = window.ITF.setRoute,
        modal = window.ITF.modal, howTo = window.ITF.howTo, lessonBoard = window.ITF.lessonBoard,
        escapeHtml = window.ITF.escapeHtml, normalizeChar = window.ITF.normalizeChar;

    // A car on a road; barriers drive at it, each carrying a word. Type the word and the
    // car swerves past; type fast and the car speeds up (the road rushes by, the
    // speedometer climbs); stop or stumble and it slows — the barrier gets there first
    // and the car crashes into it. Three hearts, speed rises every 8 barriers.
    var RACE_WORDS = {
        latin: [["it", "un", "oq", "ot", "uy", "oy", "fil", "qon", "uch", "kuz", "muz", "bir", "yuz", "ari", "ota", "osh", "ish", "vue", "kul", "css", "nok", "bit", "yol", "sut", "til", "gul", "qol", "nol", "suv", "tez", "qor", "tuz", "non", "yer", "kod", "ona", "kun", "yoz", "web", "o'n", "bog'", "bo'r", "uzun", "dala", "olma", "kino", "dars", "oila", "sher", "eski", "soat", "ko'l", "ilon", "stol", "satr", "bayt", "qo'y", "ikki", "choy", "blog", "stul", "tosh", "chat", "rasm", "matn", "kema", "olov", "sayt", "soch", "qora", "ayiq", "tog'", "like", "anor", "html", "ko'z", "tish", "besh", "post", "olti", "qush", "disk", "bosh", "ming", "bola", "uzum", "ko'k", "fayl", "link", "plus", "oyoq", "bo'ri", "to'rt", "o'yin"], ["tulki", "sabzi", "slayd", "osmon", "gilos", "klass", "qator", "sanoq", "oylik", "sariq", "katak", "tuzli", "react", "vatan", "login", "video", "shart", "baliq", "tizim", "sport", "tuxum", "piyoz", "savol", "bahor", "email", "doska", "kitob", "somsa", "bugun", "tugma", "ilova", "bilim", "yangi", "sovuq", "aqlli", "yetti", "gilam", "daryo", "ekran", "devor", "yozgi", "bozor", "echki", "sigir", "tovuq", "bulut", "issiq", "quyon", "kecha", "meros", "yurak", "sekin", "hafta", "menyu", "sumka", "belgi", "kuzgi", "raqam", "qisqa", "lampa", "qizil", "katta", "parol", "eshik", "audio", "ustoz", "javob", "karam", "qalam", "qovun", "ustun", "olcha", "quloq", "kalit", "papka", "minus", "lagmon", "poyezd", "futbol", "ertaga", "go'sht", "suzish", "oshpaz", "o'rdak", "daraxt", "yillik", "github", "kamera", "o'qish", "dehqon", "yulduz", "grafik", "shakar", "tarvuz", "sahifa", "dastur", "shahar", "python", "yozish", "jadval", "mehnat", "server", "konsol", "guruch", "lug'at", "yashil", "tarmoq", "obyekt", "qaymoq", "shamol", "ko'cha", "sun'iy", "dengiz", "daftar", "kichik", "buyruq", "qishki", "do'kon", "qurish", "qattiq", "quyosh", "bayroq", "kulish", "massiv", "loyiha", "shirin", "karnay", "mushuk", "deraza", "ruchka", "kuchli", "quvnoq", "sanash", "maktab", "signal", "talaba", "xotira", "natija", "qiymat", "pushti", "sensor", "yaxshi", "sakkiz", "sevimli", "to'plam", "chumoli", "kontent", "versiya", "to'qqiz", "ertalab", "sichqon", "qidiruv", "laravel", "sayohat", "avtobus", "axborot", "formula", "telefon", "bulutli", "printer", "shartli", "sakrash", "backend", "adaptiv", "yumshoq", "brauzer", "qishloq", "chizish", "yomg'ir", "o'ynash", "ro'yxat", "bodring", "achchiq", "monitor", "mashina", "ma'lumot", "do'stlik", "o'quvchi", "ta'minot"], ["parametr", "internet", "yugurish", "samolyot", "funksiya", "muhandis", "planshet", "argument", "dorixona", "mehribon", "quruvchi", "terminal", "operativ", "shaftoli", "prototip", "mantiqiy", "chiroyli", "dasturiy", "algoritm", "veb-sayt", "shifokor", "frontend", "saralash", "kitobxon", "dizayner", "mikrofon", "hisoblash", "kechqurun", "kutubxona", "responsiv", "dasturchi", "komponent", "shifrlash", "intellekt", "shifoxona", "freymvork", "moderator", "arifmetik", "interfeys", "velosiped", "rekursiya", "haydovchi", "kompyuter", "diagramma", "serverlar", "animatsiya", "protsessor", "dasturlash", "o'qituvchi", "javascript", "takrorlash", "operatsion", "sertifikat", "klaviatura", "tranzaksiya", "kompilyator", "yangilanish", "o'zgaruvchi", "neyrotarmoq", "universitet", "ma'lumotlar", "elektronika", "texnologiya", "avtorizatsiya", "interpretator", "foydalanuvchi", "administrator", "robototexnika", "kiberxavfsizlik", "mikrokontroller", "inkapsulyatsiya", "autentifikatsiya"]],
        cyr: [["ит", "ун", "оқ", "от", "уй", "ой", "фил", "қон", "уч", "куз", "муз", "бир", "юз", "ари", "ота", "ош", "иш", "кул", "нок", "бит", "ёл", "сут", "тил", "гул", "қол", "нол", "сув", "тез", "қор", "туз", "нон", "ер", "код", "она", "кун", "ёз", "ўн", "боғ", "бўр", "узун", "дала", "олма", "кино", "дарс", "оила", "шер", "эски", "соат", "кўл", "илон", "стол", "сатр", "байт", "қўй", "икки", "чой", "стул", "тош", "расм", "матн", "кема", "олов", "сайт", "соч", "қора", "айиқ", "тоғ", "анор", "кўз", "тиш", "беш", "олти", "қуш", "диск", "бош", "минг", "бола", "узум", "кўк", "файл", "оёқ", "бўри", "тўрт", "ўйин"], ["тулки", "сабзи", "слайд", "осмон", "гилос", "класс", "қатор", "саноқ", "ойлик", "сариқ", "катак", "тузли", "ватан", "видео", "шарт", "балиқ", "тизим", "спорт", "тухум", "пиёз", "савол", "баҳор", "доска", "китоб", "сомса", "бугун", "тугма", "илова", "билим", "янги", "совуқ", "ақлли", "етти", "гилам", "дарё", "экран", "девор", "ёзги", "бозор", "эчки", "сигир", "товуқ", "булут", "иссиқ", "қуён", "кеча", "мерос", "юрак", "секин", "ҳафта", "меню", "сумка", "белги", "кузги", "рақам", "қисқа", "лампа", "қизил", "катта", "парол", "эшик", "аудио", "устоз", "жавоб", "карам", "қалам", "қовун", "устун", "олча", "қулоқ", "калит", "папка", "минус", "лагмон", "поезд", "футбол", "эртага", "гўшт", "сузиш", "ошпаз", "ўрдак", "дарахт", "йиллик", "камера", "ўқиш", "деҳқон", "юлдуз", "график", "шакар", "тарвуз", "саҳифа", "дастур", "шаҳар", "ёзиш", "жадвал", "меҳнат", "сервер", "консол", "гуруч", "луғат", "яшил", "тармоқ", "обект", "қаймоқ", "шамол", "кўча", "сунъий", "денгиз", "дафтар", "кичик", "буйруқ", "қишки", "дўкон", "қуриш", "қаттиқ", "қуёш", "байроқ", "кулиш", "массив", "лойиҳа", "ширин", "карнай", "мушук", "дераза", "ручка", "кучли", "қувноқ", "санаш", "мактаб", "сигнал", "талаба", "хотира", "натижа", "қиймат", "пушти", "сенсор", "яхши", "саккиз", "севимли", "тўплам", "чумоли", "контент", "версия", "тўққиз", "эрталаб", "сичқон", "қидирув", "саёҳат", "автобус", "ахборот", "формула", "телефон", "булутли", "принтер", "шартли", "сакраш", "адаптив", "юмшоқ", "браузер", "қишлоқ", "чизиш", "ёмғир", "ўйнаш", "рўйхат", "бодринг", "аччиқ", "монитор", "машина", "маълумот", "дўстлик", "ўқувчи", "таъминот"], ["параметр", "интернет", "югуриш", "самолёт", "функсия", "муҳандис", "планшет", "аргумент", "дорихона", "меҳрибон", "қурувчи", "терминал", "оператив", "шафтоли", "прототип", "мантиқий", "чиройли", "дастурий", "алгоритм", "веб-сайт", "шифокор", "саралаш", "китобхон", "дизайнер", "микрофон", "ҳисоблаш", "кечқурун", "кутубхона", "респонсив", "дастурчи", "компонент", "шифрлаш", "интеллект", "шифохона", "фреймворк", "модератор", "арифметик", "интерфейс", "велосипед", "рекурсия", "ҳайдовчи", "компютер", "диаграмма", "серверлар", "аниматсия", "протсессор", "дастурлаш", "ўқитувчи", "такрорлаш", "оператсион", "сертификат", "клавиатура", "транзаксия", "компилятор", "янгиланиш", "ўзгарувчи", "нейротармоқ", "университет", "маълумотлар", "электроника", "технология", "авторизатсия", "интерпретатор", "фойдаланувчи", "администратор", "робототехника", "киберхавфсизлик", "микроконтроллер", "инкапсулятсия", "аутентификатсия"]]
    };

    var RACE_LEVELS = [
        { targetCount: 6, tier: 0, speedKmh: 45, title: 'race_level_1' },
        { targetCount: 8, tier: 0, speedKmh: 60, title: 'race_level_2' },
        { targetCount: 10, tier: 1, speedKmh: 75, title: 'race_level_3' },
        { targetCount: 10, tier: 1, speedKmh: 90, title: 'race_level_4' },
        { targetCount: 12, tier: 2, speedKmh: 105, title: 'race_level_5' },
        { targetCount: 20, tier: 2, speedKmh: 115, title: 'race_level_6', endless: true }
    ];

    function RaceGame(root) {
        this.root = root;
        this.raf = null;
        this.script = store.get('race_script', 'latin');
        this.render();
    }

    RaceGame.prototype.progress = function () {
        return store.get('race_levels', { unlocked: 0, stars: {} });
    };

    RaceGame.prototype.stop = function () {
        if (this.raf) cancelAnimationFrame(this.raf);
        this.raf = null;
        if (this.onVis) document.removeEventListener('visibilitychange', this.onVis);
        if (this.onResize) window.removeEventListener('resize', this.onResize);
        if (this.globalKeyFocus) window.removeEventListener('keydown', this.globalKeyFocus);
        if (this.input) this.input.blur();
        this.running = false;
    };

    RaceGame.prototype.render = function () {
        this.stop();
        setRoute('race', null);
        var self = this;
        var prog = this.progress();
        var best = store.get('race_best', 0);
        var seg = el('div', { class: 'gm-seg', role: 'group', 'aria-label': t('race_script') });
        [['latin', t('race_latin')], ['cyr', t('race_cyr')]].forEach(function (o) {
            seg.appendChild(el('button', { type: 'button', class: 'gm-seg-btn' + (self.script === o[0] ? ' is-active' : ''), text: o[1], onclick: function () { Sound.play('click'); self.script = o[0]; store.set('race_script', o[0]); self.render(); } }));
        });
        var extraBox = el('div', { class: 'flex flex-col items-center gap-2 my-2' }, [
            el('div', { class: 'gm-layout-row' }, [el('span', { class: 'gm-sub', text: t('race_script') + ':' }), seg]),
            el('p', { class: 'gm-sub', html: icon('trophy', 'gm-ic gm-ic-sm') + ' ' + escapeHtml(t('bin_best')) + ': <strong>' + best + '</strong>' })
        ]);
        var items = RACE_LEVELS.map(function (lv, i) {
            return {
                title: t(lv.title),
                short: t('level_n', { n: i + 1 }),
                open: i <= prog.unlocked,
                stars: prog.stars[i] || 0
            };
        });
        var nodes = lessonBoard({
            items: items, unitLabel: t('unit_levels'),
            stages: [
                { from: 0, to: 3, name: t('race_stage_1') },
                { from: 3, to: RACE_LEVELS.length, name: t('race_stage_2') }
            ],
            extra: extraBox,
            onOpen: function (i) { self.start(i); },
            onReset: function () { store.del('race_levels'); self.render(); }
        });
        this.root.replaceChildren.apply(this.root, [howTo('race')].concat(nodes));
    };

    RaceGame.prototype.start = function (index) {
        var self = this;
        this.stop();
        if (typeof index !== 'number' || index < 0 || index >= RACE_LEVELS.length) index = 0;
        this.levelIndex = index;
        setRoute('race', index + 1);
        store.set('last_level_race', index + 1);

        var lv = RACE_LEVELS[index];
        this.targetCount = lv.targetCount;
        this.targetTier = lv.tier;

        this.hud = {
            speed: el('strong', { text: '0' }),
            score: el('strong', { text: '0 / ' + this.targetCount }),
            level: el('strong', { text: t('level_n', { n: index + 1 }) }),
            hearts: el('span', { class: 'gm-race-hearts' })
        };
        this.gauge = el('div', { class: 'gm-gauge', html: '<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#e2e7f1" stroke-width="10" stroke-linecap="round"/><path class="gm-gauge-arc" d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#fec900" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/><g class="gm-gauge-needle"><line x1="60" y1="62" x2="60" y2="20" stroke="#021a5a" stroke-width="4" stroke-linecap="round"/></g><circle cx="60" cy="62" r="6" fill="#021a5a"/></svg>' });
        var hud = el('div', { class: 'gm-stats gm-race-hud' }, [
            el('div', { class: 'gm-stat gm-race-speed' }, [this.gauge, el('div', null, [this.hud.speed, el('span', { text: t('race_kmh') })])]),
            el('div', { class: 'gm-stat' }, [this.hud.score, el('span', { text: t('bin_score') })]),
            el('div', { class: 'gm-stat' }, [this.hud.level, el('span', { text: t('bin_level') })]),
            el('div', { class: 'gm-stat gm-race-hearts-box' }, [this.hud.hearts])
        ]);

        var top = el('div', { class: 'gm-play-head' }, [
            el('button', { type: 'button', class: 'gm-icon-btn', 'aria-label': t('back'), html: icon('list'), onclick: function () { Sound.play('click'); self.render(); } }),
            el('div', { class: 'gm-play-title' }, [
                el('p', { class: 'gm-kicker', text: t('level_n', { n: index + 1 }) }),
                el('p', { class: 'gm-play-name', text: t(lv.title) })
            ]),
            el('button', { type: 'button', class: 'gm-icon-btn', 'aria-label': t('retry'), html: icon('rotate'), onclick: function () { Sound.play('click'); self.start(index); } })
        ]);

        this.canvas = el('canvas', { class: 'gm-race-canvas', 'aria-label': t('game_race') });
        this.input = el('textarea', { class: 'gm-input', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', rows: '1', 'aria-label': t('tap_to_type') });
        this.input.addEventListener('input', function () {
            var typed = Array.from(self.input.value);
            self.input.value = '';
            typed.forEach(function (ch) { self.press(normalizeChar(ch)); });
        });
        this.input.addEventListener('keydown', function (e) { if (e.key === 'Tab' || e.key === 'Enter') e.preventDefault(); });
        this.focusHint = el('button', { type: 'button', class: 'gm-focus', html: icon('keyboard') + '<span>' + escapeHtml(t('tap_to_type')) + '</span>', onclick: function () { self.input.focus(); } });
        this.stage = el('div', { class: 'gm-race-stage', onclick: function () { self.input.focus(); } }, [this.canvas, this.focusHint, this.input]);
        this.input.addEventListener('focus', function () { self.stage.classList.add('is-focused'); });
        this.input.addEventListener('blur', function () { self.stage.classList.remove('is-focused'); });
        this.wordLine = el('p', { class: 'gm-race-word', 'aria-live': 'polite' });

        this.root.replaceChildren(top, hud, this.stage, this.wordLine, el('p', { class: 'gm-hint', text: t('race_hint') }));

        this.state = {
            t: 0, last: null, lives: 3, score: 0, level: 1, cleared: 0, errors: 0, typed: 0,
            hits: [], obstacles: [], roadOffset: 0, shake: 0, flash: 0, swerve: 0, sparks: [], recent: [], maxKmh: 0
        };
        this.resize();
        this.onResize = function () { self.resize(); };
        window.addEventListener('resize', this.onResize);
        this.onVis = function () { if (document.hidden) self.pause(true); };
        document.addEventListener('visibilitychange', this.onVis);
        this.paintHearts();
        this.spawn();
        this.running = true;
        this.input.focus({ preventScroll: true });

        if (this.globalKeyFocus) window.removeEventListener('keydown', this.globalKeyFocus);
        this.globalKeyFocus = function (e) {
            if (e.target !== self.input && !e.ctrlKey && !e.metaKey && !e.altKey && e.key && e.key.length === 1) {
                self.input.focus();
            }
        };
        window.addEventListener('keydown', this.globalKeyFocus);

        this.raf = requestAnimationFrame(function (ts) { self.frame(ts); });
    };

    RaceGame.prototype.resize = function () {
        var w = this.stage.clientWidth || 600;
        // Full-screen page: as tall as the window allows, never taller than wide.
        var h = Math.round(Math.max(220, Math.min(w * 0.5, 520, (window.innerHeight || 700) - 300)));
        var dpr = Math.min(2, window.devicePixelRatio || 1);
        this.canvas.width = w * dpr;
        this.canvas.height = h * dpr;
        this.canvas.style.height = h + 'px';
        this.W = w; this.H = h; this.dpr = dpr;
        this.ctx = this.canvas.getContext('2d');
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    RaceGame.prototype.pause = function () {
        if (!this.running) return;
        this.running = false;
        if (this.raf) cancelAnimationFrame(this.raf);
        this.raf = null;
        var self = this;
        modal({
            top: '<div class="gm-result-stars gm-gold">' + icon('timer', 'gm-ic gm-ic-xl') + '</div>',
            title: t('race_paused'), tone: 'win',
            actions: [{ label: t('race_resume'), icon: 'play', primary: true, run: function () { self.resume(); } }]
        });
    };

    RaceGame.prototype.resume = function () {
        var self = this;
        this.running = true;
        this.state.last = null;
        this.input.focus({ preventScroll: true });
        this.raf = requestAnimationFrame(function (ts) { self.frame(ts); });
    };

    // How fast the barriers come: a word of the level's size must be typable at the level's WPM.
    RaceGame.prototype.trafficSpeed = function () {
        return this.W * (0.13 + 0.025 * (this.state.level - 1));
    };

    RaceGame.prototype.pickWord = function () {
        var pools = RACE_WORDS[this.script];
        var lv = this.state.level;
        var key = lv <= 2 ? 'a' : (lv <= 4 ? 'ab' : (lv <= 6 ? 'b' : 'bc'));
        var st = this.state;
        st.bags = st.bags || {};
        st.recentWords = st.recentWords || [];
        var bag = st.bags[key];
        if (!bag || !bag.length) {
            var pool = { a: pools[0], ab: pools[0].concat(pools[1]), b: pools[1], bc: pools[1].concat(pools[2]) }[key].slice();
            for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp; }
            bag = st.bags[key] = pool;
        }
        var onRoad = st.obstacles.filter(function (o) { return !o.gone; }).map(function (o) { return o.word; });
        var w = null;
        for (var k = 0; k < bag.length; k++) {
            if (st.recentWords.indexOf(bag[k]) < 0 && onRoad.indexOf(bag[k]) < 0) { w = bag.splice(k, 1)[0]; break; }
        }
        if (w === null) w = bag.pop();
        st.recentWords.push(w);
        if (st.recentWords.length > 25) st.recentWords.shift();
        return w;
    };

    RaceGame.prototype.spawn = function () {
        this.state.obstacles.push({ x: this.W + 40, word: this.pickWord(), done: 0, gone: false });
    };

    RaceGame.prototype.target = function () {
        var obs = this.state.obstacles.filter(function (o) { return !o.gone; });
        obs.sort(function (a, b) { return a.x - b.x; });
        return obs[0] || null;
    };

    RaceGame.prototype.press = function (ch) {
        if (!this.running) return;
        var st = this.state;
        var tg = this.target();
        if (!tg || ch === ' ') return;
        var want = Array.from(tg.word)[tg.done];
        if (ch.toLowerCase() === want) {
            tg.done++;
            st.typed++;
            st.recent.push(st.t);
            if (tg.done >= Array.from(tg.word).length) {
                Sound.play('correct');
                tg.gone = true;
                tg.goneAt = st.t;
                st.cleared++;
                st.score += Array.from(tg.word).length * st.level;
                st.swerve = 1;
                for (var i = 0; i < 14; i++) st.sparks.push({ x: tg.x, y: this.H / 2, vx: (Math.random() - 0.3) * 260, vy: (Math.random() - 0.5) * 260, life: 0.6 });
                this.hud.score.textContent = st.cleared + ' / ' + this.targetCount;
                if (!RACE_LEVELS[this.levelIndex].endless && st.cleared >= this.targetCount) {
                    this.win();
                    return;
                }
            } else {
                Sound.play('type');
            }
        } else {
            Sound.play('error');
            st.errors++;
            st.shake = 0.25;
            // A wrong key costs speed: the last few good keys stop counting.
            st.recent.splice(0, Math.min(st.recent.length, 3));
        }
        this.updateWordLine();
    };

    RaceGame.prototype.kmh = function () {
        var st = this.state;
        var since = st.t - 4;
        while (st.recent.length && st.recent[0] < since) st.recent.shift();
        var wpm = (st.recent.length / 5) / (Math.min(4, Math.max(1, st.t)) / 60);
        return Math.round(Math.min(220, wpm * 2.2));
    };

    RaceGame.prototype.updateWordLine = function () {
        var tg = this.target();
        if (!tg) { this.wordLine.innerHTML = ''; return; }
        var chars = Array.from(tg.word);
        this.wordLine.innerHTML = '<span class="gm-race-word-done">' + escapeHtml(chars.slice(0, tg.done).join('')) + '</span><span class="gm-race-word-cur">' + escapeHtml(chars[tg.done] || '') + '</span><span>' + escapeHtml(chars.slice(tg.done + 1).join('')) + '</span>';
    };

    RaceGame.prototype.paintHearts = function () {
        var html = '';
        for (var i = 0; i < 3; i++) html += '<span class="gm-heart' + (i < this.state.lives ? ' is-on' : '') + '">' + icon('heart', 'gm-ic') + '</span>';
        this.hud.hearts.innerHTML = html;
    };

    RaceGame.prototype.frame = function (ts) {
        var self = this;
        var st = this.state;
        if (!this.running) return;
        var dt = st.last == null ? 0 : Math.min(0.05, (ts - st.last) / 1000);
        st.last = ts;
        st.t += dt;

        var kmh = this.kmh();
        st.kmhShown = (st.kmhShown || 0) + (kmh - (st.kmhShown || 0)) * Math.min(1, dt * 4);
        st.maxKmh = Math.max(st.maxKmh, kmh);
        st.roadSpeed = 60 + st.kmhShown * 5;
        st.roadOffset = (st.roadOffset + dt * st.roadSpeed) % 60;
        st.far = ((st.far || 0) + dt * st.roadSpeed * 0.12);
        st.near = ((st.near || 0) + dt * st.roadSpeed * 0.45);
        st.wheel = ((st.wheel || 0) + dt * st.roadSpeed / 14);
        st.knock = Math.max(0, (st.knock || 0) - dt * 1.6);
        st.shake = Math.max(0, st.shake - dt);
        st.flash = Math.max(0, st.flash - dt);
        st.swerve = Math.max(0, st.swerve - dt * 2.2);
        if (st.levelFlash) st.levelFlash = Math.max(0, st.levelFlash - dt);

        var carX = this.W * 0.08, carW = Math.max(78, this.W * 0.14);
        var speed = this.trafficSpeed();
        st.obstacles.forEach(function (o) {
            if (o.gone) return;
            o.x -= speed * dt;
            if (o.x <= carX + carW) {
                o.gone = true;
                o.crashed = true;
                o.goneAt = st.t;
                Sound.play('crash');
                st.lives--;
                st.flash = 0.5;
                st.shake = 0.5;
                st.knock = 1;
                st.recent = [];
                self.paintHearts();
            }
        });
        st.obstacles = st.obstacles.filter(function (o) { return !o.gone || st.t - o.goneAt < 0.5; });
        // Only live barriers count: one cleared early must not leave the road empty for a while.
        var live = st.obstacles.filter(function (o) { return !o.gone; });
        var lastX = live.length ? Math.max.apply(null, live.map(function (o) { return o.x; })) : -Infinity;
        if (lastX < this.W * 0.55) this.spawn();
        st.sparks.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; });
        st.sparks = st.sparks.filter(function (p) { return p.life > 0; });

        this.hud.speed.textContent = String(Math.round(st.kmhShown));
        var frac = Math.min(1, st.kmhShown / 200);
        if (!this.gaugeArc) { this.gaugeArc = this.gauge.querySelector('.gm-gauge-arc'); this.gaugeNeedle = this.gauge.querySelector('.gm-gauge-needle'); }
        this.gaugeArc.setAttribute('stroke-dasharray', (frac * 100).toFixed(1) + ' 100');
        this.gaugeNeedle.setAttribute('transform', 'rotate(' + (-90 + frac * 180).toFixed(1) + ' 60 62)');
        this.hud.score.textContent = String(st.score);
        this.hud.level.textContent = String(st.level);
        if (!this.wordLine.innerHTML || this.lastTarget !== this.target()) { this.lastTarget = this.target(); this.updateWordLine(); }

        this.draw(carX, carW);

        if (st.lives <= 0) { this.over(); return; }
        this.raf = requestAnimationFrame(function (t2) { self.frame(t2); });
    };

    RaceGame.prototype.draw = function (carX, carW) {
        var c = this.ctx, W = this.W, H = this.H, st = this.state;
        c.save();
        if (st.shake > 0) c.translate((Math.random() - 0.5) * 12 * st.shake, (Math.random() - 0.5) * 12 * st.shake);

        var horizon = H * 0.5, roadTop = H * 0.56, roadBottom = H * 0.9;
        // Night sky.
        var sky = c.createLinearGradient(0, 0, 0, horizon);
        sky.addColorStop(0, '#010b2b'); sky.addColorStop(1, '#0a2b80');
        c.fillStyle = sky; c.fillRect(-12, -12, W + 24, horizon + 12);
        c.fillStyle = 'rgba(255,255,255,.7)';
        for (var i = 0; i < 26; i++) { var sx = (i * 97.3) % W, sy = (i * 41.7) % (horizon * 0.6); c.fillRect(sx, sy, 1.6, 1.6); }
        c.fillStyle = '#fef3c7'; c.beginPath(); c.arc(W * 0.82, H * 0.14, H * 0.05, 0, Math.PI * 2); c.fill();
        // Far city, slow.
        var bw = 46;
        for (var x = -(st.far % (bw * 9)) - bw; x < W + bw; x += bw) {
            var n = Math.abs(Math.floor((x + st.far) / bw)) % 9;
            var bh = horizon * (0.25 + ((n * 37) % 50) / 100);
            c.fillStyle = '#0c2160'; c.fillRect(x, horizon - bh, bw - 6, bh);
            c.fillStyle = 'rgba(254,201,0,.55)';
            for (var wy = horizon - bh + 8; wy < horizon - 8; wy += 12) for (var wx = x + 6; wx < x + bw - 12; wx += 10) if (((wx + wy + n * 7) | 0) % 3 === 0) c.fillRect(wx, wy, 4, 5);
        }
        // Verge and near trees/lamps, faster.
        c.fillStyle = '#0b3a2a'; c.fillRect(-12, horizon, W + 24, roadTop - horizon);
        for (var tx = -(st.near % 140) - 40; tx < W + 40; tx += 140) {
            c.fillStyle = '#2b1d0e'; c.fillRect(tx + 8, roadTop - 26, 5, 22);
            c.fillStyle = '#14532d'; c.beginPath(); c.arc(tx + 10, roadTop - 30, 13, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#64748b'; c.fillRect(tx + 78, horizon - 6, 3, roadTop - horizon + 4);
            c.fillStyle = '#fde68a'; c.beginPath(); c.arc(tx + 79.5, horizon - 8, 3.5, 0, Math.PI * 2); c.fill();
        }
        // Road.
        c.fillStyle = '#1e293b'; c.fillRect(-12, roadTop, W + 24, roadBottom - roadTop);
        c.fillStyle = '#e2e8f0'; c.fillRect(-12, roadTop, W + 24, 3);
        c.fillStyle = '#fec900'; c.fillRect(-12, roadBottom - 4, W + 24, 4);
        c.fillStyle = 'rgba(255,255,255,.8)';
        var mid = (roadTop + roadBottom) / 2 + (roadBottom - roadTop) * 0.12;
        for (var dx = -st.roadOffset; dx < W + 60; dx += 60) c.fillRect(dx, mid, 30, 3);
        c.fillStyle = '#0f172a'; c.fillRect(-12, roadBottom, W + 24, H - roadBottom + 12);
        // Speed lines when fast.
        var k = Math.min(1, (st.kmhShown || 0) / 140);
        if (k > 0.2) {
            c.strokeStyle = 'rgba(255,255,255,' + (0.3 * k) + ')'; c.lineWidth = 2;
            for (var li = 0; li < 7; li++) {
                var ly = roadTop + 8 + ((li * 29) % (roadBottom - roadTop - 16));
                var lx = W - ((st.t * 1100 + li * 211) % (W + 240));
                c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx + 80 * k, ly); c.stroke();
            }
        }

        var ground = mid + (roadBottom - roadTop) * 0.18;
        var tg = this.target();
        var fontPx = Math.round(Math.max(16, Math.min(26, W / 30)));
        st.obstacles.forEach(function (o) {
            var a = o.gone ? Math.max(0, 1 - (st.t - o.goneAt) * 2.2) : 1;
            c.globalAlpha = a;
            var lift = o.gone && !o.crashed ? (st.t - o.goneAt) * 120 : 0;
            drawBarrier(c, o.x, ground - lift, (roadBottom - roadTop) * 0.62, st.t);
            // The word on a sign above the barrier.
            c.font = '800 ' + fontPx + 'px "JetBrains Mono", ui-monospace, monospace';
            var chars = Array.from(o.word);
            var tw = c.measureText(o.word).width;
            var isT = o === tg;
            var sw = tw + 26, sh = fontPx + 16;
            var sx2 = Math.min(W - sw - 6, o.x + 14 - sw / 2), sy2 = Math.max(6, roadTop - sh - (roadBottom - roadTop) * 0.55 - lift);
            c.fillStyle = 'rgba(0,0,0,.3)'; roundRect(c, sx2 + 2, sy2 + 3, sw, sh, 10); c.fill();
            c.fillStyle = isT ? '#fec900' : '#ffffff'; roundRect(c, sx2, sy2, sw, sh, 10); c.fill();
            if (isT) { c.strokeStyle = '#021a5a'; c.lineWidth = 2.5; roundRect(c, sx2, sy2, sw, sh, 10); c.stroke(); }
            c.fillStyle = '#94a3b8'; c.fillRect(o.x + 12, sy2 + sh, 3, Math.max(0, ground - (roadBottom - roadTop) * 0.62 - sy2 - sh));
            var cx = sx2 + 13;
            chars.forEach(function (ch, i2) {
                c.fillStyle = i2 < o.done ? '#15803d' : '#01113d';
                c.fillText(ch, cx, sy2 + sh / 2 + fontPx * 0.36);
                if (isT && i2 === o.done) { c.fillStyle = '#021a5a'; c.fillRect(cx, sy2 + sh - 6, c.measureText(ch).width, 3); }
                cx += c.measureText(ch).width;
            });
            c.globalAlpha = 1;
        });

        // The car: swerves up past a cleared barrier, kicked back by a crash, nitro when fast.
        var carH = carW * 0.42;
        var hop = Math.sin(st.swerve * Math.PI) * (roadBottom - roadTop) * 0.55;
        var bx = carX - (st.knock || 0) * 40;
        var by = ground - carH - hop;
        if (k > 0.55) {
            var fl = 18 + Math.random() * 14 * k;
            c.fillStyle = '#f97316'; c.beginPath(); c.moveTo(bx + 2, by + carH * 0.55); c.lineTo(bx - fl, by + carH * 0.62); c.lineTo(bx + 2, by + carH * 0.72); c.fill();
            c.fillStyle = '#fde047'; c.beginPath(); c.moveTo(bx + 2, by + carH * 0.59); c.lineTo(bx - fl * 0.55, by + carH * 0.63); c.lineTo(bx + 2, by + carH * 0.68); c.fill();
        }
        drawCar(c, bx, by, carW, carH, st.flash > 0, st.wheel || 0, (st.knock || 0) * -0.12);
        st.sparks.forEach(function (p) { c.globalAlpha = Math.max(0, p.life / 0.6); c.fillStyle = p.life > 0.3 ? '#fde047' : '#fb923c'; c.fillRect(p.x, p.y - (H / 2 - ground + 30), 4, 4); });
        c.globalAlpha = 1;
        if (st.flash > 0) { c.fillStyle = 'rgba(239,68,68,' + (st.flash * 0.45) + ')'; c.fillRect(-12, -12, W + 24, H + 24); }
        if (st.levelFlash > 0) {
            c.globalAlpha = Math.min(1, st.levelFlash);
            c.font = '800 ' + Math.round(H * 0.11) + 'px "JetBrains Mono", ui-monospace, monospace';
            c.textAlign = 'center';
            c.fillStyle = '#01113d'; c.fillText(t('bin_level') + ' ' + st.level, W / 2 + 2, H * 0.3 + 2);
            c.fillStyle = '#fec900'; c.fillText(t('bin_level') + ' ' + st.level, W / 2, H * 0.3);
            c.textAlign = 'left'; c.globalAlpha = 1;
        }
        c.restore();
    };

    function roundRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
    }

    function drawCar(c, x, y, w, h, hurt, wheel, tilt) {
        c.save();
        c.translate(x + w / 2, y + h / 2); c.rotate(tilt || 0); c.translate(-(x + w / 2), -(y + h / 2));
        c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x + w / 2, y + h + 4, w * 0.48, 5, 0, 0, Math.PI * 2); c.fill();
        var body = hurt ? '#f87171' : '#fec900';
        // Body: low front, cabin in the middle.
        c.fillStyle = body;
        c.beginPath();
        c.moveTo(x + w * 0.04, y + h * 0.88);
        c.lineTo(x + w * 0.02, y + h * 0.5);
        c.quadraticCurveTo(x + w * 0.05, y + h * 0.36, x + w * 0.2, y + h * 0.34);
        c.lineTo(x + w * 0.32, y + h * 0.06);
        c.quadraticCurveTo(x + w * 0.36, y, x + w * 0.45, y);
        c.lineTo(x + w * 0.64, y);
        c.quadraticCurveTo(x + w * 0.7, y, x + w * 0.76, y + h * 0.3);
        c.lineTo(x + w * 0.95, y + h * 0.42);
        c.quadraticCurveTo(x + w, y + h * 0.48, x + w, y + h * 0.62);
        c.lineTo(x + w * 0.98, y + h * 0.88);
        c.closePath(); c.fill();
        // Windows and a stripe.
        c.fillStyle = '#0b2368';
        c.beginPath(); c.moveTo(x + w * 0.36, y + h * 0.3); c.lineTo(x + w * 0.42, y + h * 0.1); c.lineTo(x + w * 0.52, y + h * 0.1); c.lineTo(x + w * 0.52, y + h * 0.3); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(x + w * 0.56, y + h * 0.3); c.lineTo(x + w * 0.56, y + h * 0.1); c.lineTo(x + w * 0.64, y + h * 0.1); c.lineTo(x + w * 0.7, y + h * 0.3); c.closePath(); c.fill();
        c.fillStyle = '#021a5a'; c.fillRect(x + w * 0.06, y + h * 0.52, w * 0.9, h * 0.07);
        c.fillStyle = '#fff7c2'; c.fillRect(x + w * 0.95, y + h * 0.46, w * 0.04, h * 0.1);
        c.fillStyle = '#ef4444'; c.fillRect(x + w * 0.02, y + h * 0.46, w * 0.03, h * 0.1);
        // Wheels with turning spokes.
        [0.22, 0.78].forEach(function (f) {
            var wx = x + w * f, wy = y + h * 0.88, r = h * 0.24;
            c.fillStyle = '#0a0a0a'; c.beginPath(); c.arc(wx, wy, r, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(wx, wy, r * 0.5, 0, Math.PI * 2); c.fill();
            c.strokeStyle = '#334155'; c.lineWidth = 2;
            for (var sp = 0; sp < 3; sp++) { var an = wheel + sp * Math.PI / 1.5; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.cos(an) * r * 0.5, wy + Math.sin(an) * r * 0.5); c.stroke(); }
        });
        c.restore();
    }

    function drawBarrier(c, x, ground, h, time) {
        var w = 30, boardH = h * 0.36, top = ground - h;
        c.fillStyle = '#475569'; c.fillRect(x + 3, top + boardH, 4, h - boardH); c.fillRect(x + w - 7, top + boardH, 4, h - boardH);
        c.save(); c.beginPath(); c.rect(x, top + boardH * 0.2, w, boardH); c.clip();
        c.fillStyle = '#ffffff'; c.fillRect(x, top + boardH * 0.2, w, boardH);
        c.fillStyle = '#ef4444';
        for (var sx = -boardH; sx < w + boardH; sx += 12) { c.beginPath(); c.moveTo(x + sx, top + boardH * 1.2); c.lineTo(x + sx + 6, top + boardH * 1.2); c.lineTo(x + sx + 6 + boardH, top + boardH * 0.2); c.lineTo(x + sx + boardH, top + boardH * 0.2); c.fill(); }
        c.restore();
        var on = Math.floor(time * 3) % 2 === 0;
        c.fillStyle = on ? '#f59e0b' : '#78350f';
        c.beginPath(); c.arc(x + w / 2, top + boardH * 0.08, 4.5, 0, Math.PI * 2); c.fill();
        if (on) { c.fillStyle = 'rgba(245,158,11,.25)'; c.beginPath(); c.arc(x + w / 2, top + boardH * 0.08, 11, 0, Math.PI * 2); c.fill(); }
    }

    RaceGame.prototype.win = function () {
        var self = this;
        var st = this.state;
        this.stop();
        var s = st.lives === 3 ? 3 : (st.lives === 2 ? 2 : 1);
        var prog = this.progress();
        prog.stars[this.levelIndex] = Math.max(prog.stars[this.levelIndex] || 0, s);
        prog.unlocked = Math.max(prog.unlocked, Math.min(this.levelIndex + 1, RACE_LEVELS.length - 1));
        store.set('race_levels', prog);

        var best = store.get('race_best', 0);
        if (st.score > best) store.set('race_best', st.score);
        var acc = st.typed + st.errors > 0 ? Math.round(st.typed / (st.typed + st.errors) * 100) : 100;

        var hasNext = this.levelIndex + 1 < RACE_LEVELS.length;
        modal({
            top: '<div class="gm-result-stars">' + stars(s, 'gm-ic gm-ic-xl') + '</div>',
            kicker: t('level_n', { n: this.levelIndex + 1 }),
            title: t('race_win_title'),
            text: escapeHtml(t('race_win_desc', { n: st.cleared })),
            tone: 'win',
            stats: [
                [st.score, t('bin_score')],
                [st.maxKmh, t('race_top_kmh')],
                [acc + '%', t('accuracy')]
            ],
            actions: [
                hasNext ? { label: t('next_level'), icon: 'arrowRight', after: true, primary: true, run: function () { self.start(self.levelIndex + 1); } } : null,
                { label: t('retry'), icon: 'rotate', primary: !hasNext, run: function () { self.start(self.levelIndex); } },
                { label: t('back'), icon: 'list', run: function () { self.render(); } }
            ]
        });
    };

    RaceGame.prototype.over = function () {
        var self = this;
        var st = this.state;
        this.stop();
        var best = store.get('race_best', 0);
        var record = st.score > best;
        if (record) store.set('race_best', st.score);
        var acc = st.typed + st.errors > 0 ? Math.round(st.typed / (st.typed + st.errors) * 100) : 100;
        var isEndless = RACE_LEVELS[this.levelIndex].endless;

        modal({
            top: '<div class="gm-result-stars gm-gold">' + icon(record ? 'trophy' : 'timer', 'gm-ic gm-ic-xl') + '</div>',
            kicker: t('level_n', { n: this.levelIndex + 1 }),
            title: record ? t('bin_new_best') : (isEndless ? t('race_result', { n: st.cleared }) : t('race_crashed')),
            text: escapeHtml(record ? t('race_result', { n: st.cleared }) : t('bin_beat', { n: best })),
            tone: isEndless && st.cleared > 5 ? 'win' : 'low',
            stats: [
                [st.score, t('bin_score')],
                [st.maxKmh, t('race_top_kmh')],
                [acc + '%', t('accuracy')]
            ],
            actions: [
                { label: t('retry'), icon: 'rotate', primary: true, run: function () { self.start(self.levelIndex); } },
                { label: t('back'), icon: 'list', run: function () { self.render(); } }
            ]
        });
    };

    window.ITF.Game = RaceGame;
})();
