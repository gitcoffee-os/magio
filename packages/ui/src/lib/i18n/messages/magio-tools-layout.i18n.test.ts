import { describe, expect, test } from 'bun:test';

import { LOCALES } from '../runtime';
import { magioToolsLayoutI18n } from './magio-tools-layout.i18n';

describe('Magio Tools layout translations', () => {
  test('every locale has every key, filled in', () => {
    const englishKeys = Object.keys(magioToolsLayoutI18n.en).sort();
    for (const locale of LOCALES) {
      const dictionary: Record<string, string> = magioToolsLayoutI18n[locale];
      expect(Object.keys(dictionary).sort()).toEqual(englishKeys);
      for (const key of englishKeys) {
        expect(dictionary[key]?.trim()).toBeTruthy();
      }
    }
  });

  test('group headings are translated, not copied from English', () => {
    for (const locale of LOCALES) {
      if (locale === 'en') continue;
      for (const key of ['settings.magio.tools.group.work', 'settings.magio.tools.group.chat', 'settings.magio.tools.group.knowledge'] as const) {
        expect(`${locale} ${magioToolsLayoutI18n[locale][key]}`).not.toBe(`${locale} ${magioToolsLayoutI18n.en[key]}`);
      }
    }
  });
});
