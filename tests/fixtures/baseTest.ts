import { test as base, expect } from "@playwright/test";

const AD_DOMAINS =
  /googlesyndication\.com|doubleclick\.net|googleadservices\.com|adservice\.google\.com|fundingchoicesmessages\.google\.com/i;

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(AD_DOMAINS, (route) => route.abort());
    await use(page);
  },
});

export { expect };
