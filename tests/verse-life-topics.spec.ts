import { expect, test } from '@playwright/test';

// Crawlers follow links in the HTML they are sent, so this reads the page without running its scripts.
test('verse page HTML links to the Wisdom for Life pages that cite the verse', async ({ request }) => {
  const response = await request.get('/scripture/bhagavadgita/chapter/2/verse/47/');
  expect(response.ok()).toBe(true);
  const html = await response.text();
  const links = html.match(/<nav aria-labelledby="verse-life-topics"[\s\S]*?<\/nav>/)?.[0] ?? '';
  expect(links).toContain('href="/wisdom-for-life/exam-and-study-pressure/#verse-bg-2-47"');
  expect(links).toContain('href="/wisdom-for-life/duty-and-decision-making/#verse-bg-2-47"');
});

test('a verse no Wisdom for Life page cites has no empty list', async ({ request }) => {
  const html = await (await request.get('/scripture/bhagavadgita/chapter/2/verse/64/')).text();
  expect(html).not.toContain('verse-life-topics');
});
