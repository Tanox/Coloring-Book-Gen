// File: /tests/version.test.ts v1.7.3
import { describe, expect, it } from 'vitest';
import pkg from '../package.json';
import { APP_VERSION, BUILD_ID } from '../app/lib/version';

describe('app/lib/version', () => {
  it('APP_VERSION 回退值与 package.json 单一版本源一致', () => {
    expect(APP_VERSION).toBe(pkg.version);
  });

  it('BUILD_ID 在注入缺失时为空字符串', () => {
    expect(typeof BUILD_ID).toBe('string');
    expect(BUILD_ID).toBe('');
  });
});
