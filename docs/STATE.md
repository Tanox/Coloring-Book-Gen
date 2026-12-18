# ColorMyWorld 跨轮状态

> 跨轮状态与已知坑唯一入口。任务口径以 `docs/tasks.md` 为准；本文件只记录当前状态与经验。

## 当前基线（2026-12-18 本轮结束）

- 版本：`package.json` = `1.7.6`（`metadata.json` `ColorMyWorld v1.7.6`，README `**Version**: 1.7.6`，`app/lib/version.ts` 回退值 `1.7.6`）
- Git：`main` 含 v1.7.5 提交 `3dd3668`，本轮 v1.7.6 改动待提交
- 环境：Node `v24.24.0`、npm `11.21.3`；`node_modules` 已安装（758 packages），`npm install` 可复现
- 验收命令：`npm run lint` / `npm test` / `npm run build`（仍无 `typecheck` 脚本）
- 验收基线（v1.7.6 实跑）：lint 0 error（1 条既有 warning `GeneratorForm.tsx:49`）；test 3 文件 8/8 通过；build 成功（4/4 静态页）
- 测试陷阱：`npm install` 提示 4 个包 postinstall 未自动执行（含 `esbuild`），但 vitest 实测可正常运行

## 已知坑与限制

1. **测试目录已恢复跟踪**：`.gitignore` 原 `tests/` 忽略已移除，`tests/` 已入库；新增测试文件时注意
   `tsconfig.json` 仍 exclude `tests/**/*`（仅 vitest 运行，不参与 `next build` 类型检查）。
2. **超长源文件已拆分**：原 `app/components/GeneratorForm.tsx`（201 行）已拆出 `GeneratorFormActions.tsx`；当前源码均 ≤200 行，后续新增代码须保持。既有 lint warning（`useEffect` 缺依赖 `capabilities.canGenerateImages`）仍在 `GeneratorForm.tsx`，属既有告警未改动。
3. **README 仓库地址不一致**：README 写 `github.com/sutchan/Coloring-Book-Gen`，`git remote -v` 为
   `github.com/Tanox/Coloring-Book-Gen`（待 T-05 人工确认）。
4. **构建网络依赖**：`app/layout.tsx` 使用 `next/font/google` 的 Fredoka，`next build` 需访问 Google Fonts；
   本轮构建实测可成功，如网络受限失败时属环境限制，如实记录。
5. **GitHub 推送需代理**：直连 github.com:443 超时；用
   `git -c http.proxy=http://192.168.10.100:20172 -c https.proxy=http://192.168.10.100:20172` 临时传入。
6. **依赖体积**：`.next/`、`node_modules/` 均被 `.gitignore` 忽略；临时脚本放 `.tmp/` 用完即删。

## 本轮记录

- 2026-12-18：初始化接力执行体系（`PROMPT.md`、`docs/tasks.md`、`docs/STATE.md`、`docs/tasks-done.md`）；
  完成 T-01（v1.7.3 → v1.7.4）：解除 `.gitignore` 的 `tests/` 忽略，新增 `tests/setup.ts`、`version.test.ts`、
  `generatorFormHelpers.test.ts`、`i18n.test.ts`；修正 `getStageKey` 阶段断言边界（1/5→idea、2/5/3/5→sketch、
  4/5→magic）；`npm install`、lint、test（8/8）、build 均通过；`package-lock.json` 根版本补同步至 1.7.4。
- 2026-12-18（v1.7.5）：按通用模板重写 `PROMPT.md` 并适配本项目（任务归档、版本规则、验收命令、代理推送）。
- 2026-12-18（v1.7.6）：完成 T-02：拆分 `GeneratorForm.tsx`（201 行 → 164 行），新增 `GeneratorFormActions.tsx`（104 行，含 `GeneratorFormFeedback` 与默认 `GeneratorFormActions`），保持原 DOM 嵌套、props 与导出不变；lint / test（8/8）/ build 全通过；T-02 已迁入 `docs/tasks-done.md`。

## 下一步

- T-03：完善 SEO 与 GEO（`app/layout.tsx` 为 `'use client'` 无法导出 `metadata`，缺 `robots.txt` / `sitemap.xml` / `llms.txt` / OG 图；动手前需先向用户确认部署域名 `NEXT_PUBLIC_SITE_URL`）。
