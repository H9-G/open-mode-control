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

// tests/plugin.test.ts
var import_strict = __toESM(require("node:assert/strict"));

// tests/obsidian-mock.ts
var FakeFile = class {
  constructor(path, size) {
    this.path = path;
    this.extension = "md";
    this.stat = { size };
  }
};
var TFile = class extends FakeFile {
};
var makeFile = (path, size) => new TFile(path, size);
var MarkdownView = class {
  constructor(leaf, file) {
    this.leaf = leaf;
    this.file = file;
  }
  getState() {
    return { ...this.leaf.state };
  }
  async setState(state, _result) {
    this.leaf.state = { ...state };
    this.leaf.workspace.emit("layout-change");
  }
};
var OtherView = class {
  constructor(leaf) {
    this.leaf = leaf;
  }
};
var FakeLeaf = class {
  constructor(workspace, root, state = {}) {
    this.workspace = workspace;
    this.root = root;
    this.type = "markdown";
    this.view = null;
    this.isDeferred = false;
    this.state = { mode: "source", source: false, ...state };
  }
  getRoot() {
    return this.root;
  }
  getViewState() {
    return { type: this.type, state: { ...this.state } };
  }
  async setViewState(vs) {
    this.type = vs.type;
    this.state = { ...vs.state };
    this.workspace.emit("layout-change");
  }
};
var mockLanguage = "ja";
var setMockLanguage = (l) => {
  mockLanguage = l;
};
var getLanguage = () => mockLanguage;
var Notice = class {
  constructor(_m) {
  }
};
var Plugin = class {
  constructor(app, manifest) {
    this.app = app;
    this.manifest = manifest;
    this.__data = null;
    this.__saved = null;
  }
  async loadData() {
    return this.__data;
  }
  async saveData(d) {
    this.__saved = JSON.parse(JSON.stringify(d));
  }
  addSettingTab() {
  }
  addCommand() {
  }
  registerEvent(_e) {
  }
};
var PluginSettingTab = class {
  constructor(app, plugin) {
    this.app = app;
    this.plugin = plugin;
    this.containerEl = {};
    this.updates = 0;
  }
  update() {
    this.updates++;
  }
};
var FakeVault = class {
  constructor(ws) {
    this.ws = ws;
    this.handlers = /* @__PURE__ */ new Map();
  }
  getAbstractFileByPath(path) {
    return this.ws.files.get(path) ?? null;
  }
  on(name, cb) {
    (this.handlers.get(name) ?? this.handlers.set(name, []).get(name)).push(cb);
    return {};
  }
  emit(name, ...a) {
    (this.handlers.get(name) ?? []).forEach((h) => h(...a));
  }
  create(f) {
    this.emit("create", f);
  }
  rename(f, old) {
    this.emit("rename", f, old);
  }
  /** Pretend time has passed by shifting Date.now. */
  advanceClock(ms) {
    const real = Date.now;
    Date.now = () => real() + ms;
  }
};
var FakeWorkspace = class {
  constructor() {
    this.handlers = /* @__PURE__ */ new Map();
    this.leaves = [];
    this.files = /* @__PURE__ */ new Map();
    this.active = null;
    this.rootSplit = {};
    this.leftSplit = {};
    this.rightSplit = {};
    /** When > 0, Obsidian "restores" the previous mode this many ms after a file is opened in a tab. */
    this.revertMs = 0;
  }
  on(name, cb) {
    (this.handlers.get(name) ?? this.handlers.set(name, []).get(name)).push(cb);
    return {};
  }
  emit(name, ...a) {
    (this.handlers.get(name) ?? []).forEach((h) => h(...a));
  }
  onLayoutReady(cb) {
    cb();
  }
  iterateAllLeaves(cb) {
    [...this.leaves].forEach(cb);
  }
  getActiveViewOfType(cls) {
    const v = this.active?.view;
    return v && v instanceof cls ? v : null;
  }
  getMostRecentLeaf() {
    return this.active;
  }
  getActiveFile() {
    const v = this.active?.view;
    return v instanceof MarkdownView ? v.file : null;
  }
  /** A tab restored from the saved layout, already loaded. */
  addLeaf(path, state = {}) {
    const f = new TFile(path, 100);
    this.files.set(path, f);
    const leaf = new FakeLeaf(this, this.rootSplit, { ...state, file: path });
    leaf.view = new MarkdownView(leaf, f);
    this.leaves.push(leaf);
    this.active = leaf;
    return leaf;
  }
  /** A tab restored from the saved layout whose view is not loaded yet (Obsidian 1.7.2+). */
  addDeferredLeaf(path, state = {}) {
    const leaf = new FakeLeaf(this, this.rootSplit, { ...state, file: path });
    leaf.isDeferred = true;
    this.files.set(path, new TFile(path, 100));
    this.leaves.push(leaf);
    return leaf;
  }
  loadDeferred(leaf) {
    leaf.isDeferred = false;
    leaf.view = new MarkdownView(leaf, this.files.get(leaf.state.file));
    this.emit("layout-change");
  }
  /** Left sidebar view such as the file explorer. */
  addExplorer() {
    const leaf = new FakeLeaf(this, this.leftSplit);
    leaf.type = "file-explorer";
    leaf.view = new OtherView(leaf);
    this.leaves.push(leaf);
    return leaf;
  }
  /**
   * Rename a file like Obsidian does: the same TFile object gets the new path,
   * tabs showing it follow along, and the vault fires "rename".
   */
  renameFile(app, file, newPath) {
    const old = file.path;
    file.path = newPath;
    this.files.delete(old);
    this.files.set(newPath, file);
    for (const l of this.leaves) if (l.state.file === old) l.state = { ...l.state, file: newPath };
    app.vault.rename(file, old);
  }
  /** Open a file in a brand-new tab, like Ctrl+click. */
  openFile(file, initialState = {}) {
    this.files.set(file.path, file);
    const leaf = new FakeLeaf(this, this.rootSplit, { ...initialState, file: file.path });
    leaf.view = new MarkdownView(leaf, file);
    this.leaves.push(leaf);
    this.active = leaf;
    this.emit("file-open", file);
    this.emit("active-leaf-change", leaf);
    this.emit("layout-change");
    return leaf;
  }
  /**
   * Navigate an existing tab to another file. Like Obsidian, the tab keeps its current mode.
   * `focusStays` keeps the previously active leaf (e.g. the file explorer) active.
   */
  navigate(leaf, file, opts = {}) {
    const prev = { mode: leaf.state.mode, source: leaf.state.source };
    this.files.set(file.path, file);
    leaf.type = "markdown";
    leaf.state = { ...leaf.state, file: file.path };
    if (leaf.view instanceof MarkdownView) leaf.view.file = file;
    else leaf.view = new MarkdownView(leaf, file);
    if (!opts.focusStays) this.active = leaf;
    this.emit("file-open", file);
    this.emit("layout-change");
    if (this.revertMs > 0) {
      setTimeout(() => {
        if (leaf.view instanceof MarkdownView && leaf.view.file === file) {
          leaf.state = { ...leaf.state, ...prev };
          this.emit("layout-change");
        }
      }, this.revertMs);
    }
  }
  showNonMarkdown(leaf) {
    leaf.type = "image";
    leaf.view = new OtherView(leaf);
    this.active = leaf;
    this.emit("file-open", null);
    this.emit("layout-change");
  }
  activate(leaf) {
    this.active = leaf;
    this.emit("active-leaf-change", leaf);
  }
};
var FakeApp = class {
  constructor() {
    this.workspace = new FakeWorkspace();
    this.vault = new FakeVault(this.workspace);
  }
};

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

// src/settingsTab.ts
var SUPPORT_URL = "https://buymeacoffee.com/imh9";
var MODE_LABEL = {
  none: "modeNone",
  reading: "modeReading",
  live: "modeLive",
  source: "modeSource"
};
var TYPE_LABEL = {
  file: "typeFile",
  folder: "typeFolder",
  glob: "typeGlob"
};
var PLACEHOLDER = {
  file: "placeholderFile",
  folder: "placeholderFolder",
  glob: "placeholderGlob"
};
var OpenModeSettingTab = class extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  getControlValue(key) {
    return this.plugin.settings[key];
  }
  async setControlValue(key, value) {
    if (key === "newFileWindowSec") {
      const n = Math.floor(Number(value));
      if (!Number.isFinite(n) || n < 1 || n > 600) return;
      value = n;
    }
    this.plugin.settings[key] = value;
    await this.plugin.saveSettings();
    if (key === "language") this.update();
  }
  getSettingDefinitions() {
    const s = this.plugin.settings;
    const t = (k) => this.plugin.t(k);
    const modeOptions = Object.fromEntries(MODE_CHOICES.map((m) => [m, t(MODE_LABEL[m])]));
    const typeOptions = Object.fromEntries(RULE_TYPES.map((r) => [r, t(TYPE_LABEL[r])]));
    return [
      {
        name: t("supportName"),
        desc: t("supportDesc"),
        render: (setting) => {
          setting.addButton((b) => b.setButtonText("\u2615 Buy me a coffee").setCta().onClick(() => window.open(SUPPORT_URL)));
        }
      },
      {
        name: t("language"),
        desc: t("languageDesc"),
        control: { type: "dropdown", key: "language", options: { ...LANGUAGES } }
      },
      {
        name: t("existingMode"),
        desc: t("existingModeDesc"),
        control: { type: "dropdown", key: "existingMode", options: modeOptions }
      },
      {
        name: t("newMode"),
        desc: t("newModeDesc"),
        control: { type: "dropdown", key: "newMode", options: modeOptions }
      },
      {
        name: t("newFileWindow"),
        desc: t("newFileWindowDesc"),
        control: { type: "number", key: "newFileWindowSec", min: 1, max: 600, step: 1 }
      },
      {
        name: t("treatEmptyAsNew"),
        desc: t("treatEmptyAsNewDesc"),
        control: { type: "toggle", key: "treatEmptyAsNew" }
      },
      {
        type: "list",
        heading: t("exceptions"),
        emptyState: t("exceptionsDesc"),
        addItem: {
          name: t("addRule"),
          action: () => {
            s.exceptions.push({ type: "folder", pattern: "", mode: this.plugin.oppositeOfExisting() });
            void this.plugin.saveSettings().then(() => this.update());
          }
        },
        onDelete: (index) => {
          s.exceptions.splice(index, 1);
          void this.plugin.saveSettings().then(() => this.update());
        },
        onReorder: (oldIndex, newIndex) => {
          const [moved] = s.exceptions.splice(oldIndex, 1);
          if (moved) s.exceptions.splice(newIndex, 0, moved);
          void this.plugin.saveSettings().then(() => this.update());
        },
        items: s.exceptions.map((rule) => ({
          name: "",
          searchable: false,
          render: (setting) => {
            setting.addDropdown((d) => {
              d.addOptions(typeOptions);
              d.setValue(rule.type).onChange(async (v) => {
                rule.type = v;
                await this.plugin.saveSettings();
                this.update();
              });
            });
            setting.addText(
              (txt) => txt.setPlaceholder(t(PLACEHOLDER[rule.type])).setValue(rule.pattern).onChange(async (v) => {
                rule.pattern = v;
                await this.plugin.saveSettings();
              })
            );
            setting.addDropdown((d) => {
              d.addOptions(modeOptions);
              d.setValue(rule.mode).onChange(async (v) => {
                rule.mode = v;
                await this.plugin.saveSettings();
              });
            });
          }
        }))
      },
      {
        name: t("addActiveFile"),
        desc: t("exceptionsDesc"),
        action: () => {
          void this.plugin.addActiveFileException().then((added) => {
            if (added) this.update();
          });
        }
      }
    ];
  }
};

// src/main.ts
var VERIFY_DELAYS_MS = [150, 600];
var OpenModeControlPlugin = class extends Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
    /** Notes created during this session: path -> creation time (ms). */
    this.fresh = /* @__PURE__ */ new Map();
    /**
     * The file each tab was last handled for. A tab is handled again only when its file changes.
     * The TFile object is kept (not its path): Obsidian keeps the same object when a note is renamed
     * or moved, so a renamed note is not mistaken for a newly opened one. A path is stored only for a
     * restored tab whose file could not be looked up.
     */
    this.handled = /* @__PURE__ */ new WeakMap();
    this.timers = /* @__PURE__ */ new Set();
  }
  t(key) {
    return tr(this.settings.language, key);
  }
  async onload() {
    await this.loadSettings();
    this.addSettingTab(new OpenModeSettingTab(this.app, this));
    this.addCommand({
      id: "add-active-file-exception",
      name: this.t("cmdAddActive"),
      callback: () => {
        void this.addActiveFileException();
      }
    });
    this.app.workspace.onLayoutReady(() => {
      this.snapshotLeaves();
      this.registerEvent(
        this.app.vault.on("create", (file) => {
          if (file instanceof TFile && file.extension === "md") {
            this.pruneFresh();
            this.fresh.set(file.path, Date.now());
          }
        })
      );
      this.registerEvent(
        this.app.vault.on("rename", (file, oldPath) => {
          const created = this.fresh.get(oldPath);
          if (created !== void 0) {
            this.fresh.delete(oldPath);
            this.fresh.set(file.path, created);
          }
        })
      );
      this.registerEvent(this.app.vault.on("delete", (file) => this.fresh.delete(file.path)));
      this.registerEvent(this.app.workspace.on("file-open", () => this.scan()));
      this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.scan()));
      this.registerEvent(this.app.workspace.on("layout-change", () => this.scan()));
    });
  }
  onunload() {
    for (const id of this.timers) window.clearTimeout(id);
    this.timers.clear();
  }
  async loadSettings() {
    const data = await this.loadData();
    this.settings = sanitizeSettings(data);
    if (!data || !data.language) {
      this.settings.language = detectLanguage(getLanguage());
      await this.saveSettings();
    }
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  /** Default mode for a new exception: the opposite of the existing-note mode. */
  oppositeOfExisting() {
    return this.settings.existingMode === "reading" ? "live" : "reading";
  }
  async addActiveFileException() {
    const file = this.app.workspace.getActiveFile();
    if (!file) {
      new Notice(this.t("noActiveFile"));
      return false;
    }
    this.settings.exceptions.push({ type: "file", pattern: file.path, mode: this.oppositeOfExisting() });
    await this.saveSettings();
    new Notice(`${this.t("ruleAdded")}: ${file.path}`);
    return true;
  }
  pruneFresh() {
    const limit = Math.max(this.settings.newFileWindowSec, 1) * 1e3;
    const now = Date.now();
    for (const [path, created] of this.fresh) {
      if (now - created > limit) this.fresh.delete(path);
    }
  }
  isSidebar(leaf) {
    const root = leaf.getRoot();
    return root === this.app.workspace.leftSplit || root === this.app.workspace.rightSplit;
  }
  /** Remember what is already open so those tabs are left alone. */
  snapshotLeaves() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const vs = leaf.getViewState();
      const file = vs.state?.file;
      if (vs.type !== "markdown" || !file) return;
      const found = this.app.vault.getAbstractFileByPath(file);
      this.handled.set(leaf, found instanceof TFile ? found : file);
    });
  }
  /** Find tabs that now show a different note than the one last handled, and apply the mode to them. */
  scan() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (this.isSidebar(leaf)) return;
      if (leaf.isDeferred) return;
      const view = leaf.view;
      if (!(view instanceof MarkdownView) || !view.file) {
        this.handled.delete(leaf);
        return;
      }
      const file = view.file;
      const last = this.handled.get(leaf);
      if (last === file || last === file.path) return;
      this.handled.set(leaf, file);
      this.applyTo(leaf, file);
    });
  }
  /** True (and consumed) if this note was created just now. */
  consumeNew(file) {
    const created = this.fresh.get(file.path);
    if (created !== void 0) {
      this.fresh.delete(file.path);
      if (Date.now() - created <= this.settings.newFileWindowSec * 1e3) return true;
    }
    return this.settings.treatEmptyAsNew && file.stat.size === 0;
  }
  applyTo(leaf, file) {
    const isNew = this.consumeNew(file);
    const { mode } = resolveMode(file.path, isNew, this.settings);
    if (mode === "none") return;
    void this.enforce(leaf, file, mode, 0);
  }
  /**
   * Put the tab into the wanted mode, then check again after a short delay (see VERIFY_DELAYS_MS).
   * Attempt 0 and 1 use the view's own setState; the last attempt falls back to a full setViewState.
   */
  async enforce(leaf, file, mode, attempt) {
    const view = leaf.view;
    if (!(view instanceof MarkdownView) || view.file !== file) return;
    const current = view.getState();
    if (!stateAlreadyMatches(current, mode)) {
      const next = { ...current, ...modeToState(mode) };
      try {
        if (attempt < VERIFY_DELAYS_MS.length) {
          await view.setState(next, { history: false });
        } else {
          await leaf.setViewState({ type: "markdown", state: next });
        }
      } catch (e) {
        console.error("[Open Mode Control] failed to switch mode", e);
      }
    }
    const delay = VERIFY_DELAYS_MS[attempt];
    if (delay === void 0) return;
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      void this.enforce(leaf, file, mode, attempt + 1);
    }, delay);
    this.timers.add(id);
  }
};

// tests/plugin.test.ts
globalThis.window = { setTimeout: globalThis.setTimeout.bind(globalThis), clearTimeout: globalThis.clearTimeout.bind(globalThis) };
var realNow = Date.now;
var tick = () => new Promise((r) => setTimeout(r, 0));
var wait = (ms) => new Promise((r) => setTimeout(r, ms));
var passed = 0;
var failed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log("ok   " + name);
  } catch (e) {
    failed++;
    console.error("FAIL " + name + "\n     " + String(e.message).split("\n").join("\n     "));
  } finally {
    Date.now = realNow;
  }
}
async function boot(opts = {}) {
  const app = new FakeApp();
  for (const r of opts.restored ?? []) app.workspace.addLeaf(r.path, r.state);
  const p = new OpenModeControlPlugin(app, { id: "open-mode-control" });
  p.__data = opts.data ?? null;
  await p.onload();
  return { app, p };
}
var EN = { language: "en" };
var modeOf = (l) => l.state.mode;
(async () => {
  await test("first run follows Obsidian language (ja) and saves it", async () => {
    const { p } = await boot();
    import_strict.default.equal(p.settings.language, "ja");
    import_strict.default.equal(p.__saved.language, "ja");
  });
  await test("first run: Traditional Chinese and unsupported languages", async () => {
    setMockLanguage("zh-TW");
    import_strict.default.equal((await boot()).p.settings.language, "zh-TW");
    setMockLanguage("ru");
    import_strict.default.equal((await boot()).p.settings.language, "en");
    setMockLanguage("ja");
  });
  await test("saved language is kept on later runs", async () => {
    const { p } = await boot({ data: { language: "de" } });
    import_strict.default.equal(p.settings.language, "de");
  });
  await test("tabs restored at startup are left alone", async () => {
    const { app } = await boot({ data: EN, restored: [{ path: "A.md", state: { mode: "source", source: false } }] });
    app.workspace.emit("active-leaf-change");
    app.workspace.emit("layout-change");
    await tick();
    import_strict.default.equal(modeOf(app.workspace.leaves[0]), "source");
  });
  await test("deferred (not yet loaded) restored tabs keep their mode when they load later", async () => {
    const app = new FakeApp();
    const d = app.workspace.addDeferredLeaf("D.md", { mode: "source", source: false });
    const p = new OpenModeControlPlugin(app, { id: "open-mode-control" });
    p.__data = EN;
    await p.onload();
    app.workspace.emit("layout-change");
    await tick();
    import_strict.default.equal(modeOf(d), "source", "must not be touched while deferred");
    app.workspace.loadDeferred(d);
    await wait(800);
    import_strict.default.equal(modeOf(d), "source", "must keep the saved mode after loading");
  });
  await test("restored tab renamed while still unloaded keeps its mode when it loads", async () => {
    const app = new FakeApp();
    const d = app.workspace.addDeferredLeaf("D.md", { mode: "source", source: false });
    const p = new OpenModeControlPlugin(app, { id: "open-mode-control" });
    p.__data = EN;
    await p.onload();
    app.workspace.renameFile(app, app.workspace.files.get("D.md"), "E.md");
    app.workspace.loadDeferred(d);
    await wait(800);
    import_strict.default.equal(modeOf(d), "source");
  });
  await test("existing note opened in a new tab -> reading view", async () => {
    const { app } = await boot({ data: EN });
    const b = app.workspace.openFile(makeFile("B.md", 120));
    await tick();
    import_strict.default.equal(modeOf(b), "preview");
  });
  await test("A is in editing mode, then B is opened in the same tab -> B opens in reading view", async () => {
    const { app } = await boot({ data: EN, restored: [{ path: "A.md", state: { mode: "source", source: false } }] });
    const tab = app.workspace.leaves[0];
    app.workspace.navigate(tab, makeFile("B.md", 120));
    await tick();
    import_strict.default.equal(modeOf(tab), "preview");
  });
  await test("file explorer is the active leaf while the file opens -> still reading view", async () => {
    const { app } = await boot({ data: EN, restored: [{ path: "A.md", state: { mode: "source", source: false } }] });
    const tab = app.workspace.leaves[0];
    const explorer = app.workspace.addExplorer();
    app.workspace.activate(explorer);
    app.workspace.navigate(tab, makeFile("B.md", 120), { focusStays: true });
    await tick();
    import_strict.default.equal(modeOf(tab), "preview");
  });
  await test("Obsidian restores the previous mode right after opening -> plugin re-applies reading view", async () => {
    const { app } = await boot({ data: EN, restored: [{ path: "A.md", state: { mode: "source", source: false } }] });
    const tab = app.workspace.leaves[0];
    app.workspace.revertMs = 30;
    app.workspace.navigate(tab, makeFile("B.md", 120));
    await wait(900);
    import_strict.default.equal(modeOf(tab), "preview");
  });
  await test("several files opened one after another in the same tab", async () => {
    const { app } = await boot({ data: EN, restored: [{ path: "A.md", state: { mode: "source", source: false } }] });
    const tab = app.workspace.leaves[0];
    for (const n of ["B.md", "C.md", "D.md"]) {
      app.workspace.navigate(tab, makeFile(n, 50));
      await tick();
      import_strict.default.equal(modeOf(tab), "preview", n);
      tab.state = { ...tab.state, mode: "source", source: false };
    }
    app.workspace.navigate(tab, makeFile("E.md", 50));
    await tick();
    import_strict.default.equal(modeOf(tab), "preview");
  });
  await test("tab switch / focus changes do not reset a manual toggle", async () => {
    const { app } = await boot({ data: EN, restored: [{ path: "A.md", state: { mode: "preview" } }] });
    const a = app.workspace.leaves[0];
    const b = app.workspace.openFile(makeFile("B.md", 120));
    await wait(800);
    import_strict.default.equal(modeOf(b), "preview");
    b.state = { ...b.state, mode: "source", source: false };
    const explorer = app.workspace.addExplorer();
    for (const l of [a, explorer, b, a, b]) {
      app.workspace.activate(l);
      app.workspace.emit("layout-change");
    }
    await wait(800);
    import_strict.default.equal(modeOf(b), "source", "manual toggle must survive");
  });
  await test("returning to a note after another file type in the same tab re-applies the mode", async () => {
    const { app } = await boot({ data: EN });
    const leaf = app.workspace.openFile(makeFile("A.md", 10));
    await tick();
    leaf.state = { ...leaf.state, mode: "source" };
    app.workspace.showNonMarkdown(leaf);
    await tick();
    app.workspace.navigate(leaf, makeFile("A.md", 10));
    await tick();
    import_strict.default.equal(modeOf(leaf), "preview");
  });
  await test("a note created just now opens in the new-note mode", async () => {
    const { app } = await boot({ data: { ...EN, newMode: "source", existingMode: "reading" } });
    const f = makeFile("Untitled.md", 5);
    app.vault.create(f);
    const leaf = app.workspace.openFile(f);
    await tick();
    import_strict.default.equal(modeOf(leaf), "source");
    import_strict.default.equal(leaf.state.source, true);
    const again = app.workspace.openFile(makeFile("Untitled.md", 50));
    await tick();
    import_strict.default.equal(modeOf(again), "preview");
  });
  await test("new note then another existing note in the same tab: new -> editing, existing -> reading", async () => {
    const { app } = await boot({ data: EN });
    const f = makeFile("New.md", 5);
    app.vault.create(f);
    const tab = app.workspace.openFile(f);
    await tick();
    import_strict.default.equal(modeOf(tab), "source");
    app.workspace.navigate(tab, makeFile("Old.md", 200));
    await tick();
    import_strict.default.equal(modeOf(tab), "preview");
  });
  await test("created note that is renamed before opening is still new", async () => {
    const { app } = await boot({ data: { ...EN, newMode: "source" } });
    const f = makeFile("Untitled.md", 10);
    app.vault.create(f);
    const old = f.path;
    f.path = "Renamed.md";
    app.vault.rename(f, old);
    const leaf = app.workspace.openFile(f);
    await tick();
    import_strict.default.equal(modeOf(leaf), "source");
  });
  await test("new note renamed after opening, then another tab opened -> stays in editing view", async () => {
    const { app } = await boot({ data: { ...EN, newMode: "source", existingMode: "reading" } });
    const f = makeFile("Untitled.md", 0);
    app.vault.create(f);
    const tab = app.workspace.openFile(f);
    await wait(800);
    import_strict.default.equal(modeOf(tab), "source");
    f.stat.size = 120;
    app.workspace.renameFile(app, f, "My note.md");
    await tick();
    app.workspace.openFile(makeFile("Other.md", 50));
    await wait(800);
    import_strict.default.equal(modeOf(tab), "source", "the renamed note must not be switched to reading view");
  });
  await test("renaming a note does not undo a manual mode change", async () => {
    const { app } = await boot({ data: EN });
    const f = makeFile("A.md", 100);
    const tab = app.workspace.openFile(f);
    await wait(800);
    import_strict.default.equal(modeOf(tab), "preview");
    tab.state = { ...tab.state, mode: "source", source: false };
    app.workspace.renameFile(app, f, "Folder/B.md");
    app.workspace.emit("layout-change");
    app.workspace.activate(tab);
    await wait(800);
    import_strict.default.equal(modeOf(tab), "source", "manual toggle must survive a rename");
  });
  await test("created note opened after the window counts as existing", async () => {
    const { app } = await boot({ data: { ...EN, newFileWindowSec: 1, treatEmptyAsNew: false } });
    const f = makeFile("Synced.md", 40);
    app.vault.create(f);
    app.vault.advanceClock(5e3);
    const leaf = app.workspace.openFile(f);
    await tick();
    import_strict.default.equal(modeOf(leaf), "preview");
  });
  await test("empty notes are treated as new when enabled", async () => {
    const { app } = await boot({ data: { ...EN, newMode: "source" } });
    const leaf = app.workspace.openFile(makeFile("Empty.md", 0));
    await tick();
    import_strict.default.equal(modeOf(leaf), "source");
  });
  await test("exceptions override both defaults; 'none' leaves Obsidian alone", async () => {
    const { app } = await boot({
      data: {
        ...EN,
        existingMode: "reading",
        exceptions: [
          { type: "folder", pattern: "Daily", mode: "live" },
          { type: "file", pattern: "Keep.md", mode: "none" }
        ]
      }
    });
    const d = app.workspace.openFile(makeFile("Daily/2026-10-24.md", 99));
    await tick();
    import_strict.default.equal(modeOf(d), "source");
    import_strict.default.equal(d.state.source, false);
    const k = app.workspace.openFile(makeFile("Keep.md", 99), { mode: "source", source: true });
    await tick();
    import_strict.default.equal(modeOf(k), "source");
    import_strict.default.equal(k.state.source, true);
  });
  await test("reading view keeps the tab's source/live flag untouched", async () => {
    const { app } = await boot({ data: EN, restored: [{ path: "A.md", state: { mode: "source", source: true } }] });
    const tab = app.workspace.leaves[0];
    app.workspace.navigate(tab, makeFile("B.md", 50));
    await tick();
    import_strict.default.equal(modeOf(tab), "preview");
    import_strict.default.equal(tab.state.source, true);
  });
  await test("settings tab: controls read and write the plugin settings and save", async () => {
    const { app, p } = await boot({ data: EN });
    const tab = new OpenModeSettingTab(app, p);
    const defs = tab.getSettingDefinitions();
    const keys = defs.filter((d) => d.control).map((d) => d.control.key);
    import_strict.default.deepEqual(keys, ["language", "existingMode", "newMode", "newFileWindowSec", "treatEmptyAsNew"]);
    import_strict.default.equal(tab.getControlValue("existingMode"), "reading");
    await tab.setControlValue("newMode", "source");
    import_strict.default.equal(p.settings.newMode, "source");
    import_strict.default.equal(p.__saved.newMode, "source");
    await tab.setControlValue("newFileWindowSec", 30);
    import_strict.default.equal(p.settings.newFileWindowSec, 30);
    await tab.setControlValue("newFileWindowSec", 0);
    await tab.setControlValue("newFileWindowSec", 9999);
    await tab.setControlValue("newFileWindowSec", Number.NaN);
    import_strict.default.equal(p.settings.newFileWindowSec, 30, "out-of-range values are ignored");
    const before = tab.updates;
    await tab.setControlValue("language", "fr");
    import_strict.default.equal(p.settings.language, "fr");
    import_strict.default.equal(tab.updates, before + 1, "language change redraws the page");
  });
  await test("settings tab: exception list add, delete, reorder", async () => {
    const { app, p } = await boot({ data: { ...EN, exceptions: [{ type: "file", pattern: "A.md", mode: "source" }, { type: "folder", pattern: "B", mode: "live" }] } });
    const tab = new OpenModeSettingTab(app, p);
    const list = () => tab.getSettingDefinitions().find((d) => d.type === "list");
    import_strict.default.equal(list().items.length, 2);
    list().addItem.action();
    await tick();
    import_strict.default.equal(p.settings.exceptions.length, 3);
    import_strict.default.equal(list().items.length, 3, "the list is built from the current rules");
    list().onReorder(2, 0);
    await tick();
    import_strict.default.equal(p.settings.exceptions[0].pattern, "");
    list().onDelete(0);
    await tick();
    import_strict.default.deepEqual(p.settings.exceptions.map((r) => r.pattern), ["A.md", "B"]);
    import_strict.default.equal(p.__saved.exceptions.length, 2);
  });
  console.log(`
${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
