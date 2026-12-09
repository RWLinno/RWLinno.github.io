# Weilin RUAN's Personal Website

Personal academic website for **Weilin RUAN (阮炜霖)**, built with Jekyll and deployed through GitHub Pages.

- Website: [rwlinno.github.io](https://rwlinno.github.io)
- Main content: profile, news, research, publications, academic service, awards, experiences, hobbies, and CVs
- Default language: English
- Bilingual interface: English / 中文; pages open in English, with manual switching for the current page

## 本次更新

- [x] 2026-12-09：将本人提供的最终中文版简历原样更新至 `file/CV_zh.pdf`，沿用主页下载入口；不改动英文 PDF，也不重新编译或发布本地尚未提交的 LaTeX 源码。
- [x] 2026-12-09：巴西 Travel 从计划改为 11 月 9—17 日的已完成旅行手记，依据旅行日志补齐双语行程并移除过时预算；从最新旅行图文选片中加入 8 张风景、建筑与动物照片，保留原比例，移除 EXIF/XMP/GPS，使用懒加载 WebP（合计约 1.52 MiB）。不上传个人照、原始相册、同行者信息或住宿细节；其他目的地不变。
- [x] 2026-12-07：修复 `/experiences/` 返回 404：为经历首页显式设置目录 permalink，统一导航、返回链接与 sitemap，保留 `/experiences.html` 自动跳转。部署前检查目录首页、两个详情入口与返回链接、旧地址重定向和静态资源；此项为本次故障的定向回归检查，不代表完整 QA-01 已执行。
- [x] 2026-12-07：经本人确认，发布 Knowin 双语概要卡片并接通 `/experiences/knowin/` 详情页，恢复页面构建与 sitemap。中文公司名统一为“诺因智能”；内容按主要职责、模型、训练评测、数据规模化、仿真策略与业务视觉推理组织。指标由 `_data/metrics.yml` 维护，保留论文对比范围，区分语料、留出集、交付量、基线复现与模型提升。原始飞书资料和逐项证据留在仓库外，未核验的附件不作为新成绩依据；ByteDance 内容及线上正式 CV PDF 不变。
- [x] 2026-12-07：ClueMem 的 Hao Li 与 Weilin Ruan 标注为共同第一作者，作者行显示 `*` 及中英文同等贡献说明。为 ClueMem、SEDformer、MedZERO、GenRouter、TS-Memory、MAS4TS 补充框架图，并新增机器人 ICL 综述及分类概览图；缩略图为本地 WebP、保留原比例、懒加载并支持查看大图，替代文本同步中英文。ClueMem 仅公开本人授权的 Figure 2，不上传全文；新综述按 arXiv 预印本记录，现有 5 篇置顶不变。
- [x] 2026-12-07：新增 AAAI 2027 简短录用动态与 ClueMem 条目；论文暂未公开，不上传 PDF、不展示私有投稿链接，不改动现有置顶。主站、ByteDance 经历页和 Travel 默认打开为英文（Travel 保留显式 `?lang=zh` 链接），不再恢复旧的中文语言偏好；明暗主题记忆不受影响。
- [x] 2026-11-24：新增 11 月“两篇论文被 KDD 2027 录用”的简短双语动态；Publications 先加入 SEDformer，录用状态及 9 位作者顺序以本人提供的录用截图为准，Paper 链接指向仍保留旧作者名单的 arXiv 版本。另一篇待提供信息后补充，不创建占位条目；现有 5 篇置顶保持不变。
- [x] Publications 默认不置顶；仅按 Anvil → RAST → ViST → ST-LoRA → Time-VLM 的顺序展示 5 篇代表作，首页与 Research 保持一致。Anvil 按 [arXiv 预印本](https://arxiv.org/abs/2610.21882) 补齐元数据，不推断投稿或录用状态。
- [x] 2026-10-23 fetch 后在最新 Travel 提交 `814626a` 上更新；新增 9 月 NeurIPS 2026 简短录用动态。已确认对应论文为 [MedZERO](https://arxiv.org/abs/2610.08327)，Research 补齐完整标题、7 位作者（Weilin Ruan 为第二作者）、摘要与 Paper 链接；代码仓库目前为空，暂不展示 Code 按钮。
- [x] 主站加入明暗主题切换：默认跟随系统，手动选择保存在浏览器，评论区同步切换。
- [x] 主页个人卡片新增双语 Travel journal / 旅行手记按钮，保留 Travel 原有的独立布局和检索限制。
- [x] 首页底部加入 Flag Counter 访客地图，滚动到附近才加载；本地预览与 DNT/GPC 隐私偏好不计数。
- [x] 修正 Giscus 的旧关闭标记并补齐已核验的 Discussions 分类 ID；留言板支持双语、主题同步和 GitHub / 邮件备用入口。
- [x] 将个人身份从 `Incoming PhD Student @ CUHK CSE` 更新为 `PhD Student @ CUHK CSE`。
- [x] 在 HKUST(GZ) 教育经历中补充 Yuxuan Liang 教授和 CityMind Lab。
- [x] 将 ViST 更新为 ACM MM 2026 录用论文，补齐 7 位作者的 OpenReview 链接及论文链接。
- [x] 在 Latest News 顶部加入 ViST 录用动态，并按时间重新排序新闻。
- [x] 将 Publications 页面升级为 Research，加入 Publications 与 Academic Service。
- [x] 保留 `/publications/` 旧地址并自动跳转到 `/research/`，避免旧链接失效。
- [x] 加入人工维护的中英文切换，不使用第三方机器翻译；目前覆盖全站导航、个人卡片、主页核心内容、Research 页面和页脚。
- [x] Academic Service 加入 EMNLP 与 TPAMI Reviewer，当前统一展示 10 个 Reviewer venues。
- [x] 采纳 NEWS-01：主页默认展示 6 条动态和 3 篇精简论文，其余内容可展开。
- [x] 采纳 A11Y-01：加入跳转正文、语义化标题、键盘菜单、44px 移动端触控目标、图片尺寸和 iframe 标题。
- [x] 采纳 PERF-01：移除 5 个第三方运行时脚本，将 Bootstrap 与 Font Awesome 改为本地静态资源，并排除未使用的旧模板资产。
- [x] 采纳 METRIC-01：主页人工统计统一由 `_data/metrics.yml` 提供，并记录 `last_verified`。
- [x] CV 预览版移除独立 Project Experience，将 VQA Cleaner、OnCallAgent 和 ST-LoRA 合并到对应实习/科研经历，并同步中英文引用量为 200+。
- [x] 将 GSTRL 更新为 CIKM 2026 录用论文，并新增 GenRouter 图像生成预印本到 Latest News、Research 与 CV 预览。
- [x] 8 月新增 IEEE TPAMI Reviewer 学术服务，并同步更新中英文 CV 预览源。

## 当前数据基线

以下数字来自仓库内容或主页现有公开口径，后续更新时应同时更新“数值”和“核验日期”。

| 指标 | 当前值 | 数据来源 / 说明 |
| --- | ---: | --- |
| Publication records | 21 | `_publications/` 中的记录数；2026-12-07 核验 |
| Publications with figures | 20 / 21 | 本轮新增 7 张框架 / 概览图，合计约 754 KiB；2026-12-07 核验 |
| 已录用 / 已发表论文记录 | 15 | 排除 4 条 Under Review 记录与 2 条 arXiv 预印本，包含 workshop 论文；另一篇新录用 KDD 论文尚未建档，不计入记录数；2026-12-07 核验 |
| Pinned publications | 5 | Anvil、RAST、ViST、ST-LoRA、Time-VLM；2026-10-23 核验 |
| Latest News | 28 | `_data/news.yml` 中的动态数；2026-12-07 核验 |
| Academic service venues | 10 | Research 页统一展示为 Reviewer，不标注年份 |
| 人工维护统计 | Canonical data source | citations、awards、followers 与核验日期统一存放在 `_data/metrics.yml` |
| 双语核心页面 | 3 / 8 | Home、Research、Guestbook；Travel 为独立双语页面 |
| 默认主页列表 | 6 条动态 / 3 篇论文 | 支持键盘操作的渐进展开，完整论文链接至 Research |
| 首页运行时 JavaScript | 1 个本地脚本 | 不再加载 jQuery、Lazy、Popper、Bootstrap JS、GitHub Buttons |
| Jekyll build | Pass | 2026-12-07 本地生产构建通过；21 条论文、5 篇置顶与双语共同一作标注核验通过；Ruby 3.3，Jekyll 3.9.5 |

## 待审批改善建议

这些项目**尚未执行**。请按编号逐条审批，例如回复：`批准 I18N-01 和 SEO-01`。

| 编号 | 优先级 | 建议 | 预期收益 | 验收方式 |
| --- | --- | --- | --- | --- |
| I18N-01 | P0 | 为 Awards、Hobbies、Experiences、Links、Biography 补齐人工中文内容（Guestbook 已完成） | 实现全站双语 | 8 / 8 内容页可一键完整切换 |
| DATA-01 | P0 | 为论文统一补充 `venue_full`、`accepted_date`、DOI、BibTeX、项目主页和代码状态字段 | 避免空链接、简称不一致和年份歧义 | 所有已录用论文字段完整率 100% |
| SEO-01 | P1 | 加入 Person、ScholarlyArticle、BreadcrumbList 的 JSON-LD 和统一 Open Graph 图片 | 改善搜索引擎与社交分享展示 | Rich Results 无结构化数据错误 |
| PUB-01 | P1 | Research 页增加按年份分组、作者角色标记和 BibTeX 下载 | 方便审稿人、合作者快速浏览和引用 | 论文可按年份定位，每条可复制标准引用 |
| ANALYTICS-01 | P2 | 在明确隐私策略后接入轻量、隐私友好的访问统计 | 获得真实访问量、来源和热门页面 | 可查看 PV、UV、来源、设备和热门页面 |
| CONTENT-01 | P2 | 更新 Biography 和 Experiences 中已经过时的阶段描述 | 保证身份、研究方向与时间线一致 | 与最新 CV 逐项核对，无过期描述 |
| QA-01 | P2 | 在 GitHub Actions 中加入 HTML 校验、内部链接检查和 Lighthouse CI | 防止以后更新引入坏链接或性能回退 | 每次 PR 自动检查，内部坏链接为 0 |

## 建议持续跟踪的质量指标

| 类别 | 指标 | 建议目标 |
| --- | --- | --- |
| Web Vitals | LCP / INP / CLS | ≤ 2.5 s / ≤ 200 ms / ≤ 0.1 |
| Lighthouse | Performance / Accessibility / Best Practices / SEO | 每项 ≥ 95 |
| 内容质量 | 论文元数据完整率 | 100% |
| 链接质量 | 内部坏链接 / 外部失效链接 | 0 / 每月检查 |
| 双语完整度 | 已完整翻译内容页 | 8 / 8 |
| 数据新鲜度 | citations、followers 等人工指标 | 90 天内核验 |
| 稳定性 | 浏览器控制台错误 | 0 |
| 移动端 | 320 px 宽度横向溢出 | 0 |

## 本地开发

```bash
bundle install
bundle exec jekyll serve
```

访问 `http://127.0.0.1:4000/`。生产构建与 GitHub Actions 一致：

```bash
JEKYLL_ENV=production bundle exec jekyll build
bundle exec ruby .github/scripts/check_experience_routes.rb _site
```

## 内容维护约定

- 新论文：在 `_publications/` 新建 front matter 记录；不要保留空的 Paper 或 Code 按钮。
- 共同一作：在 `co_first_authors` 中填写与 `authors` 完全相同的姓名，共享作者组件生成星号及双语说明；不要在姓名中硬编码星号，以免破坏本人姓名加粗与链接。
- 论文配图：填写 `cover`、`cover_alt_en`、`cover_alt_zh`，公开来源记录为 `cover_source`；优先使用原论文框架图或项目概览图，保留完整内容与比例，压缩为 WebP。未公开稿件只使用本人明确授权的图片，不上传原稿。
- 论文默认不置顶（`_config.yml` 中 `pinned: false`）；只有明确选定的代表作设置 `pinned: true` 和唯一的 `pin_order`，数值越小越靠前。首页与 Research 使用同一置顶顺序，其余论文按年份倒序；保留首页默认 3 篇、展开显示 5 篇的交互。
- 新动态：在 `_data/news.yml` 同时填写英文与人工校对后的中文。
- 新学术服务：更新 `_data/services.yml`；统一按 Reviewer 维护，不展示年份。
- 新界面文案：在 `_data/i18n.yml` 同时补充 `en` 与 `zh`，并在页面使用 `data-i18n`。
- 新的长期统计：只更新 `_data/metrics.yml`，并在需要时同步重新生成 CV，避免在页面和 README 中重复硬编码。
- Knowin 经历：`experiences.md` 展示双语概要与详情入口；`_data/knowin.yml` 的 `summary` 先说明职责，`highlights` 列代表成绩，`sections` 维护详情。概要用 `{metric_key}` 引用 `_data/metrics.yml` 的 `knowin` 指标，可用 `value_zh` 提供中文数量单位。详情在 `experiences/knowin/`，专属资源在 `assets/knowin/`，复用 ByteDance 的字体、配色和阅读布局；页面默认英文，支持中文与明暗切换。新增实质内容仍须本人审核。原始证据、服务器路径及内部资料留在仓库外；未逐项核验的嵌入表格、图片和附件不得作为新成绩依据。

## 主题、访客地图与留言板

- 主题变量集中在 `assets/css/global.css`，切换逻辑在 `assets/js/common.js`，首屏偏好在 `_layouts/default.html` 提前应用。主站使用原有 Lato / Raleway / Noto Sans SC，浅色保留蓝白配色，深色使用蓝灰背景；Travel 保持独立风格。
- 地图配置位于 `_config.yml` 的 `visitor_map`；公开统计页为 [Flag Counter](https://info.flagcounter.com/nc1A)，从 2026-10-23 建立起累计，包含服务创建时的初始化访问，不能代表历史访问量。未提供邮箱注册管理账号。仅正式域名加载计数图片；主题和语言切换不重新请求图片。统计代表实际加载地图的访问，非全站 PV / UV，地理位置为 IP 推断。
- 地图接近视窗时向 Flag Counter 请求图片；浏览器会向该服务发送通常的网络请求信息（含 IP、User-Agent 与来源站点）。页面展示第三方统计说明，并尊重 DNT / GPC。失败时提供统计页链接，不显示虚构访客数据。
- Giscus 使用已启用的 `RWLinno/RWLinno.github.io` Discussions 与 `Announcements` 分类，固定 `specific: Guestbook` 映射，避免中英文、标题或 URL 尾斜杠造成重复讨论。首次真实留言或回应会自动创建讨论。前端不包含 GitHub token；`assets/js/guestbook.js` 同步语言和主题，并提供加载失败提示。不要为了验收发布测试留言。
- 本轮验收：生产构建通过；浏览器验证评论输入区 / 登录入口、语言与主题同步、偏好跨页保留、移动菜单与 Esc 关闭、动态 6 条 / 论文 3 条默认缩略。修复平板宽度下页脚长邮箱造成的横向溢出；未发送测试留言。

## 照片墙与采访式 Biography 规划（待补充素材后实施）

已确认以**科研与职业经历**为主线：用真实场景和具体贡献串联研究方向、代表工作与实习经历，帮助潜在合作者和招聘方理解论文、履历之外的思考。照片墙独立成页，Biography 采用问答长文；主页只放精简入口，不增加大面积开屏动画。旅行作为补充入口链接至 Travel，不作为首批照片墙的主体。

| 模块 | 内容与呈现 | 素材 / 确认项 |
| --- | --- | --- |
| 照片墙 | 桌面 3 列、平板 2 列、手机 1 列的留白网格，按“研究与学术交流 / 实习与工程实践 / ACM 与成长”筛选；每张配日期、场合、简短中英图注 | 首批建议本人选择 6–9 张：报告 / 海报 / 会议、获准公开的团队合照或演示、ACM 竞赛；不以风景照填充缺失素材 |
| 照片详情 | 点击查看大图，支持左右切换、Esc 关闭、键盘焦点返回；图注说明本人角色，可链接相关论文、公开项目或经历 | 拍摄时间、地点、本人贡献、照片使用许可及合照人物公开意愿；公司材料需确认可公开，原图保留本地，仅发布无 EXIF 的 WebP 副本 |
| Biography 开头 | 姓名、当前身份、两三句研究定位与一张本人选定的人像；简要时间线串联 ACM、研究训练、实习与博士阶段 | 人像、关键转折点及准确时间；研究定位由本人确认 |
| 采访正文 | 按“研究起点 → 代表工作 → 工业实践 → 下一步”展开，每问建议中文 80–150 字，再人工整理英文；配少量相关照片，以章节锚点定位 | 本人提供事实和观点，重点区分团队成果与个人贡献；不虚构动机、研究主导权或业绩，不披露公司内部数据 |
| 结尾 | 当前研究问题、期望的基础模型实习 / 合作方向与联系入口 | 期望研究方向、可公开的求职意向及合作形式 |

建议先回答下面 6 个问题，不必一次写完；可以从最有话想说的 2–3 个开始：

1. ACM / 算法竞赛训练给你的研究与工程能力带来了什么？哪个具体经历促使你走向 AI 研究？
2. 从时空预测到多模态、基础模型和具身智能，你关注的问题有哪些延续，又有哪些转变？
3. 以 MedZERO 或一篇第一作者论文为例：你具体负责什么，最关键的判断和最难的验证是什么？请区分自己的贡献与团队成果。
4. 在 Knowin 的数据合成与校验 Pipeline、具身模型评测工作中，哪项可公开的实践最能体现你的方法？如何判断数据或评测体系确实有效？
5. ByteDance 的工程实践如何影响你做研究的方式？选一个可公开的问题，说明约束、解决过程和可核实的结果。
6. 下一阶段最想研究哪个基础模型问题？希望在实习或合作中承担什么角色、与怎样的团队共事？

实施顺序：科研与职业主线已确认 → 收集首批照片及图注、任选 2–3 题回答 → 整理中文内容并核对个人贡献与公开范围 → 中英文校对 → 制作照片墙及 Biography → 桌面 / 手机、主题、键盘、图片体积验收 → 发布。素材未齐前保留为规划，不发布占位照片或代写经历。维护说明继续只放本 README；不新增方案文档。

## CV 维护

- 仓库中的 `CV/` 是唯一维护源；Downloads 目录中的旧副本不再同步。
- `CV/cv.tex` 是面向基础模型研究实习的英文两页预览源，按教育、实习/科研、论文、竞赛、荣誉、技术能力、学术服务与本科经历的优先级展示；论文条目应保持统一字体与条目格式，独立项目章节默认不编译。
- `CV/CV_zh.tex` 是中文两页预览源，结构和关键信息应与英文版同步更新。
- `file/CV_en_preview.pdf` 和 `file/CV_zh_preview.pdf` 仅供审批，不替换网站当前链接的正式 CV；审批通过后再发布为正式版。

```bash
cd CV
latexmk -xelatex cv.tex
latexmk -xelatex CV_zh.tex
```
