# ЯТЪ Студио · BLSC Custom Bulgarian Orthography Puzzle

An offline-ready, bilingual (**БГ / EN**) custom puzzle generator and copy-paste worksheet studio that transforms **any modern Bulgarian text** into historical Bulgarian orthography across four periods (`1762–1945`), powered by the **Bulgarian Language & Script Corpus ([BLSC](https://github.com/blsc-org))** (`blsc-org/blsc-core`).

File: `blsc-historicizer-puzzle.html`

> *Disclaimer: Prepared with the help from Gemini for Neon.*

---

## Quick Start

No installation, build step, or internet connection is required:

1. Double-click `blsc-historicizer-puzzle.html` to open it in any modern browser (Chrome, Safari, Firefox, Edge), **or**
2. Serve locally if preferred:
   ```bash
   python3 -m http.server 8766
   # Open http://localhost:8766/blsc-historicizer-puzzle.html
   ```

---

## User Manual

### Step 1 — Enter or Paste Modern Bulgarian Text
- Paste any modern Bulgarian text into the composer box (news, literature, chat messages, essays, or proverbs), click **📋 Постави от клипборда / Paste Clipboard**, or pick one of the **5 built-in presets** to test right away.

### Step 2 — Choose a Historical Period
Pick one of four authentic BLSC orthographic periods:

| Period | Orthography | Key Historical Features |
| :--- | :--- | :--- |
| **1899–1945** | **Иванчевски правопис** (*Ivanchev Standard*) | Yat (`ѣ`), Big Yus (`ѫ`), plural definite `-тѣ`, silent word-final hard/soft ers (`ъ` / `ь`) |
| **1878–1899** | **Дриновски правопис** (*Drinov Transitional*) | Ivanchev features + Yery (`ы` in `-кытѣ/-гытѣ/-хытѣ`), `-ствува-`, `сърдце`, `-хѫ` past endings |
| **1860–1878** | **Възрожденски печат** (*Pre-Liberation Revival*) | Drinov features + Decimal I (`і`) before vowels and `й` (e.g., `Българія`, `българскіятъ`) |
| **1762–1820** | **Църковнославянски хибрид** (*Early Revival / Paisius*) | Small Yus (`ѧ`), Monograph Uk (`ѹ`), Omega (`ѡ`), Dotted Decimal I (`ї`), Yery (`ы`), `ѣ`, `ѫ`, `-ъ`/`-ь` |

### Step 3 — Adjust Gap Density
- **Gap density**: Choose **Light (`35%`)**, **Balanced (`65%`)**, or **Full (`100%`)** — higher-priority archaic letters (`ѣ, ѫ, ѧ, ѡ, ѹ, і, ы`) are prioritized before silent final ers.
- **Include final silent ers (`ъ`/`ь`)**: Toggle on for a full pre-1945 workout, or turn off to focus purely on archaic vowel/script letters.

### Step 4 — Play or Export (3 Modes)

1. **Попълни буквите (*Fill Letters*)**
   - Missing historical letters appear as interactive `[ ? ]` gaps directly inside your text.
   - Click a letter in the 9-glyph palette (`ѣ, ѫ, ъ, ь, ѧ, ѡ, ѹ, і, ы`) or press keyboard keys **`1`–`9`**.
   - Toggle **Modern Clue (`💡`)** on/off (higher score when hidden), reveal a single gap (`🔍`), or reveal/reset the whole passage.
2. **Попълни думите (*Fill Words*)**
   - Replaces historicized words with `______` blanks (with optional modern word clues underneath).
   - Click any blank to pick from **4 historical-spelling choices** or switch to **Typing Mode (`⌨`)** with an inline archaic-letter mini-keyboard.
3. **Копирай пъзел / Текст (*Copy Puzzle / Worksheet*)**
   - Designed for easy copy-pasting into documents, quizzes, classrooms, or chats:
     - Choose gap style: **`[ _ ]`** (letter brackets), **`( ? )`** (letter prompts), or **`_____`** (whole-word blanks).
     - Toggle **inline modern hints in parentheses** and an appended **Answer Key** (`--- КЛЮЧ С ОТГОВОРИ ---`).
     - One-click **Copy** buttons for both the Gap-Fill Worksheet and the Full Historicized Text, plus **⬇ Download `.txt`**.
   - Includes a **Word-by-Word Transformation Diff** showing every changed word (`modern → historical`), the applied orthographic rule, and a green **`BLSC ✓`** badge when backed by an authentic `blsc-core` document.

### Top Bar Toggles
- Live **Score (`★`)** and **Accuracy (`✓`)** counters
- **Sound (`🔊`/`🔇`)**, **Dark Scriptorium / Light Archival Parchment** theme (`☀️`/`🌙`), and instant **БГ / EN** bilingual UI switching.

---

## How It Is Built

- **Single-File Zero-Dependency App**: Pure HTML5, CSS3, and vanilla ES6 JavaScript (~153 KB total), running 100% client-side and offline.
- **Hybrid BLSC Lexicon + Bulgarian Morphological Historicizer**:
  - Embeds **359 verified modern → historical word pairs** extracted and audited from `blsc-org/blsc-core` (`sample003`–`sample014`, 1762–1925), indexed by era (`byEra` + `pre1945`). Exact BLSC matches take priority and display their source document ID and year.
  - For any word not in the BLSC lexicon, a rule engine applies canonical Bulgarian **Yat (`ѣ`)**, **Big Yus (`ѫ`)**, and **Small Yus (`ѧ`)** root families, plural definite `-тѣ`, period-specific `ы`/`і`/`ї`/`ѡ`/`ѹ`/`-ствува-`/`-хѫ` transforms, and soft (`ь`) vs. hard (`ъ`) final-er morphology while preserving original capitalization (`Title Case`, `ALL CAPS`, `lowercase`) and punctuation.
- **Distractor & Worksheet Generator**: Synthesizes plausible historical-orthography distractors for Word-Gap mode (swapping `ѣ`/`е`/`я`, `ѫ`/`ъ`/`ѧ`, final `ъ`/`ь`, etc.) and exports clean plain-text worksheets via Clipboard API and Blob `.txt` download.
- **Procedural Audio**: Subtle Web Audio API click/chime tones with no external audio assets.

---

## Credits & License

- **Corpus Data**: [Bulgarian Language & Script Corpus (`blsc-org/blsc-core`)](https://github.com/blsc-org/blsc-core) — Public Domain historical Bulgarian texts.
- **License**: **MIT License** — free to use, modify, and distribute.
- **Disclaimer**: Prepared with the help from Gemini for Neon.
