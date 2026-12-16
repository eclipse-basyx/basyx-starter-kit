// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { config } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, vi } from 'vitest';
import { createVuetify } from 'vuetify';
import { loadMessages } from '@/i18n/language';

const en = await loadMessages('en');

beforeEach(() => {
  config.global.plugins = [createVuetify({ locale: { messages: { en } } })];
  setActivePinia(createPinia());
});

vi.stubGlobal('scrollTo', vi.fn());
