import { expect, test } from '@playwright/test';

test('Authorization returns a token', async ({ request }) => {
  const response = await request.post('/auth', {
    data: {
      username: process.env.API_USERNAME,
      password: process.env.API_PASSWORD,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toEqual({
    token: expect.any(String),
  });
  expect(body.token).not.toBe('');
  process.env.API_TOKEN = body.token;
});

test('Authorization rejects an invalid username', async ({ request }) => {
  const response = await request.post('/auth', {
    data: {
      username: process.env.API_INVALID_USERNAME,
      password: process.env.API_PASSWORD,
    },
  });

  expect(response.status()).toBe(401);

  const body = await response.json();
  expect(body).toEqual({
    reason: 'Bad credentials',
  });
});

test('Authorization rejects an invalid password', async ({ request }) => {
  const response = await request.post('/auth', {
    data: {
      username: process.env.API_USERNAME,
      password: process.env.API_INVALID_PASSWORD,
    },
  });

  expect(response.status()).toBe(401);

  const body = await response.json();
  expect(body).toEqual({
    reason: 'Bad credentials',
  });
});
