# ColorMyWorld 跨轮状态

> 跨轮状态与已知坑唯一入口。任务口径以 `docs/tasks.md` 为准；本文件只记录当前状态与经验。

## 当前基线（2026-12-18 初始化）

- 版本：`package.json` = `1.7.2`（`metadata.json` `ColorMyWorld v1.7.2`，README `**Version**: 1.7.2`）
- Git：`main` = `origin/main` = `0204856`（`feat: 新增页脚版本与 build 编号并升级至 v1.7.2`），工作区干净
- 环境：Node `v24.24.0`、npm `11.21.3`；`node_modules` 初始未安装（验收前需 `npm install`）
- 验收命令：`npm run lint` / `npm test` / `npm run build`（无 `typecheck` 脚本）

## 已知坑与限制

1. **测试目录被忽略**：`.gitignore` 第 54 行含 `tests/`，仓库从未跟踪测试目录（`git log -- tests` 为空），
   但 `vitest.config.ts` 仍引用 `tests/setup.ts` 与 `tests/**/*.test.ts` → `npm test` 在无测试文件时失败。
2. **超长源文件**：`app/components/GeneratorForm.tsx` 为 202 行（>200 行上限，待 T-02 拆分）。
3. **README 仓库地址不一致**：README 写 `github.com/sutchan/Coloring-Book-Gen`，`git remote -v` 为
   `github.com/Tanox/Coloring-Book-Gen`（待 T-05 人工确认）。
4. **构建网络依赖**：`app/layout.tsx` 使用 `next/font/google` 的 Fredoka，`next build` 需访问 Google Fonts；
   本机无法直连外网（GitHub 需代理 `http://192.168.10.100:20172`），构建失败时属环境限制，如实记录。
5. **GitHub 推送需代理**：直连 github.com:443 超时；用
   `git -c http.proxy=http://192.168.10.100:20172 -c https.proxy=http://192.168.10.100:20172` 临时传入。
6. **依赖体积**：`.next/`、`node_modules/` 均被 `.gitignore` 忽略；临时脚本放 `.tmp/` 用完即删。

## 本轮记录

- 2026-12-18：初始化接力执行体系（`PROMPT.md`、`docs/tasks.md`、`docs/STATE.md`、`docs/tasks-done.md`）；
  无已完成往返记录。

## 下一步

- T-01：恢复测试基线（解除 `.gitignore` 的 `tests/` 忽略并补最小测试）。
