(() => {
  "use strict";

  // Fallback dataset so opening index.html directly via file:// works immediately
  // without CORS errors; replaced/merged with colour.json when served over HTTP(S).
  const FALLBACK_COLOURS = [
    { name: "Alice Blue", hex: "#F0F8FF" },
    { name: "Amber", hex: "#FFBF00" },
    { name: "Antique White", hex: "#FAEBD7" },
    { name: "Aqua", hex: "#00FFFF" },
    { name: "Aquamarine", hex: "#7FFFD4" },
    { name: "Azure", hex: "#F0FFFF" },
    { name: "Baby Blue", hex: "#89CFF0" },
    { name: "Beige", hex: "#F5F5DC" },
    { name: "Bisque", hex: "#FFE4C4" },
    { name: "Black", hex: "#000000" },
    { name: "Blanched Almond", hex: "#FFEBCD" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Blue Violet", hex: "#8A2BE2" },
    { name: "Brown", hex: "#A52A2A" },
    { name: "Burgundy", hex: "#800020" },
    { name: "Burly Wood", hex: "#DEB887" },
    { name: "Burnt Orange", hex: "#CC5500" },
    { name: "Cadet Blue", hex: "#5F9EA0" },
    { name: "Cerulean", hex: "#007BA7" },
    { name: "Champagne", hex: "#F7E7CE" },
    { name: "Charcoal", hex: "#36454F" },
    { name: "Chartreuse", hex: "#7FFF00" },
    { name: "Chocolate", hex: "#D2691E" },
    { name: "Cobalt", hex: "#0047AB" },
    { name: "Coral", hex: "#FF7F50" },
    { name: "Cornflower Blue", hex: "#6495ED" },
    { name: "Cornsilk", hex: "#FFF8DC" },
    { name: "Cream", hex: "#FFFDD0" },
    { name: "Crimson", hex: "#DC143C" },
    { name: "Cyan", hex: "#00FFFF" },
    { name: "Dark Blue", hex: "#00008B" },
    { name: "Dark Cyan", hex: "#008B8B" },
    { name: "Dark Goldenrod", hex: "#B8860B" },
    { name: "Dark Gray", hex: "#A9A9A9" },
    { name: "Dark Green", hex: "#006400" },
    { name: "Dark Khaki", hex: "#BDB76B" },
    { name: "Dark Magenta", hex: "#8B008B" },
    { name: "Dark Olive Green", hex: "#556B2F" },
    { name: "Dark Orange", hex: "#FF8C00" },
    { name: "Dark Orchid", hex: "#9932CC" },
    { name: "Dark Red", hex: "#8B0000" },
    { name: "Dark Salmon", hex: "#E9967A" },
    { name: "Dark Sea Green", hex: "#8FBC8F" },
    { name: "Dark Slate Blue", hex: "#483D8B" },
    { name: "Dark Slate Gray", hex: "#2F4F4F" },
    { name: "Dark Turquoise", hex: "#00CED1" },
    { name: "Dark Violet", hex: "#9400D3" },
    { name: "Deep Pink", hex: "#FF1493" },
    { name: "Deep Sky Blue", hex: "#00BFFF" },
    { name: "Denim", hex: "#1560BD" },
    { name: "Dim Gray", hex: "#696969" },
    { name: "Dodger Blue", hex: "#1E90FF" },
    { name: "Dusty Rose", hex: "#DCAE96" },
    { name: "Electric Blue", hex: "#7DF9FF" },
    { name: "Emerald", hex: "#50C878" },
    { name: "Espresso", hex: "#3C2415" },
    { name: "Fire Brick", hex: "#B22222" },
    { name: "Floral White", hex: "#FFFAF0" },
    { name: "Forest Green", hex: "#228B22" },
    { name: "Fuchsia", hex: "#FF00FF" },
    { name: "Gainsboro", hex: "#DCDCDC" },
    { name: "Ghost White", hex: "#F8F8FF" },
    { name: "Gold", hex: "#FFD700" },
    { name: "Goldenrod", hex: "#DAA520" },
    { name: "Gray", hex: "#808080" },
    { name: "Green", hex: "#008000" },
    { name: "Green Yellow", hex: "#ADFF2F" },
    { name: "Honeydew", hex: "#F0FFF0" },
    { name: "Hot Pink", hex: "#FF69B4" },
    { name: "Indian Red", hex: "#CD5C5C" },
    { name: "Indigo", hex: "#4B0082" },
    { name: "Ivory", hex: "#FFFFF0" },
    { name: "Jade", hex: "#00A86B" },
    { name: "Khaki", hex: "#F0E68C" },
    { name: "Lavender", hex: "#E6E6FA" },
    { name: "Lavender Blush", hex: "#FFF0F5" },
    { name: "Lawn Green", hex: "#7CFC00" },
    { name: "Lemon Chiffon", hex: "#FFFACD" },
    { name: "Light Blue", hex: "#ADD8E6" },
    { name: "Light Coral", hex: "#F08080" },
    { name: "Light Cyan", hex: "#E0FFFF" },
    { name: "Light Goldenrod Yellow", hex: "#FAFAD2" },
    { name: "Light Gray", hex: "#D3D3D3" },
    { name: "Light Green", hex: "#90EE90" },
    { name: "Light Pink", hex: "#FFB6C1" },
    { name: "Light Salmon", hex: "#FFA07A" },
    { name: "Light Sea Green", hex: "#20B2AA" },
    { name: "Light Sky Blue", hex: "#87CEFA" },
    { name: "Light Slate Gray", hex: "#778899" },
    { name: "Light Steel Blue", hex: "#B0C4DE" },
    { name: "Light Yellow", hex: "#FFFFE0" },
    { name: "Lilac", hex: "#C8A2C8" },
    { name: "Lime", hex: "#00FF00" },
    { name: "Lime Green", hex: "#32CD32" },
    { name: "Linen", hex: "#FAF0E6" },
    { name: "Magenta", hex: "#FF00FF" },
    { name: "Mahogany", hex: "#C04000" },
    { name: "Maroon", hex: "#800000" },
    { name: "Mauve", hex: "#E0B0FF" },
    { name: "Medium Aquamarine", hex: "#66CDAA" },
    { name: "Medium Blue", hex: "#0000CD" },
    { name: "Medium Orchid", hex: "#BA55D3" },
    { name: "Medium Purple", hex: "#9370DB" },
    { name: "Medium Sea Green", hex: "#3CB371" },
    { name: "Medium Slate Blue", hex: "#7B68EE" },
    { name: "Medium Spring Green", hex: "#00FA9A" },
    { name: "Medium Turquoise", hex: "#48D1CC" },
    { name: "Medium Violet Red", hex: "#C71585" },
    { name: "Midnight Blue", hex: "#191970" },
    { name: "Mint Cream", hex: "#F5FFFA" },
    { name: "Mint Green", hex: "#98FF98" },
    { name: "Misty Rose", hex: "#FFE4E1" },
    { name: "Moccasin", hex: "#FFE4B5" },
    { name: "Mustard", hex: "#FFDB58" },
    { name: "Navajo White", hex: "#FFDEAD" },
    { name: "Navy", hex: "#000080" },
    { name: "Neon Green", hex: "#39FF14" },
    { name: "Ochre", hex: "#CC7722" },
    { name: "Old Lace", hex: "#FDF5E6" },
    { name: "Olive", hex: "#808000" },
    { name: "Olive Drab", hex: "#6B8E23" },
    { name: "Onyx", hex: "#353839" },
    { name: "Orange", hex: "#FFA500" },
    { name: "Orange Red", hex: "#FF4500" },
    { name: "Orchid", hex: "#DA70D6" },
    { name: "Pale Goldenrod", hex: "#EEE8AA" },
    { name: "Pale Green", hex: "#98FB98" },
    { name: "Pale Turquoise", hex: "#AFEEEE" },
    { name: "Pale Violet Red", hex: "#DB7093" },
    { name: "Papaya Whip", hex: "#FFEFD5" },
    { name: "Pastel Pink", hex: "#FFD1DC" },
    { name: "Peach", hex: "#FFE5B4" },
    { name: "Peach Puff", hex: "#FFDAB9" },
    { name: "Peacock Blue", hex: "#005F69" },
    { name: "Periwinkle", hex: "#CCCCFF" },
    { name: "Peru", hex: "#CD853F" },
    { name: "Pink", hex: "#FFC0CB" },
    { name: "Pistachio", hex: "#93C572" },
    { name: "Plum", hex: "#DDA0DD" },
    { name: "Powder Blue", hex: "#B0E0E6" },
    { name: "Purple", hex: "#800080" },
    { name: "Rebecca Purple", hex: "#663399" },
    { name: "Red", hex: "#FF0000" },
    { name: "Rose Gold", hex: "#B76E79" },
    { name: "Rosy Brown", hex: "#BC8F8F" },
    { name: "Royal Blue", hex: "#4169E1" },
    { name: "Royal Purple", hex: "#7851A9" },
    { name: "Ruby", hex: "#E0115F" },
    { name: "Saddle Brown", hex: "#8B4513" },
    { name: "Saffron", hex: "#F4C430" },
    { name: "Sage", hex: "#9CAF88" },
    { name: "Salmon", hex: "#FA8072" },
    { name: "Sand", hex: "#C2B280" },
    { name: "Sandy Brown", hex: "#F4A460" },
    { name: "Sapphire", hex: "#0F52BA" },
    { name: "Scarlet", hex: "#FF2400" },
    { name: "Sea Green", hex: "#2E8B57" },
    { name: "Sea Shell", hex: "#FFF5EE" },
    { name: "Sienna", hex: "#A0522D" },
    { name: "Silver", hex: "#C0C0C0" },
    { name: "Sky Blue", hex: "#87CEEB" },
    { name: "Slate Blue", hex: "#6A5ACD" },
    { name: "Slate Gray", hex: "#708090" },
    { name: "Snow", hex: "#FFFAFA" },
    { name: "Spring Green", hex: "#00FF7F" },
    { name: "Steel Blue", hex: "#4682B4" },
    { name: "Tan", hex: "#D2B48C" },
    { name: "Tangerine", hex: "#F28500" },
    { name: "Taupe", hex: "#483C32" },
    { name: "Teal", hex: "#008080" },
    { name: "Terracotta", hex: "#E2725B" },
    { name: "Thistle", hex: "#D8BFD8" },
    { name: "Tomato", hex: "#FF6347" },
    { name: "Turquoise", hex: "#40E0D0" },
    { name: "Violet", hex: "#EE82EE" },
    { name: "Wheat", hex: "#F5DEB3" },
    { name: "White", hex: "#FFFFFF" },
    { name: "White Smoke", hex: "#F5F5F5" },
    { name: "Wine", hex: "#722F37" },
    { name: "Yellow", hex: "#FFFF00" },
    { name: "Yellow Green", hex: "#9ACD32" }
  ];

  const QUICK_PICKS = ["Coral", "Emerald", "Terracotta", "Mustard", "Midnight Blue", "Rose Gold"];
  const HISTORY_KEY = "colour_detector_history_v1";
  const MAX_HISTORY = 8;

  const elements = {
    form: document.getElementById("colour-form"),
    inputWrapper: document.querySelector(".input-wrapper"),
    input: document.getElementById("colour-input"),
    picker: document.getElementById("colour-picker"),
    pickerPreview: document.getElementById("picker-preview"),
    clearBtn: document.getElementById("clear-btn"),
    suggestions: document.getElementById("suggestions"),
    error: document.getElementById("error-message"),
    matchBadge: document.getElementById("match-badge"),
    randomBtn: document.getElementById("random-btn"),
    colourName: document.getElementById("colour-name"),
    colourHexLarge: document.getElementById("colour-hex-large"),
    hexValue: document.getElementById("hex-value"),
    rgbValue: document.getElementById("rgb-value"),
    hslValue: document.getElementById("hsl-value"),
    copyBtns: document.querySelectorAll(".copy-btn"),
    quickChips: document.getElementById("quick-chips"),
    historySection: document.getElementById("history-section"),
    historyList: document.getElementById("history-list"),
    clearHistoryBtn: document.getElementById("clear-history-btn"),
    toast: document.getElementById("toast")
  };

  let colours = FALLBACK_COLOURS.map(enrichColour);
  let nameIndex = buildNameIndex(colours);
  let currentColour = null;
  let activeSuggestionIndex = -1;
  let currentSuggestions = [];
  let toastTimer = null;
  let history = loadHistory();

  // Offscreen canvas for fallback CSS colour parsing
  const probeCanvas = document.createElement("canvas");
  probeCanvas.width = 1;
  probeCanvas.height = 1;
  const probeCtx = probeCanvas.getContext("2d");

  function normaliseKey(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/grey/g, "gray")
      .replace(/[^a-z0-9]/g, "");
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    let full = clean;
    if (clean.length === 3 || clean.length === 4) {
      full = clean
        .slice(0, 3)
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return { r, g, b };
  }

  function rgbToHex({ r, g, b }) {
    const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  function rgbToHsl({ r, g, b }) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const delta = max - min;
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (delta !== 0) {
      s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
      if (max === rn) {
        h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) / 6;
      } else if (max === gn) {
        h = ((bn - rn) / delta + 2) / 6;
      } else {
        h = ((rn - gn) / delta + 4) / 6;
      }
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  }

  function enrichColour(entry) {
    const hex = entry.hex.toUpperCase();
    const rgb = hexToRgb(hex);
    return {
      name: entry.name,
      hex,
      rgb,
      key: normaliseKey(entry.name),
      lower: entry.name.toLowerCase()
    };
  }

  function buildNameIndex(list) {
    const map = new Map();
    for (const item of list) {
      if (!map.has(item.key)) {
        map.set(item.key, item);
      }
    }
    return map;
  }

  // Perceptual weighted Euclidean distance ("redmean")
  function colourDistance(c1, c2) {
    const rMean = (c1.r + c2.r) / 2;
    const dr = c1.r - c2.r;
    const dg = c1.g - c2.g;
    const db = c1.b - c2.b;
    return Math.sqrt(
      (2 + rMean / 256) * dr * dr +
      4 * dg * dg +
      (2 + (255 - rMean) / 256) * db * db
    );
  }

  function findClosestNamed(rgb) {
    let best = colours[0];
    let bestDist = Infinity;
    for (const item of colours) {
      const dist = colourDistance(rgb, item.rgb);
      if (dist < bestDist) {
        bestDist = dist;
        best = item;
        if (dist === 0) break;
      }
    }
    return { match: best, distance: bestDist };
  }

  function getRelativeLuminance({ r, g, b }) {
    const transform = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
  }

  function parseViaCanvas(raw) {
    if (!probeCtx) return null;
    // Use sentinel colour to verify the string was genuinely parsed
    probeCtx.fillStyle = "#010203";
    probeCtx.fillStyle = raw;
    const first = probeCtx.fillStyle;
    probeCtx.fillStyle = "#fefdfc";
    probeCtx.fillStyle = raw;
    const second = probeCtx.fillStyle;
    if (first !== second) return null;

    if (first.startsWith("#")) {
      return hexToRgb(first);
    }
    const match = first.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
    if (!match) return null;
    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3])
    };
  }

  function parseColour(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return null;

    // 1. Exact named colour lookup from colour.json (case/space/grey-gray insensitive)
    const key = normaliseKey(trimmed);
    if (key && nameIndex.has(key)) {
      const found = nameIndex.get(key);
      return {
        name: found.name,
        hex: found.hex,
        rgb: found.rgb,
        matchType: "exact"
      };
    }

    // 2. Hex code with or without '#'
    const hexCandidate = trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
    if (/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{4}$|^[0-9a-fA-F]{6}$|^[0-9a-fA-F]{8}$/.test(hexCandidate)) {
      const rgb = hexToRgb(hexCandidate);
      const hex = rgbToHex(rgb);
      const { match, distance } = findClosestNamed(rgb);
      return {
        name: distance === 0 ? match.name : match.name,
        hex,
        rgb,
        matchType: distance === 0 ? "exact" : "closest"
      };
    }

    // 3. CSS colour formats: rgb(), rgba(), hsl(), hsla(), or any valid CSS colour keyword
    const looksLikeCssFunc = /^(rgba?|hsla?)\s*\(/i.test(trimmed);
    const looksLikeKeyword = /^[a-zA-Z]+$/.test(trimmed);
    if (looksLikeCssFunc || looksLikeKeyword) {
      const rgb = parseViaCanvas(trimmed);
      if (rgb) {
        const hex = rgbToHex(rgb);
        const { match, distance } = findClosestNamed(rgb);
        return {
          name: looksLikeKeyword && distance > 0 ? titleCase(trimmed) : match.name,
          hex,
          rgb,
          matchType: distance === 0 ? "exact" : "closest"
        };
      }
    }

    return null;
  }

  function titleCase(str) {
    return str
      .trim()
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function applyThemeForSwatch(rgb, hex) {
    const root = document.documentElement.style;
    const luminance = getRelativeLuminance(rgb);
    const isLight = luminance > 0.45;

    root.setProperty("--active-colour", hex);
    root.setProperty("--active-glow", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isLight ? 0.28 : 0.4})`);

    if (isLight) {
      root.setProperty("--swatch-ink", "#111827");
      root.setProperty("--swatch-muted", "rgba(17, 24, 39, 0.72)");
      root.setProperty("--swatch-pill-bg", "rgba(17, 24, 39, 0.08)");
      root.setProperty("--swatch-pill-hover", "rgba(17, 24, 39, 0.14)");
      root.setProperty("--swatch-pill-border", "rgba(17, 24, 39, 0.12)");
    } else {
      root.setProperty("--swatch-ink", "#ffffff");
      root.setProperty("--swatch-muted", "rgba(255, 255, 255, 0.82)");
      root.setProperty("--swatch-pill-bg", "rgba(255, 255, 255, 0.18)");
      root.setProperty("--swatch-pill-hover", "rgba(255, 255, 255, 0.28)");
      root.setProperty("--swatch-pill-border", "rgba(255, 255, 255, 0.24)");
    }
  }

  function renderColour(result, { saveToHistory = true } = {}) {
    const hsl = rgbToHsl(result.rgb);
    const rgbString = `rgb(${result.rgb.r}, ${result.rgb.g}, ${result.rgb.b})`;
    const hslString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

    currentColour = {
      name: result.name,
      hex: result.hex,
      rgb: rgbString,
      hsl: hslString
    };

    applyThemeForSwatch(result.rgb, result.hex);
    elements.picker.value = result.hex;
    elements.pickerPreview.style.backgroundColor = result.hex;
    elements.colourName.textContent = result.name;
    elements.colourHexLarge.textContent = result.hex;
    elements.hexValue.textContent = result.hex;
    elements.rgbValue.textContent = rgbString;
    elements.hslValue.textContent = hslString;
    elements.matchBadge.textContent = result.matchType === "exact" ? "Exact match" : "Closest match";

    clearError();

    if (saveToHistory) {
      pushHistory(result.hex, result.name);
    }
  }

  function showError(message) {
    elements.error.textContent = message;
    elements.error.hidden = false;
    elements.inputWrapper.classList.add("has-error");
  }

  function clearError() {
    elements.error.textContent = "";
    elements.error.hidden = true;
    elements.inputWrapper.classList.remove("has-error");
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, 1800);
  }

  async function copyText(text, button) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("Fallback copy");
      }
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }

    const label = button.querySelector(".copy-text");
    if (label) label.textContent = "Copied!";
    button.classList.add("is-copied");
    showToast(`Copied ${text}`);

    window.setTimeout(() => {
      if (label) label.textContent = "Copy";
      button.classList.remove("is-copied");
    }, 1400);
  }

  function getSuggestions(query) {
    const cleaned = query.trim().toLowerCase().replace(/grey/g, "gray");
    if (!cleaned || cleaned.startsWith("#") || cleaned.startsWith("rgb") || cleaned.startsWith("hsl")) {
      return [];
    }

    const startsWith = [];
    const wordStarts = [];
    const contains = [];

    for (const item of colours) {
      const normalized = item.lower.replace(/grey/g, "gray");
      if (normalized.startsWith(cleaned)) {
        startsWith.push(item);
      } else if (normalized.split(/\s+/).some((w) => w.startsWith(cleaned))) {
        wordStarts.push(item);
      } else if (normalized.includes(cleaned)) {
        contains.push(item);
      }
    }

    return [...startsWith, ...wordStarts, ...contains].slice(0, 7);
  }

  function renderSuggestions(list) {
    currentSuggestions = list;
    activeSuggestionIndex = -1;
    elements.suggestions.innerHTML = "";

    if (!list.length) {
      hideSuggestions();
      return;
    }

    list.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "suggestion-item";
      li.setAttribute("role", "option");
      li.dataset.index = String(index);

      const left = document.createElement("span");
      left.className = "suggestion-left";

      const dot = document.createElement("span");
      dot.className = "suggestion-dot";
      dot.style.backgroundColor = item.hex;

      const name = document.createElement("span");
      name.className = "suggestion-name";
      name.textContent = item.name;

      const hex = document.createElement("span");
      hex.className = "suggestion-hex";
      hex.textContent = item.hex;

      left.append(dot, name);
      li.append(left, hex);

      li.addEventListener("mousedown", (e) => {
        e.preventDefault();
        selectSuggestion(index);
      });

      elements.suggestions.appendChild(li);
    });

    elements.suggestions.hidden = false;
    elements.input.setAttribute("aria-expanded", "true");
  }

  function hideSuggestions() {
    elements.suggestions.hidden = true;
    elements.input.setAttribute("aria-expanded", "false");
    activeSuggestionIndex = -1;
  }

  function highlightSuggestion(index) {
    const items = elements.suggestions.querySelectorAll(".suggestion-item");
    items.forEach((el, i) => {
      el.classList.toggle("is-active", i === index);
      if (i === index) {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function selectSuggestion(index) {
    const item = currentSuggestions[index];
    if (!item) return;
    elements.input.value = item.name;
    elements.clearBtn.hidden = false;
    hideSuggestions();
    renderColour({
      name: item.name,
      hex: item.hex,
      rgb: item.rgb,
      matchType: "exact"
    });
  }

  function renderQuickChips() {
    elements.quickChips.innerHTML = "";
    QUICK_PICKS.forEach((pickName) => {
      const entry = nameIndex.get(normaliseKey(pickName));
      if (!entry) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";

      const dot = document.createElement("span");
      dot.className = "chip-dot";
      dot.style.backgroundColor = entry.hex;

      const text = document.createTextNode(entry.name);
      btn.append(dot, text);

      btn.addEventListener("click", () => {
        elements.input.value = entry.name;
        elements.clearBtn.hidden = false;
        hideSuggestions();
        renderColour({
          name: entry.name,
          hex: entry.hex,
          rgb: entry.rgb,
          matchType: "exact"
        });
      });

      elements.quickChips.appendChild(btn);
    });
  }

  function loadHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      return Array.isArray(saved) ? saved.slice(0, MAX_HISTORY) : [];
    } catch {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }

  function pushHistory(hex, name) {
    const filtered = history.filter((entry) => entry.hex !== hex);
    history = [{ hex, name }, ...filtered].slice(0, MAX_HISTORY);
    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    elements.historyList.innerHTML = "";
    if (!history.length) {
      elements.historySection.hidden = true;
      return;
    }

    elements.historySection.hidden = false;
    history.forEach((entry) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      btn.style.backgroundColor = entry.hex;
      btn.title = `${entry.name} (${entry.hex})`;
      btn.setAttribute("aria-label", `Select ${entry.name} ${entry.hex}`);

      btn.addEventListener("click", () => {
        elements.input.value = entry.name;
        elements.clearBtn.hidden = false;
        hideSuggestions();
        const parsed = parseColour(entry.hex);
        if (parsed) {
          renderColour({ ...parsed, name: entry.name }, { saveToHistory: true });
        }
      });

      elements.historyList.appendChild(btn);
    });
  }

  async function loadExternalColours() {
    if (window.location.protocol === "file:") return;
    try {
      const response = await fetch("./colour.json");
      if (!response.ok) return;
      const data = await response.json();
      if (!Array.isArray(data) || !data.length) return;

      const valid = data
        .filter((item) => item && typeof item.name === "string" && /^#?[0-9a-fA-F]{3,8}$/.test(String(item.hex || "").trim()))
        .map((item) => ({
          name: item.name.trim(),
          hex: item.hex.trim().startsWith("#") ? item.hex.trim() : `#${item.hex.trim()}`
        }));

      if (valid.length) {
        colours = valid.map(enrichColour);
        nameIndex = buildNameIndex(colours);
        renderQuickChips();
      }
    } catch {
      // Keep fallback colours silently
    }
  }

  function bindEvents() {
    elements.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = elements.input.value;
      if (!raw.trim()) {
        showError("Please enter a colour name, HEX, RGB, or HSL value.");
        elements.input.focus();
        return;
      }

      const parsed = parseColour(raw);
      if (!parsed) {
        showError(`Couldn't recognise "${raw.trim()}". Try a name like "coral" or a code like "#FF6B6B".`);
        return;
      }

      hideSuggestions();
      renderColour(parsed);
    });

    elements.input.addEventListener("input", () => {
      const value = elements.input.value;
      elements.clearBtn.hidden = value.length === 0;
      clearError();

      const suggestions = getSuggestions(value);
      renderSuggestions(suggestions);

      // Live preview when the input matches a complete valid colour
      const parsed = parseColour(value);
      if (parsed) {
        renderColour(parsed, { saveToHistory: false });
      }
    });

    elements.input.addEventListener("keydown", (e) => {
      if (elements.suggestions.hidden || !currentSuggestions.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex + 1) % currentSuggestions.length;
        highlightSuggestion(activeSuggestionIndex);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
        highlightSuggestion(activeSuggestionIndex);
      } else if (e.key === "Enter" && activeSuggestionIndex >= 0) {
        e.preventDefault();
        selectSuggestion(activeSuggestionIndex);
      } else if (e.key === "Escape") {
        hideSuggestions();
      }
    });

    elements.input.addEventListener("blur", () => {
      window.setTimeout(hideSuggestions, 120);
    });

    elements.clearBtn.addEventListener("click", () => {
      elements.input.value = "";
      elements.clearBtn.hidden = true;
      clearError();
      hideSuggestions();
      elements.input.focus();
    });

    elements.picker.addEventListener("input", () => {
      const hex = elements.picker.value.toUpperCase();
      elements.input.value = hex;
      elements.clearBtn.hidden = false;
      const parsed = parseColour(hex);
      if (parsed) renderColour(parsed, { saveToHistory: false });
    });

    elements.picker.addEventListener("change", () => {
      const parsed = parseColour(elements.picker.value);
      if (parsed) renderColour(parsed, { saveToHistory: true });
    });

    elements.randomBtn.addEventListener("click", () => {
      const choice = colours[Math.floor(Math.random() * colours.length)];
      elements.input.value = choice.name;
      elements.clearBtn.hidden = false;
      hideSuggestions();
      renderColour({
        name: choice.name,
        hex: choice.hex,
        rgb: choice.rgb,
        matchType: "exact"
      });
    });

    elements.copyBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!currentColour) return;
        const format = btn.dataset.copy;
        const text = currentColour[format];
        if (text) copyText(text, btn);
      });
    });

    elements.clearHistoryBtn.addEventListener("click", () => {
      history = [];
      saveHistory();
      renderHistory();
    });
  }

  function init() {
    renderQuickChips();
    renderHistory();
    bindEvents();

    const starter = nameIndex.get("cornflowerblue") || colours[0];
    renderColour(
      {
        name: starter.name,
        hex: starter.hex,
        rgb: starter.rgb,
        matchType: "exact"
      },
      { saveToHistory: false }
    );

    loadExternalColours();
  }

  init();
})();
