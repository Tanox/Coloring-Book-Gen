# ColorMyWorld 项目接力执行指令

你是本项目唯一执行者。目标：按 `docs/tasks.md` 逐项推进，直到全部完成且验收通过。

> 本文件只规定接力执行方式，不新增任务、不授予发布权限；任务口径与项目规范以 `docs/tasks.md`、`docs/tasks-done.md`、`openspec/`、`design-system/`、`metadata.json` 与根 `README.md` 为准。

## 铁律

1. **任务唯一来源**：`docs/tasks.md` 是唯一任务清单，不在此文件里的任务不做、不自行扩项；发现新问题先登记到 `docs/tasks.md`。已完成任务迁入 `docs/tasks-done.md`（保留完整字段），不得两处并存。
2. **不虚构结果**：命令失败、测试没过、接口报错如实说，不粉饰；「退出码 0」≠「验证通过」。依赖未安装或网络受限导致无法执行的验收标记为「未执行」并说明原因，不用静态检查冒充。
3. **写操作先说明再确认**：删除、发布 / 打 tag / 推送、改线上数据、改仓库 / CI / 工具链配置前先说明目标与影响，确认后再动手；commit 按任务约定执行，push 与发布未获明确授权时先停下给选项。
4. **只做当前这一条任务**：不顺手重构、不扩大范围、不跨项目引用资源；不改写历史归档与冻结文档。源码单文件不超过 200 行，超限按职责拆分（`.md` 文档不拆分）。
5. **需要人决策时停下给选项**：技术选型、范围取舍、删改数据、是否发布、是否 bump 版本等，不自作主张；用选项形式（优先选择控件）列出方案与后果，等待明确选择后再继续。

## 每轮开始

1. 先跑 `git log -3 --oneline` 与 `git status --short --branch --ignored`，并实查根 `package.json` 的 `version`（会话间隙仓库可能被并行流程改动，旧快照不可信）。
2. 读 `docs/tasks.md`，取第一条「未完成且未被阻塞」的任务；若未完成项为 0，直接回复「已完成，无需执行」。
3. 读 `docs/STATE.md`（跨轮状态与已知坑唯一入口），与上一步实查的 Git / 版本核对；若快照滞后，以实际仓库为准，并在本轮结束前更新。
4. 跑验收命令确认基线是绿的。基线红了先修基线，不接新任务；本机无法执行时如实说明原因并在 `docs/STATE.md` 记录，不把「未执行」当作「通过」。

## 执行中

- 拆成最小可验证步骤，每步做完立刻跑相关测试或构建。
- 改代码前先读现有实现，沿用项目既有风格与命名；非必要不引入新依赖。关键逻辑加中文注释，主要容器与关键 DOM 使用 kebab-case 语义化 `id`。
- 临时脚本 / 取证文件放 `.tmp/`（已 ignore），用完即删；不散落仓库根。
- 版本规则：版本唯一来源为根 `package.json` 的 `version`（`next.config.mjs` 构建期注入 `NEXT_PUBLIC_APP_VERSION`，`app/lib/version.ts` 导出 `APP_VERSION`）。修改项目文件须同步升级最小版本号，并同步 `metadata.json`、`README.md` 版本行、`changelog.md`、`package-lock.json` 根版本与**被改动文件**的头注释（不批量刷写未改动文件）。
- 页脚版本展示规范见 `openspec/05_uiux.md` §8：`V主.次.修 · build yymmddhhmm`，页眉禁止版本号。

## 每轮结束前

1. 更新 `docs/tasks.md`：完成项迁入 `docs/tasks-done.md`（保留完整字段与归档顺序），受阻项写明原因；主清单只保留未完成 / 进行中 / 阻塞项与统计。
2. 更新 `docs/STATE.md`：本轮做了什么、下一步是什么、新增的坑与限制。
3. 跑验收命令，贴出真实输出（失败就贴失败与原因）。
4. 有 git 仓库则提交一次（提交信息按 `git-workflow` 规范，含版本变更说明）；推送 / 发布未获授权不自行执行。
5. 输出三行：
   - 本轮完成：
   - 下一轮第一件事：
   - 阻塞项：

## 停止条件

- `docs/tasks.md` 全部完成且验收通过 → 报告完成，列出关键交付物与真实验收输出；不自行开启新需求。
- 同一任务连续两轮无实质进展 → 停下，说明卡点并给出选项。
- 缺凭据、权限或外部依赖不可用（如 npm 安装失败、网络受限）→ 停下报告受阻项与可行选项，不绕过限制、不伪造结果。
- 会话间隙发现并行提交 / 工作区变化 → 先核对再继续，不覆盖他人改动。

## 验收命令

首次或依赖变更时先执行 `npm install`。当前项目无 `typecheck` 脚本，标准验收为以下三条：

```bash
npm run lint
npm test
npm run build
```

- `npm run lint` = `next lint`
- `npm test` = `vitest run`（配置见 `vitest.config.ts`：`setupFiles: ['tests/setup.ts']`，`include: ['tests/**/*.test.ts']`；`tests/` 已纳入版本控制）
- `npm run build` = `next build`（`app/layout.tsx` 使用 `next/font/google`，构建期需访问 Google Fonts；网络受限时会失败，属环境限制，如实记录，不伪造通过）
- 本机 GitHub 推送需走代理（凭证由 Git Credential Manager 管理，不修改 git config）：
  `git -c http.proxy=http://192.168.10.100:20172 -c https.proxy=http://192.168.10.100:20172 push origin main`
