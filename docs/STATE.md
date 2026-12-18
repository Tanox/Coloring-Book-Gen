# ColorMyWorld 跨轮状态

> 跨轮状态与已知坑唯一入口。任务口径以 `docs/tasks.md` 为准；本文件只记录当前状态与经验。

## 当前基线（2026-12-18 本轮结束）

- 版本：`package.json` = `1.7.7`（`metadata.json` `ColorMyWorld v1.7.7`，README `**Version**: 1.7.7`，`app/lib/version.ts` 回退值 `1.7.7`）
- Git：`main` 含 v1.7.6 提交 `f6f928a`，本轮 v1.7.7 改动待提交
- 环境：Node `v24.24.0`、npm `11.21.3`；`node_modules` 已安装（758 packages），`npm install` 可复现
- 验收命令：`npm run lint` / `npm test` / `npm run build`（仍无 `typecheck` 脚本）
- 验收基线（v1.7.7 实跑）：lint 0 error（1 条既有 warning `GeneratorForm.tsx:49`）；test 4 文件 12/12 通过；build 成功（7/7 静态页，含 `/robots.txt`、`/sitemap.xml`、`/llms.txt`）
- 站点域名：`NEXT_PUBLIC_SITE_URL` 优先，缺失回退 `https://colormyworld.example.com`（用户已确认占位方案，部署时设置环境变量即可）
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
7. **`next/og` 在本机 Windows 构建失败**：`app/opengraph-image.tsx` 预渲染报 `TypeError: Invalid URL`（`@vercel/og` 的 `fileURLToPath`），已改用静态 `public/og-image.png` 并通过 metadata 引用；后续不要恢复 `next/og` 动态路由。
8. **`.gitignore` 含 `*.txt`**：任何 `.txt` 静态文件（如 `public/*.txt`）都会被忽略，`/llms.txt` 因此使用路由 `app/llms.txt/route.ts` 生成而非静态文件。

## 本轮记录

- 2026-12-18：初始化接力执行体系（`PROMPT.md`、`docs/tasks.md`、`docs/STATE.md`、`docs/tasks-done.md`）；
  完成 T-01（v1.7.3 → v1.7.4）：解除 `.gitignore` 的 `tests/` 忽略，新增 `tests/setup.ts`、`version.test.ts`、
  `generatorFormHelpers.test.ts`、`i18n.test.ts`；修正 `getStageKey` 阶段断言边界（1/5→idea、2/5/3/5→sketch、
  4/5→magic）；`npm install`、lint、test（8/8）、build 均通过；`package-lock.json` 根版本补同步至 1.7.4。
- 2026-12-18（v1.7.5）：按通用模板重写 `PROMPT.md` 并适配本项目（任务归档、版本规则、验收命令、代理推送）。
- 2026-12-18（v1.7.6）：完成 T-02：拆分 `GeneratorForm.tsx`（201 行 → 164 行），新增 `GeneratorFormActions.tsx`（104 行，含 `GeneratorFormFeedback` 与默认 `GeneratorFormActions`），保持原 DOM 嵌套、props 与导出不变；lint / test（8/8）/ build 全通过；T-02 已迁入 `docs/tasks-done.md`。
- 2026-12-18（v1.7.7）：完成 T-03：用户确认「占位域名 + `NEXT_PUBLIC_SITE_URL` 覆盖」；`layout.tsx` 改服务端并导出 metadata，新增 `ClientProviders.tsx`、`lib/site.ts`、`robots.ts`、`sitemap.ts`、`llms.txt/route.ts`、`public/og-image.png`、`tests/seo.test.ts`；`next/og` Windows 报错已改静态 OG 图；lint / test（12/12）/ build（7/7 静态页）全通过；T-03 已迁入 `docs/tasks-done.md`。

## 下一步

- T-04：补全 `package.json` 的 `typecheck` 脚本（`tsc --noEmit`）并接入验收。
