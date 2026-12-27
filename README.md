# 游戏研习室 · 开源分发包

**游戏研习室**是一份写给想系统了解游戏行业、尤其是 AI+游戏 前沿的读者的中文互动教材：主修《游戏行业研究》，同时用策划、运营、美术三门岗位课补齐业务底座。它包含 4 门课、12 章完整教材、12 幅原创图解、65 个可点开的中英术语与 30 项已核对的来源，支持搜索、划线、书签、私人笔记、Markdown 导出与阅读位置恢复。你可以**解压后直接双击 `index.html` 离线阅读**，也可以把它作为 DeepSeek Harness 原生插件使用，或部署成公开的静态网页。

![游戏研习室预览：书页上方升起三张前沿研究卡片](./docs/preview.png)

当前版本：**1.0.1** · 许可：**MIT** · 原始资料核验基线：**2026-12-26**

## 一分钟上手

- **只想阅读**：解压整个 ZIP，保持文件和文件夹的相对位置不变，用新版 Edge 或 Chrome 双击根目录的 [`index.html`](./index.html)。无需安装 Node.js、无需构建、无需联网，也无需启动服务器。
- **想发一个网页链接**：把解压目录里的**全部文件**上传到 GitHub Pages、Cloudflare Pages、Netlify 或任意静态托管，入口就是根目录的 `index.html`；页面资源全部使用 `./` 相对路径。
- **想装进 DeepSeek Harness**：在 DSH 的「插件 → 添加插件 → 安装第三方插件」中填写**解压后的整个文件夹路径**，详见下方 [DeepSeek Harness 安装](#安装到-deepseek-harness)。

> 请始终保留整个目录，不要只复制 `index.html` 或只上传 `plugin.json`。推荐解压后把顶层文件夹命名为 `game-study-room`。

## 平台兼容性先说清楚

| 平台 | 本包提供什么 | 当前状态 |
| --- | --- | --- |
| **DeepSeek Harness** | 原生 Host + Client bundle（`package.json`、`cordis.patch.yml`、`index.js`、`client.js` 等） | 可安装。目标版本 `0.3.0-rc.4`，`engines.dsh: ^0.3.0-rc.4` |
| **Kimi** | 根目录静态网页版 | **未提供 Kimi 原生插件适配器**；可在 Kimi 中分享网页链接，或把链接/文件交给 Kimi 辅助研读 |
| **豆包** | 根目录静态网页版 + 通用索引 `plugin.json` | **未提供豆包原生插件适配器**；`plugin.json` 不是可直接提审的豆包插件包 |
| **Work Buddy** | 根目录静态网页版 + 通用索引 `plugin.json` | **未提供 Work Buddy 原生技能/插件适配器**；不能当作它的原生技能包导入 |

`plugin.json` 是按通用 [Agent Plugins 1.0.0 清单格式](https://agent-plugins.org/schemas/1.0.0/plugin.schema.json) 生成的**跨平台索引与元数据**：记录名称、版本、描述、作者、各运行入口与配置项。它不替代任何平台自己的原生清单——DSH 实际读取的是 `package.json` 与 `cordis.patch.yml`。三个非 DSH 平台的原生格式要求与可行用法在各自安装板块中说明。

## 项目结构与每个文件的作用

```text
game-study-room/
├── index.html                 # 静态网页入口；相对路径，双击即可用
├── config.js                  # 静态网页唯一配置：可选更新 API 地址与 Bearer 凭据
├── plugin.json                # 跨平台插件索引/元数据（Agent Plugins 1.0.0）
├── README.md                  # 本说明
├── app.js                     # 静态网页程序：已内嵌 React、样式、12 章教材、图解与基线
├── manifest.webmanifest       # PWA 清单（部署到 http(s) 后可“安装到桌面/添加到主屏幕”）
├── sw.js                      # 可选离线缓存 Service Worker（仅 http/https 生效）
├── build-id.txt               # 静态站构建号
├── icons/                     # 网页图标：SVG、192px、512px PNG
├── package.json               # DeepSeek Harness 原生包清单；engines、exports、bundle 入口
├── cordis.patch.yml           # DSH Loader 补丁，插入 game-study-room 插件行
├── index.js                   # DSH Host 入口：只注册一条用户点击后才调用的手动更新路由
├── client.js                  # DSH 客户端 bundle：侧栏入口与主界面
├── icon.svg                   # DSH 插件管理器图标
├── locale/{zh,en}.json        # DSH 插件管理器的中英文标题、说明、详情指向
├── docs/
│   ├── CONFIG.md              # config.js 详细说明与兼容更新接口的数据契约
│   ├── DETAIL.md / DETAIL.zh.md # DSH 插件详情页的图文预览
│   ├── preview.svg / preview.png # 功能预览图
│   ├── SOURCES.md             # 30 项原始资料的逐项核验边界
│   └── DEVELOPMENT.md         # 打包前的开发与验证记录（历史资料，以本 README 为准）
├── src/                       # 教材正文、图解、界面、样式与工具源码
├── scripts/                   # 构建、生成图标/来源台账、本地静态服务、发布打包脚本
├── tests/                     # 内容、知识/路由、Edge 浏览器、单文件与发布包自动化测试
├── web/                       # PWA 子目录副本（DSH 旧入口兼容；根目录才是标准静态入口）
├── 游戏研习室-网页版.html    # 额外附带的单文件离线副本，可直接发给朋友
├── LICENSE                    # MIT（原创代码与教材）
├── THIRD_PARTY_NOTICES.md     # React/ReactDOM 等第三方说明
└── pnpm-lock.yaml             # 开发依赖锁文件
```

`node_modules/`、浏览器截图、测试临时目录、旧分享包和本机路径配置**不在**开源分发包中。`app.js`、`client.js`、`index.js` 已是构建好的运行文件，普通用户不需要执行 `pnpm install`。

## 离线可用功能

以下能力只依赖随包的根目录静态文件（`index.html`、`app.js`、`manifest.webmanifest`、`icons/` 等），**不需要后端、API 地址或密钥**：

- 阅读完整 4 门课、12 章、12 幅图解；查看 65 个术语、30 项来源与内置的 AI+游戏 前沿基线。
- 中文/英文全文搜索、章节导航、字号调整、上一章/下一章、章节内链接。
- 选中文字划线、为当前段落加书签、写/编辑/删除私人笔记、从上次停留的段落继续。
- 把笔记、书签、划线与全部来源导出为 Markdown。
- 部署到 http(s) 后，首次在线打开可由 Service Worker 缓存阅读外壳，之后断网刷新仍可阅读；直接双击 `index.html` 不依赖 Service Worker，本来就能离线运行。

个人记录保存在**当前浏览器的 localStorage**（键 `game-study-room:v1`，前沿快照键 `game-study-room:knowledge:v1`）。它不会上传到服务器，也不会在浏览器、设备、DSH 与静态网页之间自动同步；清除站点数据或更换浏览器前，请先导出 Markdown。打开「原始资料」里的外部链接需要联网。

## 需要配置 API 才能用的功能

唯一需要联网与额外配置的功能是首页的 **「自动更新知识」**：它请在用户手动点击时联网检索最新公开材料，再让模型重写首页的 AI+游戏 前沿快照；不会改教材、图解、术语、书签、笔记或划线，也没有任何定时任务。

| 使用方式 | 自动更新知识是否可用 | 如何配置 |
| --- | --- | --- |
| 双击根目录 `index.html`（默认 `config.js` 留空） | **不可用**。界面明确显示「独立网页版当前是离线阅读模式」，不会发更新请求；其余阅读功能完整可用 | 无需配置 |
| 独立网页版 + 自建兼容更新服务 | 可用 | 在 `config.js` 填 `updateApiUrl`；若服务要求 Bearer 凭据，再填 `updateApiKey` |
| DeepSeek Harness 原生插件 | 可用，使用 DSH 当前账号的默认模型与联网检索 | **不用改 `config.js`**；Host 内置 `POST /game-study-room/api/update` |

### 配置 `config.js`（仅静态网页版）

1. 用任意文本编辑器打开根目录的 `config.js`，保持它是一个 JavaScript 文件、文件名不变。
2. 默认内容如下，两项都空即纯离线：

   ```js
   window.GAME_STUDY_ROOM_CONFIG = Object.freeze({
     updateApiUrl: '',
     updateApiKey: '',
   });
   ```

3. 接入自己的服务时填写地址（`https://` 或同源相对地址；不要填 DSH 的跨源路由地址）：

   ```js
   window.GAME_STUDY_ROOM_CONFIG = Object.freeze({
     updateApiUrl: 'https://your-service.example/api/game-study-room/update',
     updateApiKey: '', // 可选；需要 Authorization: Bearer <key> 时才填
   });
   ```

4. 保存、刷新根目录 `index.html`，再点顶栏或首页的「自动更新知识」。浏览器只会向 `updateApiUrl` 发一个 `POST`，字段与返回格式见 [配置与接口契约](./docs/CONFIG.md)。若使用 GitHub Pages 等公开托管，Service Worker 会对 `config.js` 采用联网优先、离线回退已缓存版本。
5. **安全边界**：`config.js` 是公开静态文件，任何人都能查看；不要把长期私钥、账号密码或含敏感权限的令牌写进去。`updateApiKey` 只适合可撤销的公开/短期令牌，真正保密的密钥应放在你自己的服务端，由浏览器调用你的代理。不要把含凭据的配置提交到 Git 或分享给他人。

自动快照是模型依据搜索摘要整理的**待核验初稿**，可能偏差或过时；请点开原始来源确认，不要直接当作行业基准或投资依据。第一次在 DSH 中点击更新可能消耗你的模型与联网检索额度。

## 安装到 DeepSeek Harness

适用客户端：**DeepSeek Harness 桌面端 0.3.0-rc.4**（本包实测与声明版本；`engines.dsh: ^0.3.0-rc.4`）。普通 DeepSeek 网页版或手机 App 不能安装本插件的原生版本。

1. 把收到的开源分发包完整解压到一个本地目录，例如 `E:\game-study-room`。解压后顶层应能直接看到 `package.json`、`cordis.patch.yml`、`index.js`、`client.js`。
2. 打开 DeepSeek Harness 桌面端。在左侧栏点击 **「插件」**。
3. 点 **「添加插件」**，再选 **「安装第三方插件」**。
4. 在「包名或地址」输入框填写**上一步那个顶层文件夹的完整路径**，例如 `E:\game-study-room`。不要填写 ZIP 文件本身，不要填 `plugin.json` 或 `package.json` 的文件路径，也不要只填 `index.html`。
5. 点 **「安装」**，阅读提示并确认。插件会运行本地代码，只安装来自可信来源的版本。
6. 安装后，在左侧栏的 **「游戏行业」** 分组找到 **「游戏研习室」**并点击；若分组折叠或没有立刻出现，可在「更多」里找、刷新侧栏，或完全退出并重启 DSH。也可以在「插件」里确认 `@local/game-study-room` 已启用。
7. 主区域进入学习首页后点「开始阅读」即可。默认阅读不联网、不请求模型。需要更新前沿快照时，点顶栏或首页的 **「自动更新知识」**；它使用你当前 DSH 的默认模型与联网检索，不需要在 `config.js` 配置密钥。

**格式要求与注意**：DSH 原生插件不是靠 `plugin.json` 安装的，而是靠 `package.json` 里的 `dsh.bundle.patch: ./cordis.patch.yml`、`exports` 以及 `index.js`/`client.js`。`package.json` 的 `name` 是本地包标识 `@local/game-study-room`，`private: true` 表示不发布到公共 npm；对外分发用本 ZIP。若已装同名旧版，先在「插件」里卸载旧版再安装本文件夹；升级后如果没有看到新界面，完全退出重启 DSH。插件阅读不依赖额外 npm 依赖；`react`/`react-dom` 由 DSH 客户端提供，静态网页的 `app.js` 则自带 React。

## 安装到 Kimi

> 以下步骤按该平台通用方式整理，如有出入请以平台最新文档为准。

**兼容性结论**：本包**不是 Kimi 原生插件**，`plugin.json` 也不是 Kimi 托管智能体的插件清单。因此不要去 Kimi 的插件/智能体后台把它当原生 ZIP 发布并期待出现一个「游戏研习室」应用；应使用随包的静态网页入口。

**方式 A｜浏览器直接使用（无需账号或 API）**

1. 解压整个 ZIP，确认顶层有 `index.html`、`app.js`、`config.js` 与 `icons/`。
2. 在你的电脑上用新版 Edge 或 Chrome 双击这个 `index.html`；或者在 Kimi 对话里粘贴同一网页的公开地址，由 Kimi 帮你打开/讲解。Kimi 客户端是否能内嵌打开外部网页取决于其当前版本，打不开时把链接复制到系统浏览器即可。
3. 页面进入后就是「游戏研习室」学习首页，点「开始阅读」。它不在 Kimi 的插件列表里显示，而是作为网页使用。
4. 要获得可分享的 https 链接，可按下文「部署为公开静态网页」上传整个目录，再把地址粘贴到 Kimi 对话。书签/笔记保存在打开页面的那个浏览器里，不随 Kimi 账号同步。

**方式 B｜如果你确实要做 Kimi 原生插件（需要二次开发）**

1. 按 [Kimi 官方插件文档](https://platform.kimi.com/docs/hosted-agents/plugins) 准备 ZIP；托管智能体自定义插件的压缩包**根目录必须有 `kimi.plugin.json`**，其中至少包含 `name`、`version`、`interface`，可带 `skills` 或 `mcpServers`。使用 `skills` 时每个技能目录要有 `SKILL.md`，并在 `interface.skillOverrides` 中提供展示名与描述。
2. 本开源包没有 `kimi.plugin.json`、`SKILL.md` 或 Kimi 可调用的 MCP 服务，所以不能直接完成这一步。需要另做适配并在 Kimi 控制台或 `kha` CLI 校验、创建插件、发布不可变版本；随后在托管智能体的配置中引用并发布/运行该智能体。
3. 这部分是原生开发路线，**本次交付未实现也未在 Kimi 账号中实测**；普通读者请直接用方式 A 的静态网页。

## 安装到 豆包

> 以下步骤按该平台通用方式整理，如有出入请以平台最新文档为准。

**兼容性结论**：本包**未提供豆包原生插件适配器**。根目录 `plugin.json` 是通用 Agent Plugins 索引，不含豆包可用的技能/MCP 能力，也没有完整豆包扩展字段；不要直接提交到豆包开发者后台。推荐直接使用静态网页版。

**方式 A｜浏览器直接使用（无需账号或 API）**

1. 解压整个 ZIP。进入解压目录，确认根目录能直接看到 `index.html`、`app.js`、`config.js`、`plugin.json` 与 `icons/`。
2. 用新版 Edge/Chrome 双击 `index.html`，或在豆包对话中发送网页的公开地址；如果豆包客户端有内置浏览器可让它打开，否则复制到系统浏览器。打开后看到「游戏研习室」学习首页，点「开始阅读」。
3. 想给别人一个链接时，按下文「部署为公开静态网页」把整个项目的**内容**上传到任意静态托管，把得到的 https 地址发给对方或粘贴到豆包对话。
4. 这是网页阅读，不是豆包原生插件，所以不会出现在豆包的插件/技能列表。笔记等只在打开页面的浏览器本地保存。

**方式 B｜若之后要正式发布豆包原生插件**

1. 按 [豆包插件包结构文档](https://open.feishu.cn/document/plugin-docs-center/build/mcp-server-development/plugin-development-spec/plugin-structure-and-configuration) 与 [插件开发流程](https://open.feishu.cn/document/skills-and-plugins/development-process/overview) 准备工程：插件根目录必须有 `plugin.json`，技能放在 `skills/<技能名>/SKILL.md`，可带 `mcp.json`、其他扩展配置与 `com.doubao/assets/` 图标等；在 `extensions["com.doubao"]` 下补展示名称、简介等字段，并经 `dbx` 校验、调试、打包提审。
2. 本包的 `plugin.json` 只有通用 schema 字段和 `org.game-study-room` 扩展索引，**没有** `extensions["com.doubao"]`、技能目录或 MCP 服务，不是可提审包。需要另外把教材封装为豆包技能/服务并在开发者后台创建、提审、内测上线；不是下载安装就能完成的步骤。
3. 这条路本次**未实现、未在豆包账号中实测**；非开发者请直接采用方式 A。

## 安装到 Work Buddy

> 以下步骤按该平台通用方式整理，如有出入请以平台最新文档为准。

**兼容性结论**：本包**不是 WorkBuddy 原生技能/插件**。它的消费端「上传技能」需要技能包结构，WorkBuddy Code / Enterprise 的原生插件清单也位于特定目录；本包的根 `plugin.json` 不能直接当作完整原生包导入。请用静态网页版，或把它作为要交给 WorkBuddy 处理的本地项目文件夹。

**方式 A｜浏览器直接使用／交给 WorkBuddy 辅助研读**

1. 解压整个 ZIP，顶层应直接能看到 `index.html`、`app.js`、`config.js`、`icons/` 与 `README.md`。
2. 在文件资源管理器中进入解压目录，用新版 Edge/Chrome 双击 `index.html`，即在「游戏研习室」首页开始阅读。这是本包直接支持的方式。
3. 如果想让 WorkBuddy 辅助你研读或二次整理，可在 WorkBuddy 桌面端的任务里选择这个项目文件夹作为工作目录/附件，再在对话中说明“请阅读 `README.md`，基于 `src/content/` 的教材做问答”；或把公开的静态网页链接发给它。是否可添加本地目录、读取附件取决于你的 WorkBuddy 产品版本与权限，需以客户端界面为准。
4. 要分享，按下文把整个静态目录部署后发送 https 地址。网页的笔记/书签仍只存在浏览器本地，不会由于接入了 WorkBuddy 就同步到账号。

**方式 B｜若之后要正式做成 WorkBuddy 原生扩展（需要二次开发）**

1. **消费端技能**：按 [WorkBuddy 官方技能文档](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market) 在左侧边栏点 **「专家·技能·连接器」→「技能」→「添加技能」→「上传技能」**，选择的是含 `SKILL.md` 的本地技能包。本开源包没有 `SKILL.md`，因此不是可直接上传的技能包。
2. **WorkBuddy Code / Enterprise 插件**：按 [插件系统文档](https://cloud.tencent.com.cn/document/product/1831/137027) 原生清单应放在插件目录的 `.codebuddy-plugin/plugin.json`，并按规范提供 `skills/` 等能力；本包的根 `plugin.json` 不是这种完整插件，不能仅改文件名就声称可用。
3. 若要把整本教材做成原生技能/插件，需新写 `SKILL.md` 与所用工具，并在相应 WorkBuddy 产品中实测；本次**未实现、未在 WorkBuddy 账号中实测**。请先用方式 A。

## 部署为公开静态网页（GitHub Pages 示例）

1. 解压本包，把 `game-study-room` 文件夹里的**所有内容**放在 Git 仓库根目录（`index.html` 必须在仓库根，不要多套一层导致访问路径错误；所有静态引用都是相对路径，放在项目子路径也可工作）。
2. 如修改过 `config.js`，确认没有写入真实私钥或正式凭据后再提交。
3. 推送到 GitHub，打开仓库的 **Settings → Pages**，在 **Build and deployment** 选择 **Deploy from a branch**，选择你的分支与根目录 `/ (root)` 并保存。
4. 等 Pages 部署完成后打开它给出的 `https://<用户名>.github.io/<仓库名>/`。页面加载的是静态站入口；首次打开联网让 Service Worker 缓存资源，之后可离线刷新。
5. 其他静态托管同理：选择“无构建/静态文件”部署，发布目录是整个项目根目录，构建命令留空即可。阅读不需要服务器；只有你在 `config.js` 配了兼容更新 API 时，「自动更新知识」才会访问该服务。

## 开发、重建与测试

需要 Node.js 20+（本项目验证环境为 DSH 自带 Node 24）与 pnpm。解压后在该目录打开终端：

```powershell
pnpm install
pnpm run build       # 生成 client.js、根目录 app.js/index.html/sw.js 等、web/ 副本与单文件 HTML
pnpm test            # 内容/知识单测 + 真实 Edge 浏览器测试 + 单文件测试 + 发布包测试
pnpm run release     # 重新整理并打包 dist/game-study-room-1.0.1-open-source.zip
```

`pnpm install` 安装的 `esbuild`、`react`、`react-dom`、`playwright-core` 仅用于开发/测试；浏览器测试需要本机安装 Edge 或 Chrome。`pnpm run release` 会重建 `dist/game-study-room-open-source/` 和对应 ZIP，不包含 `node_modules`、临时文件与旧 dist。更完整的设计与历史验证记录见 [开发记录](./docs/DEVELOPMENT.md)。

## 资料边界、许可与安全

- 课堂案例、数字与情节图（如《雾港》《潮汐湾》）是**教学虚构**，不是真实企业内幕或行业基准；30 项来源的核验范围见 [SOURCES.md](./docs/SOURCES.md)。被引用的外部文章、演讲、文档与公告著作权归原作者与发布方，本项目只做概述、归纳并链接原始出处。
- 原创代码与原创教材采用 [MIT License](./LICENSE)；React/ReactDOM、esbuild、playwright-core 等说明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- 读书完全离线；只有点击外部来源、在 http(s) 部署下首次加载 PWA 缓存、或主动点「自动更新知识」（且服务已配置/可用）时才涉及网络。笔记只保存在本机浏览器。不要向公开的 `config.js` 写长期密钥。
- 本项目只专注阅读，不含练习、作业、评分、AI 陪练、模拟面试、排行榜或常驻聊天框；也不依赖其他插件。

### 平台资料

- [Kimi API 开放平台：托管智能体插件](https://platform.kimi.com/docs/hosted-agents/plugins)
- [豆包开放平台：插件结构与配置](https://open.feishu.cn/document/plugin-docs-center/build/mcp-server-development/plugin-development-spec/plugin-structure-and-configuration)
- [豆包开放平台：插件开发流程总览](https://open.feishu.cn/document/skills-and-plugins/development-process/overview)
- [WorkBuddy：技能（查看、上传、管理）](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)
- [WorkBuddy Enterprise：插件系统](https://cloud.tencent.com.cn/document/product/1831/137027)

平台界面与格式会更新；Kimi、豆包、Work Buddy 的原生适配状态以本包实际交付的文件为准，不能把通用 `plugin.json` 当作已在以上平台验收的插件。
