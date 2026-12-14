# 赵天辰个人主页预览

直接用浏览器打开 `preview/index.html`。本地预览服务仅绑定 127.0.0.1。如需重启，请在此目录运行以下命令。

```sh
python3 -m http.server 4377 --bind 127.0.0.1 --directory preview
```

- `home.html` 包含个人信息、新闻和报告。
- `build.mjs` 定义精选工作、论文链接和相册顺序。`papers.json` 保存论文题目和作者。修改后运行 `node build.mjs`。
- `preview/style.css` 和 `preview/site.js` 控制页面排版和交互。字体为本地 Newsreader（标题与正文）和 Inter（元信息），位于 `preview/fonts/`。
- 当前版本：单栏、暖白底、细线分节，右上角 EN/中文 切换（记忆在 localStorage，也可用 `?lang=zh`）。双语文本用 `.en`/`.zh` 标记，研究简介的中文写在 `build.mjs`。第二版备份在 `reference/second-version/`。
- `node shot.cjs <宽> <light|dark> <输出> <1=整页>` 单独截图。
- 启动本地服务后运行 `node test.cjs`，用 Chrome 验证交互并生成截图。

头像和相册来自本地 tianchen-zhao.github.io 项目。中英文简历采用 cv_tianchen 的 2026-12-09 版本。研究时间线、研究框架和个人兴趣链接仍指向现有网站。正式替换主页前需为前两处安排独立地址。预览包含个人联系方式，请勿直接公开整个目录。

- 字体/底色：默认 Source Serif 4 + Inter，白底。对比预览：`?style=news`（Newsreader 米色底）、`?style=newswhite`、`?style=sans`（全 Inter）。对比图见 `reference/type-compare.png`。
- 关键信息结构（参考 16 个学者主页，截图拼图在 `reference/academic-refs/`）：首屏身份行（清华 / Naive AI / 导师）、两条研究方向及代表作、求职提示框；研究列表在「代表工作」下按方向分组，在「全部」下按年份分组，每项有一行要点（`build.mjs` 中的 `facts`）。

## v6 (2026-12-13)
- Research = 4 clusters (`clusters` in build.mjs: title, years, description, key works with highlights, other works). The full list of 13 papers with citations is folded under "All publications".
- Hidden page restored locally: `beyond.html` (source) → `preview/beyond.html`, assets in `preview/assets/beyond/` (copied from the original repo's static/media, images resized; marvis.mp4 is 53 MB). Entry: the transparent "Beyond" nav link with a faint 🎁 (as on the old site), plus the footer link.
- Previous version backed up as reference/second-version/*.v5.*

## v7 (2026-12-13): shell veneer (idea from 0xffff.me)
- Bar: a shell prompt `tianchen@thu:~/<section>$` whose cwd follows the section in view; nav is `› research/ › news/ › photos/`, current one `»`.
- Section heads carry a faint path (`~/research/`); footer links are `cd .beyond/` and `cd ~`.
- Hidden page = dotfile `~/.beyond/` (opens with an `ls -a ~` terminal snippet). Mono font is the system stack (`--mono`), no new font files.
- Previous version backed up as reference/second-version/*.v6

## v8 (2026-12-13)
- Column widened 760 → 880 px (portrait 150 → 180 px).
- Prompt is `tianchen@{<Tsinghua seal>,<Naive AI mark>}:~$` (brace expansion = both affiliations). Tsinghua seal: Wikimedia Commons "Tsinghua University Logo.svg", rasterized to assets/org/tsinghua.png (64 px). Naive AI mark: naive.ai/icon.svg, inlined with fill=currentColor so it follows dark mode. Hover titles give the roles. ≤420 px: only the two logos + path.

## v9 (2026-12-13): work icons
- Every work shows its project's own icon (favicon/logo from its project page) in a white app-icon tile, in the clusters, the Also lines and the full list. Files: preview/assets/works/*.png (72 px). Map: `iconFile` in build.mjs.
- NaiveRT uses the Naive AI mark; PARO reuses PAROAttention's. db-SP, DyPIM, DSA have no project page → monogram tiles (`mono` in build.mjs).

## v10 (2026-12-13): less text
- Intro and job-market line cut to one sentence each; cluster descriptions to one short line; key works show only icon, name, venue and highlights (descriptions now only in the full list); news items shortened. Main text 474 → 318 words (EN). v9 backed up as *.v9.

## v11 (2026-12-13): cluster illustrations
- Clusters merged to 3: low-latency inference / EfficientML Co-design for VisualGen (StreamingVLA joins, as in the old framework's "Line 1") / early perception. Summaries rewritten as problem → approach.
- Each cluster has an ink-wash illustration in the spirit of dangxingyu.github.io blog covers (one ink gesture, one vermilion accent, a small seal), drawn as SVG by `illus/make.py` → preview/assets/illus/{infer,visualgen,perception}.svg:
  - infer 融: separate strokes (kernels) fuse into one stroke ending in a red dot (the token)
  - visualgen 序: scattered attention reordered into diagonal blocks of different tone (bit-widths), one vermilion low-bit tile
  - perception 疏: a sparse point cloud that implies a cube

## v12 (2026-12-13): illustrations restyled as figure plates
- The ink-wash look was too close to dangxingyu.github.io; replaced with the site's own language: thin linework on a dot grid, one accent-blue element, mono labels and a `fig.N` caption. Inlined SVG (illus/make.py → illus/out/*.svg, inlined by build.mjs) so colors follow light/dark.
  - fig.1 fuse: a row of kernels with launch gaps vs. one MegaKernel bar; its token arrives earlier (dotted line)
  - fig.2 reorder: scattered attention → block-diagonal after reordering, blocks in two tones (bit-widths), one blue block
  - fig.3 skip: isometric voxel grid with 7/216 voxels occupied, one blue
- Ink version kept in reference/ink-illus/.

## v13 (2026-12-13): "Blue" layer (mood from the THE GHOST IN THE SHELL 2026 ending, no imagery taken)
- Palette: blue-black ink, cobalt accent (#2338d8 light / #7088ff dark); dark mode is near-black navy with a faint top glow. Film grain overlay (body::after).
- `+` registration marks at the corners of framed things (`.reg`: portrait, figure frames). Portrait in blue duotone (`#duo` SVG filter), color on hover.
- Figures redrawn as glowing blue monitor panels (scanlines, grain, HUD readouts): illus/make.py. Section heads get a mono index (01–05); clusters are A/B/C.
- v12 files backed up as reference/second-version/*.v12
