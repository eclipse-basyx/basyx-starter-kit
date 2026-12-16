// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { computed, type ComputedRef } from 'vue';
import { useRoute } from 'vue-router';
import { useLocale } from 'vuetify';
import { de, en, es, fr, ja, nl, zhHans } from 'vuetify/locale';
import german from './locales/de.json';
import english from './locales/en.json';
import spanish from './locales/es.json';
import french from './locales/fr.json';
import japanese from './locales/ja.json';
import dutch from './locales/nl.json';
import chinese from './locales/zh-Hans.json';
import { introduction, isLanguage, type Language, localizedPath } from './routes';
export { isLanguage, type Language, languages } from './routes';

// Keep language changes available offline while a wizard is open.
export const messages = {
  en: { ...en, starter: english },
  de: { ...de, starter: german },
  fr: { ...fr, starter: french },
  es: { ...es, starter: spanish },
  'zh-Hans': { ...zhHans, starter: chinese },
  ja: { ...ja, starter: japanese },
  nl: { ...nl, starter: dutch },
} satisfies Record<Language, { starter: typeof english } & typeof en>;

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

type Messages = typeof english;
type MessageKey = {
  [Group in keyof Messages]: `${Group}.${keyof Messages[Group] & string}`;
}[keyof Messages];

export function useTranslations() {
  const { t } = useLocale();
  return (key: MessageKey, ...params: string[]) => t(`$vuetify.starter.${key}`, ...params);
}

export function useWizardBreadcrumbs(
  title: MessageKey
): ComputedRef<{ title: string; to: string }[]> {
  const { current } = useLocale();
  const t = useTranslations();
  const route = useRoute();
  return computed(() => [
    { title: t('nav.home'), to: localizedPath('/', current.value) },
    { title: t('nav.getStarted'), to: localizedPath(introduction, current.value) },
    { title: t(title), to: route.path },
  ]);
}
