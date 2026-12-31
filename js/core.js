/*
 * Shared helpers for the standalone JS Race Game, taken from itfast.uz/games
 * (public/js/games.js): strings, DOM builder, localStorage store, lucide
 * icons, Web Audio sound effects, the top bar, the result window, the
 * "how to play" row and the level board. Plus what a static site needs on
 * its own: the strings bundle (js/i18n.js), the UZ/RU/EN switch and ?level=N routing.
 */
(function () {
    'use strict';

    var LANGS = ['uz', 'ru', 'en'];
    var GAME_ID = 'race';
    var T = {};

    function t(key, repl) {
        var s = T[key] || key;
        if (repl) {
            Object.keys(repl).forEach(function (k) { s = s.split(':' + k).join(repl[k]); });
        }
        return s;
    }

    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        if (attrs) {
            Object.keys(attrs).forEach(function (k) {
                if (k === 'class') node.className = attrs[k];
                else if (k === 'text') node.textContent = attrs[k];
                else if (k === 'html') node.innerHTML = attrs[k];
                else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), attrs[k]);
                else node.setAttribute(k, attrs[k]);
            });
        }
        (children || []).forEach(function (c) {
            if (c == null) return;
            node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
        });
        return node;
    }

    var store = {
        get: function (key, fallback) {
            try { var v = localStorage.getItem('itf_games_' + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
        },
        set: function (key, value) {
            try { localStorage.setItem('itf_games_' + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
        },
        del: function (key) {
            try { localStorage.removeItem('itf_games_' + key); } catch (e) { /* private mode */ }
        }
    };

    // Lucide icons as inline SVG (icons, never emoji).
    var ICON = {
        star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
        lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        play: '<polygon points="6 3 20 12 6 21 6 3"/>',
        rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
        arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        list: '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
        keyboard: '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
        trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
        timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
        x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'
    };

    function icon(name, cls) {
        return '<svg class="' + (cls || 'gm-ic') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
    }

    function stars(n, cls) {
        var html = '';
        for (var i = 1; i <= 3; i++) {
            html += '<span class="' + (i <= n ? 'gm-star is-on' : 'gm-star') + '">' + icon('star', cls || 'gm-ic') + '</span>';
        }
        return html;
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[c]; });
    }

    // Phones type curly quotes and the Uzbek ʻ/ʼ letters; the words have the
    // plain apostrophe.
    function normalizeChar(ch) {
        if (ch === '‘' || ch === '’' || ch === 'ʻ' || ch === 'ʼ' || ch === '`') return '\'';
        if (ch === '“' || ch === '”') return '"';
        if (ch === ' ') return ' ';
        return ch;
    }

    /* ────────────────────────── Web Audio Sound FX ────────────────────────── */

    var Sound = (function () {
        var ctx = null;
        var enabled = store.get('sound_enabled', true);

        function getCtx() {
            if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
                try {
                    var AC = window.AudioContext || window.webkitAudioContext;
                    ctx = new AC();
                } catch (e) {}
            }
            if (ctx && ctx.state === 'suspended') {
                ctx.resume().catch(function () {});
            }
            return ctx;
        }

        function unlock() {
            var c = getCtx();
            if (c && c.state === 'suspended') c.resume().catch(function () {});
        }
        ['keydown', 'mousedown', 'touchstart', 'pointerdown'].forEach(function (ev) {
            document.addEventListener(ev, unlock, { once: true, passive: true });
        });

        // One oscillator with a pitch ramp and a fading gain.
        function tone(c, at, type, f0, f1, ramp, vol, dur, stopAt, linear) {
            var osc = c.createOscillator();
            var gain = c.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f0, at);
            if (f1) {
                if (linear) osc.frequency.linearRampToValueAtTime(f1, at + ramp);
                else osc.frequency.exponentialRampToValueAtTime(f1, at + ramp);
            }
            gain.gain.setValueAtTime(vol, at);
            gain.gain.exponentialRampToValueAtTime(0.001, at + dur);
            osc.connect(gain);
            gain.connect(c.destination);
            osc.start(at);
            osc.stop(at + stopAt);
        }

        return {
            isEnabled: function () { return !!enabled; },
            toggle: function () {
                enabled = !enabled;
                store.set('sound_enabled', enabled);
                return enabled;
            },
            play: function (type) {
                if (!enabled) return;
                var c = getCtx();
                if (!c) return;
                var t0 = c.currentTime;
                try {
                    if (type === 'type') {
                        // Mechanical keyboard key-click
                        tone(c, t0, 'triangle', 420 + Math.random() * 120, 120, 0.038, 0.18, 0.038, 0.045);
                    } else if (type === 'click') {
                        // Crisp UI button click
                        tone(c, t0, 'sine', 650, 280, 0.032, 0.15, 0.032, 0.04);
                    } else if (type === 'correct') {
                        // Uplifting two-tone chime
                        [{ f: 659.25, o: 0, d: 0.12 }, { f: 880.00, o: 0.07, d: 0.22 }].forEach(function (n) {
                            tone(c, t0 + n.o, 'sine', n.f, 0, 0, 0.22, n.d, n.d + 0.02);
                        });
                    } else if (type === 'error') {
                        // Soft low error bonk
                        tone(c, t0, 'sawtooth', 140, 80, 0.12, 0.25, 0.13, 0.14, true);
                    } else if (type === 'crash') {
                        // Arcade crash thud + crunch
                        tone(c, t0, 'sawtooth', 110, 35, 0.22, 0.35, 0.23, 0.24, true);
                    } else if (type === 'win') {
                        // 4-note victory flourish (C5 -> E5 -> G5 -> C6)
                        [
                            { f: 523.25, s: 0, d: 0.11 },
                            { f: 659.25, s: 0.1, d: 0.11 },
                            { f: 783.99, s: 0.2, d: 0.13 },
                            { f: 1046.50, s: 0.32, d: 0.42 }
                        ].forEach(function (n) {
                            tone(c, t0 + n.s, 'triangle', n.f, 0, 0, 0.24, n.d, n.d + 0.05);
                        });
                    } else if (type === 'gameover') {
                        // Descending defeat note
                        tone(c, t0, 'sawtooth', 260, 90, 0.38, 0.25, 0.4, 0.42, true);
                    } else if (type === 'star') {
                        // Sparkle crystal ping
                        tone(c, t0, 'sine', 1174.66, 1760, 0.18, 0.22, 0.2, 0.22);
                    }
                } catch (err) {}
            }
        };
    })();

    /* ──────────────────── Routing (?level=N or #N) & header ─────────────────── */

    function currentLang() {
        var q = new URLSearchParams(location.search).get('lang');
        if (q && LANGS.indexOf(q) >= 0) return q;
        var saved = store.get('lang', null);
        return LANGS.indexOf(saved) >= 0 ? saved : 'uz';
    }

    function levelFromUrl() {
        var q = new URLSearchParams(location.search).get('level');
        var h = (location.hash || '').replace('#', '');
        var n = parseInt(q || h || '', 10);
        return isNaN(n) || n < 1 ? null : n;
    }

    function updateHeaderTitle(gameId, levelNum) {
        var titleEl = document.getElementById('gm-header-title');
        var baseTitle = t('game_' + gameId);
        if (!titleEl) return;
        if (levelNum) {
            var lvlText = t('level_n', { n: levelNum });
            titleEl.textContent = baseTitle + ' (' + lvlText + ')';
            document.title = baseTitle + ' (' + lvlText + ') — ' + t('title') + ' | IT House';
        } else {
            titleEl.textContent = baseTitle;
            document.title = baseTitle + ' — ' + t('title') + ' | IT House';
        }
    }

    function buildUrl(levelNum) {
        var params = new URLSearchParams(location.search);
        if (levelNum) params.set('level', levelNum); else params.delete('level');
        var qs = params.toString();
        return location.pathname + (qs ? '?' + qs : '');
    }

    function setRoute(gameId, levelNum, replace) {
        if (window.history && history.pushState) {
            var url = buildUrl(levelNum);
            if (location.pathname + location.search + location.hash !== url) {
                try {
                    if (replace) history.replaceState({ game: gameId, level: levelNum }, '', url);
                    else history.pushState({ game: gameId, level: levelNum }, '', url);
                } catch (e) { /* file:// in some browsers */ }
            }
        }
        updateHeaderTitle(gameId, levelNum);
    }

    function initHeaderControls() {
        var soundBtn = document.getElementById('gm-sound-toggle');
        if (soundBtn) {
            var updateSoundIcon = function () {
                var enabled = Sound.isEnabled();
                var onIcon = soundBtn.querySelector('.gm-sound-on');
                var offIcon = soundBtn.querySelector('.gm-sound-off');
                if (onIcon) onIcon.style.display = enabled ? 'inline-block' : 'none';
                if (offIcon) offIcon.style.display = enabled ? 'none' : 'inline-block';
                soundBtn.classList.toggle('is-muted', !enabled);
            };
            updateSoundIcon();
            soundBtn.addEventListener('click', function () {
                Sound.toggle();
                updateSoundIcon();
                if (Sound.isEnabled()) Sound.play('click');
            });
        }

        var fsBtn = document.getElementById('gm-fs-toggle');
        if (fsBtn) {
            var updateFsIcon = function () {
                var isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
                var enterIcon = fsBtn.querySelector('.gm-fs-enter');
                var exitIcon = fsBtn.querySelector('.gm-fs-exit');
                if (enterIcon) enterIcon.style.display = isFs ? 'none' : 'inline-block';
                if (exitIcon) exitIcon.style.display = isFs ? 'inline-block' : 'none';
            };
            fsBtn.addEventListener('click', function () {
                Sound.play('click');
                if (!document.fullscreenElement && !document.webkitFullscreenElement) {
                    var de = document.documentElement;
                    if (de.requestFullscreen) de.requestFullscreen().catch(function () {});
                    else if (de.webkitRequestFullscreen) de.webkitRequestFullscreen();
                } else {
                    if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
                    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
                }
            });
            document.addEventListener('fullscreenchange', updateFsIcon);
            document.addEventListener('webkitfullscreenchange', updateFsIcon);
        }

        document.querySelectorAll('[data-lang]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                Sound.play('click');
                switchLang(btn.getAttribute('data-lang'));
            });
        });
    }

    // The static texts of the page (top bar, meta) in the current language.
    function paintStatic(lang) {
        document.documentElement.lang = lang;
        var exit = document.getElementById('gm-exit');
        if (exit) { exit.title = t('exit'); exit.querySelector('span').textContent = t('exit'); }
        var snd = document.getElementById('gm-sound-toggle');
        if (snd) snd.title = t('sound_toggle');
        var fs = document.getElementById('gm-fs-toggle');
        if (fs) fs.title = t('fullscreen');
        var desc = document.querySelector('meta[name="description"]');
        if (desc) desc.setAttribute('content', t('game_race_desc'));
        document.querySelectorAll('[data-lang]').forEach(function (btn) {
            var on = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }

    // Strings come from js/i18n.js (built from i18n/*.json by tools/build_i18n.py),
    // loaded with a <script> tag so the page also works from file://.
    function loadStrings(lang) {
        var all = window.ITF_I18N || {};
        T = all[lang] || all.uz || {};
    }

    /* ──────────────────────────── Shared screens ─────────────────────────── */

    // The result window: centred over the page, the result in big type and the
    // next step as the one bright button. Esc, the cross or the backdrop close it.
    function modal(o) {
        var prev = document.querySelector('.gm-modal');
        if (prev) prev.remove();
        var close = function () {
            wrap.classList.remove('is-open');
            document.removeEventListener('keydown', onKey);
            setTimeout(function () { wrap.remove(); }, 180);
        };
        var onKey = function (e) { if (e.key === 'Escape') close(); };
        var box = el('div', { class: 'gm-modal-box' + (o.tone ? ' is-' + o.tone : ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'gm-modal-title' });
        box.appendChild(el('button', { type: 'button', class: 'gm-modal-x', 'aria-label': t('close'), html: icon('x'), onclick: close }));
        if (o.top) box.appendChild(el('div', { class: 'gm-modal-top', html: o.top }));
        if (o.kicker) box.appendChild(el('p', { class: 'gm-kicker', text: o.kicker }));
        box.appendChild(el('p', { class: 'gm-modal-title', id: 'gm-modal-title', text: o.title }));
        if (o.text) box.appendChild(el('p', { class: 'gm-modal-text', html: o.text }));
        if (o.stats) {
            var st = el('div', { class: 'gm-result-stats' });
            o.stats.forEach(function (pair) { st.appendChild(el('div', null, [el('strong', { text: String(pair[0]) }), el('span', { text: pair[1] })])); });
            box.appendChild(st);
        }
        var acts = el('div', { class: 'gm-result-actions' });
        (o.actions || []).forEach(function (a) {
            if (!a) return;
            acts.appendChild(el('button', { type: 'button', class: 'lp-btn h-12 px-5 ' + (a.primary ? 'lp-btn-yellow' : (a.dark ? 'lp-btn-navy' : 'lp-btn-ghost')), html: (a.icon && !a.after ? icon(a.icon) : '') + '<span>' + escapeHtml(a.label) + '</span>' + (a.icon && a.after ? icon(a.icon) : ''), onclick: function () { Sound.play('click'); close(); a.run(); } }));
        });
        box.appendChild(acts);
        var wrap = el('div', { class: 'gm-modal', onclick: function (e) { if (e.target === wrap) { Sound.play('click'); close(); } } }, [box]);
        document.body.appendChild(wrap);
        document.addEventListener('keydown', onKey);
        requestAnimationFrame(function () { wrap.classList.add('is-open'); });
        var main = acts.querySelector('.lp-btn-yellow') || acts.querySelector('.lp-btn');
        if (main) main.focus({ preventScroll: true });

        if (o.tone === 'win') {
            Sound.play('win');
            var starEls = box.querySelectorAll('.gm-star.is-on');
            starEls.forEach(function (s, idx) {
                setTimeout(function () { Sound.play('star'); }, 200 + idx * 200);
            });
        } else if (o.tone === 'low' || o.tone === 'fail') {
            Sound.play('gameover');
        }

        return close;
    }

    // "How to play" in three numbered steps, at the top of the game.
    function howTo(id) {
        var row = el('ol', { class: 'gm-how', 'aria-label': t('how') });
        [1, 2, 3].forEach(function (n) {
            row.appendChild(el('li', null, [el('span', { class: 'gm-how-n', text: String(n) }), el('span', { text: t('how_' + id + '_' + n) })]));
        });
        return row;
    }

    // The levels screen: overall progress, one bright "continue" button, then
    // the levels grouped into stages, each card saying plainly what it is —
    // done, next or locked.
    function lessonBoard(o) {
        var nodes = [];
        var doneCount = o.items.filter(function (it) { return it.stars > 0; }).length;
        var starSum = o.items.reduce(function (sum, it) { return sum + it.stars; }, 0);
        var nextIndex = o.items.findIndex(function (it) { return it.open && it.stars === 0; });
        if (nextIndex < 0) nextIndex = Math.max(0, o.items.reduce(function (last, it, i) { return it.open ? i : last; }, 0));

        var pct = Math.round(doneCount / o.items.length * 100);
        var summary = el('div', { class: 'gm-summary' }, [
            el('div', { class: 'gm-summary-main' }, [
                el('p', { class: 'gm-kicker', text: t('overall') }),
                el('p', { class: 'gm-summary-num', html: '<strong>' + doneCount + '</strong> / ' + o.items.length + ' <span>' + escapeHtml(o.unitLabel) + '</span>' }),
                el('div', { class: 'gm-bar gm-bar-lg' }, [el('span', { class: 'gm-bar-fill', style: 'width:' + pct + '%' })]),
                el('p', { class: 'gm-sub', html: '<span class="gm-star is-on">' + icon('star', 'gm-ic gm-ic-sm') + '</span> ' + starSum + ' / ' + o.items.length * 3 })
            ]),
            el('button', { type: 'button', class: 'lp-btn lp-btn-yellow h-12 px-6 gm-continue', html: icon('play') + '<span>' + escapeHtml(t('continue', { name: o.items[nextIndex].short })) + '</span>', onclick: function () { Sound.play('click'); o.onOpen(nextIndex); } })
        ]);
        nodes.push(summary);
        if (o.extra) nodes.push(o.extra);

        o.stages.forEach(function (stage, si) {
            var items = o.items.slice(stage.from, stage.to);
            var stageDone = items.filter(function (it) { return it.stars > 0; }).length;
            var sec = el('section', { class: 'gm-stage-sec' });
            sec.appendChild(el('div', { class: 'gm-stage-head' }, [
                el('span', { class: 'gm-stage-n', text: String(si + 1) }),
                el('div', null, [el('p', { class: 'gm-stage-name', text: stage.name }), el('p', { class: 'gm-sub', text: t('stage_progress', { done: stageDone, total: items.length }) })])
            ]));
            var grid = el('div', { class: 'gm-lesson-grid' });
            items.forEach(function (it, k) {
                var i = stage.from + k;
                var state = !it.open ? 'locked' : (it.stars > 0 ? 'done' : (i === nextIndex ? 'next' : 'open'));
                var card = el('button', { type: 'button', class: 'gm-lesson is-' + state, onclick: function () { if (it.open) { Sound.play('click'); o.onOpen(i); } } });
                var chip = { locked: t('locked'), done: t('status_done'), next: t('status_next'), open: t('status_open') }[state];
                card.innerHTML =
                    '<span class="gm-lesson-n">' + (it.open ? (i + 1) : icon('lock', 'gm-ic gm-ic-sm')) + '</span>' +
                    '<span class="gm-lesson-t">' + escapeHtml(it.title) + '</span>' +
                    '<span class="gm-lesson-s">' + (state === 'done' ? stars(it.stars, 'gm-ic gm-ic-sm') : '') + '<span class="gm-chip gm-chip-' + state + '">' + escapeHtml(chip) + '</span></span>';
                if (!it.open) { card.disabled = true; card.title = t('locked_hint'); }
                grid.appendChild(card);
            });
            sec.appendChild(grid);
            nodes.push(sec);
        });

        nodes.push(el('div', { class: 'gm-foot' }, [el('button', { type: 'button', class: 'gm-link', text: t('reset'), onclick: function () {
            if (window.confirm(t('reset_confirm'))) o.onReset();
        } })]));
        return nodes;
    }

    /* ──────────────────────────────── Boot ──────────────────────────────── */

    var activeGame = null;

    function isPlaying(game) {
        return !!(game && game.canvas && game.root.contains(game.canvas));
    }

    // Switch language: reload the strings and redraw the current screen
    // (a level in progress restarts, its texts are drawn into the canvas).
    function switchLang(lang) {
        if (LANGS.indexOf(lang) < 0) return;
        loadStrings(lang);
        store.set('lang', lang);
        var params = new URLSearchParams(location.search);
        params.set('lang', lang);
        try { history.replaceState(history.state, '', location.pathname + '?' + params.toString()); } catch (e) {}
        paintStatic(lang);
        var m = document.querySelector('.gm-modal');
        if (m) m.remove();
        if (!activeGame) return;
        if (isPlaying(activeGame)) activeGame.start(activeGame.levelIndex);
        else activeGame.render();
    }

    function boot() {
        initHeaderControls();
        var lang = currentLang();
        loadStrings(lang);
        paintStatic(lang);
        var stage = document.getElementById('gm-stage');
        if (!stage || !window.ITF.Game) return;
        // Read the level before the game's first render rewrites the URL.
        var initialLevel = levelFromUrl();
        var box = el('div', { class: 'gm-game gm-game-' + GAME_ID });
        stage.replaceChildren(box);
        activeGame = new window.ITF.Game(box);
        if (initialLevel) activeGame.start(initialLevel - 1);
    }

    window.addEventListener('popstate', function () {
        if (!activeGame) return;
        var lvl = levelFromUrl();
        var m = document.querySelector('.gm-modal');
        if (m) m.remove();
        if (lvl) activeGame.start(lvl - 1);
        else activeGame.render();
    });

    window.ITF = {
        Game: null,
        t: t, el: el, store: store, icon: icon, stars: stars, Sound: Sound,
        setRoute: setRoute, modal: modal, howTo: howTo, lessonBoard: lessonBoard,
        escapeHtml: escapeHtml, normalizeChar: normalizeChar
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
