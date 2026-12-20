// ==UserScript==
// @name         WaniKani Katsuyou
// @namespace    https://github.com/alexdev-at/wanikani-katsuyou
// @version      0.2.2
// @author       Alexander Kiefer
// @description  Built-in conjugation tables for WaniKani.
// @license      AGPL-3.0-only
// @match        https://www.wanikani.com/*
// @require      https://update.greasyfork.org/scripts/430565/1998548/WaniKani%20Item%20Info%20Injector.user.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, key + "" , value);
  const styles = ".wk-katsuyou-group{display:flex;flex-direction:column;gap:var(--spacing-tight, 12px);color:inherit;text-shadow:none}.wk-katsuyou-group[data-furigana=false] rt{display:none}.wk-katsuyou-group[data-furigana=true] .wk-katsuyou__table td{line-height:1.9}.wk-katsuyou-group .wk-katsuyou__toggle{width:auto;align-self:flex-start}.wk-katsuyou{border:1px solid rgba(128,128,128,.28);border-color:color-mix(in srgb,currentColor 20%,transparent);border-radius:var(--border-radius-normal, 8px);overflow:hidden;font-family:var(--font-family-default, sans-serif);background:transparent;color:inherit}.wk-katsuyou__summary{display:list-item;cursor:pointer;padding:var(--spacing-xtight, 8px) var(--spacing-tight, 12px);font-weight:600;font-size:.95em;color:inherit;background-color:#8080801a;background-color:color-mix(in srgb,currentColor 7%,transparent);-webkit-user-select:none;user-select:none}.wk-katsuyou__summary:hover{background-color:#80808029;background-color:color-mix(in srgb,currentColor 11%,transparent)}.wk-katsuyou__table{width:100%;border-collapse:collapse;font-size:.95em;background:transparent;color:inherit}.wk-katsuyou__table th,.wk-katsuyou__table td{padding:var(--spacing-xtight, 8px) var(--spacing-tight, 12px);text-align:left;background:transparent;color:inherit;border-top:1px solid rgba(128,128,128,.22);border-top-color:color-mix(in srgb,currentColor 14%,transparent)}.wk-katsuyou__table thead th{font-weight:600;font-size:.85em;opacity:.75;background-color:#8080800d;background-color:color-mix(in srgb,currentColor 4%,transparent)}.wk-katsuyou__table tbody th{font-weight:500;width:30%}.wk-katsuyou__table tbody tr:nth-child(2n){background-color:#8080800f;background-color:color-mix(in srgb,currentColor 4%,transparent)}.wk-katsuyou__table ruby{ruby-align:center}.wk-katsuyou__table rt{font-size:.6em;font-weight:400;opacity:.78}.wk-katsuyou__empty{opacity:.4}";
  var WordClass = /* @__PURE__ */ ((WordClass2) => {
    WordClass2["IchidanVerb"] = "Ichidan Verb";
    WordClass2["GodanVerb"] = "Godan Verb";
    WordClass2["IrregularVerb"] = "Irregular Verb";
    WordClass2["IAdjective"] = "い-Adjective";
    WordClass2["NaAdjective"] = "な-Adjective";
    WordClass2["NoAdjective"] = "の-Adjective";
    WordClass2["Noun"] = "Noun";
    return WordClass2;
  })(WordClass || {});
  var ConjugationForm = /* @__PURE__ */ ((ConjugationForm2) => {
    ConjugationForm2["NonPast"] = "Non-past";
    ConjugationForm2["Negative"] = "Negative";
    ConjugationForm2["Past"] = "Past";
    ConjugationForm2["PastNegative"] = "Past Negative";
    ConjugationForm2["Te"] = "Te-form";
    ConjugationForm2["NegativeTe"] = "Negative Te-form";
    ConjugationForm2["Potential"] = "Potential";
    ConjugationForm2["Passive"] = "Passive";
    ConjugationForm2["Causative"] = "Causative";
    ConjugationForm2["CausativePassive"] = "Causative-Passive";
    ConjugationForm2["Volitional"] = "Volitional";
    ConjugationForm2["Imperative"] = "Imperative";
    ConjugationForm2["Prohibitive"] = "Prohibitive";
    ConjugationForm2["Provisional"] = "Provisional";
    ConjugationForm2["Conditional"] = "Conditional";
    ConjugationForm2["Desire"] = "Desire";
    ConjugationForm2["Modifier"] = "Modifier";
    ConjugationForm2["Adverbial"] = "Adverbial";
    return ConjugationForm2;
  })(ConjugationForm || {});
  class IAdjectiveConjugator {
    conjugate(word) {
      const trimmed = word.trim();
      if (trimmed.length < 2 || !trimmed.endsWith("い")) return [];
      const stem = trimmed.endsWith("いい") && !trimmed.endsWith("かわいい") ? `${trimmed.slice(0, -2)}よ` : trimmed.slice(0, -1);
      const isNai = trimmed === "ない" || trimmed === "無い";
      return [
        { form: ConjugationForm.NonPast, plain: trimmed, formal: `${trimmed}です` },
        {
          form: ConjugationForm.Negative,
          plain: isNai ? null : `${stem}くない`,
          formal: isNai ? null : `${stem}くないです`
        },
        { form: ConjugationForm.Past, plain: `${stem}かった`, formal: `${stem}かったです` },
        {
          form: ConjugationForm.PastNegative,
          plain: isNai ? null : `${stem}くなかった`,
          formal: isNai ? null : `${stem}くなかったです`
        },
        { form: ConjugationForm.Te, plain: `${stem}くて`, formal: null },
        {
          form: ConjugationForm.NegativeTe,
          plain: isNai ? null : `${stem}くなくて`,
          formal: null
        },
        { form: ConjugationForm.Provisional, plain: `${stem}ければ`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${stem}かったら`, formal: null },
        { form: ConjugationForm.Adverbial, plain: `${stem}く`, formal: null }
      ];
    }
  }
  class NounConjugator {
    conjugate(word) {
      const trimmed = word.trim();
      if (!trimmed) return [];
      return [
        { form: ConjugationForm.NonPast, plain: `${trimmed}だ`, formal: `${trimmed}です` },
        { form: ConjugationForm.Negative, plain: `${trimmed}じゃない`, formal: `${trimmed}ではありません` },
        { form: ConjugationForm.Past, plain: `${trimmed}だった`, formal: `${trimmed}でした` },
        { form: ConjugationForm.PastNegative, plain: `${trimmed}じゃなかった`, formal: `${trimmed}ではありませんでした` },
        { form: ConjugationForm.Te, plain: `${trimmed}で`, formal: null },
        { form: ConjugationForm.NegativeTe, plain: `${trimmed}じゃなくて`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${trimmed}なら`, formal: null }
      ];
    }
  }
  class NaAdjectiveConjugator extends NounConjugator {
    conjugate(word) {
      const trimmed = word.trim();
      if (!trimmed) return [];
      const isOnaji = trimmed === "同じ" || trimmed === "おなじ";
      return [
        ...super.conjugate(trimmed),
        {
          form: ConjugationForm.Modifier,
          plain: isOnaji ? trimmed : `${trimmed}な`,
          formal: null
        },
        {
          form: ConjugationForm.Adverbial,
          plain: isOnaji ? `${trimmed}く` : `${trimmed}に`,
          formal: null
        }
      ];
    }
  }
  class NoAdjectiveConjugator extends NounConjugator {
    conjugate(word) {
      const trimmed = word.trim();
      if (!trimmed) return [];
      return [
        ...super.conjugate(trimmed),
        { form: ConjugationForm.Modifier, plain: `${trimmed}の`, formal: null }
      ];
    }
  }
  const GODAN_TABLE = {
    う: { a: "わ", i: "い", e: "え", o: "お", te: "って", ta: "った" },
    く: { a: "か", i: "き", e: "け", o: "こ", te: "いて", ta: "いた" },
    ぐ: { a: "が", i: "ぎ", e: "げ", o: "ご", te: "いで", ta: "いだ" },
    す: { a: "さ", i: "し", e: "せ", o: "そ", te: "して", ta: "した" },
    つ: { a: "た", i: "ち", e: "て", o: "と", te: "って", ta: "った" },
    ぬ: { a: "な", i: "に", e: "ね", o: "の", te: "んで", ta: "んだ" },
    ぶ: { a: "ば", i: "び", e: "べ", o: "ぼ", te: "んで", ta: "んだ" },
    む: { a: "ま", i: "み", e: "め", o: "も", te: "んで", ta: "んだ" },
    る: { a: "ら", i: "り", e: "れ", o: "ろ", te: "って", ta: "った" }
  };
  const TOU_VERBS = /* @__PURE__ */ new Set(["問う", "請う", "乞う", "とう", "こう"]);
  const HONORIFIC_ARU_VERBS = /* @__PURE__ */ new Set([
    "いらっしゃる",
    "おっしゃる",
    "くださる",
    "下さる",
    "なさる",
    "ござる"
  ]);
  class GodanVerbConjugator {
    conjugate(word) {
      const trimmed = word.trim();
      if (trimmed.length < 2) return [];
      const base = trimmed.slice(0, -1);
      const last = trimmed.slice(-1);
      const forms = GODAN_TABLE[last];
      if (!forms) return [];
      const isIku = trimmed === "行く" || trimmed.endsWith("行く") || trimmed === "いく" || trimmed.endsWith("ていく") || trimmed.endsWith("でいく");
      const isTou = TOU_VERBS.has(trimmed);
      const isHonorific = HONORIFIC_ARU_VERBS.has(trimmed);
      const isGozaru = trimmed === "ござる";
      const te = isIku ? "って" : isTou ? "うて" : forms.te;
      const ta = isIku ? "った" : isTou ? "うた" : forms.ta;
      const politeStem = isHonorific ? "い" : forms.i;
      const imperative = isGozaru ? null : isHonorific ? `${base}い` : `${base}${forms.e}`;
      return [
        { form: ConjugationForm.NonPast, plain: trimmed, formal: `${base}${politeStem}ます` },
        { form: ConjugationForm.Negative, plain: `${base}${forms.a}ない`, formal: `${base}${politeStem}ません` },
        { form: ConjugationForm.Past, plain: `${base}${ta}`, formal: `${base}${politeStem}ました` },
        { form: ConjugationForm.PastNegative, plain: `${base}${forms.a}なかった`, formal: `${base}${politeStem}ませんでした` },
        { form: ConjugationForm.Te, plain: `${base}${te}`, formal: null },
        { form: ConjugationForm.NegativeTe, plain: `${base}${forms.a}ないで`, formal: null },
        {
          form: ConjugationForm.Potential,
          plain: isGozaru ? null : `${base}${forms.e}る`,
          formal: isGozaru ? null : `${base}${forms.e}ます`
        },
        {
          form: ConjugationForm.Passive,
          plain: isGozaru ? null : `${base}${forms.a}れる`,
          formal: isGozaru ? null : `${base}${forms.a}れます`
        },
        {
          form: ConjugationForm.Causative,
          plain: isGozaru ? null : `${base}${forms.a}せる`,
          formal: isGozaru ? null : `${base}${forms.a}せます`
        },
        {
          form: ConjugationForm.CausativePassive,
          plain: isGozaru ? null : `${base}${forms.a}せられる`,
          formal: isGozaru ? null : `${base}${forms.a}せられます`
        },
        {
          form: ConjugationForm.Volitional,
          plain: isGozaru ? null : `${base}${forms.o}う`,
          formal: isGozaru ? null : `${base}${politeStem}ましょう`
        },
        { form: ConjugationForm.Imperative, plain: imperative, formal: null },
        { form: ConjugationForm.Prohibitive, plain: isGozaru ? null : `${trimmed}な`, formal: null },
        { form: ConjugationForm.Provisional, plain: `${base}${forms.e}ば`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${base}${ta}ら`, formal: null },
        {
          form: ConjugationForm.Desire,
          plain: isHonorific ? null : `${base}${politeStem}たい`,
          formal: isHonorific ? null : `${base}${politeStem}たいです`
        }
      ];
    }
  }
  class IchidanVerbConjugator {
    conjugate(word) {
      const trimmed = word.trim();
      if (trimmed.length < 2 || !trimmed.endsWith("る")) return [];
      const stem = trimmed.slice(0, -1);
      const isKureru = trimmed === "くれる" || trimmed === "呉れる";
      const isDekiru = trimmed === "できる" || trimmed === "出来る";
      return [
        { form: ConjugationForm.NonPast, plain: `${stem}る`, formal: `${stem}ます` },
        { form: ConjugationForm.Negative, plain: `${stem}ない`, formal: `${stem}ません` },
        { form: ConjugationForm.Past, plain: `${stem}た`, formal: `${stem}ました` },
        { form: ConjugationForm.PastNegative, plain: `${stem}なかった`, formal: `${stem}ませんでした` },
        { form: ConjugationForm.Te, plain: `${stem}て`, formal: null },
        { form: ConjugationForm.NegativeTe, plain: `${stem}ないで`, formal: null },
        {
          form: ConjugationForm.Potential,
          plain: isDekiru ? null : `${stem}られる`,
          formal: isDekiru ? null : `${stem}られます`
        },
        { form: ConjugationForm.Passive, plain: `${stem}られる`, formal: `${stem}られます` },
        { form: ConjugationForm.Causative, plain: `${stem}させる`, formal: `${stem}させます` },
        { form: ConjugationForm.CausativePassive, plain: `${stem}させられる`, formal: `${stem}させられます` },
        { form: ConjugationForm.Volitional, plain: `${stem}よう`, formal: `${stem}ましょう` },
        { form: ConjugationForm.Imperative, plain: isKureru ? stem : `${stem}ろ`, formal: null },
        { form: ConjugationForm.Prohibitive, plain: `${trimmed}な`, formal: null },
        { form: ConjugationForm.Provisional, plain: `${stem}れば`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${stem}たら`, formal: null },
        { form: ConjugationForm.Desire, plain: `${stem}たい`, formal: `${stem}たいです` }
      ];
    }
  }
  class IrregularVerbConjugator {
    conjugate(word) {
      const trimmed = word.trim();
      if (!trimmed) return [];
      if (trimmed === "ある" || trimmed === "有る" || trimmed === "在る") {
        return this.conjugateAru(trimmed);
      }
      if (trimmed.endsWith("来る") || trimmed === "くる" || trimmed.endsWith("てくる") || trimmed.endsWith("でくる")) {
        return this.conjugateKuru(trimmed);
      }
      if (trimmed.endsWith("ずる") && trimmed.length > 2) {
        return this.conjugateZuru(trimmed.slice(0, -2));
      }
      const hasSuruSuffix = trimmed.endsWith("する");
      const prefix = hasSuruSuffix ? trimmed.slice(0, -2) : trimmed;
      return this.conjugateSuru(prefix, hasSuruSuffix);
    }
    conjugateSuru(prefix, hasSuruSuffix) {
      const isSingleCharSuru = hasSuruSuffix && prefix.length === 1;
      const isAisuru = hasSuruSuffix && prefix === "愛";
      const negativeStem = isAisuru ? "さ" : "し";
      const potentialPlain = isSingleCharSuru ? isAisuru ? `${prefix}せる` : `${prefix}せられる` : `${prefix}できる`;
      const potentialFormal = isSingleCharSuru ? isAisuru ? `${prefix}せます` : `${prefix}せられます` : `${prefix}できます`;
      return [
        { form: ConjugationForm.NonPast, plain: `${prefix}する`, formal: `${prefix}します` },
        { form: ConjugationForm.Negative, plain: `${prefix}${negativeStem}ない`, formal: `${prefix}しません` },
        { form: ConjugationForm.Past, plain: `${prefix}した`, formal: `${prefix}しました` },
        { form: ConjugationForm.PastNegative, plain: `${prefix}${negativeStem}なかった`, formal: `${prefix}しませんでした` },
        { form: ConjugationForm.Te, plain: `${prefix}して`, formal: null },
        { form: ConjugationForm.NegativeTe, plain: `${prefix}${negativeStem}ないで`, formal: null },
        { form: ConjugationForm.Potential, plain: potentialPlain, formal: potentialFormal },
        { form: ConjugationForm.Passive, plain: `${prefix}される`, formal: `${prefix}されます` },
        { form: ConjugationForm.Causative, plain: `${prefix}させる`, formal: `${prefix}させます` },
        { form: ConjugationForm.CausativePassive, plain: `${prefix}させられる`, formal: `${prefix}させられます` },
        { form: ConjugationForm.Volitional, plain: `${prefix}しよう`, formal: `${prefix}しましょう` },
        { form: ConjugationForm.Imperative, plain: `${prefix}しろ`, formal: null },
        { form: ConjugationForm.Prohibitive, plain: `${prefix}するな`, formal: null },
        { form: ConjugationForm.Provisional, plain: `${prefix}すれば`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${prefix}したら`, formal: null },
        { form: ConjugationForm.Desire, plain: `${prefix}したい`, formal: `${prefix}したいです` }
      ];
    }
    conjugateKuru(word) {
      const prefix = word.slice(0, -2);
      const isKana = word.endsWith("くる");
      const u = isKana ? "く" : "来";
      const i = isKana ? "き" : "来";
      const o = isKana ? "こ" : "来";
      return [
        { form: ConjugationForm.NonPast, plain: `${prefix}${u}る`, formal: `${prefix}${i}ます` },
        { form: ConjugationForm.Negative, plain: `${prefix}${o}ない`, formal: `${prefix}${i}ません` },
        { form: ConjugationForm.Past, plain: `${prefix}${i}た`, formal: `${prefix}${i}ました` },
        { form: ConjugationForm.PastNegative, plain: `${prefix}${o}なかった`, formal: `${prefix}${i}ませんでした` },
        { form: ConjugationForm.Te, plain: `${prefix}${i}て`, formal: null },
        { form: ConjugationForm.NegativeTe, plain: `${prefix}${o}ないで`, formal: null },
        { form: ConjugationForm.Potential, plain: `${prefix}${o}られる`, formal: `${prefix}${o}られます` },
        { form: ConjugationForm.Passive, plain: `${prefix}${o}られる`, formal: `${prefix}${o}られます` },
        { form: ConjugationForm.Causative, plain: `${prefix}${o}させる`, formal: `${prefix}${o}させます` },
        { form: ConjugationForm.CausativePassive, plain: `${prefix}${o}させられる`, formal: `${prefix}${o}させられます` },
        { form: ConjugationForm.Volitional, plain: `${prefix}${o}よう`, formal: `${prefix}${i}ましょう` },
        { form: ConjugationForm.Imperative, plain: `${prefix}${o}い`, formal: null },
        { form: ConjugationForm.Prohibitive, plain: `${prefix}${u}るな`, formal: null },
        { form: ConjugationForm.Provisional, plain: `${prefix}${u}れば`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${prefix}${i}たら`, formal: null },
        { form: ConjugationForm.Desire, plain: `${prefix}${i}たい`, formal: `${prefix}${i}たいです` }
      ];
    }
    conjugateAru(word) {
      const base = word.slice(0, -1);
      return [
        { form: ConjugationForm.NonPast, plain: word, formal: `${base}ります` },
        { form: ConjugationForm.Negative, plain: "ない", formal: `${base}りません` },
        { form: ConjugationForm.Past, plain: `${base}った`, formal: `${base}りました` },
        { form: ConjugationForm.PastNegative, plain: "なかった", formal: `${base}りませんでした` },
        { form: ConjugationForm.Te, plain: `${base}って`, formal: null },
        { form: ConjugationForm.NegativeTe, plain: "なくて", formal: null },
        { form: ConjugationForm.Potential, plain: null, formal: null },
        { form: ConjugationForm.Passive, plain: null, formal: null },
        { form: ConjugationForm.Causative, plain: null, formal: null },
        { form: ConjugationForm.CausativePassive, plain: null, formal: null },
        { form: ConjugationForm.Volitional, plain: null, formal: null },
        { form: ConjugationForm.Imperative, plain: null, formal: null },
        { form: ConjugationForm.Prohibitive, plain: null, formal: null },
        { form: ConjugationForm.Provisional, plain: `${base}れば`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${base}ったら`, formal: null },
        { form: ConjugationForm.Desire, plain: null, formal: null }
      ];
    }
    conjugateZuru(prefix) {
      return [
        { form: ConjugationForm.NonPast, plain: `${prefix}ずる`, formal: `${prefix}じます` },
        { form: ConjugationForm.Negative, plain: `${prefix}じない`, formal: `${prefix}じません` },
        { form: ConjugationForm.Past, plain: `${prefix}じた`, formal: `${prefix}じました` },
        { form: ConjugationForm.PastNegative, plain: `${prefix}じなかった`, formal: `${prefix}じませんでした` },
        { form: ConjugationForm.Te, plain: `${prefix}じて`, formal: null },
        { form: ConjugationForm.NegativeTe, plain: `${prefix}じないで`, formal: null },
        { form: ConjugationForm.Potential, plain: `${prefix}じられる`, formal: `${prefix}じられます` },
        { form: ConjugationForm.Passive, plain: `${prefix}じられる`, formal: `${prefix}じられます` },
        { form: ConjugationForm.Causative, plain: `${prefix}じさせる`, formal: `${prefix}じさせます` },
        { form: ConjugationForm.CausativePassive, plain: `${prefix}じさせられる`, formal: `${prefix}じさせられます` },
        { form: ConjugationForm.Volitional, plain: `${prefix}じよう`, formal: `${prefix}じましょう` },
        { form: ConjugationForm.Imperative, plain: `${prefix}じろ`, formal: null },
        { form: ConjugationForm.Prohibitive, plain: `${prefix}ずるな`, formal: null },
        { form: ConjugationForm.Provisional, plain: `${prefix}ずれば`, formal: null },
        { form: ConjugationForm.Conditional, plain: `${prefix}じたら`, formal: null },
        { form: ConjugationForm.Desire, plain: `${prefix}じたい`, formal: `${prefix}じたいです` }
      ];
    }
  }
  class Engine {
    constructor() {
      __publicField(this, "conjugators", {
        [WordClass.IchidanVerb]: new IchidanVerbConjugator(),
        [WordClass.GodanVerb]: new GodanVerbConjugator(),
        [WordClass.IrregularVerb]: new IrregularVerbConjugator(),
        [WordClass.IAdjective]: new IAdjectiveConjugator(),
        [WordClass.NaAdjective]: new NaAdjectiveConjugator(),
        [WordClass.NoAdjective]: new NoAdjectiveConjugator(),
        [WordClass.Noun]: new NounConjugator()
      });
    }
    conjugate(word, wordClass) {
      const trimmed = word.trim();
      if (!trimmed) return [];
      return this.conjugators[wordClass].conjugate(trimmed);
    }
  }
  const POS_MAP = {
    "ichidan verb": WordClass.IchidanVerb,
    "godan verb": WordClass.GodanVerb,
    "する verb": WordClass.IrregularVerb,
    "verbal noun": WordClass.IrregularVerb,
    "い adjective": WordClass.IAdjective,
    "な adjective": WordClass.NaAdjective,
    "の adjective": WordClass.NoAdjective,
    "noun": WordClass.Noun,
    "independent noun": WordClass.Noun
  };
  const BOUND_AFFIX = /^[〜～~]|[〜～~]$/;
  function classify(word, partOfSpeech) {
    const trimmed = word.trim();
    if (!trimmed || BOUND_AFFIX.test(trimmed)) return [];
    const pos = partOfSpeech.map((p) => p.toLowerCase());
    const classes = /* @__PURE__ */ new Set();
    for (const p of pos) {
      const mapped = POS_MAP[p];
      if (mapped !== void 0) classes.add(mapped);
    }
    const hasTrueVerb = pos.some(
      (p) => p !== "verbal noun" && p.includes("verb")
    );
    const hasExplicitVerbClass = pos.includes("godan verb") || pos.includes("ichidan verb");
    if (trimmed === "ある" || trimmed === "有る" || trimmed === "在る") {
      classes.delete(WordClass.GodanVerb);
      classes.add(WordClass.IrregularVerb);
    } else if (trimmed.endsWith("来る") && trimmed !== "出来る" || hasTrueVerb && !hasExplicitVerbClass && (trimmed === "くる" || trimmed.endsWith("てくる") || trimmed.endsWith("でくる") || trimmed.endsWith("ずる") && trimmed.length > 2)) {
      classes.add(WordClass.IrregularVerb);
    }
    if (!trimmed.endsWith("る")) classes.delete(WordClass.IchidanVerb);
    if (!trimmed.endsWith("い")) classes.delete(WordClass.IAdjective);
    return [...classes];
  }
  const SCRIPT_ID = "wanikani_katsuyou";
  const SCRIPT_TITLE = "WaniKani Katsuyou";
  const DISPLAY_MODE_LABELS = {
    expanded: "Expanded",
    collapsed: "Collapsed",
    hidden: "Hidden"
  };
  const WORD_TYPES = [
    ["ichidanVerb", WordClass.IchidanVerb],
    ["godanVerb", WordClass.GodanVerb],
    ["irregularVerb", WordClass.IrregularVerb],
    ["iAdjective", WordClass.IAdjective],
    ["naAdjective", WordClass.NaAdjective],
    ["noAdjective", WordClass.NoAdjective],
    ["noun", WordClass.Noun]
  ];
  const WORD_CLASS_KEY = Object.fromEntries(
    WORD_TYPES.map(([key, wordClass]) => [wordClass, key])
  );
  const DEFAULT_SETTINGS = {
    showFuriganaByDefault: false,
    itemPageDisplay: "expanded",
    reviewDisplay: "collapsed",
    lessonDisplay: "expanded",
    enabledWordTypes: {
      ichidanVerb: true,
      godanVerb: true,
      irregularVerb: true,
      iAdjective: true,
      naAdjective: true,
      noAdjective: true,
      noun: true
    }
  };
  function cloneDefaults() {
    return {
      ...DEFAULT_SETTINGS,
      enabledWordTypes: { ...DEFAULT_SETTINGS.enabledWordTypes }
    };
  }
  let currentSettings = cloneDefaults();
  let menuListenerAttached = false;
  function bool(value, fallback) {
    return typeof value === "boolean" ? value : fallback;
  }
  function displayMode(value, fallback) {
    return value === "expanded" || value === "collapsed" || value === "hidden" ? value : fallback;
  }
  function normalizeSettings(raw) {
    var _a;
    const enabledWordTypes = { ...DEFAULT_SETTINGS.enabledWordTypes };
    for (const [key] of WORD_TYPES) {
      enabledWordTypes[key] = bool(
        (_a = raw == null ? void 0 : raw.enabledWordTypes) == null ? void 0 : _a[key],
        DEFAULT_SETTINGS.enabledWordTypes[key]
      );
    }
    return {
      showFuriganaByDefault: bool(
        raw == null ? void 0 : raw.showFuriganaByDefault,
        DEFAULT_SETTINGS.showFuriganaByDefault
      ),
      itemPageDisplay: displayMode(
        raw == null ? void 0 : raw.itemPageDisplay,
        DEFAULT_SETTINGS.itemPageDisplay
      ),
      reviewDisplay: displayMode(
        raw == null ? void 0 : raw.reviewDisplay,
        DEFAULT_SETTINGS.reviewDisplay
      ),
      lessonDisplay: displayMode(
        raw == null ? void 0 : raw.lessonDisplay,
        DEFAULT_SETTINGS.lessonDisplay
      ),
      enabledWordTypes
    };
  }
  function hasChanged(a, b) {
    return a.showFuriganaByDefault !== b.showFuriganaByDefault || a.itemPageDisplay !== b.itemPageDisplay || a.reviewDisplay !== b.reviewDisplay || a.lessonDisplay !== b.lessonDisplay || WORD_TYPES.some(
      ([key]) => a.enabledWordTypes[key] !== b.enabledWordTypes[key]
    );
  }
  function getSettings() {
    return currentSettings;
  }
  function getDisplayMode(page, settings) {
    if (page === "itemPage") return settings.itemPageDisplay;
    if (page === "lesson") return settings.lessonDisplay;
    return settings.reviewDisplay;
  }
  function isWordClassEnabled(wordClass, settings) {
    return settings.enabledWordTypes[WORD_CLASS_KEY[wordClass]];
  }
  function initSettings(onChange) {
    const framework = globalThis.wkof;
    if (!framework) return Promise.resolve(currentSettings);
    const wordTypeFields = Object.fromEntries(
      WORD_TYPES.map(([key, label]) => [
        key,
        {
          type: "checkbox",
          label,
          path: `@enabledWordTypes.${key}`,
          default: DEFAULT_SETTINGS.enabledWordTypes[key]
        }
      ])
    );
    const openDialog = () => {
      framework.settings[SCRIPT_ID] = normalizeSettings(
        framework.settings[SCRIPT_ID]
      );
      const dialog = new framework.Settings({
        script_id: SCRIPT_ID,
        title: SCRIPT_TITLE,
        content: {
          displayGroup: {
            type: "group",
            label: "Display",
            content: {
              showFuriganaByDefault: {
                type: "checkbox",
                label: "Show furigana by default",
                default: DEFAULT_SETTINGS.showFuriganaByDefault
              },
              itemPageDisplay: {
                type: "dropdown",
                label: "Item Pages",
                content: DISPLAY_MODE_LABELS,
                default: DEFAULT_SETTINGS.itemPageDisplay
              },
              reviewDisplay: {
                type: "dropdown",
                label: "Reviews, Quizzes & Extra Study",
                content: DISPLAY_MODE_LABELS,
                default: DEFAULT_SETTINGS.reviewDisplay
              },
              lessonDisplay: {
                type: "dropdown",
                label: "Lessons",
                content: DISPLAY_MODE_LABELS,
                default: DEFAULT_SETTINGS.lessonDisplay
              }
            }
          },
          wordTypesGroup: {
            type: "group",
            label: "Word types",
            content: wordTypeFields
          },
          resetDefaults: {
            type: "button",
            label: "Reset to defaults",
            text: "Reset",
            on_click: () => {
              framework.settings[SCRIPT_ID] = cloneDefaults();
              dialog.refresh();
            }
          }
        },
        on_save: (saved) => {
          const next = normalizeSettings(saved);
          if (!hasChanged(currentSettings, next)) return;
          currentSettings = next;
          onChange == null ? void 0 : onChange(currentSettings);
        }
      });
      dialog.open();
    };
    const insertMenuLink = () => {
      try {
        framework.Menu.insert_script_link({
          name: SCRIPT_ID,
          submenu: "Settings",
          title: SCRIPT_TITLE,
          on_click: openDialog
        });
      } catch {
        return;
      }
    };
    framework.include("Menu,Settings");
    const settingsReady = framework.ready("Settings").then(() => framework.Settings.load(SCRIPT_ID, cloneDefaults())).then((loaded) => {
      const next = normalizeSettings(loaded);
      if (hasChanged(currentSettings, next)) {
        currentSettings = next;
        onChange == null ? void 0 : onChange(currentSettings);
      }
      return currentSettings;
    }).catch(() => currentSettings);
    void framework.ready("Menu,Settings").then(() => {
      if (!menuListenerAttached) {
        menuListenerAttached = true;
        if (typeof framework.on_pageload === "function") {
          framework.on_pageload("*", insertMenuLink);
        } else {
          insertMenuLink();
        }
      }
    }).catch(() => {
    });
    return settingsReady;
  }
  const KANJI = /[\u4E00-\u9FFF\u3400-\u4DBF々ヶヵ〆]/;
  const KANJI_SPLIT = /([\u4E00-\u9FFF\u3400-\u4DBF々ヶヵ〆]+)/;
  const toHiragana = (s) => s.replace(
    /[\u30A1-\u30F4]/g,
    (c) => String.fromCharCode(c.charCodeAt(0) - 96)
  );
  const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function alignFurigana(text, reading) {
    if (!reading || text === reading || !KANJI.test(text)) {
      return [{ text, reading: null }];
    }
    const parts = text.split(KANJI_SPLIT).filter(Boolean);
    const pattern = parts.map((p) => KANJI.test(p) ? "(.+?)" : escapeRegExp(toHiragana(p))).join("");
    const match = new RegExp(`^${pattern}$`).exec(toHiragana(reading));
    if (!match) return [{ text, reading }];
    let i = 1;
    return parts.map((p) => ({
      text: p,
      reading: KANJI.test(p) ? match[i++] ?? null : null
    }));
  }
  function renderFurigana(text, reading) {
    const fragment = document.createDocumentFragment();
    for (const seg of alignFurigana(text, reading)) {
      if (seg.reading === null) {
        fragment.append(seg.text);
      } else {
        const ruby = document.createElement("ruby");
        const rt = document.createElement("rt");
        rt.textContent = seg.reading;
        ruby.append(seg.text, rt);
        fragment.append(ruby);
      }
    }
    return fragment;
  }
  function createValueCell(value, reading) {
    const td = document.createElement("td");
    if (value === null) {
      td.textContent = "—";
      td.className = "wk-katsuyou__empty";
    } else {
      td.lang = "ja";
      td.appendChild(renderFurigana(value, reading));
    }
    return td;
  }
  function renderTable(wordClass, conjugations, open = true, readingConjugations) {
    const details = document.createElement("details");
    details.className = "wk-katsuyou";
    details.open = open;
    const summary = document.createElement("summary");
    summary.className = "wk-katsuyou__summary";
    summary.textContent = wordClass;
    details.appendChild(summary);
    const table = document.createElement("table");
    table.className = "wk-katsuyou__table";
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    for (const heading of ["Form", "Plain", "Formal"]) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = heading;
      headerRow.appendChild(th);
    }
    thead.appendChild(headerRow);
    table.appendChild(thead);
    const tbody = document.createElement("tbody");
    for (let i = 0; i < conjugations.length; i++) {
      const row = conjugations[i];
      if (!row) continue;
      const readingRow = readingConjugations == null ? void 0 : readingConjugations[i];
      const tr = document.createElement("tr");
      const formCell = document.createElement("th");
      formCell.scope = "row";
      formCell.textContent = row.form;
      tr.appendChild(formCell);
      tr.appendChild(createValueCell(row.plain, (readingRow == null ? void 0 : readingRow.plain) ?? null));
      tr.appendChild(createValueCell(row.formal, (readingRow == null ? void 0 : readingRow.formal) ?? null));
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    details.appendChild(table);
    return details;
  }
  const STYLE_ID = "wk-katsuyou-styles";
  const engine = new Engine();
  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = styles;
    document.head.appendChild(style);
  }
  function createWkIcon(name) {
    const template = document.createElement("template");
    template.innerHTML = `<wk-icon icon="${name}" aria-hidden="true"></wk-icon>`;
    return template.content.firstElementChild;
  }
  function createFuriganaToggle(container, initialVisible) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "wk-button wk-button--frameless wk-katsuyou__toggle";
    button.setAttribute("aria-pressed", String(initialVisible));
    const content = document.createElement("span");
    content.className = "wk-button__content";
    const icon = document.createElement("span");
    icon.className = "wk-button__icon wk-button__icon--before";
    icon.appendChild(createWkIcon("eye"));
    const text = document.createElement("span");
    text.className = "wk-button__text";
    text.textContent = initialVisible ? "Hide Furigana" : "Show Furigana";
    content.appendChild(icon);
    content.appendChild(text);
    button.appendChild(content);
    button.addEventListener("click", () => {
      const visible = container.dataset.furigana !== "true";
      container.dataset.furigana = visible ? "true" : "false";
      button.setAttribute("aria-pressed", String(visible));
      text.textContent = visible ? "Hide Furigana" : "Show Furigana";
    });
    return button;
  }
  function renderConjugationGroup({
    word,
    partOfSpeech,
    reading,
    openByDefault,
    settings
  }) {
    ensureStyles();
    const classes = classify(word, partOfSpeech).filter(
      (wordClass) => isWordClassEnabled(wordClass, settings)
    );
    if (classes.length === 0) return null;
    const container = document.createElement("div");
    container.className = "wk-katsuyou-group";
    container.dataset.furigana = String(settings.showFuriganaByDefault);
    const hasFurigana = Boolean(reading && reading !== word);
    const tables = [];
    for (const wordClass of classes) {
      const conjugations = engine.conjugate(word, wordClass);
      if (conjugations.length === 0) continue;
      const readingConjugations = hasFurigana && reading ? wordClass === WordClass.IrregularVerb && word.endsWith("する") && word.length === 3 && reading.endsWith("する") ? conjugations.map((row) => ({
        form: row.form,
        plain: row.plain ? `${reading.slice(0, -2)}${row.plain.slice(1)}` : null,
        formal: row.formal ? `${reading.slice(0, -2)}${row.formal.slice(1)}` : null
      })) : engine.conjugate(reading, wordClass) : void 0;
      tables.push(
        renderTable(wordClass, conjugations, openByDefault, readingConjugations)
      );
    }
    if (tables.length === 0) return null;
    if (hasFurigana) {
      container.appendChild(
        createFuriganaToggle(container, settings.showFuriganaByDefault)
      );
    }
    for (const table of tables) {
      container.appendChild(table);
    }
    return container;
  }
  const SLIDE_ID = "conjugations";
  const SLIDE_HASH = `#${SLIDE_ID}`;
  const MARKER_ATTR = "data-wk-katsuyou-lesson";
  const SLIDES_SELECTOR = '.lesson-container .subject-slides[data-controller="subject-slides"]';
  function parsePartOfSpeechText(text) {
    return text.split(",").map((entry) => entry.trim()).filter(Boolean);
  }
  function parseLessonSubject(root) {
    var _a, _b, _c, _d, _e, _f;
    const header = root.querySelector(".character-header--vocabulary");
    const characters = (_b = (_a = header == null ? void 0 : header.querySelector(".character-header__characters")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim();
    if (!characters) return null;
    const content = (_d = (_c = Array.from(
      root.querySelectorAll(".subject-section__title-text")
    ).find((el) => {
      var _a2;
      return ((_a2 = el.textContent) == null ? void 0 : _a2.trim()) === "Word Type";
    })) == null ? void 0 : _c.closest(".subject-section")) == null ? void 0 : _d.querySelector(".subject-section__content");
    if (!content) return null;
    const paragraphs = Array.from(content.querySelectorAll("p"));
    const partOfSpeech = paragraphs.length > 0 ? paragraphs.flatMap((p) => parsePartOfSpeechText(p.textContent ?? "")) : parsePartOfSpeechText(content.textContent ?? "");
    if (partOfSpeech.length === 0) return null;
    const reading = ((_f = (_e = root.querySelector(".reading-with-audio__reading")) == null ? void 0 : _e.textContent) == null ? void 0 : _f.trim()) || void 0;
    return { characters, partOfSpeech, reading };
  }
  function fromHtml(html) {
    const template = document.createElement("template");
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
  }
  function patchHref(link, href) {
    if (!link) return;
    link.dataset.wkKatsuyouOrigHref = link.getAttribute("href") ?? "";
    link.setAttribute("href", href);
  }
  function activateSlide(slidesRoot, slideId) {
    const href = `#${slideId}`;
    for (const slide of slidesRoot.querySelectorAll(
      '[data-subject-slides-target="slide"]'
    )) {
      slide.hidden = slide.id !== slideId;
    }
    for (const nav of slidesRoot.querySelectorAll(
      '[data-subject-slides-target="navigationItem"]'
    )) {
      if (nav.getAttribute("href") === href) {
        nav.setAttribute("aria-selected", "true");
      } else {
        nav.removeAttribute("aria-selected");
      }
    }
  }
  function cleanupLessonTab(root = document) {
    const slidesRoot = root.querySelector(SLIDES_SELECTOR);
    if (!slidesRoot) return;
    const existingSlide = slidesRoot.querySelector(
      `#${SLIDE_ID}[${MARKER_ATTR}]`
    );
    const wasActive = Boolean(existingSlide && !existingSlide.hidden);
    for (const link of slidesRoot.querySelectorAll(
      "[data-wk-katsuyou-orig-href]"
    )) {
      link.setAttribute("href", link.dataset.wkKatsuyouOrigHref ?? "");
      delete link.dataset.wkKatsuyouOrigHref;
    }
    for (const el of slidesRoot.querySelectorAll(`[${MARKER_ATTR}]`)) {
      el.remove();
    }
    if (wasActive) {
      const remaining = Array.from(
        slidesRoot.querySelectorAll(
          '[data-subject-slides-target="slide"]'
        )
      );
      const fallback = remaining.find((slide) => slide.id === "reading") ?? remaining.find((slide) => slide.id === "meaning") ?? remaining[remaining.length - 1];
      if (fallback == null ? void 0 : fallback.id) {
        activateSlide(slidesRoot, fallback.id);
        if (typeof window !== "undefined" && window.location.hash === SLIDE_HASH) {
          window.history.replaceState(window.history.state, "", `#${fallback.id}`);
        }
      }
    }
  }
  function syncLessonTab(root = document) {
    var _a, _b;
    const slidesRoot = root.querySelector(SLIDES_SELECTOR);
    if (!slidesRoot) return;
    const settings = getSettings();
    const mode = getDisplayMode("lesson", settings);
    const subject = mode === "hidden" ? null : parseLessonSubject(root);
    const group = subject ? renderConjugationGroup({
      word: subject.characters,
      partOfSpeech: subject.partOfSpeech,
      reading: subject.reading,
      openByDefault: mode === "expanded",
      settings
    }) : null;
    if (!group) {
      cleanupLessonTab(root);
      return;
    }
    const existingContent = slidesRoot.querySelector(
      `#${SLIDE_ID}[${MARKER_ATTR}] .subject-section__content`
    );
    if (existingContent) {
      existingContent.replaceChildren(group);
      if (typeof window !== "undefined" && window.location.hash === SLIDE_HASH) {
        activateSlide(slidesRoot, SLIDE_ID);
      }
      return;
    }
    const contextSlide = slidesRoot.querySelector(
      ".subject-slides__slides > #context.subject-slide"
    );
    const prevSlide = contextSlide == null ? void 0 : contextSlide.previousElementSibling;
    const contextTab = (_a = slidesRoot.querySelector('.subject-slides__navigation-items a[href="#context"]')) == null ? void 0 : _a.closest(".subject-slides__navigation-item");
    if (!contextSlide || !(prevSlide == null ? void 0 : prevSlide.id) || !contextTab) return;
    patchHref(
      prevSlide.querySelector('[data-subject-slides-target="nextButton"]'),
      SLIDE_HASH
    );
    patchHref(
      contextSlide.querySelector('[data-subject-slides-target="prevButton"]'),
      SLIDE_HASH
    );
    const tab = fromHtml(`
    <li class="subject-slides__navigation-item" role="presentation" ${MARKER_ATTR}="tab">
      <a class="subject-slides__navigation-link" data-subject-slides-target="navigationItem" data-action="subject-slides#switchSlide" aria-controls="${SLIDE_ID}" role="tab" href="${SLIDE_HASH}">Conjugations</a>
    </li>
  `);
    const slide = fromHtml(`
    <div class="subject-slide" id="${SLIDE_ID}" data-subject-slides-target="slide" role="tabpanel" hidden ${MARKER_ATTR}="slide">
      <a class="subject-slide__navigation" data-action="subject-slides#switchSlide" data-subject-slides-target="prevButton" aria-label="previous slide" href="#${prevSlide.id}">
        <div class="subject-slide__navigation-icon"><wk-icon icon="chevron-left" aria-hidden="true"></wk-icon></div>
      </a>
      <div class="subject-slide__content">
        <div class="subject-slide__sections">
          <section class="subject-section">
            <h2 class="subject-section__title"><span class="subject-section__title-text">Conjugations</span></h2>
            <section class="subject-section__content"></section>
          </section>
        </div>
      </div>
      <a class="subject-slide__navigation" data-action="subject-slides#switchSlide" data-subject-slides-target="nextButton" aria-label="next slide" href="#context">
        <div class="subject-slide__navigation-icon"><wk-icon icon="chevron-right" aria-hidden="true"></wk-icon></div>
      </a>
    </div>
  `);
    (_b = slide.querySelector(".subject-section__content")) == null ? void 0 : _b.appendChild(group);
    contextTab.before(tab);
    contextSlide.before(slide);
    if (typeof window !== "undefined" && window.location.hash === SLIDE_HASH) {
      activateSlide(slidesRoot, SLIDE_ID);
    }
  }
  let listenersAttached = false;
  function initLessons() {
    syncLessonTab();
    if (!listenersAttached && typeof document !== "undefined") {
      listenersAttached = true;
      const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (node instanceof Element && (node.id === "turbo-body" || node.matches(".lesson-container, .subject-slides") || node.querySelector(SLIDES_SELECTOR))) {
              syncLessonTab();
              return;
            }
          }
        }
      });
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    }
  }
  function renderConjugations(state) {
    var _a;
    const word = state.characters;
    if (!word || !state.partOfSpeech) return null;
    const settings = getSettings();
    const mode = getDisplayMode(state.on, settings);
    if (mode === "hidden") return null;
    return renderConjugationGroup({
      word,
      partOfSpeech: state.partOfSpeech,
      reading: (_a = state.reading) == null ? void 0 : _a[0],
      openByDefault: mode === "expanded",
      settings
    });
  }
  function init() {
    ensureStyles();
    initLessons();
    const handle = typeof wkItemInfo === "undefined" ? null : wkItemInfo.on("itemPage,lessonQuiz,review,extraStudy").forType("vocabulary,kanaVocabulary").under("meaning,reading").append("Conjugations", renderConjugations);
    if (!handle) {
      console.error("WK Item Info Injector is not loaded.");
    }
    void initSettings(() => {
      if (typeof wkItemInfo !== "undefined" && wkItemInfo.currentState.on) {
        handle == null ? void 0 : handle.renew();
      }
      syncLessonTab();
    });
  }
  init();

})();