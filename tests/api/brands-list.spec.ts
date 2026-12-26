import { test, expect } from '@playwright/test';

test.describe('API Brands', () => {
  test('GET /api/brandsList retourne la liste des marques', async ({ request }) => {
    const response = await request.get('/api/brandsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.brands)).toBeTruthy();
    expect(body.brands.length).toBeGreaterThan(0);
    expect(body.brands[0]).toHaveProperty('brand');
  });
});
