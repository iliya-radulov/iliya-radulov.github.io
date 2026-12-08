/**
 * Modern Greek phonetic reading helper (Latin + Bulgarian Cyrillic approximation).
 * Handles standard Modern Greek vowel and consonant digraphs offline.
 */
(function (global) {
  const VOICELESS = new Set(['π', 'τ', 'κ', 'φ', 'θ', 'χ', 'σ', 'ς', 'ξ', 'ψ']);
  const FRONT_VOWELS = new Set(['ε', 'έ', 'ι', 'ί', 'ϊ', 'ΐ', 'η', 'ή', 'υ', 'ύ', 'ϋ', 'ΰ']);
  const VOICED_FOR_S = new Set(['β', 'γ', 'δ', 'μ', 'ν', 'ρ', 'λ', 'ζ']);

  function isFrontNext(word, idx) {
    if (idx >= word.length) return false;
    const two = word.slice(idx, idx + 2);
    if (two === 'αι' || two === 'αί' || two === 'ει' || two === 'εί' || two === 'οι' || two === 'οί' || two === 'υι' || two === 'υί') {
      return true;
    }
    return FRONT_VOWELS.has(word[idx]);
  }

  function transliterateWord(rawWord, mode) {
    if (!rawWord || mode === 'off') return '';
    const isBg = mode === 'bg';
    const w = rawWord.toLowerCase();
    let out = '';
    let i = 0;

    while (i < w.length) {
      const ch = w[i];
      const next = w[i + 1] || '';
      const pair = ch + next;

      // Preserve hyphens/punctuation
      if (!/[α-ωάέήίόύώϊϋΐΰς]/.test(ch)) {
        out += ch;
        i += 1;
        continue;
      }

      // 1. Vowel digraphs
      if (pair === 'ου' || pair === 'ού') {
        const stressed = next === 'ύ';
        out += isBg ? (stressed ? 'у́' : 'у') : (stressed ? 'ú' : 'u');
        i += 2;
        continue;
      }
      if (pair === 'αι' || pair === 'αί') {
        const stressed = next === 'ί';
        out += isBg ? (stressed ? 'е́' : 'е') : (stressed ? 'é' : 'e');
        i += 2;
        continue;
      }
      if (pair === 'ει' || pair === 'εί' || pair === 'οι' || pair === 'οί' || pair === 'υι' || pair === 'υί') {
        const stressed = next === 'ί';
        out += isBg ? (stressed ? 'и́' : 'и') : (stressed ? 'í' : 'i');
        i += 2;
        continue;
      }
      if (pair === 'αυ' || pair === 'αύ') {
        const stressed = next === 'ύ';
        const after = w[i + 2] || '';
        const voiceless = !after || VOICELESS.has(after) || !/[α-ωάέήίόύώϊϋΐΰς]/.test(after);
        if (isBg) {
          out += (stressed ? 'а́' : 'а') + (voiceless ? 'ф' : 'в');
        } else {
          out += (stressed ? 'á' : 'a') + (voiceless ? 'f' : 'v');
        }
        i += 2;
        continue;
      }
      if (pair === 'ευ' || pair === 'εύ') {
        const stressed = next === 'ύ';
        const after = w[i + 2] || '';
        const voiceless = !after || VOICELESS.has(after) || !/[α-ωάέήίόύώϊϋΐΰς]/.test(after);
        if (isBg) {
          out += (stressed ? 'е́' : 'е') + (voiceless ? 'ф' : 'в');
        } else {
          out += (stressed ? 'é' : 'e') + (voiceless ? 'f' : 'v');
        }
        i += 2;
        continue;
      }

      // 2. Consonant digraphs
      if (pair === 'μπ') {
        const start = i === 0;
        out += isBg ? (start ? 'б' : 'мб') : (start ? 'b' : 'mb');
        i += 2;
        continue;
      }
      if (pair === 'ντ') {
        const start = i === 0;
        out += isBg ? (start ? 'д' : 'нд') : (start ? 'd' : 'nd');
        i += 2;
        continue;
      }
      if (pair === 'γκ') {
        const start = i === 0;
        out += isBg ? (start ? 'г' : 'нг') : (start ? 'g' : 'ng');
        i += 2;
        continue;
      }
      if (pair === 'γγ') {
        out += isBg ? 'нг' : 'ng';
        i += 2;
        continue;
      }
      if (pair === 'τσ') {
        out += isBg ? 'ц' : 'ts';
        i += 2;
        continue;
      }
      if (pair === 'τζ') {
        out += isBg ? 'дз' : 'dz';
        i += 2;
        continue;
      }

      // 3. Context-sensitive single letters
      if (ch === 'γ') {
        if (isFrontNext(w, i + 1)) {
          out += isBg ? 'й' : 'y';
        } else {
          out += isBg ? 'г' : 'gh';
        }
        i += 1;
        continue;
      }

      if (ch === 'σ' && VOICED_FOR_S.has(next)) {
        out += isBg ? 'з' : 'z';
        i += 1;
        continue;
      }

      // 4. Standard single letters
      const mapLat = {
        'α': 'a', 'ά': 'á',
        'β': 'v',
        'δ': 'dh',
        'ε': 'e', 'έ': 'é',
        'ζ': 'z',
        'η': 'i', 'ή': 'í',
        'θ': 'th',
        'ι': 'i', 'ί': 'í', 'ϊ': 'i', 'ΐ': 'í',
        'κ': 'k',
        'λ': 'l',
        'μ': 'm',
        'ν': 'n',
        'ξ': 'x',
        'ο': 'o', 'ό': 'ó',
        'π': 'p',
        'ρ': 'r',
        'σ': 's', 'ς': 's',
        'τ': 't',
        'υ': 'i', 'ύ': 'í', 'ϋ': 'i', 'ΰ': 'í',
        'φ': 'f',
        'χ': 'h',
        'ψ': 'ps',
        'ω': 'o', 'ώ': 'ó'
      };

      const mapBg = {
        'α': 'а', 'ά': 'а́',
        'β': 'в',
        'δ': 'д',
        'ε': 'е', 'έ': 'е́',
        'ζ': 'з',
        'η': 'и', 'ή': 'и́',
        'θ': 'т',
        'ι': 'и', 'ί': 'и́', 'ϊ': 'и', 'ΐ': 'и́',
        'κ': 'к',
        'λ': 'л',
        'μ': 'м',
        'ν': 'н',
        'ξ': 'кс',
        'ο': 'о', 'ό': 'о́',
        'π': 'п',
        'ρ': 'р',
        'σ': 'с', 'ς': 'с',
        'τ': 'т',
        'υ': 'и', 'ύ': 'и́', 'ϋ': 'и', 'ΰ': 'и́',
        'φ': 'ф',
        'χ': 'х',
        'ψ': 'пс',
        'ω': 'о', 'ώ': 'о́'
      };

      out += (isBg ? mapBg[ch] : mapLat[ch]) || ch;
      i += 1;
    }

    return out;
  }

  function transliterate(text, mode) {
    if (!text || mode === 'off') return '';
    return text
      .split(/\s+/)
      .map(part => transliterateWord(part, mode))
      .join(' ');
  }

  global.GreekPhonetics = { transliterate };
})(window);
