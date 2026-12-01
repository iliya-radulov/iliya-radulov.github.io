# ЯТЪ · BLSC Bulgarian Orthography Puzzle Game

An offline-ready, bilingual (**БГ / EN**) interactive puzzle game built on authentic historical Bulgarian texts from the **Bulgarian Language & Script Corpus ([BLSC](https://github.com/blsc-org))** (`blsc-org/blsc-core`).

File: `blsc-orthography-puzzle.html`

---

## Quick Start

No build step, server, or internet connection is required:

1. Double-click `blsc-orthography-puzzle.html` to open it in any modern browser (Chrome, Safari, Firefox, Edge), **or**
2. Serve locally if you prefer:
   ```bash
   python3 -m http.server 8765
   # Open http://localhost:8765/blsc-orthography-puzzle.html
   ```

---

## Player Manual

### Top Bar Controls & Progression
- **Score (`★`) & Streak (`🔥`)**: Earned across all four puzzle modes and saved automatically in browser `localStorage`.
- **Ranks (`⚜`)**: Progress through 5 scholarly ranks based on total score — *Писар / Scribe* (0+), *Книжовник / Scholar* (150+), *Даскал / Chronicler* (500+), *Будител / Revivalist* (1,200+), *Академик / Academician* (2,500+).
- **Codex Seals (`0/9`)**: Solve 2+ puzzles containing an archaic letter to unlock its seal in the Codex.
- **Toggles**: Sound effects (`🔊`/`🔇`), **Dark Scriptorium / Light Archival Parchment** theme (`☀️`/`🌙`), and instant **БГ / EN** language switching.

### Mode 1 — Ятов детектив (*Yat Detective*)
Restore missing historical Cyrillic glyphs inside authentic BLSC sentences.
- **How to play**: Click a letter tile from the 9-glyph palette (`ѣ`, `ѫ`, `ъ`, `ь`, `ѧ`, `ѡ`, `ѹ`, `і`, `ы`) or press keys **`1`–`9`** on your keyboard. Press **`Enter`** after solving to advance.
- **Filters**: Focus on all letters, **Yat (`ѣ`)**, **Big Yus (`ѫ`)**, **Silent Ers (`ъ`/`ь`)**, or **Early Revival (`ѡ, ѹ, ѧ, і, ы`)**.
- **Hardcore bonus**: Toggle **Modern Word Hint** off for **+50% XP**.
- **Learning feedback**: Every answer shows the historical → modern pair and the exact orthographic rule (e.g., the Yat Rule / *Ятово правило*).

### Mode 2 — Реформа 1945 (*Reform Modernizer*)
Modernize pre-reform BLSC sentences word by word.
- **Guided vs. Expert**: In **Guided** mode, words that changed after the orthographic reforms are highlighted. Switch to **Expert** mode to spot them yourself (higher XP).
- **Choices vs. Typing**: Click an archaic word to choose among 4 linguistically tailored spellings (including Yat traps like `целия` vs. `цялия`), or toggle **Typing Mode** to type the modern Bulgarian word directly.
- **Perfect Bonus**: Completing a passage with zero mistakes awards `+40` bonus XP.

### Mode 3 — Епоха и правопис (*Era & Year Sleuth*)
Act as an archivist and date an anonymous historical BLSC excerpt.
- **Orthography X-Ray (`🔍`)**: Toggle color-coded highlights and a live glyph census (`ѣ`, `ѫ`, `ѡ/ѹ/ѧ`, `і/ы`, trailing `-ъ/ь`).
- **Two-part guess**: Pick one of the 4 BLSC orthographic periods (`1762–1820`, `1860–1878`, `1878–1899`, `1899–1945`) and drag the **Historical Reform Timeline** slider (`1760–1945`) to estimate the publication year.
- **Scoring**: Up to `+60` XP for the right era plus up to `+60` XP for year proximity, followed by the full archival attribution card.

### Mode 4 — Словоред (*Century Word Match*)
Match 6 historical BLSC spellings (left) with their modern normalized equivalents (right).
- **Zen vs. 60s Sprint**: Play relaxed or race a 60-second timer.
- **Combos**: Consecutive matches build a combo multiplier up to **`×8`** and display the exact orthographic shift badge (`ѣ → я`, `ѫ → ъ`, `-ь → ∅`, `ѹ → у`, etc.).

### Tab 5 — Кодекс и BLSC (*Codex & Parallel Corpus Reader*)
- **Archaic Script Codex**: Reference cards for all 9 obsolete letters (`ѣ`, `ѫ`, `ъ`, `ь`, `ѧ`, `ѡ`, `ѹ`, `і`, `ы`) with Unicode codepoints, pronunciation, retirement dates, seal progress, and live BLSC examples.
- **Parallel Corpus Reader**: Inspect any of the 12 embedded documents side-by-side (**BLSC `raw`** vs. **`normalized`**) with toggleable word-level diff highlights, direct links to GitHub sources and facsimiles (`sample012.pdf`, `sample013.jpg`, `sample014.jpg`), and a **Practice This Document** button.
- **Live GitHub Sync (`☁`)**: Fetches newly published `sampleNNN` files directly from `https://raw.githubusercontent.com/blsc-org/blsc-core/main/data/v1/` and automatically generates new puzzles from them when online.

---

## What Is Included

### Embedded BLSC v1 Historical Corpus (12 Documents, 1762–1925)
All 12 historical `raw`, `normalized`, and `metadata` files from `blsc-org/blsc-core/data/v1/` are bundled directly inside the HTML file (generating **369 glyph puzzles** and **403 aligned word pairs**):

| BLSC ID | Year | Author & Work | Orthography / Period |
| :--- | :---: | :--- | :--- |
| `sample003` | 1762 | Паисий Хилендарски — *История славянобългарска* | Church Slavonic Hybrid (`ѡ`, `ѹ`, `ѧ`, `ї`, `ъ`) |
| `sample006` | 1806 | Софроний Врачански — *Кириакодромион (Неделник)* | Early Vernacular Transition (`ы`, `ъ`) |
| `sample011` | 1867 | Любен Каравелов — *Българи от старо време* | Revival / Karavelov (`ѣ`, `ѫ`, `ъ`/`ь`) |
| `sample007` | 1875 | Христо Ботев — *в. „Знаме“, бр. 23* | Pre-Liberation Revival (`ѣ`, `ъ`) |
| `sample014` | 1876 | Редакция на *в. „Български гласъ“* (Болград) | Pre-Liberation Press (`ѣ`, `ѫ`, `і`, `ы`, `ъ`/`ь`) + facsimile |
| `sample004` | 1879 | Учредително народно събрание — *Търновска конституция* | Drinov Orthography (`ѣ`, `ы`, `ъ`/`ь`) |
| `sample013` | 1879 | Учредително Народно събрание — *Правилник (Търново)* | Drinov Orthography (`ѣ`, `ѫ`, `ъ`/`ь`) + facsimile |
| `sample010` | 1884 | Захари Стоянов — *Записки по българските въстания* | Post-Liberation Drinov (`ѣ`, `ѫ`, `ъ`/`ь`) |
| `sample005` | 1894 | Иван Вазов — *Под игото (първо издание)* | Late 19th-c. Pre-Reform (`ѣ`, `ъ`/`ь`, `сърдце`) |
| `sample009` | 1895 | Алеко Константинов — *Бай Ганьо тръгна по Европа* | Late 19th-c. Pre-Reform (`ѣ` alternation, `ъ`) |
| `sample008` | 1904 | Елин Пелин — *По жътва* | Ivanchev Standard (`ѣ`, `ѫ`, `ъ`/`ь`) |
| `sample012` | 1925 | Кооперация „Виделина“ — *Акт (Горна Оряховица)* | Ivanchev Standard (`ѣ`, `ѫ`, `ъ`/`ь`) + facsimile |

---

## How It Is Built

- **Single-File Zero-Dependency Architecture**: Pure HTML5, CSS3 (custom properties for Dark/Light theming, responsive grid/flex layout, literary serif typography for historical Cyrillic), and vanilla ES6 JavaScript (~185 KB total, including the full embedded UTF-8 JSON corpus).
- **Embedded Corpus Bundle + Live Extensibility**: The curated BLSC dataset is stored inside `<script id="blsc-embedded-corpus" type="application/json">` so the game runs completely offline with zero CORS issues. When online, the **Sync Live from GitHub** button checks `raw.githubusercontent.com/blsc-org/blsc-core` for newer `sampleNNN` files and rebuilds all puzzle pools dynamically.
- **Client-Side Historical ↔ Modern Alignment Engine**:
  - **Abbreviation-aware sentence segmentation** protects tokens like `Чл.`, `гр.`, and numbered clauses, then matches `raw` and `normalized` sentences via phonetic-skeleton Jaccard similarity.
  - **Dynamic programming word aligner**: Maps each historical token to its modern normalized equivalent using an edit-distance similarity score over normalized Bulgarian phonetic skeletons (`ѣ→е`, `ѫ→ъ`, `ѧ→е`, `ѡ→о`, `ѹ→у`, `і/ї/ы→и`, stripped silent `ъ`/`ь`).
  - **Automatic puzzle & distractor generation**: Extracts multi-slot glyph puzzles (interleaved 2:1 so iconic letters like `ѣ`, `ѫ`, `ѹ`, `ѡ`, `і`, `ы` appear frequently alongside final ers), builds Mode 2 passages, and synthesizes linguistically plausible Bulgarian distractors (Yat `я`/`е` swaps, Yus `ъ`/`а`/`у` swaps, retained silent ers, and historical clusters).
- **Procedural Sound & Persistence**: Synthesizes tactile feedback chimes using the browser **Web Audio API** (no external audio assets) and stores score, streaks, theme, language, and unlocked Codex seals in `localStorage` (`blsc_orthography_puzzle_v1`).

---

## Credits & Licensing

- **Corpus Data**: [Bulgarian Language & Script Corpus (`blsc-org/blsc-core`)](https://github.com/blsc-org/blsc-core) — Public Domain historical texts with open BLSC metadata.
- **Game Code**: MIT License.
