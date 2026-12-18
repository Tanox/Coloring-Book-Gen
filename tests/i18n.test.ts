// File: /tests/i18n.test.ts v1.7.3
import { describe, expect, it } from 'vitest';
import { translations } from '../app/locales/translations';

const EXPECTED_LANGUAGES = 21;

describe('locales/translations', () => {
  it(`覆盖全部 ${EXPECTED_LANGUAGES} 种语言`, () => {
    expect(Object.keys(translations)).toHaveLength(EXPECTED_LANGUAGES);
  });

  it('每种语言都包含基础文案键', () => {
    const required = ['app_title', 'hero_headline_part1', 'footer_text'];
    for (const [lang, dict] of Object.entries(translations)) {
      for (const key of required) {
        expect(dict[key], `${lang}.${key}`).toBeTruthy();
      }
    }
  });
});
