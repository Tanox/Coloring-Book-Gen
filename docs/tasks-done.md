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
