# ColorMyWorld 任务清单

> 唯一任务来源。只保留未完成 / 进行中 / 阻塞任务；已完成任务迁入 `docs/tasks-done.md`。
> 规范来源：`PROMPT.md`、`openspec/`、`design-system/`、`metadata.json`。
> 基线版本：v1.7.2（`0204856`）

## 统计

- 未完成：5（待办 4 / 阻塞 1）
- 已完成（已归档）：0

## 任务

| 编号 | 状态 | 优先级 | 任务 | 验收标准 |
|------|------|--------|------|----------|
| T-01 | 待办 | P1 | 恢复测试基线：`.gitignore` 第 54 行 `tests/` 导致测试目录从未入库（`vitest.config.ts` 仍引用 `tests/setup.ts` 与 `tests/**/*.test.ts`）。解除忽略并新建最小测试基线 | `.gitignore` 不再忽略 `tests/`；`tests/setup.ts` 与最小测试落地；`npm test` 通过 |
| T-02 | 待办 | P1 | 拆分 `app/components/GeneratorForm.tsx`（202 行，超出 200 行上限）至 ≤200 行，保持 props 与导出不变 | 文件行数 ≤200；`npm run lint` 与 `npm run build` 通过 |
| T-03 | 待办 | P2 | 完善 SEO 与 GEO：`app/layout.tsx` 当前为 `'use client'` 无法导出 `metadata`，且无 `robots.txt` / `sitemap.xml` / `llms.txt` / OG 图 | 构建产物含 `/robots.txt`、`/sitemap.xml`、`/llms.txt` 与 OG 元数据（需先确认部署域名 `NEXT_PUBLIC_SITE_URL`） |
| T-04 | 待办 | P2 | 补全 `package.json` 缺漏的 `typecheck` 脚本（`tsc --noEmit`）并接入验收 | `npm run typecheck` 可执行且无类型错误 |
| T-05 | 阻塞 | P3 | README 中 clone 地址 `github.com/sutchan/Coloring-Book-Gen` 与 `origin`（`github.com/Tanox/Coloring-Book-Gen`）不一致，需人工确认以哪个为准后统一 | 待用户确认正确仓库地址 |

## 最近轮次摘要

- （首轮初始化，尚无已完成轮次）
