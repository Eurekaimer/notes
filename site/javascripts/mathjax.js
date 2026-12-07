(() => {
  window.MathJax = {
    loader: {
      load: ["[tex]/boldsymbol"],
    },
    tex: {
      packages: { "[+]": ["boldsymbol"] },
      inlineMath: [["\\(", "\\)"]],
      displayMath: [["\\[", "\\]"]],
      processEscapes: true,
      processEnvironments: true,
    },
    options: {
      ignoreHtmlClass: ".*|",
      processHtmlClass: "arithmatex",
    },
  };

  const SCRIPT_ID = "mathjax-script";
  const SRC = "https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-mml-chtml.js";
  let injected = false;

  function markOutlineMath() {
    // TOC 保留公式分隔符，但剥掉了正文的 arithmatex 包装。
    for (const label of document.querySelectorAll(".md-nav--secondary .md-ellipsis")) {
      const text = label.querySelector(".md-typeset") || label;
      if (/\\[([]/.test(text.textContent)) text.classList.add("arithmatex");
    }
  }

  function loaded() {
    return Boolean(window.MathJax?.startup?.output);
  }

  function hasForeignScript() {
    // 兼容仍由配置静态引入 MathJax 的构建：已有一个加载器时不要重复下载。
    return Boolean(document.querySelector('script[src*="tex-mml-chtml"]:not(#' + SCRIPT_ID + ')'));
  }

  function loadMathJax() {
    if (injected || hasForeignScript()) return;
    injected = true;
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = SRC;
    script.async = true;
    document.head.append(script);
  }

  function typeset() {
    markOutlineMath();
    // 数学页才付 MathJax 的下载与排版成本，纯文字页保持 0 KB。
    if (!document.querySelector(".arithmatex")) return;
    if (!loaded()) {
      loadMathJax();
      return;
    }
    MathJax.startup.output.clearCache();
    MathJax.typesetClear();
    MathJax.texReset();
    MathJax.typesetPromise();
  }

  if (typeof document$ !== "undefined") document$.subscribe(typeset);
  else window.addEventListener("load", typeset, { once: true });
})();
