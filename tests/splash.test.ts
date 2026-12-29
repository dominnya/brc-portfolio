import { expect, test } from 'bun:test';

import { RECALL } from '~/features/splash/showing';

/** Runs the script from the <head> in a made-up browser, and tells whether it takes the visitor for warned. */
function isWarned({ saved = '', calm = false }): boolean {
  const dataset = {};

  const browser = {
    document: { documentElement: { dataset } },
    sessionStorage: { getItem: (key: string) => (key === 'warned' ? saved : null) },
    matchMedia: () => ({ matches: calm }),
    window: { HTMLDialogElement: true },
  };

  new Function(...Object.keys(browser), RECALL)(...Object.values(browser));

  return 'warned' in dataset;
}

test('the epilepsy warning comes once per visit, and not where nothing moves', () => {
  expect(isWarned({})).toBe(false);
  expect(isWarned({ saved: 'yes' })).toBe(true);
  expect(isWarned({ calm: true })).toBe(true);
});
