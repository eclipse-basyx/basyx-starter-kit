// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { mount } from '@vue/test-utils';
import HelpTooltip from '@/components/HelpTooltip.vue';

it('gives each tooltip content its own ID and accessible label', () => {
  const wrapper = mount(
    {
      components: { HelpTooltip },
      template: '<HelpTooltip text="Verification" /><HelpTooltip text="CORS" />',
    },
    {
      global: {
        stubs: {
          'v-btn': true,
          'v-tooltip': {
            props: ['contentProps'],
            template: '<div><span role="tooltip" v-bind="contentProps" /></div>',
          },
        },
      },
    }
  );
  const tips = wrapper.findAll('[role="tooltip"]');
  expect(tips.map(tip => tip.attributes('aria-label'))).toEqual(['Verification', 'CORS']);
  const ids = tips.map(tip => tip.attributes('id'));
  expect(ids.every(Boolean)).toBe(true);
  expect(new Set(ids).size).toBe(2);
  expect(wrapper.find('div[aria-label]').exists()).toBe(false);
  wrapper.unmount();
});
