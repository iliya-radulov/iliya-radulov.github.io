/**
 * Starter Pack · Week 1: First Greek Word Families (EN + БГ)
 * Inspired by Language Transfer's root-and-prefix method.
 *
 * You can duplicate this file as week-02.js and include it in index.html,
 * OR import a plain .json file right inside the app's "Packs" tab.
 */
window.GREEK_PACKS = window.GREEK_PACKS || [];

window.GREEK_PACKS.push({
  id: 'week-01',
  name: 'Week 1 · Starter Roots',
  nameBg: 'Седмица 1 · Начални корени',
  description: 'Five high-leverage Modern Greek verb families that unlock 28 verbs and 18 derived nouns.',
  descriptionBg: 'Пет основни гръцки глаголни семейства, които отключват 28 глагола и 18 производни думи.',
  builtin: true,
  families: [
    {
      id: 'meno',
      stem: 'μέν',
      baseMeaning: 'stay / live',
      baseMeaningBg: 'оставам / живея',
      conjugation: 'typeA',
      note: 'Classic Language Transfer starter root. Present stem μέν- (completed stem: μείν-).',
      noteBg: 'Класическият начален корен от Language Transfer. Сегашна основа μέν- (свършена основа: μείν-).',
      compounds: [
        {
          prefix: '',
          prefixMeaning: 'base verb',
          prefixMeaningBg: 'основен глагол',
          meaning: 'stay / live',
          meaningBg: 'оставам / живея',
          bgForms: ['оставам / живея', 'оставаш / живееш', 'остава / живее', 'оставаме / живеем', 'оставате / живеете', 'остават / живеят'],
          literal: 'stay',
          literalBg: 'оставам',
          note: 'Used for both "I stay" and "I live (at a place)".',
          noteBg: 'Използва се както за „оставам“, така и за „живея (някъде)“.'
        },
        {
          prefix: 'περι',
          prefixMeaning: 'around',
          prefixMeaningBg: 'около',
          meaning: 'wait',
          meaningBg: 'чакам',
          bgForms: ['чакам', 'чакаш', 'чака', 'чакаме', 'чакате', 'чакат'],
          literal: 'stay around',
          literalBg: 'оставам наоколо',
          note: 'Like "perimeter" (peri = around). Waiting is literally "staying around".',
          noteBg: 'Както в „периметър“ (περι = около). Да чакаш буквално значи „да оставаш наоколо“.'
        },
        {
          prefix: 'επι',
          prefixMeaning: 'upon / on',
          prefixMeaningBg: 'върху / на',
          meaning: 'insist',
          meaningBg: 'настоявам',
          bgForms: ['настоявам', 'настояваш', 'настоява', 'настояваме', 'настоявате', 'настояват'],
          literal: 'stay upon',
          literalBg: 'оставам върху (нещо)',
          note: 'Staying firmly on top of a point → to insist.',
          noteBg: 'Да стоиш твърдо върху позицията си → настоявам (срв. бълг. на-стоявам!).'
        },
        {
          prefix: 'υπο',
          prefixMeaning: 'under',
          prefixMeaningBg: 'под',
          meaning: 'endure / tolerate',
          meaningBg: 'търпя / издържам',
          bgForms: ['търпя / издържам', 'търпиш / издържаш', 'търпи / издържа', 'търпим / издържаме', 'търпите / издържате', 'търпят / издържат'],
          literal: 'stay under',
          literalBg: 'оставам под (натиск)',
          note: 'Staying under pressure → to endure.',
          noteBg: 'Да издържиш под тежест или натиск → търпя / издържам.'
        },
        {
          prefix: 'παρα',
          prefixMeaning: 'beside / beyond',
          prefixMeaningBg: 'до / покрай',
          meaning: 'remain',
          meaningBg: 'оставам (трайно)',
          bgForms: ['оставам (трайно)', 'оставаш (трайно)', 'остава (трайно)', 'оставаме (трайно)', 'оставате (трайно)', 'остават (трайно)'],
          literal: 'stay beside',
          literalBg: 'оставам до / запазвам се',
          note: 'To remain in a state or place (more formal than μένω).',
          noteBg: 'По-официално от μένω — „оставам / запазвам се в същото състояние“.'
        }
      ],
      derived: [
        { word: 'υπομονή', parts: ['υπο', 'μονή'], meaning: 'patience', meaningBg: 'търпение', literal: 'under + staying', literalBg: 'под + оставане' },
        { word: 'επιμονή', parts: ['επι', 'μονή'], meaning: 'persistence', meaningBg: 'упоритост / постоянство', literal: 'upon + staying', literalBg: 'върху + оставане' },
        { word: 'διαμονή', parts: ['δια', 'μονή'], meaning: 'stay / accommodation', meaningBg: 'престой / настаняване', literal: 'through + staying', literalBg: 'през + оставане' }
      ]
    },
    {
      id: 'grafo',
      stem: 'γράφ',
      baseMeaning: 'write',
      baseMeaningBg: 'пиша',
      conjugation: 'typeA',
      note: 'Same root as "-graph" (autograph, photograph). Present stem γράφ- (completed stem: γράψ-).',
      noteBg: 'Същият корен като „автограф“, „фотография“. Много представки съвпадат директно с българския!',
      compounds: [
        {
          prefix: '',
          prefixMeaning: 'base verb',
          prefixMeaningBg: 'основен глагол',
          meaning: 'write',
          meaningBg: 'пиша',
          bgForms: ['пиша', 'пишеш', 'пише', 'пишем', 'пишете', 'пишат'],
          literal: 'write',
          literalBg: 'пиша',
          note: 'Core everyday verb for writing.',
          noteBg: 'Основният ежедневен глагол за писане.'
        },
        {
          prefix: 'υπο',
          prefixMeaning: 'under',
          prefixMeaningBg: 'под',
          meaning: 'sign',
          meaningBg: 'подписвам',
          bgForms: ['подписвам', 'подписваш', 'подписва', 'подписваме', 'подписвате', 'подписват'],
          literal: 'write under',
          literalBg: 'под + пиша',
          note: 'You write your name underneath a document → to sign.',
          noteBg: 'Точно същата логика като българското под-писвам (υπο = под)!'
        },
        {
          prefix: 'περι',
          prefixMeaning: 'around',
          prefixMeaningBg: 'около',
          meaning: 'describe',
          meaningBg: 'описвам',
          bgForms: ['описвам', 'описваш', 'описва', 'описваме', 'описвате', 'описват'],
          literal: 'write around',
          literalBg: 'пиша наоколо',
          note: 'Sketching around something in words → to describe.',
          noteBg: 'Точно като българското о-писвам — очертаваш нещо с думи отвсякъде.'
        },
        {
          prefix: 'αντι',
          prefixMeaning: 'against / matching',
          prefixMeaningBg: 'срещу / копие',
          meaning: 'copy',
          meaningBg: 'преписвам / копирам',
          bgForms: ['преписвам / копирам', 'преписваш / копираш', 'преписва / копира', 'преписваме / копираме', 'преписвате / копирате', 'преписват / копират'],
          literal: 'write against',
          literalBg: 'пиша срещу оригинал',
          note: 'Writing side-by-side against an original → to copy.',
          noteBg: 'Пишеш нещо „срещу“ оригинала → преписвам / копирам.'
        },
        {
          prefix: 'δια',
          prefixMeaning: 'through / across',
          prefixMeaningBg: 'през',
          meaning: 'delete / erase',
          meaningBg: 'изтривам / зачерквам',
          bgForms: ['изтривам / зачерквам', 'изтриваш / зачеркваш', 'изтрива / зачерква', 'изтриваме / зачеркваме', 'изтривате / зачерквате', 'изтриват / зачеркват'],
          literal: 'write through',
          literalBg: 'драскам през',
          note: 'Drawing a line straight through text → to delete.',
          noteBg: 'Теглиш черта през текста → зачерквам / изтривам.'
        },
        {
          prefix: 'κατα',
          prefixMeaning: 'down',
          prefixMeaningBg: 'надолу',
          meaning: 'record / log',
          meaningBg: 'записвам / регистрирам',
          bgForms: ['записвам / регистрирам', 'записваш / регистрираш', 'записва / регистрира', 'записваме / регистрираме', 'записвате / регистрирате', 'записват / регистрират'],
          literal: 'write down',
          literalBg: 'пиша надолу (на лист)',
          note: 'Literally "write down" — used for recording data or events.',
          noteBg: 'Буквално „пиша надолу“ — записвам данни, събития или показания.'
        }
      ],
      derived: [
        { word: 'γράμμα', parts: ['γράμ', 'μα'], meaning: 'letter', meaningBg: 'писмо / буква', literal: 'written thing', literalBg: 'написано нещо' },
        { word: 'γραφείο', parts: ['γραφ', 'είο'], meaning: 'office / desk', meaningBg: 'офис / бюро', literal: 'place of writing', literalBg: 'място за писане' },
        { word: 'υπογραφή', parts: ['υπο', 'γραφή'], meaning: 'signature', meaningBg: 'подпис', literal: 'under + writing', literalBg: 'под + писане' },
        { word: 'περιγραφή', parts: ['περι', 'γραφή'], meaning: 'description', meaningBg: 'описание', literal: 'around + writing', literalBg: 'около + писане' },
        { word: 'φωτογραφία', parts: ['φωτο', 'γραφία'], meaning: 'photograph', meaningBg: 'снимка / фотография', literal: 'light + writing', literalBg: 'светлина + писане' }
      ]
    },
    {
      id: 'ferno',
      stem: 'φέρν',
      baseMeaning: 'bring / carry',
      baseMeaningBg: 'нося / донасям',
      conjugation: 'typeA',
      note: 'The standalone verb adds -ν- (φέρνω), while compounds keep the classic stem -φέρ-.',
      noteBg: 'Самостоятелният глагол добавя -ν- (φέρνω), а сложните пазят класическия корен -φέρ-.',
      compounds: [
        {
          prefix: '',
          prefixMeaning: 'base verb',
          prefixMeaningBg: 'основен глагол',
          meaning: 'bring',
          meaningBg: 'нося / донасям',
          bgForms: ['нося / донасям', 'носиш / донасяш', 'носи / донася', 'носим / донасяме', 'носите / донасяте', 'носят / донасят'],
          literal: 'bring / carry',
          literalBg: 'нося',
          note: 'Everyday verb for bringing something.',
          noteBg: 'Ежедневният глагол за „нося / донасям“.'
        },
        {
          prefix: 'προσ',
          prefixMeaning: 'toward / to',
          prefixMeaningBg: 'към',
          stem: 'φέρ',
          meaning: 'offer',
          meaningBg: 'предлагам',
          bgForms: ['предлагам', 'предлагаш', 'предлага', 'предлагаме', 'предлагате', 'предлагат'],
          literal: 'bring toward',
          literalBg: 'донасям към (някого)',
          note: 'Bringing something toward someone → to offer.',
          noteBg: 'Поднасяш нещо към някого → предлагам.'
        },
        {
          prefix: 'μετα',
          prefixMeaning: 'across / change',
          prefixMeaningBg: 'през / отвъд',
          stem: 'φέρ',
          meaning: 'transport / transfer',
          meaningBg: 'пренасям / превозвам',
          bgForms: ['пренасям / превозвам', 'пренасяш / превозваш', 'пренася / превозва', 'пренасяме / превозваме', 'пренасяте / превозвате', 'пренасят / превозват'],
          literal: 'carry across',
          literalBg: 'пре + нося',
          note: 'Also the Greek word behind "metaphor" (carrying meaning across)!',
          noteBg: 'Директен паралел с бълг. пре-насям (оттук идва и думата „метафора“)!'
        },
        {
          prefix: 'ανα',
          prefixMeaning: 'up / back',
          prefixMeaningBg: 'нагоре / обратно',
          stem: 'φέρ',
          meaning: 'mention / report',
          meaningBg: 'споменавам / докладвам',
          bgForms: ['споменавам / докладвам', 'споменаваш / докладваш', 'споменава / докладва', 'споменаваме / докладваме', 'споменавате / докладвате', 'споменават / докладват'],
          literal: 'bring up',
          literalBg: 'изнасям нагоре',
          note: 'Literally "bring up" a topic or report it.',
          noteBg: 'Буквално „повдигам тема / изнасям информация“ → споменавам / докладвам.'
        },
        {
          prefix: 'δια',
          prefixMeaning: 'apart / through',
          prefixMeaningBg: 'отделно / настрани',
          stem: 'φέρ',
          meaning: 'differ',
          meaningBg: 'различавам се',
          bgForms: ['различавам се', 'различаваш се', 'различава се', 'различаваме се', 'различавате се', 'различават се'],
          literal: 'carry apart',
          literalBg: 'нося поотделно',
          note: 'Things carried apart from each other → they differ.',
          noteBg: 'Неща, които се „носят“ в различни посоки → различават се.'
        },
        {
          prefix: 'υπο',
          prefixMeaning: 'under',
          prefixMeaningBg: 'под',
          stem: 'φέρ',
          meaning: 'suffer',
          meaningBg: 'страдам',
          bgForms: ['страдам', 'страдаш', 'страда', 'страдаме', 'страдате', 'страдат'],
          literal: 'carry under',
          literalBg: 'нося тежест отдолу',
          note: 'Carrying a heavy weight underneath → to suffer.',
          noteBg: 'Носиш тежест отдолу (под товар) → страдам.'
        }
      ],
      derived: [
        { word: 'προσφορά', parts: ['προσ', 'φορά'], meaning: 'offer / deal', meaningBg: 'оферта / предложение', literal: 'bringing toward', literalBg: 'поднасяне към' },
        { word: 'μεταφορά', parts: ['μετα', 'φορά'], meaning: 'transport / transfer', meaningBg: 'превоз / пренос', literal: 'carrying across', literalBg: 'пренасяне' },
        { word: 'διαφορά', parts: ['δια', 'φορά'], meaning: 'difference', meaningBg: 'разлика', literal: 'carrying apart', literalBg: 'разделяне' },
        { word: 'αναφορά', parts: ['ανα', 'φορά'], meaning: 'report / reference', meaningBg: 'доклад / справка', literal: 'bringing up', literalBg: 'изнасяне нагоре' }
      ]
    },
    {
      id: 'vlepo',
      stem: 'βλέπ',
      baseMeaning: 'see / look',
      baseMeaningBg: 'виждам / гледам',
      conjugation: 'typeA',
      note: 'Present stem βλέπ- (completed stem is irregular: δ- as in να δω). All prefixes below follow regular -ω endings.',
      noteBg: 'Сегашна основа βλέπ- (свършената е неправилна: να δω = „да видя“). Всички глаголи тук са с правилни окончания -ω.',
      compounds: [
        {
          prefix: '',
          prefixMeaning: 'base verb',
          prefixMeaningBg: 'основен глагол',
          meaning: 'see / watch',
          meaningBg: 'виждам / гледам',
          bgForms: ['виждам / гледам', 'виждаш / гледаш', 'вижда / гледа', 'виждаме / гледаме', 'виждате / гледате', 'виждат / гледат'],
          literal: 'see',
          literalBg: 'виждам',
          note: 'Everyday verb for seeing or watching.',
          noteBg: 'Ежедневният глагол за виждам и гледам (телевизия, филм и др.).'
        },
        {
          prefix: 'προ',
          prefixMeaning: 'before / forward',
          prefixMeaningBg: 'пред / напред',
          meaning: 'predict / foresee',
          meaningBg: 'предвиждам',
          bgForms: ['предвиждам', 'предвиждаш', 'предвижда', 'предвиждаме', 'предвиждате', 'предвиждат'],
          literal: 'see before',
          literalBg: 'пред + виждам',
          note: 'Seeing ahead of time → to predict or forecast.',
          noteBg: 'Точно 1 към 1 с българското пред-виждам (προ = пред)!'
        },
        {
          prefix: 'επι',
          prefixMeaning: 'over / upon',
          prefixMeaningBg: 'над / върху',
          meaning: 'supervise',
          meaningBg: 'наблюдавам / надзиравам',
          bgForms: ['наблюдавам / надзиравам', 'наблюдаваш / надзираваш', 'наблюдава / надзирава', 'наблюдаваме / надзираваме', 'наблюдавате / надзиравате', 'наблюдават / надзирават'],
          literal: 'look over',
          literalBg: 'гледам отгоре',
          note: 'Looking over work or people → to supervise.',
          noteBg: 'Гледаш отгоре над работа или хора → надзиравам / наблюдавам.'
        },
        {
          prefix: 'παρα',
          prefixMeaning: 'past / beside',
          prefixMeaningBg: 'покрай',
          meaning: 'overlook / ignore',
          meaningBg: 'пренебрегвам / пропускам',
          bgForms: ['пренебрегвам / пропускам', 'пренебрегваш / пропускаш', 'пренебрегва / пропуска', 'пренебрегваме / пропускаме', 'пренебрегвате / пропускате', 'пренебрегват / пропускат'],
          literal: 'look past',
          literalBg: 'гледам покрай',
          note: 'Looking right past a mistake → to overlook.',
          noteBg: 'Гледаш покрай грешка или детайл → пропускам / пренебрегвам.'
        },
        {
          prefix: 'απο',
          prefixMeaning: 'toward / from afar',
          prefixMeaningBg: 'към (цел)',
          meaning: 'aim at',
          meaningBg: 'целя / стремя се към',
          bgForms: ['целя / стремя се към', 'целиш / стремиш се към', 'цели / стреми се към', 'целим / стремим се към', 'целите / стремите се към', 'целят / стремят се към'],
          literal: 'look toward',
          literalBg: 'гледам към цел',
          note: 'Fixing your eyes on a target → to aim at.',
          noteBg: 'Насочваш поглед към цел → целя / стремя се към.'
        }
      ],
      derived: [
        { word: 'πρόβλεψη', parts: ['πρό', 'βλεψη'], meaning: 'forecast / prediction', meaningBg: 'прогноза / предвиждане', literal: 'before + seeing', literalBg: 'пред + виждане' },
        { word: 'επίβλεψη', parts: ['επί', 'βλεψη'], meaning: 'supervision', meaningBg: 'надзор / наблюдение', literal: 'over + looking', literalBg: 'над + гледане' }
      ]
    },
    {
      id: 'dino',
      stem: 'δίν',
      baseMeaning: 'give',
      baseMeaningBg: 'давам',
      conjugation: 'typeA',
      note: 'Standalone verb is δίνω; prefixed compounds use the older stem -δίδ- (present stem).',
      noteBg: 'Основният глагол е δίνω, а сложните пазят по-стария корен -δίδ-. Представките съвпадат изумително с българските!',
      compounds: [
        {
          prefix: '',
          prefixMeaning: 'base verb',
          prefixMeaningBg: 'основен глагол',
          meaning: 'give',
          meaningBg: 'давам',
          bgForms: ['давам', 'даваш', 'дава', 'даваме', 'давате', 'дават'],
          literal: 'give',
          literalBg: 'давам',
          note: 'Everyday verb for giving.',
          noteBg: 'Основният глагол за давам.'
        },
        {
          prefix: 'παρα',
          prefixMeaning: 'over / beside',
          prefixMeaningBg: 'пре- / нататък',
          stem: 'δίδ',
          meaning: 'deliver / hand over',
          meaningBg: 'предавам / доставям',
          bgForms: ['предавам / доставям', 'предаваш / доставяш', 'предава / доставя', 'предаваме / доставяме', 'предавате / доставяте', 'предават / доставят'],
          literal: 'give over',
          literalBg: 'пре + давам',
          note: 'Handing something over → to deliver (or pass down tradition).',
          noteBg: 'Точно като бълг. пре-давам (пратка, урок или традиция).'
        },
        {
          prefix: 'εκ',
          prefixMeaning: 'out',
          prefixMeaningBg: 'из- / навън',
          stem: 'δίδ',
          meaning: 'publish / issue',
          meaningBg: 'издавам',
          bgForms: ['издавам', 'издаваш', 'издава', 'издаваме', 'издавате', 'издават'],
          literal: 'give out',
          literalBg: 'из + давам',
          note: 'Putting a book, ticket, or document out into the world.',
          noteBg: 'Точно 1 към 1 с бълг. из-давам (книга, билет, документ)!'
        },
        {
          prefix: 'μετα',
          prefixMeaning: 'across',
          prefixMeaningBg: 'през / отвъд',
          stem: 'δίδ',
          meaning: 'broadcast / transmit',
          meaningBg: 'излъчвам / предавам',
          bgForms: ['излъчвам / предавам', 'излъчваш / предаваш', 'излъчва / предава', 'излъчваме / предаваме', 'излъчвате / предавате', 'излъчват / предават'],
          literal: 'give across',
          literalBg: 'предавам нататък',
          note: 'Passing a signal, news, or message across.',
          noteBg: 'Предавам сигнал, новини, мач (по радио/телевизия).'
        },
        {
          prefix: 'απο',
          prefixMeaning: 'back / off',
          prefixMeaningBg: 'от- / обратно',
          stem: 'δίδ',
          meaning: 'attribute / yield',
          meaningBg: 'отдавам / приписвам',
          bgForms: ['отдавам / приписвам', 'отдаваш / приписваш', 'отдава / приписва', 'отдаваме / приписваме', 'отдавате / приписвате', 'отдават / приписват'],
          literal: 'give back',
          literalBg: 'от + давам',
          note: 'Giving back a result, or attributing credit.',
          noteBg: 'Сравни с бълг. от-давам (значение, заслуга или резултат).'
        },
        {
          prefix: 'προ',
          prefixMeaning: 'forward / away',
          prefixMeaningBg: 'напред (на врага)',
          stem: 'δίδ',
          meaning: 'betray',
          meaningBg: 'предавам (изменям)',
          bgForms: ['предавам (изменям)', 'предаваш (изменяш)', 'предава (изменя)', 'предаваме (изменяме)', 'предавате (изменяте)', 'предават (изменят)'],
          literal: 'give away',
          literalBg: 'давам някого напред',
          note: 'Giving someone away to the other side → to betray.',
          noteBg: 'Да „дадеш“ някого на другата страна → предавам (изменям).'
        }
      ],
      derived: [
        { word: 'παράδοση', parts: ['παρά', 'δοση'], meaning: 'delivery / tradition', meaningBg: 'доставка / традиция', literal: 'giving over', literalBg: 'предаване' },
        { word: 'έκδοση', parts: ['έκ', 'δοση'], meaning: 'edition / publication', meaningBg: 'издание', literal: 'giving out', literalBg: 'издаване' },
        { word: 'μετάδοση', parts: ['μετά', 'δοση'], meaning: 'broadcast', meaningBg: 'предаване / излъчване', literal: 'giving across', literalBg: 'предаване през разстояние' },
        { word: 'δώρο', parts: ['δώρ', 'ο'], meaning: 'gift', meaningBg: 'подарък', literal: 'something given', literalBg: 'дар / подарено' }
      ]
    }
  ]
});
