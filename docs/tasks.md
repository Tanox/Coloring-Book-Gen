# ColorMyWorld 任务清单

> 唯一任务来源。只保留未完成 / 进行中 / 阻塞任务；已完成任务迁入 `docs/tasks-done.md`。
> 规范来源：`PROMPT.md`、`openspec/`、`design-system/`、`metadata.json`。
> 基线版本：v1.7.7

## 统计

- 未完成：2（待办 1 / 阻塞 1）
- 已完成（已归档）：3（T-01、T-02、T-03）

## 任务

| 编号 | 状态 | 优先级 | 任务 | 验收标准 |
|------|------|--------|------|----------|
| T-04 | 待办 | P2 | 补全 `package.json` 缺漏的 `typecheck` 脚本（`tsc --noEmit`）并接入验收 | `npm run typecheck` 可执行且无类型错误 |
| T-05 | 阻塞 | P3 | README 中 clone 地址 `github.com/sutchan/Coloring-Book-Gen` 与 `origin`（`github.com/Tanox/Coloring-Book-Gen`）不一致，需人工确认以哪个为准后统一 | 待用户确认正确仓库地址 |

## 最近轮次摘要

- 2026-12-18（v1.7.4）：完成 T-01（解除 `tests/` 忽略并落地最小测试基线），`lint` / `test` / `build` 全绿；T-01 已迁入 `docs/tasks-done.md`。
- 2026-12-18（v1.7.6）：完成 T-02（拆分 `GeneratorForm.tsx` 至 164 行，新增 `GeneratorFormActions.tsx` 104 行），`lint` / `test` / `build` 全绿；T-02 已迁入 `docs/tasks-done.md`。
- 2026-12-18（v1.7.7）：完成 T-03（服务端 metadata、robots、sitemap、llms.txt、OG 图与站点 URL 环境变量配置），`lint` / `test` / `build` 全绿；T-03 已迁入 `docs/tasks-done.md`。
