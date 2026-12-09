---
title: 写作工具链
comments: true
tags:
  - LaTeX
  - Markdown
  - Typst
  - Essay
---

# 写作工具链

由于我经常向别人<del>传教</del>宣传好用的工具，并且**经常**有不同的人来找我询问各种工具的用法**而不是大模型**，所以我决定结合 Gemini Neon 来陈述一下不同工具链的使用方法，如下：

> "Premature optimization is the root of all evil."（过早优化是万恶之源。）
> —— Donald Knuth[^knuth]

写笔记、交作业、发论文，不同场景对排版的要求完全不同。对初学者来说，最忌讳一开始就去折腾最复杂的配置；按实际需求从轻量到重度逐步升级，才是最省心的路径。下面按 **Markdown → LaTeX → Typst** 的顺序，从入门难度、优缺点和具体工具链来拆解。

## 一、Markdown：日常笔记与纯内容记录

如果你平时只是上课记笔记、整理复习提纲或写博客，Markdown 是最值得先学的工具。

### 优缺点与语法难度

+ **语法极易上手**：核心语法（标题 `#`、列表 `-`、加粗 `**`、代码块 `` ` ``、链接）花十分钟就能背下来，几乎没有心智负担。
+ **比 Word 更适合记笔记**：上课节奏快，Word 很容易让你分心去调字体和缩进；Markdown 强迫你只关注内容本身，同时保持文档高度结构化，且纯文本格式天然方便搜索和 Git 备份。
+ **局限性**：不擅长精细控制分页、多栏和复杂出版级版式。

### 关于 TeX 数学公式与名词辨析

现代 Markdown 编辑器基本都原生支持用 `$ ... $` 插入数学公式，但初学者很容易把 **TeX**、**LaTeX** 和 **KaTeX** 这几个词混为一谈：

+ **TeX 家族**：高德纳开发的底层排版引擎（以及后来衍生出的 pdfTeX、支持中文的 XeTeX、LuaTeX 等），负责把文字和公式精准地算成页面坐标。
+ **LaTeX**：套在 TeX 外面的一层**宏包集合**，把晦涩的底层指令封装成了 `\section`、`\begin{document}` 这样方便人类书写的文档结构；平时大家口头上说“写 TeX”，绝大多数时候指的其实是写 LaTeX。
+ **KaTeX**[^katex]：它**不是**完整的排版引擎，而是一个跑在浏览器/前端里的**轻量数学公式渲染库**（同类还有 MathJax）。你在 Markdown 里写公式时，软件只是借用了 TeX 的公式语法，由 KaTeX 直接在界面上秒级渲染出来，并不需要在电脑上安装笨重的 TeX 引擎。

### 推荐软件

+ **[Obsidian](https://obsidian.md/)**：构建长期课程笔记库的首选，支持实时预览（Live Preview）、双链以及自定义 CSS 美化。
+ **Typora**：适合单文件所见即所得写作，打开即写，几乎零学习成本。
+ **Neovim / Vim**：习惯纯键盘和终端流的话，配合公式与 Markdown 渲染插件（如 `render-markdown.nvim`）同样能流畅记笔记。

## 二、LaTeX：学术排版与复杂文档的终极标准

当你开始写正式的课程论文、毕业设计，或者需要向学术期刊投稿时，Markdown 就不够用了，这时需要用到 LaTeX。

### 优缺点与语法难度

+ **语法偏繁琐**：充斥着大量反斜杠和成对环境（`\begin{...} ... \end{...}`），报错信息对新手非常不友好，本地环境动辄占用几个 GB，且文档变长后编译较慢。
+ **无可替代的优势**：公式、参考文献交叉引用、图表编号全部自动化，排版精度极高，而且几乎所有学术会议和高校学位论文都只提供 LaTeX 模板。

### 工具链演进心路历程

不同阶段没必要硬上最难的环境，按顺手程度逐步过渡即可：

+ **Overleaf（Easy 模式）**：打开网页就能写，免去本地装环境的折腾，适合新手入门和多人协作。
+ **VS Code + TeX Live**：嫌网页端卡顿或断网没法写时，在本地装好完整的 TeX Live 发行版，搭配 VS Code 的 `LaTeX Workshop` 插件，稳定省心。
+ **Neovim + Shell + 独立预览**：进阶键盘流方案，在 Neovim 里编辑，终端用 `latexmk` 监听编译，右侧分屏开一个支持自动刷新的轻量 PDF 阅读器（如 Sioyek 或 Zathura）。

### 学习路径（基本“毕业”路线）

学习 LaTeX 不需要从头啃手册，走完下面四步基本就能应对绝大多数场景[^lshort]：

+ **套用现成模板**：直接拿学校或别人写好的模板填内容，搞懂插图、制表和 BibTeX 参考文献怎么用。
+ **创建自己的模板**：开始研究页边距、字体和标题样式定制（思路和前端学写 CSS 很像），把内容和样式彻底拆开。
+ **学习作图库 TikZ**[^tikz]：用代码画矢量流程图、几何示意图和函数图像，保证图片字体和正文完全统一。
+ **按需查阅其他宏包**：用到算法伪代码、化学式或特殊定理框时现查文档，走到这一步这个软件基本就算毕业了。

## 三、Typst：兼顾现代语法与毫秒级反馈的新选择

如果你既嫌 Markdown 排版能力弱，又不想忍受 LaTeX 动辄十几秒的编译等待和冗长语法，**[Typst](https://typst.app/docs/)** 是目前最舒服的折中（甚至在非投稿场景下的替代）方案[^typst-cn]。

### 优缺点与语法难度

+ **语法清爽直观**：正文写法非常接近 Markdown，样式控制像写 CSS，脚本逻辑接近现代编程语言，报错定位精准，初学者上手比 LaTeX 快得多。
+ **毫秒级增量编译**：敲字的同时就能看到排版结果，写每周的数理作业和实验报告体验极佳。
+ **局限性**：作为较新的项目，第三方宏包生态还在积累中，且目前绝大多数期刊投稿仍强制要求 LaTeX。

### 推荐编辑与预览方案

除了官方网页版，本地写作推荐以下两种轻量分屏工作流：

+ **Neovim + LSP + WebView（深度双向预览）**：在 Neovim 中接入官方推荐的语言服务器 **[tinymist](https://github.com/Myriad-Dreamin/tinymist)**，并搭配 **[typst-preview.nvim](https://github.com/chomosuke/typst-preview.nvim)** 拉起本地 WebView 窗口。它最大的优点是**双向同步预览**——左侧移动光标时，右侧预览会自动平滑滚动到对应位置；点击右侧的某段文字或公式，左侧 Neovim 也会瞬间跳回对应的源码行，改长文档非常顺手。
+ **Zed + 内置 Shell WebView 分屏**：如果不想折腾 Neovim 插件，可以直接用 **[Zed](https://zed.dev/)** 安装 Typst 扩展获得补全和报错提示，然后在 Zed 内置终端里运行 `tinymist preview main.typ` 起一个本地 WebView，配合桌面分屏左写右看，开箱即用。

## 延伸阅读与参考

+ [Markdown Guide](https://www.markdownguide.org/)：简洁全面的 Markdown 语法速查指南。
+ [Overleaf Learn](https://www.overleaf.com/learn)：对初学者最友好的 LaTeX 分步教程与百科。
+ [一份不太简短的 LaTeX 2e 介绍（lshort-zh-cn）](https://github.com/CTeX-org/lshort-zh-cn)：中文社区最经典的 LaTeX 进阶参考书。
+ [Typst 中文文档](https://typst-doc-cn.github.io/docs/)：社区维护的中文版 Typst 官方文档与入门教程。

[^knuth]: Donald Knuth（高德纳）不仅是《计算机程序设计艺术》的作者，也是 TeX 排版系统的发明者。这句话出自其 1974 年的论文 *Structured Programming with go to Statements*。
[^katex]: KaTeX 官网与支持语法列表见 [katex.org](https://katex.org/)。
[^lshort]: 遇到宏包用法问题时，本地安装了 TeX Live 的用户也可以直接在终端执行 `texdoc <宏包名>` 查阅官方英文手册。
[^tikz]: TikZ 与 PGF 绘图示例及文档可参考 [tikz.dev](https://tikz.dev/)。
[^typst-cn]: Typst 导出最终成品时只需在终端执行 `typst compile main.typ` 即可生成 PDF。
