# ColorMyWorld 已完成任务归档

> 只读归档：已完成任务从 `docs/tasks.md` 迁入此处，保持原始顺序与字段，不在此维护状态。

（历史归档）

## T-01 恢复测试基线

| 字段 | 内容 |
|------|------|
| 编号 | T-01 |
| 状态 | 已完成 |
| 优先级 | P1 |
| 任务 | 恢复测试基线：`.gitignore` 第 54 行 `tests/` 导致测试目录从未入库（`vitest.config.ts` 仍引用 `tests/setup.ts` 与 `tests/**/*.test.ts`）。解除忽略并新建最小测试基线 |
| 验收标准 | `.gitignore` 不再忽略 `tests/`；`tests/setup.ts` 与最小测试落地；`npm test` 通过 |
| 完成时间 | 2026-12-18（v1.7.4） |

验收记录：`npm run lint` 通过（0 error，1 条既有 warning）；`npm test` 3 文件 8 用例全部通过；`npm run build` 成功。

## T-02 拆分 GeneratorForm.tsx

| 字段 | 内容 |
|------|------|
| 编号 | T-02 |
| 状态 | 已完成 |
| 优先级 | P1 |
| 任务 | 拆分 `app/components/GeneratorForm.tsx`（202 行，超出 200 行上限）至 ≤200 行，保持 props 与导出不变 |
| 验收标准 | 文件行数 ≤200；`npm run lint` 与 `npm run build` 通过 |
| 完成时间 | 2026-12-18（v1.7.6） |

验收记录：提取 `GeneratorFormActions.tsx`（`GeneratorFormFeedback` + 默认导出 `GeneratorFormActions`）；`GeneratorForm.tsx` 164 行、`GeneratorFormActions.tsx` 104 行；`npm run lint` 0 error（1 条既有 warning `GeneratorForm.tsx:49`，原 `:51` 仅行号随拆分前移）；`npm test` 8/8 通过；`npm run build` 成功。

## T-03 完善 SEO 与 GEO

| 字段 | 内容 |
|------|------|
| 编号 | T-03 |
| 状态 | 已完成 |
| 优先级 | P2 |
| 任务 | 完善 SEO 与 GEO：`app/layout.tsx` 当前为 `'use client'` 无法导出 `metadata`，且无 `robots.txt` / `sitemap.xml` / `llms.txt` / OG 图 |
| 验收标准 | 构建产物含 `/robots.txt`、`/sitemap.xml`、`/llms.txt` 与 OG 元数据（需先确认部署域名 `NEXT_PUBLIC_SITE_URL`） |
| 完成时间 | 2026-12-18（v1.7.7） |

方案确认：用户选择「占位域名 `https://colormyworld.example.com` + 环境变量 `NEXT_PUBLIC_SITE_URL` 覆盖」。

验收记录：`app/layout.tsx` 改为服务端组件并导出 `metadata`/`viewport`，客户端 Provider 抽至 `app/components/ClientProviders.tsx`，`TranslationProvider` 同步 `<html lang>`；新增 `app/lib/site.ts`、`app/robots.ts`、`app/sitemap.ts`、`app/llms.txt/route.ts`、`public/og-image.png` 与 `tests/seo.test.ts`。构建产物含 `robots.txt.body`、`sitemap.xml.body`、`llms.txt.body` 及 `index.html` 中完整 `og:*` / `twitter:*` / canonical 元数据；`npm run lint` 0 error（1 条既有 warning）；`npm test` 4 文件 12/12 通过；`npm run build` 成功（7/7 静态页）。
