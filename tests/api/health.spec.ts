import { expect, test } from '@playwright/test';

test('API responds to health check endpoint', async ({ request }) => {
  const response = await request.get('/ping');

  expect(response.status()).toBe(201);
  expect(await response.text()).toBe('Created');
});
