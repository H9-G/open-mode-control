"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// tests/logic.test.ts
var import_strict = __toESM(require("node:assert/strict"));

// src/i18n.ts
var LANGUAGES = {
  en: "English",
  ja: "\u65E5\u672C\u8A9E",
  "zh-CN": "\u7B80\u4F53\u4E2D\u6587",
  "zh-TW": "\u7E41\u9AD4\u4E2D\u6587",
  ko: "\uD55C\uAD6D\uC5B4",
  es: "Espa\xF1ol",
  fr: "Fran\xE7ais",
  de: "Deutsch"
};
var isLangCode = (v) => typeof v === "string" && Object.prototype.hasOwnProperty.call(LANGUAGES, v);
var en = {
  pluginDesc: "Open existing notes in reading view and new notes in editing view. Choose the mode for each, and add exceptions for specific files, folders or patterns.",
  language: "Language",
  languageDesc: "Language of this plugin's settings and commands. Command names update after restarting Obsidian.",
  existingMode: "Mode for existing notes",
  existingModeDesc: "Used when you open a note that was created earlier.",
  newMode: "Mode for new notes",
  newModeDesc: "Used when you open a note right after creating it.",
  modeNone: "Don't change (Obsidian default)",
  modeReading: "Reading view",
  modeLive: "Editing view (Live Preview)",
  modeSource: "Editing view (Source mode)",
  newFileWindow: "New-note window (seconds)",
  newFileWindowDesc: "A note created within this many seconds before it is opened counts as new. Notes created by sync and opened later are treated as existing.",
  treatEmptyAsNew: "Treat empty notes as new",
  treatEmptyAsNewDesc: "Open 0-byte notes with the new-note mode.",
  exceptions: "Exceptions",
  exceptionsDesc: "Rules are checked from top to bottom and the first match wins. Exceptions override the two settings above. Glob: * = any text within a folder, ** = across folders.",
  typeFile: "File",
  typeFolder: "Folder",
  typeGlob: "Glob pattern",
  placeholderFile: "Folder/Note.md",
  placeholderFolder: "Folder/Subfolder",
  placeholderGlob: "Daily/**/*.md",
  addRule: "Add exception",
  addActiveFile: "Add current note",
  deleteRule: "Delete",
  noActiveFile: "No note is open.",
  ruleAdded: "Exception added",
  cmdAddActive: "Add current note to exceptions",
  supportName: "Support development",
  supportDesc: "If this plugin is useful to you, you can buy me a coffee."
};
var ja = {
  pluginDesc: "\u65E2\u5B58\u306E\u30CE\u30FC\u30C8\u306F\u95B2\u89A7\u30E2\u30FC\u30C9\u3001\u65B0\u898F\u30CE\u30FC\u30C8\u306F\u7DE8\u96C6\u30E2\u30FC\u30C9\u3067\u958B\u304D\u307E\u3059\u3002\u305D\u308C\u305E\u308C\u306E\u30E2\u30FC\u30C9\u3092\u9078\u3079\u3001\u7279\u5B9A\u306E\u30D5\u30A1\u30A4\u30EB\u30FB\u30D5\u30A9\u30EB\u30C0\u30FB\u30D1\u30BF\u30FC\u30F3\u306B\u306F\u4F8B\u5916\u3082\u8A2D\u5B9A\u3067\u304D\u307E\u3059\u3002",
  language: "\u8A00\u8A9E",
  languageDesc: "\u3053\u306E\u30D7\u30E9\u30B0\u30A4\u30F3\u306E\u8A2D\u5B9A\u753B\u9762\u3068\u30B3\u30DE\u30F3\u30C9\u306E\u8A00\u8A9E\u3067\u3059\u3002\u30B3\u30DE\u30F3\u30C9\u540D\u306FObsidian\u3092\u518D\u8D77\u52D5\u3059\u308B\u3068\u5207\u308A\u66FF\u308F\u308A\u307E\u3059\u3002",
  existingMode: "\u65E2\u5B58\u30D5\u30A1\u30A4\u30EB\u3092\u958B\u304F\u3068\u304D\u306E\u30E2\u30FC\u30C9",
  existingModeDesc: "\u4EE5\u524D\u306B\u4F5C\u6210\u3057\u305F\u30CE\u30FC\u30C8\u3092\u958B\u3044\u305F\u3068\u304D\u306B\u4F7F\u3044\u307E\u3059\u3002",
  newMode: "\u65B0\u898F\u30D5\u30A1\u30A4\u30EB\u3092\u958B\u304F\u3068\u304D\u306E\u30E2\u30FC\u30C9",
  newModeDesc: "\u4F5C\u6210\u3057\u305F\u76F4\u5F8C\u306E\u30CE\u30FC\u30C8\u3092\u958B\u3044\u305F\u3068\u304D\u306B\u4F7F\u3044\u307E\u3059\u3002",
  modeNone: "\u5909\u66F4\u3057\u306A\u3044\uFF08Obsidian\u306E\u6A19\u6E96\u52D5\u4F5C\uFF09",
  modeReading: "\u95B2\u89A7\u30E2\u30FC\u30C9",
  modeLive: "\u7DE8\u96C6\u30E2\u30FC\u30C9\uFF08\u30E9\u30A4\u30D6\u30D7\u30EC\u30D3\u30E5\u30FC\uFF09",
  modeSource: "\u7DE8\u96C6\u30E2\u30FC\u30C9\uFF08\u30BD\u30FC\u30B9\u30E2\u30FC\u30C9\uFF09",
  newFileWindow: "\u65B0\u898F\u30D5\u30A1\u30A4\u30EB\u5224\u5B9A\u306E\u79D2\u6570",
  newFileWindowDesc: "\u4F5C\u6210\u3057\u3066\u304B\u3089\u3053\u306E\u79D2\u6570\u4EE5\u5185\u306B\u958B\u3044\u305F\u30CE\u30FC\u30C8\u3092\u65B0\u898F\u3068\u307F\u306A\u3057\u307E\u3059\u3002\u540C\u671F\u3067\u5C4A\u3044\u3066\u5F8C\u304B\u3089\u958B\u3044\u305F\u30CE\u30FC\u30C8\u306F\u65E2\u5B58\u6271\u3044\u3067\u3059\u3002",
  treatEmptyAsNew: "\u7A7A\u306E\u30D5\u30A1\u30A4\u30EB\u3092\u65B0\u898F\u3068\u3057\u3066\u6271\u3046",
  treatEmptyAsNewDesc: "0\u30D0\u30A4\u30C8\u306E\u30CE\u30FC\u30C8\u3092\u65B0\u898F\u30D5\u30A1\u30A4\u30EB\u7528\u306E\u30E2\u30FC\u30C9\u3067\u958B\u304D\u307E\u3059\u3002",
  exceptions: "\u4F8B\u5916\u8A2D\u5B9A",
  exceptionsDesc: "\u4E0A\u304B\u3089\u9806\u306B\u5224\u5B9A\u3057\u3001\u6700\u521D\u306B\u4E00\u81F4\u3057\u305F\u30EB\u30FC\u30EB\u3092\u4F7F\u3044\u307E\u3059\u3002\u4E0A\u306E2\u3064\u306E\u8A2D\u5B9A\u3088\u308A\u512A\u5148\u3055\u308C\u307E\u3059\u3002\u30B0\u30ED\u30D6\uFF1A* \u306F\u30D5\u30A9\u30EB\u30C0\u5185\u306E\u4EFB\u610F\u306E\u6587\u5B57\u3001** \u306F\u30D5\u30A9\u30EB\u30C0\u3092\u307E\u305F\u3050\u4EFB\u610F\u306E\u6587\u5B57\u3067\u3059\u3002",
  typeFile: "\u30D5\u30A1\u30A4\u30EB",
  typeFolder: "\u30D5\u30A9\u30EB\u30C0",
  typeGlob: "\u30B0\u30ED\u30D6\u30D1\u30BF\u30FC\u30F3",
  placeholderFile: "\u30D5\u30A9\u30EB\u30C0/\u30CE\u30FC\u30C8.md",
  placeholderFolder: "\u30D5\u30A9\u30EB\u30C0/\u30B5\u30D6\u30D5\u30A9\u30EB\u30C0",
  placeholderGlob: "Daily/**/*.md",
  addRule: "\u4F8B\u5916\u3092\u8FFD\u52A0",
  addActiveFile: "\u958B\u3044\u3066\u3044\u308B\u30CE\u30FC\u30C8\u3092\u8FFD\u52A0",
  deleteRule: "\u524A\u9664",
  noActiveFile: "\u958B\u3044\u3066\u3044\u308B\u30CE\u30FC\u30C8\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  ruleAdded: "\u4F8B\u5916\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F",
  cmdAddActive: "\u958B\u3044\u3066\u3044\u308B\u30CE\u30FC\u30C8\u3092\u4F8B\u5916\u306B\u8FFD\u52A0",
  supportName: "\u958B\u767A\u3092\u5FDC\u63F4\u3059\u308B",
  supportDesc: "\u3053\u306E\u30D7\u30E9\u30B0\u30A4\u30F3\u304C\u5F79\u306B\u7ACB\u3063\u305F\u3089\u3001\u30B3\u30FC\u30D2\u30FC\u3092\u304A\u3054\u3063\u3066\u3082\u3089\u3048\u308B\u3068\u3046\u308C\u3057\u3044\u3067\u3059\u3002"
};
var zhCN = {
  pluginDesc: "\u5DF2\u6709\u7B14\u8BB0\u4EE5\u9605\u8BFB\u89C6\u56FE\u6253\u5F00\uFF0C\u65B0\u7B14\u8BB0\u4EE5\u7F16\u8F91\u89C6\u56FE\u6253\u5F00\u3002\u53EF\u5206\u522B\u9009\u62E9\u6A21\u5F0F\uFF0C\u5E76\u4E3A\u7279\u5B9A\u6587\u4EF6\u3001\u6587\u4EF6\u5939\u6216\u6A21\u5F0F\u8BBE\u7F6E\u4F8B\u5916\u3002",
  language: "\u8BED\u8A00",
  languageDesc: "\u672C\u63D2\u4EF6\u8BBE\u7F6E\u754C\u9762\u548C\u547D\u4EE4\u4F7F\u7528\u7684\u8BED\u8A00\u3002\u547D\u4EE4\u540D\u79F0\u5728\u91CD\u542F Obsidian \u540E\u66F4\u65B0\u3002",
  existingMode: "\u5DF2\u6709\u7B14\u8BB0\u7684\u6253\u5F00\u6A21\u5F0F",
  existingModeDesc: "\u6253\u5F00\u4E4B\u524D\u521B\u5EFA\u7684\u7B14\u8BB0\u65F6\u4F7F\u7528\u3002",
  newMode: "\u65B0\u7B14\u8BB0\u7684\u6253\u5F00\u6A21\u5F0F",
  newModeDesc: "\u6253\u5F00\u521A\u521B\u5EFA\u7684\u7B14\u8BB0\u65F6\u4F7F\u7528\u3002",
  modeNone: "\u4E0D\u66F4\u6539\uFF08Obsidian \u9ED8\u8BA4\uFF09",
  modeReading: "\u9605\u8BFB\u89C6\u56FE",
  modeLive: "\u7F16\u8F91\u89C6\u56FE\uFF08\u5B9E\u65F6\u9884\u89C8\uFF09",
  modeSource: "\u7F16\u8F91\u89C6\u56FE\uFF08\u6E90\u7801\u6A21\u5F0F\uFF09",
  newFileWindow: "\u65B0\u7B14\u8BB0\u5224\u5B9A\u65F6\u95F4\uFF08\u79D2\uFF09",
  newFileWindowDesc: "\u521B\u5EFA\u540E\u5728\u6B64\u79D2\u6570\u5185\u6253\u5F00\u7684\u7B14\u8BB0\u89C6\u4E3A\u65B0\u7B14\u8BB0\u3002\u901A\u8FC7\u540C\u6B65\u5230\u8FBE\u3001\u4E4B\u540E\u624D\u6253\u5F00\u7684\u7B14\u8BB0\u89C6\u4E3A\u5DF2\u6709\u7B14\u8BB0\u3002",
  treatEmptyAsNew: "\u5C06\u7A7A\u7B14\u8BB0\u89C6\u4E3A\u65B0\u7B14\u8BB0",
  treatEmptyAsNewDesc: "\u7528\u65B0\u7B14\u8BB0\u7684\u6A21\u5F0F\u6253\u5F00 0 \u5B57\u8282\u7684\u7B14\u8BB0\u3002",
  exceptions: "\u4F8B\u5916",
  exceptionsDesc: "\u89C4\u5219\u4ECE\u4E0A\u5230\u4E0B\u4F9D\u6B21\u5224\u65AD\uFF0C\u4F7F\u7528\u7B2C\u4E00\u4E2A\u5339\u914D\u7684\u89C4\u5219\uFF0C\u5E76\u4F18\u5148\u4E8E\u4E0A\u9762\u4E24\u9879\u8BBE\u7F6E\u3002\u901A\u914D\u7B26\uFF1A* \u8868\u793A\u6587\u4EF6\u5939\u5185\u4EFB\u610F\u6587\u5B57\uFF0C** \u8868\u793A\u53EF\u8DE8\u6587\u4EF6\u5939\u3002",
  typeFile: "\u6587\u4EF6",
  typeFolder: "\u6587\u4EF6\u5939",
  typeGlob: "\u901A\u914D\u7B26\u6A21\u5F0F",
  placeholderFile: "\u6587\u4EF6\u5939/\u7B14\u8BB0.md",
  placeholderFolder: "\u6587\u4EF6\u5939/\u5B50\u6587\u4EF6\u5939",
  placeholderGlob: "Daily/**/*.md",
  addRule: "\u6DFB\u52A0\u4F8B\u5916",
  addActiveFile: "\u6DFB\u52A0\u5F53\u524D\u7B14\u8BB0",
  deleteRule: "\u5220\u9664",
  noActiveFile: "\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u7B14\u8BB0\u3002",
  ruleAdded: "\u5DF2\u6DFB\u52A0\u4F8B\u5916",
  cmdAddActive: "\u5C06\u5F53\u524D\u7B14\u8BB0\u6DFB\u52A0\u5230\u4F8B\u5916",
  supportName: "\u652F\u6301\u5F00\u53D1",
  supportDesc: "\u5982\u679C\u8FD9\u4E2A\u63D2\u4EF6\u5BF9\u4F60\u6709\u5E2E\u52A9\uFF0C\u6B22\u8FCE\u8BF7\u6211\u559D\u676F\u5496\u5561\u3002"
};
var zhTW = {
  pluginDesc: "\u65E2\u6709\u7B46\u8A18\u4EE5\u95B1\u8B80\u6AA2\u8996\u958B\u555F\uFF0C\u65B0\u7B46\u8A18\u4EE5\u7DE8\u8F2F\u6AA2\u8996\u958B\u555F\u3002\u53EF\u5206\u5225\u9078\u64C7\u6A21\u5F0F\uFF0C\u4E26\u70BA\u7279\u5B9A\u6A94\u6848\u3001\u8CC7\u6599\u593E\u6216\u6A21\u5F0F\u8A2D\u5B9A\u4F8B\u5916\u3002",
  language: "\u8A9E\u8A00",
  languageDesc: "\u672C\u5916\u639B\u8A2D\u5B9A\u756B\u9762\u8207\u6307\u4EE4\u4F7F\u7528\u7684\u8A9E\u8A00\u3002\u6307\u4EE4\u540D\u7A31\u6703\u5728\u91CD\u65B0\u555F\u52D5 Obsidian \u5F8C\u66F4\u65B0\u3002",
  existingMode: "\u65E2\u6709\u7B46\u8A18\u7684\u958B\u555F\u6A21\u5F0F",
  existingModeDesc: "\u958B\u555F\u5148\u524D\u5EFA\u7ACB\u7684\u7B46\u8A18\u6642\u4F7F\u7528\u3002",
  newMode: "\u65B0\u7B46\u8A18\u7684\u958B\u555F\u6A21\u5F0F",
  newModeDesc: "\u958B\u555F\u525B\u5EFA\u7ACB\u7684\u7B46\u8A18\u6642\u4F7F\u7528\u3002",
  modeNone: "\u4E0D\u8B8A\u66F4\uFF08Obsidian \u9810\u8A2D\uFF09",
  modeReading: "\u95B1\u8B80\u6AA2\u8996",
  modeLive: "\u7DE8\u8F2F\u6AA2\u8996\uFF08\u5373\u6642\u9810\u89BD\uFF09",
  modeSource: "\u7DE8\u8F2F\u6AA2\u8996\uFF08\u539F\u59CB\u78BC\u6A21\u5F0F\uFF09",
  newFileWindow: "\u65B0\u7B46\u8A18\u5224\u5B9A\u6642\u9593\uFF08\u79D2\uFF09",
  newFileWindowDesc: "\u5EFA\u7ACB\u5F8C\u5728\u6B64\u79D2\u6578\u5167\u958B\u555F\u7684\u7B46\u8A18\u8996\u70BA\u65B0\u7B46\u8A18\u3002\u900F\u904E\u540C\u6B65\u62B5\u9054\u3001\u4E4B\u5F8C\u624D\u958B\u555F\u7684\u7B46\u8A18\u8996\u70BA\u65E2\u6709\u7B46\u8A18\u3002",
  treatEmptyAsNew: "\u5C07\u7A7A\u767D\u7B46\u8A18\u8996\u70BA\u65B0\u7B46\u8A18",
  treatEmptyAsNewDesc: "\u4EE5\u65B0\u7B46\u8A18\u7684\u6A21\u5F0F\u958B\u555F 0 \u4F4D\u5143\u7D44\u7684\u7B46\u8A18\u3002",
  exceptions: "\u4F8B\u5916",
  exceptionsDesc: "\u898F\u5247\u7531\u4E0A\u5230\u4E0B\u4F9D\u5E8F\u5224\u65B7\uFF0C\u63A1\u7528\u7B2C\u4E00\u500B\u7B26\u5408\u7684\u898F\u5247\uFF0C\u4E26\u512A\u5148\u65BC\u4E0A\u9762\u5169\u9805\u8A2D\u5B9A\u3002\u842C\u7528\u5B57\u5143\uFF1A* \u4EE3\u8868\u8CC7\u6599\u593E\u5167\u4EFB\u610F\u6587\u5B57\uFF0C** \u53EF\u8DE8\u8CC7\u6599\u593E\u3002",
  typeFile: "\u6A94\u6848",
  typeFolder: "\u8CC7\u6599\u593E",
  typeGlob: "\u842C\u7528\u5B57\u5143\u6A21\u5F0F",
  placeholderFile: "\u8CC7\u6599\u593E/\u7B46\u8A18.md",
  placeholderFolder: "\u8CC7\u6599\u593E/\u5B50\u8CC7\u6599\u593E",
  placeholderGlob: "Daily/**/*.md",
  addRule: "\u65B0\u589E\u4F8B\u5916",
  addActiveFile: "\u65B0\u589E\u76EE\u524D\u7684\u7B46\u8A18",
  deleteRule: "\u522A\u9664",
  noActiveFile: "\u76EE\u524D\u6C92\u6709\u958B\u555F\u7684\u7B46\u8A18\u3002",
  ruleAdded: "\u5DF2\u65B0\u589E\u4F8B\u5916",
  cmdAddActive: "\u5C07\u76EE\u524D\u7684\u7B46\u8A18\u52A0\u5165\u4F8B\u5916",
  supportName: "\u652F\u6301\u958B\u767C",
  supportDesc: "\u5982\u679C\u9019\u500B\u5916\u639B\u5C0D\u4F60\u6709\u5E6B\u52A9\uFF0C\u6B61\u8FCE\u8ACB\u6211\u559D\u676F\u5496\u5561\u3002"
};
var ko = {
  pluginDesc: "\uAE30\uC874 \uB178\uD2B8\uB294 \uC77D\uAE30 \uBCF4\uAE30\uB85C, \uC0C8 \uB178\uD2B8\uB294 \uD3B8\uC9D1 \uBCF4\uAE30\uB85C \uC5FD\uB2C8\uB2E4. \uAC01\uAC01\uC758 \uBAA8\uB4DC\uB97C \uC120\uD0DD\uD560 \uC218 \uC788\uC73C\uBA70 \uD2B9\uC815 \uD30C\uC77C, \uD3F4\uB354 \uB610\uB294 \uD328\uD134\uC5D0 \uC608\uC678\uB97C \uC124\uC815\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  language: "\uC5B8\uC5B4",
  languageDesc: "\uC774 \uD50C\uB7EC\uADF8\uC778\uC758 \uC124\uC815 \uD654\uBA74\uACFC \uBA85\uB839\uC5D0 \uC0AC\uC6A9\uD558\uB294 \uC5B8\uC5B4\uC785\uB2C8\uB2E4. \uBA85\uB839 \uC774\uB984\uC740 Obsidian\uC744 \uB2E4\uC2DC \uC2DC\uC791\uD558\uBA74 \uBC14\uB01D\uB2C8\uB2E4.",
  existingMode: "\uAE30\uC874 \uB178\uD2B8\uB97C \uC5F4 \uB54C\uC758 \uBAA8\uB4DC",
  existingModeDesc: "\uC774\uC804\uC5D0 \uB9CC\uB4E0 \uB178\uD2B8\uB97C \uC5F4 \uB54C \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  newMode: "\uC0C8 \uB178\uD2B8\uB97C \uC5F4 \uB54C\uC758 \uBAA8\uB4DC",
  newModeDesc: "\uBC29\uAE08 \uB9CC\uB4E0 \uB178\uD2B8\uB97C \uC5F4 \uB54C \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  modeNone: "\uBCC0\uACBD\uD558\uC9C0 \uC54A\uC74C (Obsidian \uAE30\uBCF8\uAC12)",
  modeReading: "\uC77D\uAE30 \uBCF4\uAE30",
  modeLive: "\uD3B8\uC9D1 \uBCF4\uAE30 (\uB77C\uC774\uBE0C \uD504\uB9AC\uBDF0)",
  modeSource: "\uD3B8\uC9D1 \uBCF4\uAE30 (\uC18C\uC2A4 \uBAA8\uB4DC)",
  newFileWindow: "\uC0C8 \uB178\uD2B8 \uD310\uC815 \uC2DC\uAC04(\uCD08)",
  newFileWindowDesc: "\uB9CC\uB4E0 \uB4A4 \uC774 \uC2DC\uAC04 \uC548\uC5D0 \uC5F0 \uB178\uD2B8\uB97C \uC0C8 \uB178\uD2B8\uB85C \uAC04\uC8FC\uD569\uB2C8\uB2E4. \uB3D9\uAE30\uD654\uB85C \uB3C4\uCC29\uD574 \uB098\uC911\uC5D0 \uC5F0 \uB178\uD2B8\uB294 \uAE30\uC874 \uB178\uD2B8\uB85C \uCDE8\uAE09\uD569\uB2C8\uB2E4.",
  treatEmptyAsNew: "\uBE48 \uB178\uD2B8\uB97C \uC0C8 \uB178\uD2B8\uB85C \uCDE8\uAE09",
  treatEmptyAsNewDesc: "0\uBC14\uC774\uD2B8 \uB178\uD2B8\uB97C \uC0C8 \uB178\uD2B8 \uBAA8\uB4DC\uB85C \uC5FD\uB2C8\uB2E4.",
  exceptions: "\uC608\uC678",
  exceptionsDesc: "\uADDC\uCE59\uC740 \uC704\uC5D0\uC11C\uBD80\uD130 \uCC28\uB840\uB85C \uD655\uC778\uD558\uBA70 \uCC98\uC74C \uC77C\uCE58\uD558\uB294 \uADDC\uCE59\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uC704\uC758 \uB450 \uC124\uC815\uBCF4\uB2E4 \uC6B0\uC120\uD569\uB2C8\uB2E4. \uAE00\uB86D: *\uB294 \uD3F4\uB354 \uC548\uC758 \uC784\uC758 \uBB38\uC790, **\uB294 \uD3F4\uB354\uB97C \uB118\uB098\uB4DC\uB294 \uC784\uC758 \uBB38\uC790\uC785\uB2C8\uB2E4.",
  typeFile: "\uD30C\uC77C",
  typeFolder: "\uD3F4\uB354",
  typeGlob: "\uAE00\uB86D \uD328\uD134",
  placeholderFile: "\uD3F4\uB354/\uB178\uD2B8.md",
  placeholderFolder: "\uD3F4\uB354/\uD558\uC704\uD3F4\uB354",
  placeholderGlob: "Daily/**/*.md",
  addRule: "\uC608\uC678 \uCD94\uAC00",
  addActiveFile: "\uD604\uC7AC \uB178\uD2B8 \uCD94\uAC00",
  deleteRule: "\uC0AD\uC81C",
  noActiveFile: "\uC5F4\uB824 \uC788\uB294 \uB178\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
  ruleAdded: "\uC608\uC678\uB97C \uCD94\uAC00\uD588\uC2B5\uB2C8\uB2E4",
  cmdAddActive: "\uD604\uC7AC \uB178\uD2B8\uB97C \uC608\uC678\uC5D0 \uCD94\uAC00",
  supportName: "\uAC1C\uBC1C \uC751\uC6D0\uD558\uAE30",
  supportDesc: "\uC774 \uD50C\uB7EC\uADF8\uC778\uC774 \uB3C4\uC6C0\uC774 \uB418\uC5C8\uB2E4\uBA74 \uCEE4\uD53C \uD55C \uC794 \uC0AC \uC8FC\uC138\uC694."
};
var es = {
  pluginDesc: "Abre las notas existentes en vista de lectura y las notas nuevas en vista de edici\xF3n. Elige el modo de cada una y a\xF1ade excepciones para archivos, carpetas o patrones concretos.",
  language: "Idioma",
  languageDesc: "Idioma de los ajustes y comandos de este complemento. Los nombres de los comandos se actualizan al reiniciar Obsidian.",
  existingMode: "Modo para notas existentes",
  existingModeDesc: "Se usa al abrir una nota creada anteriormente.",
  newMode: "Modo para notas nuevas",
  newModeDesc: "Se usa al abrir una nota justo despu\xE9s de crearla.",
  modeNone: "No cambiar (predeterminado de Obsidian)",
  modeReading: "Vista de lectura",
  modeLive: "Vista de edici\xF3n (Vista previa en vivo)",
  modeSource: "Vista de edici\xF3n (Modo fuente)",
  newFileWindow: "Ventana de nota nueva (segundos)",
  newFileWindowDesc: "Una nota abierta dentro de este n\xFAmero de segundos tras crearse cuenta como nueva. Las notas que llegan por sincronizaci\xF3n y se abren m\xE1s tarde se tratan como existentes.",
  treatEmptyAsNew: "Tratar las notas vac\xEDas como nuevas",
  treatEmptyAsNewDesc: "Abre las notas de 0 bytes con el modo de notas nuevas.",
  exceptions: "Excepciones",
  exceptionsDesc: "Las reglas se eval\xFAan de arriba abajo y se usa la primera que coincida. Tienen prioridad sobre los dos ajustes anteriores. Glob: * = cualquier texto dentro de una carpeta, ** = tambi\xE9n entre carpetas.",
  typeFile: "Archivo",
  typeFolder: "Carpeta",
  typeGlob: "Patr\xF3n glob",
  placeholderFile: "Carpeta/Nota.md",
  placeholderFolder: "Carpeta/Subcarpeta",
  placeholderGlob: "Daily/**/*.md",
  addRule: "A\xF1adir excepci\xF3n",
  addActiveFile: "A\xF1adir la nota actual",
  deleteRule: "Eliminar",
  noActiveFile: "No hay ninguna nota abierta.",
  ruleAdded: "Excepci\xF3n a\xF1adida",
  cmdAddActive: "A\xF1adir la nota actual a las excepciones",
  supportName: "Apoya el desarrollo",
  supportDesc: "Si este plugin te resulta \xFAtil, puedes invitarme a un caf\xE9."
};
var fr = {
  pluginDesc: "Ouvre les notes existantes en vue de lecture et les nouvelles notes en vue d'\xE9dition. Choisissez le mode de chacune et ajoutez des exceptions pour des fichiers, dossiers ou motifs pr\xE9cis.",
  language: "Langue",
  languageDesc: "Langue des r\xE9glages et des commandes de ce plugin. Les noms des commandes sont mis \xE0 jour apr\xE8s un red\xE9marrage d'Obsidian.",
  existingMode: "Mode pour les notes existantes",
  existingModeDesc: "Utilis\xE9 \xE0 l'ouverture d'une note cr\xE9\xE9e pr\xE9c\xE9demment.",
  newMode: "Mode pour les nouvelles notes",
  newModeDesc: "Utilis\xE9 \xE0 l'ouverture d'une note juste apr\xE8s sa cr\xE9ation.",
  modeNone: "Ne pas modifier (comportement par d\xE9faut d'Obsidian)",
  modeReading: "Vue de lecture",
  modeLive: "Vue d'\xE9dition (Aper\xE7u en direct)",
  modeSource: "Vue d'\xE9dition (Mode source)",
  newFileWindow: "Fen\xEAtre de nouvelle note (secondes)",
  newFileWindowDesc: "Une note ouverte dans ce d\xE9lai apr\xE8s sa cr\xE9ation est consid\xE9r\xE9e comme nouvelle. Les notes arriv\xE9es par synchronisation et ouvertes plus tard sont consid\xE9r\xE9es comme existantes.",
  treatEmptyAsNew: "Consid\xE9rer les notes vides comme nouvelles",
  treatEmptyAsNewDesc: "Ouvre les notes de 0 octet avec le mode des nouvelles notes.",
  exceptions: "Exceptions",
  exceptionsDesc: "Les r\xE8gles sont \xE9valu\xE9es de haut en bas et la premi\xE8re qui correspond est utilis\xE9e. Elles priment sur les deux r\xE9glages ci-dessus. Glob : * = tout texte dans un dossier, ** = y compris entre dossiers.",
  typeFile: "Fichier",
  typeFolder: "Dossier",
  typeGlob: "Motif glob",
  placeholderFile: "Dossier/Note.md",
  placeholderFolder: "Dossier/Sous-dossier",
  placeholderGlob: "Daily/**/*.md",
  addRule: "Ajouter une exception",
  addActiveFile: "Ajouter la note actuelle",
  deleteRule: "Supprimer",
  noActiveFile: "Aucune note n'est ouverte.",
  ruleAdded: "Exception ajout\xE9e",
  cmdAddActive: "Ajouter la note actuelle aux exceptions",
  supportName: "Soutenir le d\xE9veloppement",
  supportDesc: "Si ce plugin vous est utile, vous pouvez m'offrir un caf\xE9."
};
var de = {
  pluginDesc: "\xD6ffnet vorhandene Notizen in der Leseansicht und neue Notizen in der Bearbeitungsansicht. W\xE4hle den Modus f\xFCr jede Art und lege Ausnahmen f\xFCr bestimmte Dateien, Ordner oder Muster fest.",
  language: "Sprache",
  languageDesc: "Sprache der Einstellungen und Befehle dieses Plugins. Befehlsnamen werden nach einem Neustart von Obsidian aktualisiert.",
  existingMode: "Modus f\xFCr vorhandene Notizen",
  existingModeDesc: "Wird beim \xD6ffnen einer fr\xFCher erstellten Notiz verwendet.",
  newMode: "Modus f\xFCr neue Notizen",
  newModeDesc: "Wird beim \xD6ffnen einer Notiz direkt nach dem Erstellen verwendet.",
  modeNone: "Nicht \xE4ndern (Obsidian-Standard)",
  modeReading: "Leseansicht",
  modeLive: "Bearbeitungsansicht (Live-Vorschau)",
  modeSource: "Bearbeitungsansicht (Quellmodus)",
  newFileWindow: "Zeitfenster f\xFCr neue Notizen (Sekunden)",
  newFileWindowDesc: "Eine Notiz, die innerhalb dieser Zeit nach dem Erstellen ge\xF6ffnet wird, gilt als neu. Per Sync eingetroffene und sp\xE4ter ge\xF6ffnete Notizen gelten als vorhanden.",
  treatEmptyAsNew: "Leere Notizen als neu behandeln",
  treatEmptyAsNewDesc: "\xD6ffnet Notizen mit 0 Byte im Modus f\xFCr neue Notizen.",
  exceptions: "Ausnahmen",
  exceptionsDesc: "Regeln werden von oben nach unten gepr\xFCft; die erste passende gilt. Sie haben Vorrang vor den beiden Einstellungen oben. Glob: * = beliebiger Text innerhalb eines Ordners, ** = auch \xFCber Ordner hinweg.",
  typeFile: "Datei",
  typeFolder: "Ordner",
  typeGlob: "Glob-Muster",
  placeholderFile: "Ordner/Notiz.md",
  placeholderFolder: "Ordner/Unterordner",
  placeholderGlob: "Daily/**/*.md",
  addRule: "Ausnahme hinzuf\xFCgen",
  addActiveFile: "Aktuelle Notiz hinzuf\xFCgen",
  deleteRule: "L\xF6schen",
  noActiveFile: "Es ist keine Notiz ge\xF6ffnet.",
  ruleAdded: "Ausnahme hinzugef\xFCgt",
  cmdAddActive: "Aktuelle Notiz zu den Ausnahmen hinzuf\xFCgen",
  supportName: "Entwicklung unterst\xFCtzen",
  supportDesc: "Wenn dir dieses Plugin hilft, kannst du mir einen Kaffee spendieren."
};
var DICTS = {
  en,
  ja,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  ko,
  es,
  fr,
  de
};
function tr(lang, key) {
  return (DICTS[lang] ?? en)[key] ?? en[key];
}
function detectLanguage(...candidates) {
  for (const c of candidates) {
    if (!c) continue;
    const l = c.toLowerCase().replace(/_/g, "-");
    if (l.startsWith("zh")) {
      return /^zh-(tw|hk|mo|hant)/.test(l) ? "zh-TW" : "zh-CN";
    }
    const base = l.split("-")[0];
    return isLangCode(base) ? base : "en";
  }
  return "en";
}

// src/match.ts
function normalizePath(p) {
  return p.trim().replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+$/, "");
}
var stripMd = (p) => p.replace(/\.md$/i, "");
function globToRegExp(glob) {
  const g = normalizePath(glob);
  let re = "";
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === "*") {
      if (g[i + 1] === "*") {
        if (g[i + 2] === "/") {
          re += "(?:.*/)?";
          i += 2;
        } else {
          re += ".*";
          i += 1;
        }
      } else {
        re += "[^/]*";
      }
    } else if (c === "?") {
      re += "[^/]";
    } else {
      re += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
    }
  }
  return new RegExp("^" + re + "$", "i");
}
function ruleMatches(rule, path) {
  const pattern = normalizePath(rule.pattern);
  if (pattern === "") return false;
  const p = normalizePath(path);
  switch (rule.type) {
    case "file":
      return stripMd(p).toLowerCase() === stripMd(pattern).toLowerCase();
    case "folder":
      return p.toLowerCase().startsWith(pattern.toLowerCase() + "/");
    case "glob":
      try {
        return globToRegExp(pattern).test(p);
      } catch {
        return false;
      }
  }
}
function resolveMode(path, isNew, s) {
  for (const rule of s.exceptions) {
    if (ruleMatches(rule, path)) return { mode: rule.mode, reason: "exception" };
  }
  return isNew ? { mode: s.newMode, reason: "new" } : { mode: s.existingMode, reason: "existing" };
}
function modeToState(mode) {
  switch (mode) {
    case "reading":
      return { mode: "preview" };
    case "live":
      return { mode: "source", source: false };
    case "source":
      return { mode: "source", source: true };
  }
}
function stateAlreadyMatches(current, mode) {
  const want = modeToState(mode);
  if (!current || current.mode !== want.mode) return false;
  if (want.source === void 0) return true;
  return Boolean(current.source) === want.source;
}

// src/settings.ts
var MODE_CHOICES = ["none", "reading", "live", "source"];
var RULE_TYPES = ["file", "folder", "glob"];
var DEFAULT_SETTINGS = {
  language: "en",
  existingMode: "reading",
  newMode: "live",
  exceptions: [],
  newFileWindowSec: 10,
  treatEmptyAsNew: true
};
var isMode = (v) => typeof v === "string" && MODE_CHOICES.includes(v);
var isRuleType = (v) => typeof v === "string" && RULE_TYPES.includes(v);
function sanitizeSettings(raw) {
  const d = DEFAULT_SETTINGS;
  const r = raw && typeof raw === "object" ? raw : {};
  const win = Number(r.newFileWindowSec);
  const exceptions = [];
  if (Array.isArray(r.exceptions)) {
    for (const e of r.exceptions) {
      if (e && isRuleType(e.type) && typeof e.pattern === "string" && isMode(e.mode)) {
        exceptions.push({ type: e.type, pattern: e.pattern, mode: e.mode });
      }
    }
  }
  return {
    language: isLangCode(r.language) ? r.language : d.language,
    existingMode: isMode(r.existingMode) ? r.existingMode : d.existingMode,
    newMode: isMode(r.newMode) ? r.newMode : d.newMode,
    exceptions,
    newFileWindowSec: Number.isFinite(win) && win >= 1 && win <= 600 ? Math.floor(win) : d.newFileWindowSec,
    treatEmptyAsNew: typeof r.treatEmptyAsNew === "boolean" ? r.treatEmptyAsNew : d.treatEmptyAsNew
  };
}

// tests/logic.test.ts
var passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("ok   " + name);
  } catch (e) {
    console.error("FAIL " + name);
    throw e;
  }
}
test("detectLanguage: supported languages", () => {
  import_strict.default.equal(detectLanguage("ja"), "ja");
  import_strict.default.equal(detectLanguage("ko"), "ko");
  import_strict.default.equal(detectLanguage("en-US"), "en");
  import_strict.default.equal(detectLanguage("de_DE"), "de");
  import_strict.default.equal(detectLanguage("fr"), "fr");
  import_strict.default.equal(detectLanguage("es-MX"), "es");
});
test("detectLanguage: Chinese variants", () => {
  import_strict.default.equal(detectLanguage("zh"), "zh-CN");
  import_strict.default.equal(detectLanguage("zh-CN"), "zh-CN");
  import_strict.default.equal(detectLanguage("zh-TW"), "zh-TW");
  import_strict.default.equal(detectLanguage("zh-HK"), "zh-TW");
  import_strict.default.equal(detectLanguage("zh-Hant"), "zh-TW");
});
test("detectLanguage: first non-empty candidate wins, unsupported -> en", () => {
  import_strict.default.equal(detectLanguage(null, void 0, "", "ja"), "ja");
  import_strict.default.equal(detectLanguage("ru", "ja"), "en");
  import_strict.default.equal(detectLanguage(), "en");
});
test("every language has every message", () => {
  const keys = Object.keys(
    // en keys are the source of truth
    Object.fromEntries(
      ["language", "existingMode", "newMode", "exceptions", "cmdAddActive", "modeLive", "ruleAdded"].map((k) => [k, 1])
    )
  );
  for (const code of Object.keys(LANGUAGES)) {
    for (const k of keys) import_strict.default.ok(tr(code, k).length > 0, `${code}.${k}`);
  }
  import_strict.default.notEqual(tr("ja", "existingMode"), tr("en", "existingMode"));
});
test("file rule: exact path, .md optional, case-insensitive", () => {
  const r = { type: "file", pattern: "Projects/Plan.md", mode: "live" };
  import_strict.default.ok(ruleMatches(r, "Projects/Plan.md"));
  import_strict.default.ok(ruleMatches({ ...r, pattern: "projects/plan" }, "Projects/Plan.md"));
  import_strict.default.ok(!ruleMatches(r, "Projects/Plan2.md"));
  import_strict.default.ok(!ruleMatches(r, "Other/Projects/Plan.md"));
});
test("folder rule: includes subfolders, not siblings with same prefix", () => {
  const r = { type: "folder", pattern: "Daily", mode: "live" };
  import_strict.default.ok(ruleMatches(r, "Daily/2026-10-24.md"));
  import_strict.default.ok(ruleMatches(r, "Daily/2026/10/24.md"));
  import_strict.default.ok(!ruleMatches(r, "Daily-archive/x.md"));
  import_strict.default.ok(!ruleMatches(r, "Daily.md"));
  import_strict.default.ok(ruleMatches({ ...r, pattern: "/Daily/" }, "Daily/a.md"));
});
test("glob rule", () => {
  import_strict.default.ok(globToRegExp("Daily/*.md").test("Daily/a.md"));
  import_strict.default.ok(!globToRegExp("Daily/*.md").test("Daily/2026/a.md"));
  import_strict.default.ok(globToRegExp("Daily/**/*.md").test("Daily/2026/a.md"));
  import_strict.default.ok(globToRegExp("Daily/**/*.md").test("Daily/a.md"));
  import_strict.default.ok(globToRegExp("**/*.template.md").test("a/b/x.template.md"));
  import_strict.default.ok(globToRegExp("**/*.template.md").test("x.template.md"));
  import_strict.default.ok(globToRegExp("note?.md").test("note1.md"));
  import_strict.default.ok(!globToRegExp("note?.md").test("note12.md"));
  import_strict.default.ok(globToRegExp("a+b (1).md").test("a+b (1).md"));
});
test("empty patterns never match", () => {
  import_strict.default.ok(!ruleMatches({ type: "folder", pattern: "", mode: "live" }, "a.md"));
  import_strict.default.ok(!ruleMatches({ type: "glob", pattern: "  ", mode: "live" }, "a.md"));
});
test("defaults: existing -> reading, new -> live", () => {
  import_strict.default.deepEqual(resolveMode("a.md", false, DEFAULT_SETTINGS), { mode: "reading", reason: "existing" });
  import_strict.default.deepEqual(resolveMode("a.md", true, DEFAULT_SETTINGS), { mode: "live", reason: "new" });
});
test("exceptions beat defaults, first match wins", () => {
  const s = {
    existingMode: "reading",
    newMode: "live",
    exceptions: [
      { type: "folder", pattern: "Templates", mode: "source" },
      { type: "glob", pattern: "**/*.md", mode: "none" }
    ]
  };
  import_strict.default.deepEqual(resolveMode("Templates/t.md", false, s), { mode: "source", reason: "exception" });
  import_strict.default.deepEqual(resolveMode("Other/o.md", true, s), { mode: "none", reason: "exception" });
});
test("modes are configurable for both existing and new", () => {
  const s = { existingMode: "source", newMode: "reading", exceptions: [] };
  import_strict.default.equal(resolveMode("a.md", false, s).mode, "source");
  import_strict.default.equal(resolveMode("a.md", true, s).mode, "reading");
});
test("modeToState", () => {
  import_strict.default.deepEqual(modeToState("reading"), { mode: "preview" });
  import_strict.default.deepEqual(modeToState("live"), { mode: "source", source: false });
  import_strict.default.deepEqual(modeToState("source"), { mode: "source", source: true });
});
test("stateAlreadyMatches", () => {
  import_strict.default.ok(stateAlreadyMatches({ mode: "preview" }, "reading"));
  import_strict.default.ok(stateAlreadyMatches({ mode: "preview", source: true }, "reading"));
  import_strict.default.ok(stateAlreadyMatches({ mode: "preview", source: false }, "reading"));
  import_strict.default.ok(stateAlreadyMatches({ mode: "source", source: false }, "live"));
  import_strict.default.ok(stateAlreadyMatches({ mode: "source" }, "live"));
  import_strict.default.ok(!stateAlreadyMatches({ mode: "source", source: true }, "live"));
  import_strict.default.ok(!stateAlreadyMatches({ mode: "source", source: false }, "source"));
  import_strict.default.ok(!stateAlreadyMatches(void 0, "reading"));
});
test("sanitizeSettings: defaults and bad data", () => {
  import_strict.default.deepEqual(sanitizeSettings(null), DEFAULT_SETTINGS);
  const s = sanitizeSettings({
    language: "xx",
    existingMode: "bogus",
    newMode: "source",
    newFileWindowSec: 99999,
    exceptions: [{ type: "file", pattern: "a.md", mode: "live" }, { type: "nope" }, null, "x"],
    treatEmptyAsNew: "yes"
  });
  import_strict.default.equal(s.language, DEFAULT_SETTINGS.language);
  import_strict.default.equal(s.existingMode, DEFAULT_SETTINGS.existingMode);
  import_strict.default.equal(s.newMode, "source");
  import_strict.default.equal(s.newFileWindowSec, DEFAULT_SETTINGS.newFileWindowSec);
  import_strict.default.equal(s.treatEmptyAsNew, true);
  import_strict.default.deepEqual(s.exceptions, [{ type: "file", pattern: "a.md", mode: "live" }]);
});
test("sanitizeSettings keeps valid values", () => {
  const s = sanitizeSettings({ language: "ja", existingMode: "live", newMode: "none", newFileWindowSec: 30, treatEmptyAsNew: false });
  import_strict.default.deepEqual(s, { ...DEFAULT_SETTINGS, language: "ja", existingMode: "live", newMode: "none", newFileWindowSec: 30, treatEmptyAsNew: false });
});
console.log(`
${passed} tests passed`);
