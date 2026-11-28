(function () {
  const SYMBOLS = {
    times: "×", div: "÷", cdot: "·", pm: "±", mp: "∓", ast: "∗",
    leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", ne: "≠",
    approx: "≈", equiv: "≡", sim: "∼", propto: "∝", ll: "≪", gg: "≫",
    infty: "∞", degree: "°", circ: "°", ldots: "…", dots: "…", cdots: "⋯",
    rightarrow: "→", to: "→", leftarrow: "←", leftrightarrow: "↔",
    Rightarrow: "⇒", Leftarrow: "⇐", Leftrightarrow: "⇔", implies: "⇒",
    therefore: "∴", because: "∵", angle: "∠", perp: "⊥", parallel: "∥",
    in: "∈", notin: "∉", subset: "⊂", cup: "∪", cap: "∩",
    forall: "∀", exists: "∃", partial: "∂", nabla: "∇",
    sum: "∑", prod: "∏", int: "∫",
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε",
    theta: "θ", lambda: "λ", mu: "μ", pi: "π", rho: "ρ", sigma: "σ",
    tau: "τ", phi: "φ", omega: "ω",
    Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Pi: "Π",
    Sigma: "Σ", Phi: "Φ", Omega: "Ω",
    quad: " ", qquad: "  "
  };

  const SUPERSCRIPTS = {
    "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶",
    "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "=": "⁼",
    "(": "⁽", ")": "⁾", "n": "ⁿ", "i": "ⁱ"
  };

  const SUBSCRIPTS = {
    "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆",
    "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋", "=": "₌",
    "(": "₍", ")": "₎"
  };

  function wrap(text) {
    const t = text.trim();
    return /^[\w.]+$/.test(t) ? t : "(" + t + ")";
  }

  function script(text, table, prefix) {
    const chars = Array.from(text);
    if (chars.length && chars.every((c) => table[c])) {
      return chars.map((c) => table[c]).join("");
    }
    return chars.length === 1 ? prefix + text : prefix + "(" + text + ")";
  }

  function replaceSymbols(text, keepUnknown) {
    return text.replace(/\\([A-Za-z]+)/g, (match, name) => {
      if (Object.prototype.hasOwnProperty.call(SYMBOLS, name)) return SYMBOLS[name];
      return keepUnknown ? match : name;
    });
  }

  function mathToText(math) {
    let out = math;
    for (let i = 0; i < 5; i++) {
      out = out
        .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (m, a, b) => wrap(a) + "/" + wrap(b))
        .replace(/\\sqrt\s*\{([^{}]*)\}/g, (m, a) => "√" + wrap(a))
        .replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname)\s*\{([^{}]*)\}/g, "$1");
    }
    out = out
      .replace(/\\(?:left|right)(?![A-Za-z])/g, "")
      .replace(/\\[,;:! ]/g, " ")
      .replace(/\\([%$#&_{}])/g, "$1")
      .replace(/\^\{([^{}]*)\}/g, (m, a) => script(a, SUPERSCRIPTS, "^"))
      .replace(/\^([A-Za-z0-9+\-])/g, (m, a) => script(a, SUPERSCRIPTS, "^"))
      .replace(/_\{([^{}]*)\}/g, (m, a) => script(a, SUBSCRIPTS, "_"))
      .replace(/_([0-9])/g, (m, a) => script(a, SUBSCRIPTS, "_"))
      .replace(/[{}]/g, "");
    return replaceSymbols(out, false).trim();
  }

  function latexToText(text) {
    return replaceSymbols(
      text
        .replace(/\$\$([\s\S]+?)\$\$/g, (m, x) => mathToText(x))
        .replace(/\\\[([\s\S]+?)\\\]/g, (m, x) => mathToText(x))
        .replace(/\\\(([\s\S]+?)\\\)/g, (m, x) => mathToText(x))
        .replace(/\$([^$\n]*[\\^_=][^$\n]*)\$/g, (m, x) => mathToText(x))
        .replace(/\$([A-Za-z])\$/g, "$1"),
      true
    );
  }

  window.latexToText = latexToText;
})();
