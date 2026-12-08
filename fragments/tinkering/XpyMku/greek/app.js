/**
 * Μορφές · Greek Word-Family Lab (EN + БГ)
 * 100% offline local web app — no server, no build step, no external dependencies.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'morfes_greek_lab_v1';

  /* ==================== UI TRANSLATIONS (EN + БГ) ==================== */
  const I18N = {
    en: {
      brandSub: 'Greek Word-Family Lab',
      brandTagline: 'Build Greek meaning from roots, prefixes & endings · 100% offline',
      tabExplore: 'Diagram',
      tabBuilder: 'Builder',
      tabGames: 'Games',
      tabPacks: 'Packs',
      langLabel: 'Lang:',
      readingLabel: 'Reading:',
      readingOff: 'Off',
      trapsBtn: 'Traps',
      unlocked: 'unlocked',
      wordFamilies: 'Word Families',
      allPacks: n => `All Active Packs (${n})`,
      noActiveFamilies: 'No active word families. Enable a pack in Packs.',
      diagramTitle: 'Family Map',
      diagramSubtitle: 'Click any prefix on the left and any ending or derived word on the right to see how the root transforms.',
      rightEndings: 'Verb Endings',
      rightDerived: 'Derived Words',
      colPrefixes: 'Front · Prefixes',
      colRoot: 'Core · Root',
      colEndings: 'Back · Verb Endings',
      colDerived: 'Family · Derived Nouns',
      noDerived: 'No derived nouns added for this family yet.',
      basePrefix: '(base)',
      noPrefix: 'no prefix',
      prefixHint: 'prefix',
      frontChip: 'front',
      nounChip: 'root/noun',
      literalLogic: s => `Literal logic: ${s}`,
      literalPieces: (parts, lit) => `Literal pieces: ${parts}` + (lit ? `  →  "${lit}"` : ''),
      derivedNote: (stem, mean) => `Derived noun from the ${stem}- (${mean}) family.`,
      hubMeta: (v, d) => `${v} verbs · ${d} derived`,
      builderTitle: 'Block Builder Sandbox',
      builderSubtitle: 'Snap pieces together to discover real Greek words and phrases.',
      btnRandom: '🎲 Random Valid',
      btnReset: '↺ Reset',
      slotParticle: 'Particle',
      slotPrefix: 'Prefix',
      slotRoot: 'Root',
      slotEnding: 'Ending',
      trayParticle: '1. Particle (optional)',
      trayPrefix: '2. Prefix (meaning shift)',
      trayRoot: '3. Root (core idea)',
      trayEnding: '4. Ending (who?)',
      noneTile: '(none)',
      noPrefixBase: 'no prefix (base)',
      newUnlocked: '★ New word unlocked!',
      literalLabel: 'Literal',
      invalidComboTitle: 'Not a standard combo in your packs',
      invalidComboHint: (stem, hints) => `Try another prefix with <strong>${stem}-</strong> (hint: ${hints})`,
      discoveredTitle: 'Discovered Words',
      discoveredSub: 'Build valid prefix + root combinations to unlock them in your collection.',
      locked: 'locked',
      game1Badge: 'Game 1',
      game1Title: 'Build the Meaning',
      game1Sub: 'Assemble blocks to match the prompt',
      game2Badge: 'Game 2',
      game2Title: 'Decode the Compound',
      game2Sub: "Guess a compound's meaning from its parts",
      game3Badge: 'Game 3',
      game3Title: 'Ending Sprint',
      game3Sub: 'Match who is doing the action',
      scoreLabel: 'Score',
      streakLabel: 'Streak',
      bestLabel: 'Best',
      enablePackPrompt: 'Enable at least one pack to play.',
      buildKicker: 'Build the Greek Phrase',
      buildHint: s => `Hint: literal idea is <em>${s}</em>`,
      btnCheck: 'Check Answer',
      btnNextChallenge: 'Next Challenge →',
      btnNextWord: 'Next Word →',
      btnNextVerb: 'Next Verb →',
      buildOk: (gr, mean) => `Correct! <strong>${gr}</strong> = "${mean}"`,
      buildErr: (gr, extra) => `Not quite. The right build is <strong>${gr}</strong> (${extra})`,
      decodeKicker: 'Decode from the Pieces',
      decodeChoice: m => `to ${m}`,
      decodeOk: (gr, lit, m, note) => `Spot on! <strong>${gr}</strong> literally means "<em>${lit}</em>" → <strong>to ${m}</strong>.${note ? ' ' + note : ''}`,
      decodeErr: (gr, lit, m, note) => `Close! <strong>${gr}</strong> literally means "<em>${lit}</em>" → <strong>to ${m}</strong>.${note ? ' ' + note : ''}`,
      endingsKicker: 'Ending Sprint · Pick the Right Ending',
      endingsPrompt: (phrase, pron) => `Make it mean: <strong>"${phrase}"</strong> (${pron})`,
      endingsOk: (w, ph, phrase) => `Nice! <strong>${w}</strong> ${ph ? `(${ph})` : ''} = "${phrase}"`,
      endingsErr: (w, ph, phrase) => `Almost! <strong>${w}</strong> ${ph ? `(${ph})` : ''} = "${phrase}"`,
      packsTitle: 'Loaded Word Packs',
      packsSub: 'Toggle which weekly packs appear in the Diagram, Builder, and Games.',
      btnImportJson: '↑ Import JSON',
      btnExportAll: '↓ Export All',
      builtinBadge: 'Built-in',
      customBadge: 'Custom',
      activeLabel: 'Active',
      deleteBtn: 'Delete',
      packStats: (f, v) => `${f} word ${f === 1 ? 'family' : 'families'} · ${v} ${v === 1 ? 'verb' : 'verbs'}`,
      pasteTitle: 'Quick JSON Paste',
      pasteSub: 'Paste a weekly pack JSON (or a single word family JSON) below to add it instantly.',
      btnLoadTemplate: 'Insert Example Template',
      btnAddJson: 'Add from JSON',
      formTitle: 'Add a New Word Family',
      formSub: 'Create a new root family directly here—saved locally in your browser.',
      labelPackName: 'Pack / Week Name',
      labelConj: 'Ending Pattern',
      labelStem: 'Greek Stem (without ending)',
      labelMeaning: 'Base Meaning (EN or БГ)',
      labelNote: 'Optional Note (e.g. second stem or tip)',
      labelCompounds: 'Prefixed Compounds',
      btnAddPrefix: '+ Add Prefix',
      compoundsHint: 'The base verb (no prefix) is added automatically. Add prefixes below:',
      labelDerived: 'Derived Nouns / Words (optional)',
      btnAddDerived: '+ Add Derived',
      btnResetProgress: 'Reset Progress',
      btnSaveFamily: 'Save Word Family',
      confirmReset: 'Reset discovered words and best streak? (Your custom word packs will be kept.)',
      progressReset: 'Progress reset.',
      trapsTitle: 'Greek Letter Traps (Cyrillic & Latin → Greek)',
      trapsSub: 'Why Greek signs look almost familiar — and the handful of letters & pairs that trick your eye.',
      trapsShowcaseTitle: 'Real-life hospital sign classic: ΡΑΝΤΕΒΟΥ',
      trapsShowcaseIntro: 'At first glance your brain reads Latin/Cyrillic "PANTEBOU" — here is what it actually says:',
      trapsShowcaseResult: '= рандеву́ (rendez-vous / appointment)! Notice <strong>Ρ = Р</strong>, <strong>ΝΤ = НД</strong>, <strong>Β = В</strong>, <strong>ΟΥ = У</strong>.',
      trapsFalseFriends: 'Tricky Single Letters (False Friends)',
      trapsDigraphs: 'Two-Letter Combos That Change Sound'
    },
    bg: {
      brandSub: 'Лаборатория за гръцки думи',
      brandTagline: 'Сглобявай гръцки думи от корени, представки и окончания · 100% офлайн',
      tabExplore: 'Диаграма',
      tabBuilder: 'Конструктор',
      tabGames: 'Игри',
      tabPacks: 'Пакети',
      langLabel: 'Език:',
      readingLabel: 'Четене:',
      readingOff: 'Изкл.',
      trapsBtn: 'Капани',
      unlocked: 'отключени',
      wordFamilies: 'Семейства думи',
      allPacks: n => `Всички активни пакети (${n})`,
      noActiveFamilies: 'Няма активни семейства. Включи пакет от раздел „Пакети“.',
      diagramTitle: 'Карта на семейството',
      diagramSubtitle: 'Кликни представка отляво и окончание или производна дума отдясно, за да видиш как се променя смисълът.',
      rightEndings: 'Окончания',
      rightDerived: 'Производни',
      colPrefixes: 'Отпред · Представки',
      colRoot: 'Среда · Корен',
      colEndings: 'Отзад · Окончания',
      colDerived: 'Семейство · Производни думи',
      noDerived: 'Все още няма добавени производни думи за това семейство.',
      basePrefix: '(основа)',
      noPrefix: 'без представка',
      prefixHint: 'представка',
      frontChip: 'отпред',
      nounChip: 'корен/дума',
      literalLogic: s => `Буквална логика: ${s}`,
      literalPieces: (parts, lit) => `Буквално по части: ${parts}` + (lit ? `  →  „${lit}“` : ''),
      derivedNote: (stem, mean) => `Производна дума от семейството на ${stem}- (${mean}).`,
      hubMeta: (v, d) => `${v} глагола · ${d} производни`,
      builderTitle: 'Конструктор на думи',
      builderSubtitle: 'Свързвай частите като блокчета, за да откриваш реални гръцки думи и изрази.',
      btnRandom: '🎲 Случайна дума',
      btnReset: '↺ Изчисти',
      slotParticle: 'Частица',
      slotPrefix: 'Представка',
      slotRoot: 'Корен',
      slotEnding: 'Окончание',
      trayParticle: '1. Частица (по избор)',
      trayPrefix: '2. Представка (променя смисъла)',
      trayRoot: '3. Корен (основна идея)',
      trayEnding: '4. Окончание (кой?)',
      noneTile: '(няма)',
      noPrefixBase: 'без представка',
      newUnlocked: '★ Отключи нова дума!',
      literalLabel: 'Буквално',
      invalidComboTitle: 'Няма такава комбинация в пакетите ти',
      invalidComboHint: (stem, hints) => `Пробвай друга представка с <strong>${stem}-</strong> (подсказка: ${hints})`,
      discoveredTitle: 'Открити думи',
      discoveredSub: 'Сглобявай валидни комбинации „представка + корен“, за да ги отключиш в колекцията си.',
      locked: 'заключена',
      game1Badge: 'Игра 1',
      game1Title: 'Сглоби смисъла',
      game1Sub: 'Подреди правилните блокчета по подсказката',
      game2Badge: 'Игра 2',
      game2Title: 'Разгадай думата',
      game2Sub: 'Познай значението на сложна дума от частите ѝ',
      game3Badge: 'Игра 3',
      game3Title: 'Спринт с окончания',
      game3Sub: 'Избери правилното лице (аз, ти, ние…)',
      scoreLabel: 'Точки',
      streakLabel: 'Серия',
      bestLabel: 'Рекорд',
      enablePackPrompt: 'Включи поне един пакет, за да играеш.',
      buildKicker: 'Сглоби гръцкия израз',
      buildHint: s => `Подсказка — буквална идея: <em>${s}</em>`,
      btnCheck: 'Провери',
      btnNextChallenge: 'Следващо →',
      btnNextWord: 'Следваща дума →',
      btnNextVerb: 'Следващ глагол →',
      buildOk: (gr, mean) => `Браво! <strong>${gr}</strong> = „${mean}“`,
      buildErr: (gr, extra) => `Почти! Верният отговор е <strong>${gr}</strong> (${extra})`,
      decodeKicker: 'Разгадай по частите',
      decodeChoice: m => m,
      decodeOk: (gr, lit, m, note) => `Точно! <strong>${gr}</strong> буквално значи „<em>${lit}</em>“ → <strong>${m}</strong>.${note ? ' ' + note : ''}`,
      decodeErr: (gr, lit, m, note) => `Близо! <strong>${gr}</strong> буквално значи „<em>${lit}</em>“ → <strong>${m}</strong>.${note ? ' ' + note : ''}`,
      endingsKicker: 'Спринт с окончания · Избери окончанието',
      endingsPrompt: (phrase, pron) => `Направи го да значи: <strong>„${phrase}“</strong> (${pron})`,
      endingsOk: (w, ph, phrase) => `Супер! <strong>${w}</strong> ${ph ? `(${ph})` : ''} = „${phrase}“`,
      endingsErr: (w, ph, phrase) => `Почти! <strong>${w}</strong> ${ph ? `(${ph})` : ''} = „${phrase}“`,
      packsTitle: 'Заредени пакети с думи',
      packsSub: 'Избери кои седмични пакети да участват в Диаграмата, Конструктора и Игрите.',
      btnImportJson: '↑ Импорт JSON',
      btnExportAll: '↓ Експорт всички',
      builtinBadge: 'Вграден',
      customBadge: 'Твой',
      activeLabel: 'Активен',
      deleteBtn: 'Изтрий',
      packStats: (f, v) => `${f} ${f === 1 ? 'семейство' : 'семейства'} · ${v} ${v === 1 ? 'глагол' : 'глагола'}`,
      pasteTitle: 'Бързо добавяне чрез JSON',
      pasteSub: 'Постави JSON на седмичен пакет (или отделно семейство), за да го добавиш веднага.',
      btnLoadTemplate: 'Постави примерен шаблон',
      btnAddJson: 'Добави от JSON',
      formTitle: 'Добави ново семейство думи',
      formSub: 'Създай нов корен директно тук — запазва се локално в браузъра ти.',
      labelPackName: 'Име на пакет / седмица',
      labelConj: 'Тип окончания',
      labelStem: 'Гръцка основа (без окончание)',
      labelMeaning: 'Основно значение (БГ или EN)',
      labelNote: 'Бележка (по избор)',
      labelCompounds: 'Глаголи с представки',
      btnAddPrefix: '+ Добави представка',
      compoundsHint: 'Основният глагол (без представка) се добавя автоматично. Добави представки отдолу:',
      labelDerived: 'Производни думи (по избор)',
      btnAddDerived: '+ Добави дума',
      btnResetProgress: 'Нулирай прогреса',
      btnSaveFamily: 'Запази семейството',
      confirmReset: 'Да нулирам ли откритите думи и рекорда? (Твоите пакети ще останат запазени.)',
      progressReset: 'Прогресът е нулиран.',
      trapsTitle: 'Гръцки букви-капани (Кирилица & Латиница → Гръцки)',
      trapsSub: 'Защо гръцките табели изглеждат „почти познати“ — и кои букви и двойки лъжат окото.',
      trapsShowcaseTitle: 'Класическият болничен капан: ΡΑΝΤΕΒΟΥ',
      trapsShowcaseIntro: 'На пръв поглед мозъкът чете „PANTEBOU“ — а всъщност пише:',
      trapsShowcaseResult: '= рандеву́ (час за преглед / среща)! Забележи <strong>Ρ = Р</strong>, <strong>ΝΤ = НД</strong>, <strong>Β = В</strong>, <strong>ΟΥ = У</strong>.',
      trapsFalseFriends: 'Коварни единични букви („фалшиви приятели“)',
      trapsDigraphs: 'Двойки букви, които променят звука'
    }
  };

  /* ==================== GRAMMAR DEFINITIONS ==================== */
  const PARTICLES = [
    { id: 'none', greek: '',    label: 'Plain', labelBg: 'Обикновено', en: 'present',       bg: 'сегашно' },
    { id: 'den',  greek: 'δεν', label: 'δεν',   labelBg: 'δεν',        en: 'not',           bg: 'не' },
    { id: 'tha',  greek: 'θα',  label: 'θα',    labelBg: 'θα',         en: 'will (future)', bg: 'ще (бъдеще)' },
    { id: 'na',   greek: 'να',  label: 'να',    labelBg: 'να',         en: 'to / that',     bg: 'да' }
  ];

  const ENDING_INDEX = { '1s': 0, '2s': 1, '3s': 2, '1p': 3, '2p': 4, '3p': 5 };

  const CONJUGATIONS = {
    typeA: {
      name: '-ω verbs (Type A)',
      nameBg: 'глаголи на -ω (Тип А)',
      endings: [
        { key: '1s', greek: 'ω',    pronoun: 'I',         short: 'I',       pronounBg: 'аз',      shortBg: 'аз' },
        { key: '2s', greek: 'εις',  pronoun: 'you (sg.)', short: 'you',     pronounBg: 'ти',      shortBg: 'ти' },
        { key: '3s', greek: 'ει',   pronoun: 'he / she',  short: 'he/she',  pronounBg: 'той / тя', shortBg: 'той/тя' },
        { key: '1p', greek: 'ουμε', pronoun: 'we',        short: 'we',      pronounBg: 'ние',     shortBg: 'ние' },
        { key: '2p', greek: 'ετε',  pronoun: 'you (pl.)', short: 'you pl.', pronounBg: 'вие',     shortBg: 'вие' },
        { key: '3p', greek: 'ουν',  pronoun: 'they',      short: 'they',    pronounBg: 'те',      shortBg: 'те' }
      ]
    },
    typeB1: {
      name: '-άω verbs (Type B1)',
      nameBg: 'глаголи на -άω (Тип B1)',
      endings: [
        { key: '1s', greek: 'άω',  pronoun: 'I',         short: 'I',       pronounBg: 'аз',      shortBg: 'аз' },
        { key: '2s', greek: 'άς',  pronoun: 'you (sg.)', short: 'you',     pronounBg: 'ти',      shortBg: 'ти' },
        { key: '3s', greek: 'άει', pronoun: 'he / she',  short: 'he/she',  pronounBg: 'той / тя', shortBg: 'той/тя' },
        { key: '1p', greek: 'άμε', pronoun: 'we',        short: 'we',      pronounBg: 'ние',     shortBg: 'ние' },
        { key: '2p', greek: 'άτε', pronoun: 'you (pl.)', short: 'you pl.', pronounBg: 'вие',     shortBg: 'вие' },
        { key: '3p', greek: 'άνε', pronoun: 'they',      short: 'they',    pronounBg: 'те',      shortBg: 'те' }
      ]
    },
    typeB2: {
      name: '-ώ verbs (Type B2)',
      nameBg: 'глаголи на -ώ (Тип B2)',
      endings: [
        { key: '1s', greek: 'ώ',    pronoun: 'I',         short: 'I',       pronounBg: 'аз',      shortBg: 'аз' },
        { key: '2s', greek: 'είς',  pronoun: 'you (sg.)', short: 'you',     pronounBg: 'ти',      shortBg: 'ти' },
        { key: '3s', greek: 'εί',   pronoun: 'he / she',  short: 'he/she',  pronounBg: 'той / тя', shortBg: 'той/тя' },
        { key: '1p', greek: 'ούμε', pronoun: 'we',        short: 'we',      pronounBg: 'ние',     shortBg: 'ние' },
        { key: '2p', greek: 'είτε', pronoun: 'you (pl.)', short: 'you pl.', pronounBg: 'вие',     shortBg: 'вие' },
        { key: '3p', greek: 'ούν',  pronoun: 'they',      short: 'they',    pronounBg: 'те',      shortBg: 'те' }
      ]
    }
  };

  /* ==================== PERSISTENT STATE ==================== */
  const defaultSaved = {
    lang: 'en',
    phoneticMode: 'latin',
    customPacks: [],
    disabledPackIds: [],
    discovered: [],
    bestStreak: 0
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(defaultSaved);
      const parsed = JSON.parse(raw);
      return Object.assign(clone(defaultSaved), parsed);
    } catch (e) {
      return clone(defaultSaved);
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /* ==================== RUNTIME STATE ==================== */
  const state = {
    saved: loadSaved(),
    mode: 'explore',
    packFilter: 'all',

    selectedFamilyId: null,
    selectedCompoundIdx: 0,
    selectedEndingKey: '1s',
    selectedParticleId: 'none',
    rightPanel: 'endings',
    selectedDerivedIdx: null,

    builder: {
      particleId: 'none',
      prefix: '',
      familyId: null,
      endingKey: '1s',
      justUnlockedKey: null
    },

    game: {
      type: 'build',
      score: 0,
      streak: 0,
      answered: false,
      question: null,
      buildPick: { particleId: 'none', prefix: '', familyId: '', endingKey: '1s' }
    }
  };

  /* ==================== LOCALE HELPERS ==================== */
  function isBg() {
    return state.saved.lang === 'bg';
  }

  function t(key, ...args) {
    const dict = I18N[state.saved.lang] || I18N.en;
    const val = dict[key] !== undefined ? dict[key] : I18N.en[key];
    return typeof val === 'function' ? val(...args) : val;
  }

  function applyStaticI18n() {
    document.documentElement.lang = isBg() ? 'bg' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val !== undefined) el.textContent = val;
    });
  }

  function L(obj, enKey, bgKey) {
    if (!obj) return '';
    if (isBg() && obj[bgKey]) return obj[bgKey];
    return obj[enKey] || obj[bgKey] || '';
  }

  function particleLabel(p) {
    return isBg() ? p.labelBg : p.label;
  }

  function particleMeaning(p) {
    return isBg() ? p.bg : p.en;
  }

  function endingPronoun(e) {
    return isBg() ? e.pronounBg : e.pronoun;
  }

  function endingShort(e) {
    return isBg() ? e.shortBg : e.short;
  }

  function conjName(conj) {
    return isBg() ? conj.nameBg : conj.name;
  }

  /* ==================== DATA HELPERS ==================== */
  function getAllPacks() {
    const builtins = (window.GREEK_PACKS || []).map(p => Object.assign({ builtin: true }, p));
    const customs = (state.saved.customPacks || []).map(p => Object.assign({ builtin: false }, p));
    return builtins.concat(customs);
  }

  function getActivePacks() {
    const disabled = new Set(state.saved.disabledPackIds || []);
    const all = getAllPacks();
    const active = all.filter(p => !disabled.has(p.id));
    return active.length ? active : all.slice(0, 1);
  }

  function getVisibleFamilies() {
    const packs = getActivePacks();
    const filtered = state.packFilter === 'all'
      ? packs
      : packs.filter(p => p.id === state.packFilter);
    const out = [];
    filtered.forEach(pack => {
      (pack.families || []).forEach(fam => {
        out.push(Object.assign({}, fam, {
          _packId: pack.id,
          _packName: pack.name,
          _packNameBg: pack.nameBg
        }));
      });
    });
    return out;
  }

  function getAllActiveFamilies() {
    const out = [];
    getActivePacks().forEach(pack => {
      (pack.families || []).forEach(fam => {
        out.push(Object.assign({}, fam, {
          _packId: pack.id,
          _packName: pack.name,
          _packNameBg: pack.nameBg
        }));
      });
    });
    return out;
  }

  function getFamilyById(id) {
    const list = getVisibleFamilies();
    return list.find(f => f.id === id) || list[0] || getAllActiveFamilies()[0] || null;
  }

  function getConj(family) {
    return CONJUGATIONS[family.conjugation] || CONJUGATIONS.typeA;
  }

  function getEnding(family, key) {
    const conj = getConj(family);
    return conj.endings.find(e => e.key === key) || conj.endings[0];
  }

  function getParticle(id) {
    return PARTICLES.find(p => p.id === id) || PARTICLES[0];
  }

  function buildVerbGreek(family, compound, endingKey, particleId) {
    const ending = getEnding(family, endingKey);
    const particle = getParticle(particleId);
    const stem = compound.stem || family.stem;
    const prefix = compound.prefix || '';
    const word = prefix + stem + ending.greek;
    return particle.greek ? `${particle.greek} ${word}` : word;
  }

  function compoundKey(familyId, prefix) {
    return `${familyId}::${prefix || ''}`;
  }

  function isDiscovered(familyId, prefix) {
    return state.saved.discovered.includes(compoundKey(familyId, prefix));
  }

  function markDiscovered(familyId, prefix) {
    const key = compoundKey(familyId, prefix);
    if (!state.saved.discovered.includes(key)) {
      state.saved.discovered.push(key);
      persist();
      updateHeaderProgress();
      return true;
    }
    return false;
  }

  function phonetic(greekText) {
    if (state.saved.phoneticMode === 'off') return '';
    return window.GreekPhonetics.transliterate(greekText, state.saved.phoneticMode);
  }

  /* ==================== PHRASE FORMATTER (EN & БГ) ==================== */
  function conjugateWord3sg(word) {
    const w = word.trim();
    if (!w) return w;
    if (/(s|sh|ch|x|z|o)$/.test(w)) return w + 'es';
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
    return w + 's';
  }

  function conjugateMeaning3sg(meaning) {
    return meaning
      .split('/')
      .map(segment => {
        const parts = segment.trim().split(/\s+/);
        if (!parts.length) return segment;
        parts[0] = conjugateWord3sg(parts[0]);
        return parts.join(' ');
      })
      .join(' / ');
  }

  function fallbackBgVerb(base1sg, idx) {
    // Simple helper for custom user-added Bulgarian -ам / -ям verbs
    const endingsAm = ['ам', 'аш', 'а', 'аме', 'ате', 'ат'];
    const endingsYam = ['ям', 'яш', 'я', 'яме', 'яте', 'ят'];
    return base1sg
      .split('/')
      .map(seg => {
        const parts = seg.trim().split(/\s+/);
        const w = parts[0] || '';
        if (w.endsWith('ам') && w.length > 2) {
          parts[0] = w.slice(0, -2) + endingsAm[idx];
        } else if (w.endsWith('ям') && w.length > 2) {
          parts[0] = w.slice(0, -2) + endingsYam[idx];
        }
        return parts.join(' ');
      })
      .join(' / ');
  }

  function formatPhrase(particleId, ending, compound) {
    if (isBg()) {
      const idx = ENDING_INDEX[ending.key] || 0;
      const baseBg = compound.meaningBg || compound.meaning || '';
      const verb = (compound.bgForms && compound.bgForms[idx])
        ? compound.bgForms[idx]
        : fallbackBgVerb(baseBg, idx);
      const pron = ending.shortBg;

      if (particleId === 'den') return `${pron} не ${verb}`;
      if (particleId === 'tha') return `${pron} ще ${verb}`;
      if (particleId === 'na')  return `да ${verb} (${pron})`;
      return `${pron} ${verb}`;
    }

    const meaning = compound.meaning || compound.meaningBg || '';
    const subj = ending.short;
    const is3s = ending.key === '3s';
    if (particleId === 'den') return `${subj} ${is3s ? "doesn't" : "don't"} ${meaning}`;
    if (particleId === 'tha') return `${subj} will ${meaning}`;
    if (particleId === 'na')  return `that ${subj} ${is3s ? conjugateMeaning3sg(meaning) : meaning} (to ${meaning})`;
    return `${subj} ${is3s ? conjugateMeaning3sg(meaning) : meaning}`;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==================== TOPBAR & FAMILY BAR ==================== */
  function updateHeaderProgress() {
    const fams = getAllActiveFamilies();
    let total = 0;
    let found = 0;
    fams.forEach(fam => {
      (fam.compounds || []).forEach(c => {
        total += 1;
        if (isDiscovered(fam.id, c.prefix)) found += 1;
      });
    });
    const el = document.getElementById('header-progress');
    if (el) el.textContent = `${found} / ${total} ${t('unlocked')}`;
  }

  function renderPackFilter() {
    const select = document.getElementById('pack-filter');
    const packs = getActivePacks();
    const current = state.packFilter;
    select.innerHTML = `<option value="all">${escapeHtml(t('allPacks', packs.length))}</option>` +
      packs.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(L(p, 'name', 'nameBg'))}</option>`).join('');
    if (current !== 'all' && packs.some(p => p.id === current)) {
      select.value = current;
    } else {
      state.packFilter = 'all';
      select.value = 'all';
    }
  }

  function renderFamilyBar() {
    const bar = document.getElementById('family-bar');
    const showBar = state.mode === 'explore' || state.mode === 'builder';
    bar.classList.toggle('hidden', !showBar);

    const pills = document.getElementById('family-pills');
    const fams = getVisibleFamilies();
    if (!fams.length) {
      pills.innerHTML = `<span class="muted small">${escapeHtml(t('noActiveFamilies'))}</span>`;
      return;
    }

    const activeId = state.mode === 'builder' ? state.builder.familyId : state.selectedFamilyId;

    pills.innerHTML = fams.map(fam => {
      const firstEnd = getConj(fam).endings[0].greek;
      const isAct = fam.id === activeId;
      return `
        <button class="family-pill ${isAct ? 'active' : ''}" data-family-id="${escapeHtml(fam.id)}">
          <span class="pill-gr">${escapeHtml(fam.stem + firstEnd)}</span>
          <span class="pill-en">${escapeHtml(L(fam, 'baseMeaning', 'baseMeaningBg'))}</span>
        </button>
      `;
    }).join('');

    pills.querySelectorAll('.family-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.familyId;
        if (state.mode === 'explore') {
          state.selectedFamilyId = fid;
          state.selectedCompoundIdx = 0;
          state.selectedDerivedIdx = null;
          renderFamilyBar();
          renderExplore();
        } else if (state.mode === 'builder') {
          state.builder.familyId = fid;
          state.builder.justUnlockedKey = null;
          renderFamilyBar();
          renderBuilder();
        }
      });
    });
  }

  /* ==================== EXPLORE / DIAGRAM MODE ==================== */
  function renderExplore() {
    const family = getFamilyById(state.selectedFamilyId);
    if (!family) return;
    state.selectedFamilyId = family.id;

    const compounds = family.compounds || [];
    if (state.selectedCompoundIdx >= compounds.length) state.selectedCompoundIdx = 0;
    const compound = compounds[state.selectedCompoundIdx] || compounds[0];
    const ending = getEnding(family, state.selectedEndingKey);
    const particle = getParticle(state.selectedParticleId);
    const stemUsed = compound.stem || family.stem;

    markDiscovered(family.id, compound.prefix);

    // Particles strip
    const pStrip = document.getElementById('explore-particles');
    pStrip.innerHTML = PARTICLES.map(p => `
      <button class="particle-btn ${p.id === state.selectedParticleId ? 'active' : ''}" data-pid="${p.id}">
        <span>${p.greek || escapeHtml(particleLabel(p))}</span>
        <span class="p-en">· ${escapeHtml(particleMeaning(p))}</span>
      </button>
    `).join('');
    pStrip.querySelectorAll('.particle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedParticleId = btn.dataset.pid;
        state.selectedDerivedIdx = null;
        renderExplore();
      });
    });

    // Badges
    const badges = document.getElementById('explore-badges');
    const packLabel = isBg() && family._packNameBg ? family._packNameBg : (family._packName || 'Pack');
    badges.innerHTML = `
      <span class="badge">${escapeHtml(packLabel)}</span>
      <span class="badge badge-accent">${escapeHtml(conjName(getConj(family)))}</span>
    `;

    // Stage content
    const formulaEl = document.getElementById('explore-formula');
    const greekEl = document.getElementById('explore-greek');
    const phonEl = document.getElementById('explore-phonetic');
    const meaningEl = document.getElementById('explore-meaning');
    const literalEl = document.getElementById('explore-literal');
    const noteEl = document.getElementById('explore-note');

    const derivedList = family.derived || [];
    const famBaseMean = L(family, 'baseMeaning', 'baseMeaningBg');

    if (state.rightPanel === 'derived' && state.selectedDerivedIdx !== null && derivedList[state.selectedDerivedIdx]) {
      const d = derivedList[state.selectedDerivedIdx];
      const chips = (d.parts || [d.word]).map((part, idx) => {
        const isFront = idx === 0 && d.parts.length > 1;
        const role = isFront ? 'role-prefix' : 'role-derived';
        return `<span class="m-chip ${role}"><span class="m-gr">${escapeHtml(part)}</span><span class="m-hint">${escapeHtml(isFront ? t('frontChip') : t('nounChip'))}</span></span>`;
      }).join('<span class="m-plus">+</span>');

      formulaEl.innerHTML = chips;
      greekEl.textContent = d.word;
      phonEl.textContent = phonetic(d.word);
      meaningEl.textContent = L(d, 'meaning', 'meaningBg');
      const dLit = L(d, 'literal', 'literalBg');
      literalEl.textContent = dLit ? t('literalLogic', dLit) : '';
      noteEl.textContent = t('derivedNote', family.stem, famBaseMean);
    } else {
      const chips = [];
      if (particle.greek) {
        chips.push(`<span class="m-chip role-particle"><span class="m-gr">${escapeHtml(particle.greek)}</span><span class="m-hint">${escapeHtml(particleMeaning(particle))}</span></span>`);
      }
      if (compound.prefix) {
        chips.push(`<span class="m-chip role-prefix"><span class="m-gr">${escapeHtml(compound.prefix)}-</span><span class="m-hint">${escapeHtml(L(compound, 'prefixMeaning', 'prefixMeaningBg') || t('prefixHint'))}</span></span>`);
      }
      chips.push(`<span class="m-chip role-root"><span class="m-gr">${escapeHtml(stemUsed)}-</span><span class="m-hint">${escapeHtml(famBaseMean)}</span></span>`);
      chips.push(`<span class="m-chip role-ending"><span class="m-gr">-${escapeHtml(ending.greek)}</span><span class="m-hint">${escapeHtml(endingPronoun(ending))}</span></span>`);

      formulaEl.innerHTML = chips.join('<span class="m-plus">+</span>');

      const fullGreek = buildVerbGreek(family, compound, ending.key, particle.id);
      greekEl.textContent = fullGreek;
      phonEl.textContent = phonetic(fullGreek);
      meaningEl.textContent = formatPhrase(particle.id, ending, compound);

      const litParts = [];
      if (particle.greek) litParts.push(particleMeaning(particle).split(' ')[0]);
      if (compound.prefix) litParts.push(L(compound, 'prefixMeaning', 'prefixMeaningBg') || compound.prefix);
      litParts.push(famBaseMean.split('/')[0].trim());
      litParts.push(`(${endingShort(ending)})`);
      literalEl.textContent = t('literalPieces', litParts.join(' + '), L(compound, 'literal', 'literalBg'));
      noteEl.textContent = L(compound, 'note', 'noteBg') || L(family, 'note', 'noteBg') || '';
    }

    // Diagram Left: Prefixes (now with phonetic reading when Reading is enabled!)
    const prefCol = document.getElementById('diagram-prefixes');
    prefCol.innerHTML = compounds.map((c, idx) => {
      const isAct = idx === state.selectedCompoundIdx && state.selectedDerivedIdx === null;
      const preview = (c.prefix || '') + (c.stem || family.stem) + ending.greek;
      const prevPhon = phonetic(preview);
      const prefPhon = c.prefix ? phonetic(c.prefix) : '';
      const prefMeaning = L(c, 'prefixMeaning', 'prefixMeaningBg') || t('noPrefix');
      const compMean = L(c, 'meaning', 'meaningBg');
      return `
        <button class="diag-node node-prefix ${isAct ? 'active' : ''}" data-cidx="${idx}">
          <div class="node-main">
            <span class="node-gr">${c.prefix ? escapeHtml(c.prefix) + '-' : escapeHtml(t('basePrefix'))}</span>
            <span class="node-sub">${escapeHtml(prefMeaning)}${prefPhon ? ` · <span class="node-phon">${escapeHtml(prefPhon)}-</span>` : ''}</span>
          </div>
          <div class="node-right">
            <div>${escapeHtml(compMean)}</div>
            <div class="node-sub">${escapeHtml(preview)}</div>
            ${prevPhon ? `<div class="node-phon">${escapeHtml(prevPhon)}</div>` : ''}
          </div>
        </button>
      `;
    }).join('');

    prefCol.querySelectorAll('.diag-node').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedCompoundIdx = Number(btn.dataset.cidx);
        state.selectedDerivedIdx = null;
        if (state.rightPanel === 'derived') {
          state.rightPanel = 'endings';
          syncRightPanelToggle();
        }
        renderExplore();
      });
    });

    // Diagram Center: Root Hub
    const rootHub = document.getElementById('diagram-root');
    const rootPhon = phonetic(stemUsed);
    rootHub.innerHTML = `
      <div class="hub-stem">${escapeHtml(stemUsed)}-</div>
      ${rootPhon ? `<div class="hub-phonetic">${escapeHtml(rootPhon)}-</div>` : ''}
      <div class="hub-meaning">${escapeHtml(famBaseMean)}</div>
      <div class="hub-meta">${escapeHtml(t('hubMeta', compounds.length, derivedList.length))}</div>
    `;

    // Diagram Right: Endings OR Derived Words
    const rightTitle = document.getElementById('diagram-right-title');
    const rightCol = document.getElementById('diagram-right');

    if (state.rightPanel === 'derived') {
      rightTitle.innerHTML = `<span class="dot dot-derived"></span> ${escapeHtml(t('colDerived'))}`;
      if (!derivedList.length) {
        rightCol.innerHTML = `<div class="muted small">${escapeHtml(t('noDerived'))}</div>`;
      } else {
        rightCol.innerHTML = derivedList.map((d, idx) => {
          const isAct = state.selectedDerivedIdx === idx;
          const dPhon = phonetic(d.word);
          return `
            <button class="diag-node node-derived ${isAct ? 'active' : ''}" data-didx="${idx}">
              <div class="node-main">
                <span class="node-gr">${escapeHtml(d.word)}</span>
                <span class="node-sub">${escapeHtml((d.parts || []).join(' + '))}</span>
              </div>
              <div class="node-right">
                <div>${escapeHtml(L(d, 'meaning', 'meaningBg'))}</div>
                ${dPhon ? `<div class="node-phon">${escapeHtml(dPhon)}</div>` : ''}
              </div>
            </button>
          `;
        }).join('');

        rightCol.querySelectorAll('.diag-node').forEach(btn => {
          btn.addEventListener('click', () => {
            state.selectedDerivedIdx = Number(btn.dataset.didx);
            renderExplore();
          });
        });
      }
    } else {
      rightTitle.innerHTML = `<span class="dot dot-ending"></span> ${escapeHtml(t('colEndings'))}`;
      const conj = getConj(family);
      rightCol.innerHTML = conj.endings.map(e => {
        const isAct = e.key === state.selectedEndingKey;
        const preview = (compound.prefix || '') + stemUsed + e.greek;
        const pPhon = phonetic(preview);
        return `
          <button class="diag-node node-ending ${isAct ? 'active' : ''}" data-ekey="${e.key}">
            <div class="node-main">
              <span class="node-gr">-${escapeHtml(e.greek)}</span>
              <span class="node-sub">${escapeHtml(endingPronoun(e))}</span>
            </div>
            <div class="node-right">
              <div>${escapeHtml(preview)}</div>
              ${pPhon ? `<div class="node-phon">${escapeHtml(pPhon)}</div>` : ''}
            </div>
          </button>
        `;
      }).join('');

      rightCol.querySelectorAll('.diag-node').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedEndingKey = btn.dataset.ekey;
          state.selectedDerivedIdx = null;
          renderExplore();
        });
      });
    }

    requestAnimationFrame(drawDiagramLines);
  }

  function syncRightPanelToggle() {
    document.querySelectorAll('[data-right-panel]').forEach(b => {
      b.classList.toggle('active', b.dataset.rightPanel === state.rightPanel);
    });
  }

  function drawDiagramLines() {
    const wrap = document.getElementById('diagram-wrap');
    const svg = document.getElementById('diagram-svg');
    const hub = document.getElementById('diagram-root');
    if (!wrap || !svg || !hub || state.mode !== 'explore') return;

    const wrapRect = wrap.getBoundingClientRect();
    if (wrapRect.width === 0) return;
    svg.setAttribute('viewBox', `0 0 ${wrapRect.width} ${wrapRect.height}`);

    const hubRect = hub.getBoundingClientRect();
    const hubLeftX = hubRect.left - wrapRect.left;
    const hubRightX = hubRect.right - wrapRect.left;
    const hubMidY = hubRect.top - wrapRect.top + hubRect.height / 2;

    const paths = [];

    wrap.querySelectorAll('#diagram-prefixes .diag-node').forEach(node => {
      const r = node.getBoundingClientRect();
      const x1 = r.right - wrapRect.left;
      const y1 = r.top - wrapRect.top + r.height / 2;
      const cx = (x1 + hubLeftX) / 2;
      const active = node.classList.contains('active');
      paths.push(`<path d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${hubMidY}, ${hubLeftX} ${hubMidY}" fill="none" stroke="${active ? '#d97706' : '#cbd5e1'}" stroke-width="${active ? 3 : 1.5}" stroke-linecap="round" opacity="${active ? 1 : 0.7}"/>`);
    });

    wrap.querySelectorAll('#diagram-right .diag-node').forEach(node => {
      const r = node.getBoundingClientRect();
      const x2 = r.left - wrapRect.left;
      const y2 = r.top - wrapRect.top + r.height / 2;
      const cx = (hubRightX + x2) / 2;
      const active = node.classList.contains('active');
      const activeColor = state.rightPanel === 'derived' ? '#c2410c' : '#16a34a';
      paths.push(`<path d="M ${hubRightX} ${hubMidY} C ${cx} ${hubMidY}, ${cx} ${y2}, ${x2} ${y2}" fill="none" stroke="${active ? activeColor : '#cbd5e1'}" stroke-width="${active ? 3 : 1.5}" stroke-linecap="round" opacity="${active ? 1 : 0.7}"/>`);
    });

    svg.innerHTML = paths.join('');
  }

  /* ==================== BUILDER / SANDBOX MODE ==================== */
  function collectUniquePrefixes(families) {
    const map = new Map();
    map.set('', { prefix: '', meaning: t('noPrefixBase') });
    families.forEach(fam => {
      (fam.compounds || []).forEach(c => {
        if (c.prefix && !map.has(c.prefix)) {
          map.set(c.prefix, {
            prefix: c.prefix,
            meaning: L(c, 'prefixMeaning', 'prefixMeaningBg') || ''
          });
        }
      });
    });
    return Array.from(map.values());
  }

  function renderBuilder() {
    const families = getVisibleFamilies();
    if (!families.length) return;
    if (!state.builder.familyId || !families.some(f => f.id === state.builder.familyId)) {
      state.builder.familyId = families[0].id;
    }

    const fam = families.find(f => f.id === state.builder.familyId) || families[0];
    const particle = getParticle(state.builder.particleId);
    const ending = getEnding(fam, state.builder.endingKey);
    const match = (fam.compounds || []).find(c => (c.prefix || '') === state.builder.prefix);

    document.getElementById('slot-particle').textContent = particle.greek || '—';
    document.getElementById('slot-prefix').textContent = state.builder.prefix ? `${state.builder.prefix}-` : t('basePrefix');
    document.getElementById('slot-root').textContent = `${(match && match.stem) ? match.stem : fam.stem}-`;
    document.getElementById('slot-ending').textContent = `-${ending.greek}`;

    document.querySelector('.slot-particle').classList.toggle('filled', Boolean(particle.greek));
    document.querySelector('.slot-prefix').classList.toggle('filled', Boolean(state.builder.prefix));
    document.querySelector('.slot-root').classList.add('filled');
    document.querySelector('.slot-ending').classList.add('filled');

    const resEl = document.getElementById('builder-result');
    if (match) {
      const newlyUnlocked = markDiscovered(fam.id, match.prefix);
      if (newlyUnlocked) state.builder.justUnlockedKey = compoundKey(fam.id, match.prefix);

      const fullGreek = buildVerbGreek(fam, match, ending.key, particle.id);
      const ph = phonetic(fullGreek);
      const phrase = formatPhrase(particle.id, ending, match);
      const showNew = state.builder.justUnlockedKey === compoundKey(fam.id, match.prefix);
      const lit = L(match, 'literal', 'literalBg');
      const note = L(match, 'note', 'noteBg');

      resEl.className = 'builder-result valid';
      resEl.innerHTML = `
        ${showNew ? `<div class="new-unlock-tag">${escapeHtml(t('newUnlocked'))}</div>` : ''}
        <div class="res-greek">${escapeHtml(fullGreek)}</div>
        ${ph ? `<div class="res-phonetic">${escapeHtml(ph)}</div>` : ''}
        <div class="res-meaning">${escapeHtml(phrase)}</div>
        <div class="res-sub">${lit ? `${escapeHtml(t('literalLabel'))}: "${escapeHtml(lit)}"` : ''}${note ? ` · ${escapeHtml(note)}` : ''}</div>
      `;
    } else {
      const tentative = (particle.greek ? particle.greek + ' ' : '') + state.builder.prefix + fam.stem + ending.greek;
      const validPrefixes = (fam.compounds || []).filter(c => c.prefix).map(c => c.prefix + '-').join(', ');
      resEl.className = 'builder-result invalid';
      resEl.innerHTML = `
        <div class="res-greek" style="opacity:0.55">${escapeHtml(tentative)}</div>
        <div class="res-meaning">${escapeHtml(t('invalidComboTitle'))}</div>
        <div class="res-sub">${t('invalidComboHint', escapeHtml(fam.stem), escapeHtml(validPrefixes || t('basePrefix')))}</div>
      `;
    }

    // Trays
    const tPart = document.getElementById('tray-particles');
    tPart.innerHTML = PARTICLES.map(p => `
      <button class="tile-btn role-particle ${p.id === state.builder.particleId ? 'active' : ''}" data-val="${p.id}">
        <span class="t-gr">${p.greek || escapeHtml(t('noneTile'))}</span>
        <span class="t-en">${escapeHtml(particleMeaning(p))}</span>
      </button>
    `).join('');
    tPart.querySelectorAll('.tile-btn').forEach(b => b.addEventListener('click', () => {
      state.builder.particleId = b.dataset.val;
      state.builder.justUnlockedKey = null;
      renderBuilder();
    }));

    const prefixes = collectUniquePrefixes(families);
    const tPref = document.getElementById('tray-prefixes');
    tPref.innerHTML = prefixes.map(pr => {
      const prPhon = pr.prefix ? phonetic(pr.prefix) : '';
      return `
        <button class="tile-btn role-prefix ${pr.prefix === state.builder.prefix ? 'active' : ''}" data-val="${escapeHtml(pr.prefix)}">
          <span class="t-gr">${pr.prefix ? escapeHtml(pr.prefix) + '-' : escapeHtml(t('basePrefix'))}</span>
          <span class="t-en">${escapeHtml(pr.meaning)}${prPhon ? ` · ${escapeHtml(prPhon)}-` : ''}</span>
        </button>
      `;
    }).join('');
    tPref.querySelectorAll('.tile-btn').forEach(b => b.addEventListener('click', () => {
      state.builder.prefix = b.dataset.val;
      state.builder.justUnlockedKey = null;
      renderBuilder();
    }));

    const tRoot = document.getElementById('tray-roots');
    tRoot.innerHTML = families.map(f => {
      const rPhon = phonetic(f.stem);
      return `
        <button class="tile-btn role-root ${f.id === state.builder.familyId ? 'active' : ''}" data-val="${escapeHtml(f.id)}">
          <span class="t-gr">${escapeHtml(f.stem)}-</span>
          <span class="t-en">${escapeHtml(L(f, 'baseMeaning', 'baseMeaningBg'))}${rPhon ? ` · ${escapeHtml(rPhon)}-` : ''}</span>
        </button>
      `;
    }).join('');
    tRoot.querySelectorAll('.tile-btn').forEach(b => b.addEventListener('click', () => {
      state.builder.familyId = b.dataset.val;
      state.builder.justUnlockedKey = null;
      renderFamilyBar();
      renderBuilder();
    }));

    const endings = getConj(fam).endings;
    const tEnd = document.getElementById('tray-endings');
    tEnd.innerHTML = endings.map(e => `
      <button class="tile-btn role-ending ${e.key === state.builder.endingKey ? 'active' : ''}" data-val="${e.key}">
        <span class="t-gr">-${escapeHtml(e.greek)}</span>
        <span class="t-en">${escapeHtml(endingPronoun(e))}</span>
      </button>
    `).join('');
    tEnd.querySelectorAll('.tile-btn').forEach(b => b.addEventListener('click', () => {
      state.builder.endingKey = b.dataset.val;
      state.builder.justUnlockedKey = null;
      renderBuilder();
    }));

    renderDiscoverySidebar(families);
  }

  function renderDiscoverySidebar(families) {
    const list = document.getElementById('discovery-list');
    const items = [];
    let unlocked = 0;

    families.forEach(fam => {
      const firstEnd = getConj(fam).endings[0].greek;
      (fam.compounds || []).forEach(c => {
        const isOpen = isDiscovered(fam.id, c.prefix);
        if (isOpen) unlocked += 1;
        items.push({ fam, c, isOpen, word: (c.prefix || '') + (c.stem || fam.stem) + firstEnd });
      });
    });

    document.getElementById('discovery-count').textContent = `${unlocked} / ${items.length}`;

    list.innerHTML = items.map(it => {
      if (it.isOpen) {
        return `
          <div class="disc-item unlocked" data-fid="${escapeHtml(it.fam.id)}" data-pref="${escapeHtml(it.c.prefix || '')}">
            <span class="disc-gr">${escapeHtml(it.word)}</span>
            <span class="disc-en">${escapeHtml(L(it.c, 'meaning', 'meaningBg'))}</span>
          </div>
        `;
      }
      return `
        <div class="disc-item locked">
          <span class="disc-gr">? + ${escapeHtml(it.fam.stem)}-</span>
          <span class="disc-en">${escapeHtml(t('locked'))}</span>
        </div>
      `;
    }).join('');

    list.querySelectorAll('.disc-item.unlocked').forEach(el => {
      el.addEventListener('click', () => {
        state.builder.familyId = el.dataset.fid;
        state.builder.prefix = el.dataset.pref;
        state.builder.justUnlockedKey = null;
        renderFamilyBar();
        renderBuilder();
      });
    });
  }

  /* ==================== PRACTICE / MINI-GAMES ==================== */
  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getAllCompoundEntries() {
    const out = [];
    getAllActiveFamilies().forEach(fam => {
      (fam.compounds || []).forEach(c => out.push({ fam, c }));
    });
    return out;
  }

  function updateScoreboard() {
    document.getElementById('game-score').textContent = state.game.score;
    document.getElementById('game-streak').textContent = state.game.streak;
    document.getElementById('game-best').textContent = state.saved.bestStreak;
  }

  function recordAnswer(isCorrect) {
    if (isCorrect) {
      state.game.score += 10;
      state.game.streak += 1;
      if (state.game.streak > state.saved.bestStreak) {
        state.saved.bestStreak = state.game.streak;
        persist();
      }
    } else {
      state.game.streak = 0;
    }
    updateScoreboard();
  }

  function startNewQuestion() {
    state.game.answered = false;
    const entries = getAllCompoundEntries();
    if (!entries.length) {
      document.getElementById('game-arena').innerHTML = `<p class="muted">${escapeHtml(t('enablePackPrompt'))}</p>`;
      return;
    }

    if (state.game.type === 'build') {
      const target = pickRandom(entries);
      const conj = getConj(target.fam);
      const ending = pickRandom(conj.endings);
      const particle = pickRandom(PARTICLES);

      const allPrefixes = collectUniquePrefixes(getAllActiveFamilies());
      const otherPrefs = shuffle(allPrefixes.filter(p => p.prefix !== (target.c.prefix || ''))).slice(0, 4);
      const targetPrefObj = allPrefixes.find(p => p.prefix === (target.c.prefix || '')) || { prefix: '', meaning: t('basePrefix') };
      const prefixChoices = shuffle([targetPrefObj].concat(otherPrefs));

      const allFams = getAllActiveFamilies();
      const otherFams = shuffle(allFams.filter(f => f.id !== target.fam.id)).slice(0, 3);
      const familyChoices = shuffle([target.fam].concat(otherFams));

      state.game.question = { target, ending, particle, prefixChoices, familyChoices };
      state.game.buildPick = {
        particleId: 'none',
        prefix: prefixChoices[0].prefix,
        familyId: familyChoices[0].id,
        endingKey: conj.endings[0].key
      };
      renderBuildGame();
    } else if (state.game.type === 'decode') {
      const prefixed = entries.filter(e => e.c.prefix);
      const pool = prefixed.length >= 4 ? prefixed : entries;
      const target = pickRandom(pool);
      const distractors = shuffle(entries.filter(e => e.c.meaning !== target.c.meaning)).slice(0, 3);
      const choices = shuffle([target].concat(distractors));
      state.game.question = { target, choices };
      renderDecodeGame();
    } else {
      const target = pickRandom(entries);
      const conj = getConj(target.fam);
      const ending = pickRandom(conj.endings);
      state.game.question = { target, conj, ending };
      renderEndingsGame();
    }
  }

  function renderBuildGame() {
    const q = state.game.question;
    const pick = state.game.buildPick;
    const arena = document.getElementById('game-arena');
    const promptText = formatPhrase(q.particle.id, q.ending, q.target.c);

    // Refresh prefix choice meanings for current language
    const allPrefixesMap = new Map(collectUniquePrefixes(getAllActiveFamilies()).map(p => [p.prefix, p.meaning]));

    const chosenFam = getAllActiveFamilies().find(f => f.id === pick.familyId) || q.target.fam;
    const chosenComp = (chosenFam.compounds || []).find(c => (c.prefix || '') === pick.prefix);
    const chosenEnd = getEnding(chosenFam, pick.endingKey);
    const chosenPart = getParticle(pick.particleId);
    const assembled = (chosenPart.greek ? chosenPart.greek + ' ' : '') +
      (pick.prefix || '') + ((chosenComp && chosenComp.stem) ? chosenComp.stem : chosenFam.stem) + chosenEnd.greek;

    const litHint = L(q.target.c, 'literal', 'literalBg') || L(q.target.c, 'meaning', 'meaningBg');

    arena.innerHTML = `
      <div class="prompt-kicker">${escapeHtml(t('buildKicker'))}</div>
      <div class="prompt-main">„${escapeHtml(promptText)}“</div>
      <div class="prompt-sub">${t('buildHint', escapeHtml(litHint))}</div>

      <div class="builder-result" id="build-preview">
        <div class="res-greek">${escapeHtml(assembled)}</div>
        ${phonetic(assembled) ? `<div class="res-phonetic">${escapeHtml(phonetic(assembled))}</div>` : ''}
      </div>

      <div class="build-groups">
        <div class="tile-tray">
          <h3><span class="dot dot-particle"></span> ${escapeHtml(t('slotParticle'))}</h3>
          <div class="tile-list">
            ${PARTICLES.map(p => `
              <button class="tile-btn role-particle ${p.id === pick.particleId ? 'active' : ''}" data-pick="particleId" data-val="${p.id}" ${state.game.answered ? 'disabled' : ''}>
                <span class="t-gr">${p.greek || escapeHtml(t('noneTile'))}</span>
                <span class="t-en">${escapeHtml(particleMeaning(p))}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="tile-tray">
          <h3><span class="dot dot-prefix"></span> ${escapeHtml(t('slotPrefix'))}</h3>
          <div class="tile-list">
            ${q.prefixChoices.map(pr => `
              <button class="tile-btn role-prefix ${pr.prefix === pick.prefix ? 'active' : ''}" data-pick="prefix" data-val="${escapeHtml(pr.prefix)}" ${state.game.answered ? 'disabled' : ''}>
                <span class="t-gr">${pr.prefix ? escapeHtml(pr.prefix) + '-' : escapeHtml(t('basePrefix'))}</span>
                <span class="t-en">${escapeHtml(allPrefixesMap.get(pr.prefix) || pr.meaning)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="tile-tray">
          <h3><span class="dot dot-root"></span> ${escapeHtml(t('slotRoot'))}</h3>
          <div class="tile-list">
            ${q.familyChoices.map(f => `
              <button class="tile-btn role-root ${f.id === pick.familyId ? 'active' : ''}" data-pick="familyId" data-val="${escapeHtml(f.id)}" ${state.game.answered ? 'disabled' : ''}>
                <span class="t-gr">${escapeHtml(f.stem)}-</span>
                <span class="t-en">${escapeHtml(L(f, 'baseMeaning', 'baseMeaningBg'))}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="tile-tray">
          <h3><span class="dot dot-ending"></span> ${escapeHtml(t('slotEnding'))}</h3>
          <div class="tile-list">
            ${getConj(chosenFam).endings.map(e => `
              <button class="tile-btn role-ending ${e.key === pick.endingKey ? 'active' : ''}" data-pick="endingKey" data-val="${e.key}" ${state.game.answered ? 'disabled' : ''}>
                <span class="t-gr">-${escapeHtml(e.greek)}</span>
                <span class="t-en">${escapeHtml(endingPronoun(e))}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="game-feedback" id="game-feedback"></div>
      <div class="game-actions">
        ${!state.game.answered
          ? `<button class="btn btn-primary" id="btn-check-build">${escapeHtml(t('btnCheck'))}</button>`
          : `<button class="btn btn-primary" id="btn-next-q">${escapeHtml(t('btnNextChallenge'))}</button>`}
      </div>
    `;

    arena.querySelectorAll('[data-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.game.answered) return;
        state.game.buildPick[btn.dataset.pick] = btn.dataset.val;
        renderBuildGame();
      });
    });

    const checkBtn = document.getElementById('btn-check-build');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        state.game.answered = true;
        const ok =
          pick.particleId === q.particle.id &&
          pick.prefix === (q.target.c.prefix || '') &&
          pick.familyId === q.target.fam.id &&
          pick.endingKey === q.ending.key;

        recordAnswer(ok);
        if (ok) markDiscovered(q.target.fam.id, q.target.c.prefix);

        const expectedGreek = buildVerbGreek(q.target.fam, q.target.c, q.ending.key, q.particle.id);
        renderBuildGame();
        const fb = document.getElementById('game-feedback');
        fb.className = `game-feedback show ${ok ? 'ok' : 'err'}`;
        fb.innerHTML = ok
          ? t('buildOk', escapeHtml(expectedGreek), escapeHtml(promptText))
          : t('buildErr', escapeHtml(expectedGreek), escapeHtml(phonetic(expectedGreek) || litHint));
      });
    }

    const nextBtn = document.getElementById('btn-next-q');
    if (nextBtn) nextBtn.addEventListener('click', startNewQuestion);
  }

  function renderDecodeGame() {
    const q = state.game.question;
    const arena = document.getElementById('game-arena');
    const fam = q.target.fam;
    const comp = q.target.c;
    const firstEnd = getConj(fam).endings[0];
    const stemUsed = comp.stem || fam.stem;
    const fullWord = (comp.prefix || '') + stemUsed + firstEnd.greek;

    arena.innerHTML = `
      <div class="prompt-kicker">${escapeHtml(t('decodeKicker'))}</div>
      <div class="prompt-main">${escapeHtml(fullWord)}</div>
      ${phonetic(fullWord) ? `<div class="prompt-sub">${escapeHtml(phonetic(fullWord))}</div>` : '<div class="prompt-sub"></div>'}

      <div class="morpheme-formula" style="margin-bottom: 14px;">
        ${comp.prefix ? `<span class="m-chip role-prefix"><span class="m-gr">${escapeHtml(comp.prefix)}-</span><span class="m-hint">${escapeHtml(L(comp, 'prefixMeaning', 'prefixMeaningBg') || t('prefixHint'))}</span></span><span class="m-plus">+</span>` : ''}
        <span class="m-chip role-root"><span class="m-gr">${escapeHtml(stemUsed)}-</span><span class="m-hint">${escapeHtml(L(fam, 'baseMeaning', 'baseMeaningBg'))}</span></span>
        <span class="m-plus">+</span>
        <span class="m-chip role-ending"><span class="m-gr">-${escapeHtml(firstEnd.greek)}</span><span class="m-hint">${escapeHtml(endingShort(firstEnd))}</span></span>
      </div>

      <div class="choice-grid">
        ${q.choices.map((ch, i) => `
          <button class="choice-btn" data-cidx="${i}">
            <span>${escapeHtml(t('decodeChoice', L(ch.c, 'meaning', 'meaningBg')))}</span>
          </button>
        `).join('')}
      </div>

      <div class="game-feedback" id="game-feedback"></div>
      <div class="game-actions" id="game-next-wrap"></div>
    `;

    arena.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.game.answered) return;
        state.game.answered = true;
        const pickedIdx = Number(btn.dataset.cidx);
        const picked = q.choices[pickedIdx];
        const ok = picked.c.meaning === comp.meaning;
        recordAnswer(ok);
        if (ok) markDiscovered(fam.id, comp.prefix);

        arena.querySelectorAll('.choice-btn').forEach((b, i) => {
          b.disabled = true;
          if (q.choices[i].c.meaning === comp.meaning) b.classList.add('correct');
          else if (i === pickedIdx) b.classList.add('wrong');
        });

        const fb = document.getElementById('game-feedback');
        fb.className = `game-feedback show ${ok ? 'ok' : 'err'}`;
        const lit = L(comp, 'literal', 'literalBg');
        const mean = L(comp, 'meaning', 'meaningBg');
        const note = L(comp, 'note', 'noteBg');
        fb.innerHTML = ok
          ? t('decodeOk', escapeHtml(fullWord), escapeHtml(lit), escapeHtml(mean), escapeHtml(note))
          : t('decodeErr', escapeHtml(fullWord), escapeHtml(lit), escapeHtml(mean), escapeHtml(note));

        document.getElementById('game-next-wrap').innerHTML = `<button class="btn btn-primary" id="btn-next-q">${escapeHtml(t('btnNextWord'))}</button>`;
        document.getElementById('btn-next-q').addEventListener('click', startNewQuestion);
      });
    });
  }

  function renderEndingsGame() {
    const q = state.game.question;
    const arena = document.getElementById('game-arena');
    const fam = q.target.fam;
    const comp = q.target.c;
    const stemUsed = (comp.prefix || '') + (comp.stem || fam.stem);
    const targetPhrase = formatPhrase('none', q.ending, comp);

    arena.innerHTML = `
      <div class="prompt-kicker">${escapeHtml(t('endingsKicker'))}</div>
      <div class="prompt-main">${escapeHtml(stemUsed)}<span style="color:var(--ending)">___</span></div>
      <div class="prompt-sub">${t('endingsPrompt', escapeHtml(targetPhrase), escapeHtml(endingPronoun(q.ending)))}</div>

      <div class="choice-grid cols-3">
        ${q.conj.endings.map(e => `
          <button class="choice-btn" data-ekey="${e.key}">
            <span>-${escapeHtml(e.greek)}</span>
            <small>${escapeHtml(stemUsed + e.greek)}</small>
          </button>
        `).join('')}
      </div>

      <div class="game-feedback" id="game-feedback"></div>
      <div class="game-actions" id="game-next-wrap"></div>
    `;

    arena.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.game.answered) return;
        state.game.answered = true;
        const pickedKey = btn.dataset.ekey;
        const ok = pickedKey === q.ending.key;
        recordAnswer(ok);

        arena.querySelectorAll('.choice-btn').forEach(b => {
          b.disabled = true;
          if (b.dataset.ekey === q.ending.key) b.classList.add('correct');
          else if (b.dataset.ekey === pickedKey) b.classList.add('wrong');
        });

        const correctWord = stemUsed + q.ending.greek;
        const fb = document.getElementById('game-feedback');
        fb.className = `game-feedback show ${ok ? 'ok' : 'err'}`;
        fb.innerHTML = ok
          ? t('endingsOk', escapeHtml(correctWord), escapeHtml(phonetic(correctWord)), escapeHtml(targetPhrase))
          : t('endingsErr', escapeHtml(correctWord), escapeHtml(phonetic(correctWord)), escapeHtml(targetPhrase));

        document.getElementById('game-next-wrap').innerHTML = `<button class="btn btn-primary" id="btn-next-q">${escapeHtml(t('btnNextVerb'))}</button>`;
        document.getElementById('btn-next-q').addEventListener('click', startNewQuestion);
      });
    });
  }

  /* ==================== LETTER TRAPS MODAL ==================== */
  function renderTrapsModal() {
    document.getElementById('traps-modal-title').textContent = t('trapsTitle');
    document.getElementById('traps-modal-sub').textContent = t('trapsSub');

    const singleTraps = isBg() ? [
      { gr: 'Η / η', sound: 'и',     note: 'Изглежда като Н, но се чете „и“!' },
      { gr: 'Ν / ν', sound: 'н',     note: 'Малкото ν прилича на латинско v, но е „н“!' },
      { gr: 'Ρ / ρ', sound: 'р',     note: 'Като кирилско Р (никога латинско P).' },
      { gr: 'Β / β', sound: 'в',     note: 'Като кирилско В (не латинско B).' },
      { gr: 'Υ / υ', sound: 'и',     note: 'Прилича на У, но самостоятелно е „и“!' },
      { gr: 'Χ / χ', sound: 'х',     note: 'Като българско Х (не „кс“).' },
      { gr: 'Γ / γ', sound: 'г / й', note: 'Меко „г“, а пред е/и звучи като „й“.' },
      { gr: 'Δ / δ', sound: 'д (dh)', note: 'Меко английско „th“ като в „this“.' },
      { gr: 'Θ / θ', sound: 'т (th)', note: 'Английско „th“ като в „think“.' },
      { gr: 'Ξ / ξ', sound: 'кс',    note: 'Една буква за „кс“ (напр. ταξί = такси).' },
      { gr: 'Ψ / ψ', sound: 'пс',    note: 'Една буква за „пс“ (напр. ψωμί = хляб).' },
      { gr: 'Ω / ω', sound: 'о',     note: 'Звучи точно като О (обикновено О).' }
    ] : [
      { gr: 'Η / η', sound: 'i',      note: 'Looks like Cyrillic Н / Latin H, sounds like "ee"!' },
      { gr: 'Ν / ν', sound: 'n',      note: 'Lowercase ν looks like Latin v, but is always "n".' },
      { gr: 'Ρ / ρ', sound: 'r',      note: 'Like Cyrillic Р — never Latin "p".' },
      { gr: 'Β / β', sound: 'v',      note: 'Like Cyrillic В — always "v", never "b".' },
      { gr: 'Υ / υ', sound: 'i',      note: 'Looks like Cyrillic У / u, sounds like "ee"!' },
      { gr: 'Χ / χ', sound: 'h',      note: 'Like Cyrillic Х (never "x" / "ks").' },
      { gr: 'Γ / γ', sound: 'gh / y', note: 'Soft "g", or "y" before e/i sounds.' },
      { gr: 'Δ / δ', sound: 'dh',     note: 'Voiced "th" as in English "this".' },
      { gr: 'Θ / θ', sound: 'th',     note: 'Unvoiced "th" as in English "think".' },
      { gr: 'Ξ / ξ', sound: 'ks',     note: 'Single letter for "ks" (ταξί = taxi).' },
      { gr: 'Ψ / ψ', sound: 'ps',     note: 'Single letter for "ps" (ψωμί = bread).' },
      { gr: 'Ω / ω', sound: 'o',      note: 'Sounds identical to Ο/ο ("o").' }
    ];

    const digraphTraps = isBg() ? [
      { gr: 'ΟΥ / ου', sound: 'у',        note: 'Единственият начин за звука „у“ (ραντεβού).' },
      { gr: 'ΝΤ / ντ', sound: 'д / нд',   note: 'В началото = „д“, вътре = „нд“ (ραντεβού).' },
      { gr: 'ΜΠ / μπ', sound: 'б / мб',   note: 'В началото = „б“ (μπύρα = бира), вътре = „мб“.' },
      { gr: 'ΓΚ / γκ', sound: 'г / нг',   note: 'Твърдо „г“ (гол, гараж) или „нг“ вътре.' },
      { gr: 'ΑΙ / αι', sound: 'е',        note: 'Чете се просто „е“ (και = ке / „и“).' },
      { gr: 'ΕΙ / ΟΙ', sound: 'и',        note: 'И двете се четат „и“ (μένεις = ме́нис).' },
      { gr: 'ΑΥ / ΕΥ', sound: 'ав/аф · ев/еф', note: 'αυτός = афто́с, ευχαριστώ = ефхаристо́.' }
    ] : [
      { gr: 'ΟΥ / ου', sound: 'u',        note: 'How Greek spells the "oo" sound (ραντεβού).' },
      { gr: 'ΝΤ / ντ', sound: 'd / nd',   note: 'Hard "d" at start, "nd" inside words (ραντεβού).' },
      { gr: 'ΜΠ / μπ', sound: 'b / mb',   note: 'Hard "b" at start (μπύρα = beer), "mb" inside.' },
      { gr: 'ΓΚ / γκ', sound: 'g / ng',   note: 'Hard "g" at start, "ng" inside words.' },
      { gr: 'ΑΙ / αι', sound: 'e',        note: 'Always sounds like "e" (και = ke / "and").' },
      { gr: 'ΕΙ / ΟΙ', sound: 'i',        note: 'Both sound like "ee" (μένεις = ménis).' },
      { gr: 'ΑΥ / ΕΥ', sound: 'av/af · ev/ef', note: 'αυτός = aftós, ευχαριστώ = efharistó.' }
    ];

    const body = document.getElementById('traps-modal-body');
    body.innerHTML = `
      <div class="trap-showcase">
        <div class="trap-showcase-title">${escapeHtml(t('trapsShowcaseTitle'))}</div>
        <div class="small muted">${escapeHtml(t('trapsShowcaseIntro'))}</div>
        <div class="trap-word-break">
          <div class="trap-piece"><span class="tp-gr">Ρ</span><span class="tp-read">Р (r)</span></div>
          <div class="trap-piece"><span class="tp-gr">Α</span><span class="tp-read">А (a)</span></div>
          <div class="trap-piece"><span class="tp-gr">ΝΤ</span><span class="tp-read">НД (nd)</span></div>
          <div class="trap-piece"><span class="tp-gr">Ε</span><span class="tp-read">Е (e)</span></div>
          <div class="trap-piece"><span class="tp-gr">Β</span><span class="tp-read">В (v)</span></div>
          <div class="trap-piece"><span class="tp-gr">ΟΥ</span><span class="tp-read">У (u)</span></div>
        </div>
        <div class="small">${t('trapsShowcaseResult')}</div>
      </div>

      <div>
        <h3 class="trap-section-title">${escapeHtml(t('trapsFalseFriends'))}</h3>
        <div class="trap-grid">
          ${singleTraps.map(tr => `
            <div class="trap-tile">
              <div class="tt-top">
                <span class="tt-gr">${escapeHtml(tr.gr)}</span>
                <span class="tt-sound">${escapeHtml(tr.sound)}</span>
              </div>
              <div class="tt-note">${escapeHtml(tr.note)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h3 class="trap-section-title">${escapeHtml(t('trapsDigraphs'))}</h3>
        <div class="trap-grid">
          ${digraphTraps.map(tr => `
            <div class="trap-tile">
              <div class="tt-top">
                <span class="tt-gr">${escapeHtml(tr.gr)}</span>
                <span class="tt-sound">${escapeHtml(tr.sound)}</span>
              </div>
              <div class="tt-note">${escapeHtml(tr.note)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function openTrapsModal() {
    renderTrapsModal();
    document.getElementById('traps-modal').classList.remove('hidden');
  }

  function closeTrapsModal() {
    document.getElementById('traps-modal').classList.add('hidden');
  }

  /* ==================== PACKS & WEEKLY UPDATES ==================== */
  function renderManage() {
    const packs = getAllPacks();
    const disabled = new Set(state.saved.disabledPackIds || []);
    const listEl = document.getElementById('pack-list');

    listEl.innerHTML = packs.map(p => {
      const famCount = (p.families || []).length;
      const compCount = (p.families || []).reduce((sum, f) => sum + (f.compounds || []).length, 0);
      const isEnabled = !disabled.has(p.id);
      const desc = L(p, 'description', 'descriptionBg');
      return `
        <div class="pack-item">
          <div class="pack-meta">
            <strong>${escapeHtml(L(p, 'name', 'nameBg'))} ${p.builtin ? `<span class="badge">${escapeHtml(t('builtinBadge'))}</span>` : `<span class="badge badge-accent">${escapeHtml(t('customBadge'))}</span>`}</strong>
            <small>${escapeHtml(t('packStats', famCount, compCount))}${desc ? ' · ' + escapeHtml(desc) : ''}</small>
          </div>
          <div class="pack-controls">
            <label class="btn btn-sm btn-ghost">
              <input type="checkbox" class="toggle-pack" data-pid="${escapeHtml(p.id)}" ${isEnabled ? 'checked' : ''} />
              ${escapeHtml(t('activeLabel'))}
            </label>
            ${!p.builtin ? `<button class="btn btn-sm btn-danger delete-pack" data-pid="${escapeHtml(p.id)}">${escapeHtml(t('deleteBtn'))}</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.toggle-pack').forEach(cb => {
      cb.addEventListener('change', () => {
        const pid = cb.dataset.pid;
        const set = new Set(state.saved.disabledPackIds || []);
        if (cb.checked) set.delete(pid);
        else set.add(pid);
        state.saved.disabledPackIds = Array.from(set);
        persist();
        renderPackFilter();
        renderFamilyBar();
        updateHeaderProgress();
      });
    });

    listEl.querySelectorAll('.delete-pack').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.pid;
        state.saved.customPacks = state.saved.customPacks.filter(p => p.id !== pid);
        persist();
        renderManage();
        renderPackFilter();
        renderFamilyBar();
        updateHeaderProgress();
      });
    });
  }

  function importPackPayload(data) {
    const packsToAdd = [];
    if (Array.isArray(data)) {
      data.forEach(item => {
        if (item && Array.isArray(item.families)) packsToAdd.push(item);
      });
    } else if (data && Array.isArray(data.families)) {
      packsToAdd.push(data);
    } else if (data && data.stem && Array.isArray(data.compounds)) {
      packsToAdd.push({
        id: 'imported-' + Date.now(),
        name: 'Imported Pack · ' + data.stem + '-',
        families: [data]
      });
    } else {
      throw new Error('JSON must be a pack with "families": [...] or a single family with "stem" and "compounds".');
    }

    let addedFamilies = 0;
    packsToAdd.forEach(pack => {
      const cleanId = pack.id || ('pack-' + Date.now() + '-' + Math.floor(Math.random() * 1000));
      const cleanPack = {
        id: cleanId,
        name: pack.name || cleanId,
        nameBg: pack.nameBg || undefined,
        description: pack.description || '',
        descriptionBg: pack.descriptionBg || undefined,
        builtin: false,
        families: (pack.families || []).map((f, idx) => ({
          id: f.id || (cleanId + '-fam-' + idx + '-' + Date.now()),
          stem: f.stem,
          baseMeaning: f.baseMeaning || f.baseMeaningBg || 'verb',
          baseMeaningBg: f.baseMeaningBg || undefined,
          conjugation: f.conjugation || 'typeA',
          note: f.note || '',
          noteBg: f.noteBg || undefined,
          compounds: (f.compounds || []).map(c => ({
            prefix: c.prefix || '',
            prefixMeaning: c.prefixMeaning || (c.prefix ? '' : 'base verb'),
            prefixMeaningBg: c.prefixMeaningBg || undefined,
            stem: c.stem || undefined,
            meaning: c.meaning || c.meaningBg || f.baseMeaning || '',
            meaningBg: c.meaningBg || undefined,
            bgForms: c.bgForms || undefined,
            literal: c.literal || '',
            literalBg: c.literalBg || undefined,
            note: c.note || '',
            noteBg: c.noteBg || undefined
          })),
          derived: f.derived || []
        }))
      };
      addedFamilies += cleanPack.families.length;

      const existingIdx = state.saved.customPacks.findIndex(p => p.id === cleanPack.id);
      if (existingIdx >= 0) state.saved.customPacks[existingIdx] = cleanPack;
      else state.saved.customPacks.push(cleanPack);
    });

    persist();
    renderManage();
    renderPackFilter();
    renderFamilyBar();
    updateHeaderProgress();
    return { packCount: packsToAdd.length, familyCount: addedFamilies };
  }

  function addCompoundEditorRow(prefix = '', prefixMeaning = '', meaning = '') {
    const container = document.getElementById('compound-rows');
    const row = document.createElement('div');
    row.className = 'editor-row';
    row.innerHTML = `
      <input type="text" class="c-pref" placeholder="περι" value="${escapeHtml(prefix)}" />
      <input type="text" class="c-pmean" placeholder="около / around" value="${escapeHtml(prefixMeaning)}" />
      <input type="text" class="c-mean" placeholder="чакам / wait" value="${escapeHtml(meaning)}" />
      <button type="button" class="btn btn-sm btn-ghost rm-row" title="Remove">×</button>
    `;
    row.querySelector('.rm-row').addEventListener('click', () => row.remove());
    container.appendChild(row);
  }

  function addDerivedEditorRow(word = '', parts = '', meaning = '') {
    const container = document.getElementById('derived-rows');
    const row = document.createElement('div');
    row.className = 'editor-row';
    row.innerHTML = `
      <input type="text" class="d-word" placeholder="υπομονή" value="${escapeHtml(word)}" />
      <input type="text" class="d-parts" placeholder="υπο + μονή" value="${escapeHtml(parts)}" />
      <input type="text" class="d-mean" placeholder="търпение / patience" value="${escapeHtml(meaning)}" />
      <button type="button" class="btn btn-sm btn-ghost rm-row" title="Remove">×</button>
    `;
    row.querySelector('.rm-row').addEventListener('click', () => row.remove());
    container.appendChild(row);
  }

  /* ==================== MODE SWITCHING & INIT ==================== */
  function rerenderActiveView() {
    applyStaticI18n();
    updateHeaderProgress();
    renderPackFilter();
    renderFamilyBar();

    if (state.mode === 'explore') renderExplore();
    else if (state.mode === 'builder') renderBuilder();
    else if (state.mode === 'practice') {
      updateScoreboard();
      if (state.game.question) {
        if (state.game.type === 'build') renderBuildGame();
        else if (state.game.type === 'decode') renderDecodeGame();
        else renderEndingsGame();
      } else {
        startNewQuestion();
      }
    } else if (state.mode === 'manage') renderManage();

    if (!document.getElementById('traps-modal').classList.contains('hidden')) {
      renderTrapsModal();
    }
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.mode-tab').forEach(btn => {
      const act = btn.dataset.mode === mode;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    document.querySelectorAll('.view').forEach(v => {
      v.classList.toggle('active', v.id === `view-${mode}`);
    });

    renderFamilyBar();

    if (mode === 'explore') renderExplore();
    else if (mode === 'builder') renderBuilder();
    else if (mode === 'practice') {
      updateScoreboard();
      startNewQuestion();
    } else if (mode === 'manage') renderManage();
  }

  function syncTopControls() {
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === state.saved.lang);
    });
    document.querySelectorAll('[data-phonetic]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.phonetic === state.saved.phoneticMode);
    });
  }

  function bindEvents() {
    // Mode tabs
    document.querySelectorAll('.mode-tab').forEach(btn => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    // Language toggle (EN / БГ)
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.saved.lang = btn.dataset.lang;
        persist();
        syncTopControls();
        rerenderActiveView();
      });
    });

    // Phonetic reading toggle (Off / Latin / БГ)
    document.querySelectorAll('[data-phonetic]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.saved.phoneticMode = btn.dataset.phonetic;
        persist();
        syncTopControls();
        rerenderActiveView();
      });
    });

    // Letter Traps modal
    document.getElementById('btn-open-traps').addEventListener('click', openTrapsModal);
    document.getElementById('btn-close-traps').addEventListener('click', closeTrapsModal);
    document.getElementById('traps-modal').addEventListener('click', e => {
      if (e.target.id === 'traps-modal') closeTrapsModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeTrapsModal();
    });

    // Pack filter
    document.getElementById('pack-filter').addEventListener('change', e => {
      state.packFilter = e.target.value;
      const fams = getVisibleFamilies();
      if (fams.length) {
        state.selectedFamilyId = fams[0].id;
        state.selectedCompoundIdx = 0;
        state.builder.familyId = fams[0].id;
      }
      renderFamilyBar();
      if (state.mode === 'explore') renderExplore();
      else if (state.mode === 'builder') renderBuilder();
    });

    // Diagram right panel toggle
    document.querySelectorAll('[data-right-panel]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.rightPanel = btn.dataset.rightPanel;
        if (state.rightPanel === 'derived') {
          const fam = getFamilyById(state.selectedFamilyId);
          state.selectedDerivedIdx = (fam && fam.derived && fam.derived.length) ? 0 : null;
        } else {
          state.selectedDerivedIdx = null;
        }
        syncRightPanelToggle();
        renderExplore();
      });
    });

    // Builder actions
    document.getElementById('btn-builder-random').addEventListener('click', () => {
      const entries = getAllCompoundEntries();
      if (!entries.length) return;
      const pick = pickRandom(entries);
      state.builder.familyId = pick.fam.id;
      state.builder.prefix = pick.c.prefix || '';
      state.builder.endingKey = pickRandom(getConj(pick.fam).endings).key;
      state.builder.particleId = pickRandom(PARTICLES).id;
      state.builder.justUnlockedKey = null;
      renderFamilyBar();
      renderBuilder();
    });

    document.getElementById('btn-builder-clear').addEventListener('click', () => {
      state.builder.particleId = 'none';
      state.builder.prefix = '';
      state.builder.endingKey = '1s';
      state.builder.justUnlockedKey = null;
      renderBuilder();
    });

    // Game picker
    document.querySelectorAll('.game-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.game.type = btn.dataset.game;
        document.querySelectorAll('.game-card-btn').forEach(b => b.classList.toggle('active', b === btn));
        startNewQuestion();
      });
    });

    // Manage: file import
    document.getElementById('input-import-json').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const status = document.getElementById('import-status');
        try {
          const parsed = JSON.parse(reader.result);
          const res = importPackPayload(parsed);
          status.className = 'status-msg ok';
          status.textContent = `Imported ${res.packCount} ${res.packCount === 1 ? 'pack' : 'packs'} (${res.familyCount} word ${res.familyCount === 1 ? 'family' : 'families'})!`;
        } catch (err) {
          status.className = 'status-msg err';
          status.textContent = `Import error: ${err.message}`;
        }
        e.target.value = '';
      };
      reader.readAsText(file);
    });

    // Manage: export JSON
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(getAllPacks(), null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'greek-word-packs.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    // Manage: bilingual example template
    document.getElementById('btn-load-template').addEventListener('click', () => {
      const sample = {
        id: 'week-02',
        name: 'Week 2 · Putting & Placing',
        nameBg: 'Седмица 2 · Поставям',
        description: 'Added weekly words',
        descriptionBg: 'Добавени седмични думи',
        families: [
          {
            id: 'theto',
            stem: 'θέτ',
            baseMeaning: 'put / set / place',
            baseMeaningBg: 'поставям / слагам',
            conjugation: 'typeA',
            note: 'Same root as "thesis", "hypothesis", "synthesis"!',
            noteBg: 'Същият корен като „теза“, „хипотеза“, „синтез“!',
            compounds: [
              { prefix: '', prefixMeaning: 'base verb', prefixMeaningBg: 'основен глагол', meaning: 'set / pose', meaningBg: 'поставям', literal: 'place', literalBg: 'поставям' },
              { prefix: 'προσ', prefixMeaning: 'toward / onto', prefixMeaningBg: 'към / при', meaning: 'add', meaningBg: 'добавям', literal: 'place onto', literalBg: 'поставям към' },
              { prefix: 'υπο', prefixMeaning: 'under', prefixMeaningBg: 'под', meaning: 'suppose / assume', meaningBg: 'предполагам', literal: 'place under (hypothesis)', literalBg: 'поставям отдолу (хипотеза)' },
              { prefix: 'εκ', prefixMeaning: 'out', prefixMeaningBg: 'из- / навън', meaning: 'exhibit / expose', meaningBg: 'излагам', literal: 'place out', literalBg: 'поставям навън' },
              { prefix: 'συν', prefixMeaning: 'together', prefixMeaningBg: 'заедно / съ-', meaning: 'compose / synthesize', meaningBg: 'съставям', literal: 'place together', literalBg: 'поставям заедно' }
            ],
            derived: [
              { word: 'θέση', parts: ['θέ', 'ση'], meaning: 'position / seat', meaningBg: 'място / позиция', literal: 'placement', literalBg: 'поставяне' },
              { word: 'υπόθεση', parts: ['υπό', 'θεση'], meaning: 'hypothesis / case', meaningBg: 'хипотеза / случай', literal: 'under + placement', literalBg: 'под + поставяне' },
              { word: 'έκθεση', parts: ['έκ', 'θεση'], meaning: 'exhibition / essay', meaningBg: 'изложба / доклад', literal: 'out + placement', literalBg: 'навън + поставяне' }
            ]
          }
        ]
      };
      document.getElementById('paste-json').value = JSON.stringify(sample, null, 2);
    });

    // Manage: paste import
    document.getElementById('btn-paste-import').addEventListener('click', () => {
      const status = document.getElementById('import-status');
      const raw = document.getElementById('paste-json').value.trim();
      if (!raw) {
        status.className = 'status-msg err';
        status.textContent = isBg() ? 'Постави JSON пакет първо.' : 'Paste a JSON pack first.';
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        const res = importPackPayload(parsed);
        status.className = 'status-msg ok';
        status.textContent = isBg()
          ? `Добавени: ${res.packCount} пакет(а) (${res.familyCount} семейства).`
          : `Added ${res.packCount} ${res.packCount === 1 ? 'pack' : 'packs'} (${res.familyCount} word ${res.familyCount === 1 ? 'family' : 'families'}).`;
        document.getElementById('paste-json').value = '';
      } catch (err) {
        status.className = 'status-msg err';
        status.textContent = `Invalid JSON: ${err.message}`;
      }
    });

    // Manage: visual form
    document.getElementById('btn-add-compound-row').addEventListener('click', () => addCompoundEditorRow());
    document.getElementById('btn-add-derived-row').addEventListener('click', () => addDerivedEditorRow());

    document.getElementById('family-form').addEventListener('submit', e => {
      e.preventDefault();
      const packName = document.getElementById('f-pack').value.trim() || 'My Custom Pack';
      const conj = document.getElementById('f-conj').value;
      const stem = document.getElementById('f-stem').value.trim().replace(/-$/, '');
      const baseMeaning = document.getElementById('f-meaning').value.trim();
      const note = document.getElementById('f-note').value.trim();
      const status = document.getElementById('form-status');

      if (!stem || !baseMeaning) {
        status.className = 'status-msg err';
        status.textContent = isBg() ? 'Въведи гръцка основа и основно значение.' : 'Please enter both a Greek stem and a base meaning.';
        return;
      }

      const compounds = [
        { prefix: '', prefixMeaning: 'base verb', prefixMeaningBg: 'основен глагол', meaning: baseMeaning, meaningBg: baseMeaning, literal: baseMeaning, literalBg: baseMeaning }
      ];

      document.querySelectorAll('#compound-rows .editor-row').forEach(row => {
        const pref = row.querySelector('.c-pref').value.trim().replace(/-$/, '');
        const pmean = row.querySelector('.c-pmean').value.trim();
        const mean = row.querySelector('.c-mean').value.trim();
        if (pref && mean) {
          compounds.push({
            prefix: pref,
            prefixMeaning: pmean || 'prefix',
            prefixMeaningBg: pmean || 'представка',
            meaning: mean,
            meaningBg: mean,
            literal: pmean ? `${pmean} + ${baseMeaning}` : mean,
            literalBg: pmean ? `${pmean} + ${baseMeaning}` : mean
          });
        }
      });

      const derived = [];
      document.querySelectorAll('#derived-rows .editor-row').forEach(row => {
        const word = row.querySelector('.d-word').value.trim();
        const partsStr = row.querySelector('.d-parts').value.trim();
        const mean = row.querySelector('.d-mean').value.trim();
        if (word && mean) {
          derived.push({
            word,
            parts: partsStr ? partsStr.split('+').map(s => s.trim()).filter(Boolean) : [word],
            meaning: mean,
            meaningBg: mean,
            literal: ''
          });
        }
      });

      const newFamily = {
        id: 'fam-' + Date.now(),
        stem,
        baseMeaning,
        baseMeaningBg: baseMeaning,
        conjugation: conj,
        note,
        noteBg: note,
        compounds,
        derived
      };

      const packId = 'custom-' + packName.toLowerCase().replace(/[^a-z0-9а-я]+/g, '-');
      let existing = state.saved.customPacks.find(p => p.id === packId);
      if (existing) {
        existing.families.push(newFamily);
      } else {
        state.saved.customPacks.push({
          id: packId,
          name: packName,
          nameBg: packName,
          description: 'Created in app',
          descriptionBg: 'Създаден в приложението',
          builtin: false,
          families: [newFamily]
        });
      }

      persist();
      renderManage();
      renderPackFilter();
      renderFamilyBar();
      updateHeaderProgress();

      document.getElementById('f-stem').value = '';
      document.getElementById('f-meaning').value = '';
      document.getElementById('f-note').value = '';
      document.getElementById('compound-rows').innerHTML = '';
      document.getElementById('derived-rows').innerHTML = '';
      addCompoundEditorRow();

      status.className = 'status-msg ok';
      status.textContent = isBg() ? `Запазено „${stem}-“ в „${packName}“!` : `Saved "${stem}-" to "${packName}"!`;
    });

    // Reset progress
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (!confirm(t('confirmReset'))) return;
      state.saved.discovered = [];
      state.saved.bestStreak = 0;
      state.game.score = 0;
      state.game.streak = 0;
      persist();
      updateHeaderProgress();
      updateScoreboard();
      document.getElementById('form-status').textContent = t('progressReset');
    });

    window.addEventListener('resize', () => {
      if (state.mode === 'explore') drawDiagramLines();
    });
  }

  function init() {
    syncTopControls();
    applyStaticI18n();
    renderPackFilter();
    const fams = getVisibleFamilies();
    if (fams.length) {
      state.selectedFamilyId = fams[0].id;
      state.builder.familyId = fams[0].id;
    }
    addCompoundEditorRow();
    addDerivedEditorRow();
    bindEvents();
    updateHeaderProgress();
    setMode('explore');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
