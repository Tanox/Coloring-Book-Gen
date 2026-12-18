// File: /tests/generatorFormHelpers.test.ts v1.7.4
import { describe, expect, it } from 'vitest';
import { ArtStyle } from '../app/types';
import {
  buildArtStyleOptions,
  getStageKey,
  validateGeneratorForm,
} from '../app/components/generatorFormHelpers';

const t = (key: string) => key;

describe('generatorFormHelpers', () => {
  it('getStageKey 在未开始时返回 idea，完成后返回 finish', () => {
    expect(getStageKey(0, 0)).toBe('gen_stage_idea');
    expect(getStageKey(0, 5)).toBe('gen_stage_idea');
    expect(getStageKey(5, 5)).toBe('gen_stage_finish');
    expect(getStageKey(6, 5)).toBe('gen_stage_finish');
  });

  it('getStageKey 按进度比例切换阶段', () => {
    expect(getStageKey(1, 5)).toBe('gen_stage_idea');
    expect(getStageKey(2, 5)).toBe('gen_stage_sketch');
    expect(getStageKey(3, 5)).toBe('gen_stage_sketch');
    expect(getStageKey(4, 5)).toBe('gen_stage_magic');
  });

  it('buildArtStyleOptions 返回全部 5 种艺术风格', () => {
    const options = buildArtStyleOptions(t);
    expect(options).toHaveLength(5);
    expect(options.map((option) => option.value)).toEqual(Object.values(ArtStyle));
  });

  it('validateGeneratorForm 在缺失必填项时返回错误键', () => {
    expect(validateGeneratorForm('  ', 'Amy', t)).toBe('form_required_fields');
    expect(validateGeneratorForm('Dinosaurs', '', t)).toBe('form_required_fields');
    expect(validateGeneratorForm('Dinosaurs', 'Amy', t)).toBeNull();
  });
});
