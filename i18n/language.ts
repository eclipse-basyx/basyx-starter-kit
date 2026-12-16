// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import type english from './locales/en.json';
import { useLocale } from 'vuetify';
import { de, en, es, fr, ja, nl, zhHans } from 'vuetify/locale';

export const languages = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  'zh-Hans': '简体中文',
  ja: '日本語',
  nl: 'Nederlands',
};

export type Language = keyof typeof languages;
const vuetifyMessages = { en, de, fr, es, 'zh-Hans': zhHans, ja, nl };

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && Object.hasOwn(languages, value);
}

export function browserLanguage(preferences: string): Language {
  const candidates = preferences.split(',').map(entry => {
    const [tag, weight = '1'] = entry
      .trim()
      .toLowerCase()
      .split(/\s*;\s*q=/);
    const base = tag?.split('-')[0];
    return { language: base === 'zh' ? 'zh-Hans' : base, weight: Number(weight) };
  });
  const selected = candidates
    .filter(candidate => candidate.weight > 0 && candidate.weight <= 1)
    .sort((a, b) => b.weight - a.weight)
    .map(candidate => candidate.language)
    .find(isLanguage);
  return selected ?? 'en';
}

export async function loadMessages(
  language: Language
): Promise<typeof en & { starter: typeof english }> {
  const { default: starter } = await import(`./locales/${language}.json`);
  return { ...vuetifyMessages[language], starter };
}

type Messages = typeof english;
type MessageKey = {
  [Group in keyof Messages]: `${Group}.${keyof Messages[Group] & string}`;
}[keyof Messages];

export function useTranslations() {
  const { t } = useLocale();
  return (key: MessageKey, ...params: string[]) => t(`$vuetify.starter.${key}`, ...params);
}
