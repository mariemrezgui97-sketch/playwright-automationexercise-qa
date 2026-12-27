import { test, expect } from '@playwright/test';
import { CatalogPage } from '../../src/pages/CatalogPage';

test.describe('UI Catalogue et Panier', () => {
  test('Test Case 9 - Search Product', async ({ page }) => {
    const catalog = new CatalogPage(page);

    // 1-2-3. Ouvrir le site et vérifier la page d'accueil
    await catalog.gotoHome();

    // 4-5. Cliquer sur Products et vérifier la page ALL PRODUCTS
    await catalog.openProductsFromMenu();

    // 6-7. Rechercher un produit et vérifier le titre SEARCHED PRODUCTS
    await catalog.searchProduct('Blue Top');

    // 8. Vérifier que le produit recherché est visible
    await expect(page.locator('.features_items')).toContainText('Blue Top');

  });
});
