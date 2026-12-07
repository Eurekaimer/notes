# Notes

个人学习笔记站，使用 Zensical 构建，主题基于 MkDocs-Material。

+ 在线阅读：[Eurekaimer 的 Notes](https://www.eurekaimer.icu/notes/)
+ 内容目录：[`docs/`](./docs/)
+ 站点配置：[`zensical.toml`](./zensical.toml)
+ 写作规范：[`AGENTS.md`](./AGENTS.md) 与 [渲染细则](./.agents/skills/zensical-rendering/SKILL.md)

## 目录结构

```text
docs/
  index.md         # 首页
  Analysis/        # 数学分析、实分析、泛函分析
  Algebra/         # 高等代数
  Probability/     # 概率论、随机过程
  Statistics/      # 数理统计、回归分析、运筹
  CS/              # 计算机课程
  Tech/            # 工具与环境
  WebSource/       # 资源汇总
  Physics/         # 大学物理
  images/          # 站内图片
  javascripts/     # 阅读统计、MathJax、Mermaid 等脚本
  stylesheets/     # 全站样式
tests/             # 构建扩展的单元测试
notes_extensions.py
zensical.toml
```

## 核心特性

| 项目 | 行为 |
| --- | --- |
| Callouts 换行 | 提示框正文直接回车即可换行，不需要行尾两个空格 |
| 全站字体 | 拉丁 Kalam，中文霞鹜文楷，代码 JetBrains Mono |
| 引用框 | 与正文左右对齐的粉色圆角框、同色系粗边、斜体 `cite` 标识 |
| 代码块 | 标注准确语言，自动显示语言名并进行语法高亮 |
| 首页卡片 | 桌面横排、手机竖排，链接兼容 `/notes/` 子路径 |
| 阅读统计 | 标题下显示字数和预计阅读时间，仅排除 Home 与 Friends Link |
| 数学公式 | MathJax 显式启用 `boldsymbol`，右侧目录中的标题公式也参与渲染 |
| 按需加载 | MathJax 与 Mermaid 由脚本从 `cdn.jsdelivr.net` 懒加载，不阻塞首屏 |
| 中文排版 | 中文与英文、数字、行内代码之间保留一个半角空格 |

字体与排版细则、目录归属和代码约定统一维护在 [`AGENTS.md`](./AGENTS.md)，渲染细节见 [`SKILL.md`](./.agents/skills/zensical-rendering/SKILL.md)。

## 本地预览与构建

```bash
uv sync
.venv/bin/zensical serve -a 127.0.0.1:8000
```

预览地址：<http://127.0.0.1:8000/notes/>。

先停止预览服务，再单独构建，避免两个进程同时修改 `site/`：

```bash
.venv/bin/zensical build --clean
```

`uv sync` 会安装本仓库的 `notes_extensions`；CI 对应使用 `pip install .`。`site/` 已入库，修改站点后需同步构建产物。新增页面需登记到 `zensical.toml` 的 `nav`。

提示框换行的回归测试：

```bash
.venv/bin/python -m unittest discover -s tests -p test_callout_breaks.py
```

本地 Python 3.12 曾在构建的 emoji 扩展中发生段错误。遇到此情况，可使用已验证的隔离环境构建，不修改原虚拟环境或 Zensical 版本：

```bash
uv run --isolated --no-project --python 3.11 --with . --with zensical==0.0.19 zensical build --clean
```
