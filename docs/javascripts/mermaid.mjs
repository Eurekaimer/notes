// Mermaid 体积约 1.8 MB，全站却只有个别页面用图。原先在模块顶部静态 import，
// 等于每页都下载一遍；改为探测到 .mermaid 代码块时才动态 import。
const MERMAID_URL = "https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs";
const ELK_URL = "https://cdn.jsdelivr.net/npm/@mermaid-js/layout-elk@0.2.3/dist/mermaid-layout-elk.esm.min.mjs";

let loading = null;
let real = null;
let seq = 0;
let running = null;

// 真实模块到达前，主题可能已经通过 window.mermaid 下发 initialize/render 调用，
// 这里先排队，等模块就绪后按顺序补放。
const queued = [];
// 主题已经发起的渲染，等它们结束再兜底，避免两边同时替换同一个代码块。
const pending = new Set();

const stub = {
  initialize(config) {
    if (real) real.initialize(config);
    else queued.push(config);
  },
  render(id, text) {
    const rendering = load().then((mermaid) => mermaid.render(id, text));
    pending.add(rendering);
    const forget = () => pending.delete(rendering);
    rendering.then(forget, forget);
    return rendering;
  },
};

function load() {
  if (!loading) {
    loading = Promise.all([import(MERMAID_URL), import(ELK_URL)]).then(([mermaidModule, elkModule]) => {
      real = mermaidModule.default;
      real.registerLayoutLoaders(elkModule.default);
      real.initialize({
        startOnLoad: false,
        securityLevel: "loose",
        layout: "elk",
      });
      for (const config of queued) real.initialize(config);
      queued.length = 0;
      // 主题只在 window.mermaid 未定义时才自己去 unpkg 拉一份，占位对象能拦住这次重复下载。
      window.mermaid = real;
      return real;
    });
  }
  return loading;
}

function hasMermaid() {
  return document.querySelector("pre.mermaid, .mermaid") !== null;
}

async function renderLeftovers() {
  const mermaid = await load();
  await Promise.allSettled([...pending]);
  // 主题支持 Mermaid 时会把 <pre> 换成 shadow DOM，这里只剩它没处理到的块。
  for (const block of document.querySelectorAll("pre.mermaid:not([data-mermaid-rendered])")) {
    if (!block.isConnected) continue;
    block.dataset.mermaidRendered = "1";
    try {
      const { svg } = await mermaid.render(`mermaid-${Date.now()}-${seq++}`, block.textContent ?? "");
      const host = document.createElement("div");
      host.className = "mermaid";
      host.attachShadow({ mode: "closed" }).innerHTML = svg;
      if (block.isConnected) block.replaceWith(host);
    } catch (error) {
      delete block.dataset.mermaidRendered;
      console.warn("Mermaid 渲染失败：", error);
    }
  }
}

function boot() {
  if (!wanted && !hasMermaid()) return;
  if (!running) {
    running = renderLeftovers()
      .catch((error) => console.warn("Mermaid 加载失败：", error))
      .finally(() => (running = null));
  }
}

// 模块脚本一定在 DOMContentLoaded 之前执行，此刻代码块还没有被主题改写。
const wanted = hasMermaid();

// 主题发现 window.mermaid 未定义时会自己去 unpkg 拉一份 1.8 MB 的 UMD 包；
// 这里同步放一个不含网络请求的占位对象，把下载权收回本模块。
// 占位对象留在所有页面上（只是普通对象），真正的模块仍按需加载。
if (typeof window.mermaid === "undefined") window.mermaid = stub;

if (typeof document$ !== "undefined") document$.subscribe(boot);
else document.addEventListener("DOMContentLoaded", boot, { once: true });
