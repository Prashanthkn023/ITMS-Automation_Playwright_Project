import { test, expect } from '@playwright/test';

test('debug navigation', async ({ page }) => {
  console.log('Navigating to https://itms.gctp.in/ ...');
  const response = await page.goto('https://itms.gctp.in/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  console.log('Status:', response?.status());
  const content = await page.content();
  console.log('Content length:', content.length);
  if (content.includes('rejected')) {
    console.log('WAF REJECTION DETECTED');
    console.log('Body snippet:', content.substring(content.indexOf('rejected') - 50, content.indexOf('rejected') + 100));
  } else {
    console.log('Title:', await page.title());
  }
});
