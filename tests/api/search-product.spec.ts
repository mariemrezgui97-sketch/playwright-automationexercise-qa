import { test, expect } from '@playwright/test';

test.describe('API Search', () => {
  test('POST /api/searchProduct retourne les produits correspondants', async ({ request }) => {
    const response = await request.post('/api/searchProduct', {
      form: { search_product: 'top' },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
  });
});
