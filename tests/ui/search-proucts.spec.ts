import { test, expect } from '@playwright/test';
import { CatalogPage } from '../../src/pages/CatalogPage';

test.describe('UI Catalogue et Panier', () => {
  test('Test Case 9 - Search Product (complet et dans l ordre) + ajout au panier', async ({ page }) => {
    const catalog = new CatalogPage(page);

    // 1-2. Ouvrir le site et vérifier la page d'accueil
    await catalog.gotoHome();

    // 3-4. Cliquer sur Products et vérifier la page ALL PRODUCTS
    await catalog.openProductsFromMenu();

    // 5-6. Rechercher un produit et vérifier le titre SEARCHED PRODUCTS
    await catalog.searchProduct('Blue Top');

    // 7. Vérifier que le produit recherché est visible
    await expect(page.locator('.features_items')).toContainText('Blue Top');

    // Bonus (Test Case 12) : vérifier l'ajout au panier
    await catalog.addFirstSearchResultToCart();
    await expect(page.locator('#cart_info_table')).toContainText('Blue Top');
  });
});
