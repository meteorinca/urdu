const textInput = document.getElementById("textInput");
const preview = document.getElementById("preview");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const fontSelect = document.getElementById("fontSelect");
const phoneticToggle = document.getElementById("phoneticToggle");
const keyboardToggle = document.getElementById("keyboardToggle");
const keyboardContainer = document.getElementById("keyboardContainer");
const urduKeyboard = document.getElementById("urduKeyboard");
const layerIndicator = document.getElementById("layerIndicator");

// Khut (Letter Writing Mode) elements
const khutToggle = document.getElementById("khutToggle");
const heroSubtitle = document.getElementById("heroSubtitle");
const editorLabel = document.getElementById("editorLabel");
const writingStage = document.getElementById("writingStage");
const khutEditorWrap = document.getElementById("khutEditorWrap");
const caretMirror = document.getElementById("caretMirror");
const khutQuill = document.getElementById("khutQuill");
const inkPulse = document.getElementById("inkPulse");
const paperStyleBtn = document.getElementById("paperStyleBtn");
const recrumpleBtn = document.getElementById("recrumpleBtn");
const saveLetterBtn = document.getElementById("saveLetterBtn");
const crumpleNoise = document.getElementById("crumpleNoise");
const paperCreases = document.querySelector(".paper-creases");
const inkSwatches = Array.from(document.querySelectorAll(".ink-swatch"));

const FONT_STYLES = {
  "MyUrduFont": { family: '"MyUrduFont", "Noto Naskh Arabic", serif', lineHeight: "2.2" },
  "Noto Nastaliq Urdu": { family: '"Noto Nastaliq Urdu", "MyUrduFont", serif', lineHeight: "2.75" },
  "Gulzar": { family: '"Gulzar", "MyUrduFont", serif', lineHeight: "2.5" },
  "Aref Ruqaa": { family: '"Aref Ruqaa", "MyUrduFont", serif', lineHeight: "2.35" },
  "Alkalami": { family: '"Alkalami", "MyUrduFont", serif', lineHeight: "2.4" },
  "Katibeh": { family: '"Katibeh", "MyUrduFont", serif', lineHeight: "2.25" },
  "Amiri": { family: '"Amiri", "MyUrduFont", serif', lineHeight: "2.15" },
  "Rakkas": { family: '"Rakkas", "MyUrduFont", serif', lineHeight: "2.3" },
  "Marhey": { family: '"Marhey", "MyUrduFont", sans-serif', lineHeight: "2.2" },
  "Noto Naskh Arabic": { family: '"Noto Naskh Arabic", "MyUrduFont", serif', lineHeight: "2.1" },
  "Scheherazade New": { family: '"Scheherazade New", "MyUrduFont", serif', lineHeight: "2.2" },
  "Lateef": { family: '"Lateef", "MyUrduFont", serif', lineHeight: "2.1" },
  "Markazi Text": { family: '"Markazi Text", "MyUrduFont", serif', lineHeight: "2.1" },
  "Harmattan": { family: '"Harmattan", "MyUrduFont", serif', lineHeight: "2.15" },
  "Reem Kufi": { family: '"Reem Kufi", "MyUrduFont", sans-serif', lineHeight: "2.1" },
  "Noto Kufi Arabic": { family: '"Noto Kufi Arabic", "MyUrduFont", sans-serif', lineHeight: "2.1" },
  "Kufam": { family: '"Kufam", "MyUrduFont", sans-serif', lineHeight: "2.1" },
  "Mirza": { family: '"Mirza", "MyUrduFont", serif', lineHeight: "2.1" },
  "Lalezar": { family: '"Lalezar", "MyUrduFont", sans-serif', lineHeight: "2.05" },
  "Changa": { family: '"Changa", "MyUrduFont", sans-serif', lineHeight: "2.05" },
  "Lemonada": { family: '"Lemonada", "MyUrduFont", sans-serif', lineHeight: "2.25" },
  "Vazirmatn": { family: '"Vazirmatn", "MyUrduFont", sans-serif', lineHeight: "2.05" },
  "Cairo": { family: '"Cairo", "MyUrduFont", sans-serif', lineHeight: "2.05" },
  "Tajawal": { family: '"Tajawal", "MyUrduFont", sans-serif', lineHeight: "2.05" },
  "IBM Plex Sans Arabic": { family: '"IBM Plex Sans Arabic", "MyUrduFont", sans-serif', lineHeight: "2.05" },
};

const FONT_STORAGE_KEY = "urduFontWriter.selectedFont";

function applyFontStyle(fontKey) {
  const style = FONT_STYLES[fontKey] || FONT_STYLES["MyUrduFont"];
  document.documentElement.style.setProperty("--urdu-font", style.family);
  document.documentElement.style.setProperty("--urdu-line-height", style.lineHeight);
  if (fontSelect.value !== fontKey && FONT_STYLES[fontKey]) {
    fontSelect.value = fontKey;
  }
  if (typeof updateQuillPosition === "function") {
    requestAnimationFrame(() => updateQuillPosition());
  }
}

// Standard Urdu Phonetic layout rows (each key maps normal & shifted characters)
const KEYBOARD_ROWS = [
  [
    { code: "Backquote", hint: "`", normal: "ً", shift: "ٰ" },
    { code: "Digit1", hint: "1", normal: "۱", shift: "!" },
    { code: "Digit2", hint: "2", normal: "۲", shift: "@" },
    { code: "Digit3", hint: "3", normal: "۳", shift: "#" },
    { code: "Digit4", hint: "4", normal: "۴", shift: "₨" },
    { code: "Digit5", hint: "5", normal: "۵", shift: "٪" },
    { code: "Digit6", hint: "6", normal: "۶", shift: "^" },
    { code: "Digit7", hint: "7", normal: "۷", shift: "&" },
    { code: "Digit8", hint: "8", normal: "۸", shift: "٭" },
    { code: "Digit9", hint: "9", normal: "۹", shift: "(" },
    { code: "Digit0", hint: "0", normal: "۰", shift: ")" },
    { code: "Minus", hint: "-", normal: "-", shift: "ـ" },
    { code: "Equal", hint: "=", normal: "=", shift: "+" },
    { action: "backspace", label: "⌫", title: "Backspace", className: "special wide" },
  ],
  [
    { code: "KeyQ", hint: "q", normal: "ق", shift: "ْ" },
    { code: "KeyW", hint: "w", normal: "و", shift: "ؤ" },
    { code: "KeyE", hint: "e", normal: "ع", shift: "َ" },
    { code: "KeyR", hint: "r", normal: "ر", shift: "ڑ" },
    { code: "KeyT", hint: "t", normal: "ت", shift: "ٹ" },
    { code: "KeyY", hint: "y", normal: "ے", shift: "ۓ" },
    { code: "KeyU", hint: "u", normal: "ء", shift: "ئ" },
    { code: "KeyI", hint: "i", normal: "ی", shift: "ِ" },
    { code: "KeyO", hint: "o", normal: "ہ", shift: "ۂ" },
    { code: "KeyP", hint: "p", normal: "پ", shift: "ُ" },
    { code: "BracketLeft", hint: "[", normal: "[", shift: "{" },
    { code: "BracketRight", hint: "]", normal: "]", shift: "}" },
  ],
  [
    { code: "KeyA", hint: "a", normal: "ا", shift: "آ" },
    { code: "KeyS", hint: "s", normal: "س", shift: "ص" },
    { code: "KeyD", hint: "d", normal: "د", shift: "ڈ" },
    { code: "KeyF", hint: "f", normal: "ف", shift: "ٰ" },
    { code: "KeyG", hint: "g", normal: "گ", shift: "غ" },
    { code: "KeyH", hint: "h", normal: "ھ", shift: "ح" },
    { code: "KeyJ", hint: "j", normal: "ج", shift: "ض" },
    { code: "KeyK", hint: "k", normal: "ک", shift: "خ" },
    { code: "KeyL", hint: "l", normal: "ل", shift: "ؒ" },
    { code: "Semicolon", hint: ";", normal: "؛", shift: ":" },
    { code: "Quote", hint: "'", normal: "'", shift: '"' },
    { action: "enter", label: "↵", title: "New line", className: "special wide" },
  ],
  [
    { action: "shift", label: "⇧ Shift", title: "Toggle Shift layer", className: "special extra-wide" },
    { code: "KeyZ", hint: "z", normal: "ز", shift: "ذ" },
    { code: "KeyX", hint: "x", normal: "ش", shift: "ژ" },
    { code: "KeyC", hint: "c", normal: "چ", shift: "ث" },
    { code: "KeyV", hint: "v", normal: "ط", shift: "ظ" },
    { code: "KeyB", hint: "b", normal: "ب", shift: "ً" },
    { code: "KeyN", hint: "n", normal: "ن", shift: "ں" },
    { code: "KeyM", hint: "m", normal: "م", shift: "ّ" },
    { code: "Comma", hint: ",", normal: "،", shift: "ِ" },
    { code: "Period", hint: ".", normal: "۔", shift: "َ" },
    { code: "Slash", hint: "/", normal: "/", shift: "؟" },
  ],
  [
    { action: "space", label: "Space", title: "Space", className: "special space-key" },
  ],
];

// Build lookup table from physical ASCII character -> Urdu character
const PHONETIC_MAP = {};
const SHIFT_ASCII_MAP = {
  "`": "~", "1": "!", "2": "@", "3": "#", "4": "$", "5": "%",
  "6": "^", "7": "&", "8": "*", "9": "(", "0": ")", "-": "_",
  "=": "+", "[": "{", "]": "}", ";": ":", "'": '"', ",": "<",
  ".": ">", "/": "?",
};

for (const row of KEYBOARD_ROWS) {
  for (const key of row) {
    if (!key.hint) continue;
    PHONETIC_MAP[key.hint] = key.normal;
    const shiftedHint = SHIFT_ASCII_MAP[key.hint] || key.hint.toUpperCase();
    PHONETIC_MAP[shiftedHint] = key.shift;
  }
}

let phoneticEnabled = true;
let keyboardVisible = true;
let shiftLocked = false;
let physicalShiftHeld = false;
let lastSelection = { start: textInput.value.length, end: textInput.value.length };
let repeatDelayTimer = null;
let repeatIntervalTimer = null;

const keyElementsByCode = new Map();
const keyButtons = [];

function isShiftActive() {
  return shiftLocked || physicalShiftHeld;
}

function syncPreview() {
  preview.textContent = textInput.value || " ";
}

function saveSelection() {
  lastSelection = {
    start: textInput.selectionStart ?? textInput.value.length,
    end: textInput.selectionEnd ?? textInput.value.length,
  };
}

function getCaretRange() {
  if (document.activeElement === textInput) {
    return {
      start: textInput.selectionStart ?? textInput.value.length,
      end: textInput.selectionEnd ?? textInput.value.length,
    };
  }
  const max = textInput.value.length;
  return {
    start: Math.min(lastSelection.start, max),
    end: Math.min(lastSelection.end, max),
  };
}

function insertTextAtCursor(text, fromTouch = false) {
  const { start, end } = getCaretRange();
  const value = textInput.value;
  textInput.value = value.slice(0, start) + text + value.slice(end);
  const newPos = start + text.length;
  lastSelection = { start: newPos, end: newPos };

  // Keep focus on desktop mouse clicks; avoid forcing native OS keyboard open on touch
  if (!fromTouch) {
    textInput.focus();
  }
  if (document.activeElement === textInput) {
    textInput.setSelectionRange(newPos, newPos);
  }
  syncPreview();
  updateQuillPosition(true);
}

function deleteAtCursor(fromTouch = false) {
  const { start, end } = getCaretRange();
  const value = textInput.value;
  let newPos = start;

  if (start !== end) {
    textInput.value = value.slice(0, start) + value.slice(end);
    newPos = start;
  } else if (start > 0) {
    textInput.value = value.slice(0, start - 1) + value.slice(end);
    newPos = start - 1;
  } else {
    return;
  }

  lastSelection = { start: newPos, end: newPos };
  if (!fromTouch) {
    textInput.focus();
  }
  if (document.activeElement === textInput) {
    textInput.setSelectionRange(newPos, newPos);
  }
  syncPreview();
  updateQuillPosition(false);
}

function updateKeyboardLabels() {
  const shifted = isShiftActive();
  layerIndicator.textContent = shifted ? "Shift" : "Normal";
  layerIndicator.classList.toggle("shift-active", shifted);

  for (const { btn, key } of keyButtons) {
    if (key.action === "shift") {
      btn.classList.toggle("shift-on", shifted);
      btn.setAttribute("aria-pressed", String(shifted));
    } else if (key.normal !== undefined) {
      const charSpan = btn.querySelector(".urdu-char");
      const hintSpan = btn.querySelector(".latin-hint");
      charSpan.textContent = shifted ? key.shift : key.normal;
      const hintChar = shifted
        ? (SHIFT_ASCII_MAP[key.hint] || key.hint.toUpperCase())
        : key.hint;
      hintSpan.textContent = hintChar;
    }
  }
}

function stopRepeat() {
  clearTimeout(repeatDelayTimer);
  clearInterval(repeatIntervalTimer);
  repeatDelayTimer = null;
  repeatIntervalTimer = null;
}

function flashKey(el) {
  if (!el) return;
  el.classList.add("is-pressed");
  setTimeout(() => el.classList.remove("is-pressed"), 130);
}

function renderKeyboard() {
  urduKeyboard.innerHTML = "";
  keyElementsByCode.clear();
  keyButtons.length = 0;

  for (const row of KEYBOARD_ROWS) {
    const rowEl = document.createElement("div");
    rowEl.className = "kb-row";

    for (const key of row) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `kb-key${key.className ? " " + key.className : ""}`;
      btn.tabIndex = -1;

      if (key.title) {
        btn.title = key.title;
        btn.setAttribute("aria-label", key.title);
      }

      if (key.action) {
        btn.textContent = key.label;
      } else {
        const hintSpan = document.createElement("span");
        hintSpan.className = "latin-hint";
        hintSpan.textContent = key.hint;

        const charSpan = document.createElement("span");
        charSpan.className = "urdu-char";
        charSpan.textContent = key.normal;

        btn.append(hintSpan, charSpan);
        if (key.code) {
          keyElementsByCode.set(key.code, btn);
        }
      }

      // Pointer events handle both mouse and touch cleanly without stealing textarea focus
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const isTouch = e.pointerType === "touch";
        btn.classList.add("is-pressed");

        if (key.action === "shift") {
          shiftLocked = !shiftLocked;
          updateKeyboardLabels();
          return;
        }

        if (key.action === "backspace") {
          deleteAtCursor(isTouch);
          stopRepeat();
          repeatDelayTimer = setTimeout(() => {
            repeatIntervalTimer = setInterval(() => deleteAtCursor(isTouch), 65);
          }, 380);
          return;
        }

        if (key.action === "enter") {
          insertTextAtCursor("\n", isTouch);
          return;
        }

        if (key.action === "space") {
          insertTextAtCursor(" ", isTouch);
          return;
        }

        const charToInsert = isShiftActive() ? key.shift : key.normal;
        insertTextAtCursor(charToInsert, isTouch);
      });

      const release = () => {
        btn.classList.remove("is-pressed");
        if (key.action === "backspace") {
          stopRepeat();
        }
      };

      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointerleave", release);
      btn.addEventListener("pointercancel", release);

      keyButtons.push({ btn, key });
      rowEl.appendChild(btn);
    }

    urduKeyboard.appendChild(rowEl);
  }

  updateKeyboardLabels();
}

// Physical keyboard phonetic typing + visual feedback
textInput.addEventListener("keydown", (e) => {
  if (e.key === "Shift") {
    physicalShiftHeld = true;
    updateKeyboardLabels();
    return;
  }

  if (!phoneticEnabled) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.isComposing) return;

  // Map printable ASCII keys to Urdu phonetic characters
  if (e.key.length === 1 && Object.prototype.hasOwnProperty.call(PHONETIC_MAP, e.key)) {
    e.preventDefault();
    insertTextAtCursor(PHONETIC_MAP[e.key], false);
    flashKey(keyElementsByCode.get(e.code));
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "Shift") {
    physicalShiftHeld = false;
    updateKeyboardLabels();
  }
});

window.addEventListener("blur", () => {
  physicalShiftHeld = false;
  stopRepeat();
  updateKeyboardLabels();
});

textInput.addEventListener("input", () => {
  saveSelection();
  syncPreview();
  updateQuillPosition(true);
});
textInput.addEventListener("click", () => {
  saveSelection();
  updateQuillPosition(false);
});
textInput.addEventListener("keyup", () => {
  saveSelection();
  updateQuillPosition(false);
});
textInput.addEventListener("select", () => {
  saveSelection();
  updateQuillPosition(false);
});
textInput.addEventListener("scroll", () => updateQuillPosition(false));

fontSelect.addEventListener("change", () => {
  const chosen = fontSelect.value;
  applyFontStyle(chosen);
  try {
    localStorage.setItem(FONT_STORAGE_KEY, chosen);
  } catch {
    // Ignore storage errors in restricted contexts
  }
});

phoneticToggle.addEventListener("click", () => {
  phoneticEnabled = !phoneticEnabled;
  phoneticToggle.textContent = `Urdu Typing: ${phoneticEnabled ? "ON" : "OFF"}`;
  phoneticToggle.classList.toggle("active", phoneticEnabled);
  phoneticToggle.setAttribute("aria-pressed", String(phoneticEnabled));
});

keyboardToggle.addEventListener("click", () => {
  keyboardVisible = !keyboardVisible;
  keyboardToggle.textContent = `Keyboard: ${keyboardVisible ? "ON" : "OFF"}`;
  keyboardToggle.classList.toggle("active", keyboardVisible);
  keyboardToggle.setAttribute("aria-pressed", String(keyboardVisible));
  keyboardContainer.classList.toggle("hidden", !keyboardVisible);
});

copyBtn.addEventListener("click", async () => {
  const text = textInput.value;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    textInput.select();
    document.execCommand("copy");
  }
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy text"), 1200);
});

clearBtn.addEventListener("click", () => {
  textInput.value = "";
  lastSelection = { start: 0, end: 0 };
  syncPreview();
  textInput.focus();
  updateQuillPosition(false);
});

/* =========================================================
   KHUT (LETTER WRITING MODE) — Crumpled Paper & Quill
   ========================================================= */

const KHUT_MODE_KEY = "urduFontWriter.khutMode";
const KHUT_INK_KEY = "urduFontWriter.khutInk";
const KHUT_PAPER_KEY = "urduFontWriter.khutPaper";

const INK_PALETTE = {
  sepia: { color: "#3b2312", shadow: "rgba(59, 35, 18, 0.16)" },
  charcoal: { color: "#1c1c1e", shadow: "rgba(20, 20, 22, 0.16)" },
  indigo: { color: "#1d2c5a", shadow: "rgba(29, 44, 90, 0.18)" },
  crimson: { color: "#6e1821", shadow: "rgba(110, 24, 33, 0.18)" },
};

const PAPER_STYLES = [
  { id: "crumpled", label: "Crumpled" },
  { id: "folded", label: "Folded" },
  { id: "smooth", label: "Parchment" },
];

let khutMode = false;
let currentInk = "sepia";
let paperStyleIndex = 0;

// Smooth continuous rAF state for silky, minimal-motion quill gliding
const quillMotion = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
  tilt: 0,
  dip: 0,
  targetDip: 0,
  initialized: false,
  rafId: null,
  lastTime: 0,
};

function renderQuillTransform() {
  if (!khutQuill) return;
  const x = quillMotion.x.toFixed(2);
  const y = (quillMotion.y + quillMotion.dip).toFixed(2);
  const tilt = quillMotion.tilt.toFixed(2);
  khutQuill.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-8.5%, -89.8%) rotate(${tilt}deg)`;
}

function stepQuillMotion(now) {
  quillMotion.rafId = null;
  if (!khutMode || !khutQuill) return;

  const dt = quillMotion.lastTime ? Math.min(0.05, Math.max(0.004, (now - quillMotion.lastTime) / 1000)) : 0.016;
  quillMotion.lastTime = now;

  // Critically-damped exponential smoothing for buttery, jerk-free glide
  const posAlpha = 1 - Math.exp(-15 * dt);
  const tiltAlpha = 1 - Math.exp(-9 * dt);
  const dipAlpha = 1 - Math.exp(-14 * dt);

  const dx = quillMotion.targetX - quillMotion.x;
  const dy = quillMotion.targetY - quillMotion.y;

  quillMotion.x += dx * posAlpha;
  quillMotion.y += dy * posAlpha;

  // Barely-there feather lean following horizontal glide (clamped to +/- 2.2 deg)
  const desiredTilt = Math.max(-2.2, Math.min(2.2, dx * 0.032));
  quillMotion.tilt += (desiredTilt - quillMotion.tilt) * tiltAlpha;

  // Gentle micro ink-touch pressure that softly eases back to 0
  quillMotion.targetDip *= Math.exp(-12 * dt);
  quillMotion.dip += (quillMotion.targetDip - quillMotion.dip) * dipAlpha;

  renderQuillTransform();

  const settled =
    Math.abs(dx) < 0.08 &&
    Math.abs(dy) < 0.08 &&
    Math.abs(quillMotion.tilt) < 0.03 &&
    Math.abs(quillMotion.dip) < 0.03 &&
    Math.abs(quillMotion.targetDip) < 0.03;

  if (!settled) {
    quillMotion.rafId = requestAnimationFrame(stepQuillMotion);
  } else {
    quillMotion.x = quillMotion.targetX;
    quillMotion.y = quillMotion.targetY;
    quillMotion.tilt = 0;
    quillMotion.dip = 0;
    quillMotion.targetDip = 0;
    quillMotion.lastTime = 0;
    renderQuillTransform();
  }
}

function startQuillLoop() {
  if (quillMotion.rafId !== null) return;
  quillMotion.lastTime = 0;
  quillMotion.rafId = requestAnimationFrame(stepQuillMotion);
}

function stopQuillLoop() {
  if (quillMotion.rafId !== null) {
    cancelAnimationFrame(quillMotion.rafId);
    quillMotion.rafId = null;
  }
  quillMotion.lastTime = 0;
  quillMotion.initialized = false;
}

function applyInkColor(inkKey) {
  const ink = INK_PALETTE[inkKey] || INK_PALETTE.sepia;
  currentInk = INK_PALETTE[inkKey] ? inkKey : "sepia";
  document.body.style.setProperty("--khut-ink", ink.color);
  document.body.style.setProperty("--khut-ink-shadow", ink.shadow);

  for (const swatch of inkSwatches) {
    const isActive = swatch.dataset.ink === currentInk;
    swatch.classList.toggle("active", isActive);
    swatch.setAttribute("aria-checked", String(isActive));
  }
}

function applyPaperStyle(index) {
  paperStyleIndex = ((index % PAPER_STYLES.length) + PAPER_STYLES.length) % PAPER_STYLES.length;
  const style = PAPER_STYLES[paperStyleIndex];
  writingStage.dataset.paper = style.id;
  paperStyleBtn.textContent = style.label;
}

function recrumplePaper() {
  if (crumpleNoise) {
    const nextSeed = Math.floor(Math.random() * 900) + 1;
    crumpleNoise.setAttribute("seed", String(nextSeed));
  }
  if (paperCreases) {
    const shiftX = Math.floor(Math.random() * 60) - 30;
    const shiftY = Math.floor(Math.random() * 60) - 30;
    paperCreases.style.backgroundPosition = `${shiftX}px ${shiftY}px`;
  }
  if (writingStage.dataset.paper === "smooth") {
    applyPaperStyle(0);
  }
  writingStage.classList.remove("recrumpling");
  void writingStage.offsetWidth;
  writingStage.classList.add("recrumpling");
}

function setKhutMode(enabled) {
  khutMode = Boolean(enabled);
  document.body.classList.toggle("khut-mode", khutMode);
  khutToggle.setAttribute("aria-pressed", String(khutMode));

  if (khutMode) {
    heroSubtitle.textContent = "Khut Mode — compose your Urdu letter with ink and quill on crumpled parchment.";
    editorLabel.textContent = "Your Khut (خط)";
    textInput.placeholder = "پیارے دوست، یہاں اپنا خط لکھیں...";
    requestAnimationFrame(() => updateQuillPosition(false, true));
  } else {
    stopQuillLoop();
    heroSubtitle.textContent = "Type in Urdu using your keyboard (phonetic layout) or click/tap the on-screen Urdu keyboard.";
    editorLabel.textContent = "Your text";
    textInput.placeholder = "یہاں اردو میں لکھیں...";
  }
}

function triggerQuillWrite(nibX, nibY) {
  if (!khutMode || !khutQuill) return;

  quillMotion.targetDip = 1.4;

  if (inkPulse) {
    khutEditorWrap.style.setProperty("--ink-x", `${nibX.toFixed(1)}px`);
    khutEditorWrap.style.setProperty("--ink-y", `${nibY.toFixed(1)}px`);
    inkPulse.classList.remove("bloom");
    void inkPulse.offsetWidth;
    inkPulse.classList.add("bloom");
  }
}

function updateQuillPosition(isWriting = false, snap = false) {
  if (!khutMode || !caretMirror || !khutEditorWrap || !khutQuill) return;

  // Keep mirror width synced with textarea inner width so line wraps match exactly
  caretMirror.style.width = `${textInput.clientWidth}px`;
  caretMirror.style.left = `${textInput.clientLeft}px`;

  const value = textInput.value;
  const { end } = getCaretRange();
  const pos = Math.max(0, Math.min(end, value.length));

  const before = value.slice(0, pos);
  const after = value.slice(pos);

  caretMirror.textContent = "";
  if (before) {
    caretMirror.appendChild(document.createTextNode(before));
  }
  const anchor = document.createElement("span");
  anchor.className = "caret-anchor";
  anchor.textContent = "\u200B";
  caretMirror.appendChild(anchor);
  if (after) {
    caretMirror.appendChild(document.createTextNode(after));
  }

  const wrapRect = khutEditorWrap.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();

  // Compute nib target relative to khutEditorWrap, accounting for textarea scroll
  let nibX = anchorRect.left - wrapRect.left;
  let nibY = anchorRect.bottom - wrapRect.top - textInput.scrollTop - anchorRect.height * 0.16;

  const minX = 12;
  const maxX = Math.max(minX, textInput.clientWidth - 12);
  nibX = Math.max(minX, Math.min(maxX, nibX));

  const visibleTop = 8;
  const visibleBottom = Math.max(visibleTop + 20, textInput.clientHeight - 12);
  const isOutOfView = nibY < visibleTop || nibY > visibleBottom;
  nibY = Math.max(visibleTop, Math.min(visibleBottom, nibY));

  khutQuill.style.opacity = isOutOfView ? "0.45" : "1";

  if (!quillMotion.initialized || snap) {
    quillMotion.x = nibX;
    quillMotion.y = nibY;
    quillMotion.targetX = nibX;
    quillMotion.targetY = nibY;
    quillMotion.tilt = 0;
    quillMotion.dip = 0;
    quillMotion.targetDip = 0;
    quillMotion.initialized = true;
    renderQuillTransform();
  } else {
    quillMotion.targetX = nibX;
    quillMotion.targetY = nibY;
    if (isWriting) {
      triggerQuillWrite(nibX, nibY);
    }
    startQuillLoop();
  }
}

// Export the Khut letter as a PNG on crumpled parchment
async function saveLetterAsPng() {
  const originalLabel = saveLetterBtn.textContent;
  saveLetterBtn.textContent = "Saving...";
  saveLetterBtn.disabled = true;

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const width = 1200;
    const padX = 110;
    const topStart = 185;
    const bottomPad = 175;
    const maxLineWidth = width - padX * 2;

    const computed = getComputedStyle(textInput);
    const fontFamily = computed.fontFamily || '"MyUrduFont", serif';
    const fontSize = 44;
    const lineHeightRatio = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--urdu-line-height")) || 2.2;
    const lineHeight = Math.round(fontSize * lineHeightRatio);

    // Measure wrapped RTL lines
    const measureCanvas = document.createElement("canvas");
    const mCtx = measureCanvas.getContext("2d");
    mCtx.font = `${fontSize}px ${fontFamily}`;

    const rawParagraphs = (textInput.value || " ").split("\n");
    const lines = [];
    for (const para of rawParagraphs) {
      if (!para.trim()) {
        lines.push("");
        continue;
      }
      const words = para.split(" ");
      let currentLine = "";
      for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        if (mCtx.measureText(testLine).width > maxLineWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) lines.push(currentLine);
    }

    const contentHeight = Math.max(4, lines.length) * lineHeight;
    const height = Math.max(820, topStart + contentHeight + bottomPad);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    // Base warm parchment gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width * 0.85, height);
    bgGrad.addColorStop(0, "#f5e7c9");
    bgGrad.addColorStop(0.45, "#ebd5aa");
    bgGrad.addColorStop(0.8, "#e2c58f");
    bgGrad.addColorStop(1, "#d5b276");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Crumpled facets & organic paper stains
    const paperMode = writingStage.dataset.paper || "crumpled";
    if (paperMode !== "smooth") {
      const facetCount = paperMode === "crumpled" ? 38 : 10;
      for (let i = 0; i < facetCount; i++) {
        const x1 = Math.random() * width;
        const y1 = Math.random() * height;
        const size = 120 + Math.random() * 280;
        const angle = Math.random() * Math.PI * 2;
        ctx.save();
        ctx.translate(x1, y1);
        ctx.rotate(angle);
        const facetGrad = ctx.createLinearGradient(-size, 0, size, 0);
        facetGrad.addColorStop(0, "rgba(255, 250, 236, 0)");
        facetGrad.addColorStop(0.48, "rgba(255, 250, 236, 0.14)");
        facetGrad.addColorStop(0.51, "rgba(92, 54, 18, 0.11)");
        facetGrad.addColorStop(1, "rgba(92, 54, 18, 0)");
        ctx.fillStyle = facetGrad;
        ctx.fillRect(-size, -size * 0.35, size * 2, size * 0.7);
        ctx.restore();
      }

      // Tri-fold letter creases
      for (const frac of [0.333, 0.666]) {
        const fy = height * frac;
        const foldGrad = ctx.createLinearGradient(0, fy - 12, 0, fy + 12);
        foldGrad.addColorStop(0, "rgba(92, 54, 18, 0)");
        foldGrad.addColorStop(0.45, "rgba(92, 54, 18, 0.14)");
        foldGrad.addColorStop(0.55, "rgba(255, 250, 235, 0.28)");
        foldGrad.addColorStop(1, "rgba(255, 250, 235, 0)");
        ctx.fillStyle = foldGrad;
        ctx.fillRect(0, fy - 12, width, 24);
      }
    }

    // Aged vignette
    const vig = ctx.createRadialGradient(
      width / 2,
      height / 2,
      Math.min(width, height) * 0.3,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.72
    );
    vig.addColorStop(0, "rgba(102, 58, 18, 0)");
    vig.addColorStop(1, "rgba(92, 50, 14, 0.34)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);

    // Inner antique border
    ctx.strokeStyle = "rgba(115, 73, 32, 0.28)";
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, width - 64, height - 64);

    // Top ornament "خَط"
    ctx.save();
    ctx.fillStyle = "rgba(102, 60, 22, 0.68)";
    ctx.font = `38px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("خَط", width / 2, 95);
    ctx.strokeStyle = "rgba(110, 66, 26, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 220, 95);
    ctx.lineTo(width / 2 - 58, 95);
    ctx.moveTo(width / 2 + 58, 95);
    ctx.lineTo(width / 2 + 220, 95);
    ctx.stroke();
    ctx.restore();

    // Render Urdu letter text (RTL)
    const ink = INK_PALETTE[currentInk] || INK_PALETTE.sepia;
    ctx.save();
    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.textBaseline = "alphabetic";
    ctx.font = `${fontSize}px ${fontFamily}`;
    ctx.fillStyle = ink.color;
    ctx.shadowColor = ink.shadow;
    ctx.shadowBlur = 1.5;
    ctx.shadowOffsetY = 1;

    let y = topStart;
    for (const line of lines) {
      if (line) {
        ctx.fillText(line, width - padX, y);
      }
      y += lineHeight;
    }
    ctx.restore();

    // Crimson wax seal at bottom-left
    const sealX = 112;
    const sealY = height - 102;
    ctx.save();
    ctx.translate(sealX, sealY);
    ctx.rotate(-0.14);
    const sealGrad = ctx.createRadialGradient(-10, -10, 6, 0, 0, 42);
    sealGrad.addColorStop(0, "#b52b34");
    sealGrad.addColorStop(0.6, "#861820");
    sealGrad.addColorStop(1, "#5c0e14");
    ctx.fillStyle = sealGrad;
    ctx.shadowColor = "rgba(42, 18, 8, 0.42)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(255, 210, 185, 0.35)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(255, 224, 198, 0.86)";
    ctx.font = `30px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("خط", 0, 2);
    ctx.restore();

    const link = document.createElement("a");
    link.download = "khut-letter.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    saveLetterBtn.textContent = "Saved!";
    setTimeout(() => {
      saveLetterBtn.textContent = originalLabel;
      saveLetterBtn.disabled = false;
    }, 1200);
  } catch {
    saveLetterBtn.textContent = originalLabel;
    saveLetterBtn.disabled = false;
  }
}

khutToggle.addEventListener("click", () => {
  setKhutMode(!khutMode);
  try {
    localStorage.setItem(KHUT_MODE_KEY, String(khutMode));
  } catch {
    // Ignore storage errors
  }
});

for (const swatch of inkSwatches) {
  swatch.addEventListener("click", () => {
    const inkKey = swatch.dataset.ink;
    applyInkColor(inkKey);
    try {
      localStorage.setItem(KHUT_INK_KEY, inkKey);
    } catch {
      // Ignore storage errors
    }
  });
}

paperStyleBtn.addEventListener("click", () => {
  applyPaperStyle(paperStyleIndex + 1);
  try {
    localStorage.setItem(KHUT_PAPER_KEY, String(paperStyleIndex));
  } catch {
    // Ignore storage errors
  }
});

recrumpleBtn.addEventListener("click", recrumplePaper);
saveLetterBtn.addEventListener("click", saveLetterAsPng);

window.addEventListener("resize", () => updateQuillPosition(false));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => updateQuillPosition(false));
}

try {
  const savedFont = localStorage.getItem(FONT_STORAGE_KEY);
  if (savedFont && FONT_STYLES[savedFont]) {
    applyFontStyle(savedFont);
  }
  const savedInk = localStorage.getItem(KHUT_INK_KEY);
  if (savedInk && INK_PALETTE[savedInk]) {
    applyInkColor(savedInk);
  } else {
    applyInkColor("sepia");
  }
  const savedPaper = localStorage.getItem(KHUT_PAPER_KEY);
  if (savedPaper !== null && !Number.isNaN(Number(savedPaper))) {
    applyPaperStyle(Number(savedPaper));
  } else {
    applyPaperStyle(0);
  }
  const savedKhut = localStorage.getItem(KHUT_MODE_KEY);
  if (savedKhut === "true") {
    setKhutMode(true);
  }
} catch {
  applyInkColor("sepia");
  applyPaperStyle(0);
}

renderKeyboard();
syncPreview();
updateQuillPosition(false);
