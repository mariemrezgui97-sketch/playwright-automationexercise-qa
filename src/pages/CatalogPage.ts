import { Locator, Page, expect } from '@playwright/test';
import { registerConsentHandler } from '../utils/consent';

export class CatalogPage {
  readonly productsLink: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly pageHeading: Locator;

  constructor(private readonly page: Page) {
    this.productsLink = page.locator('a[href="/products"]');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.pageHeading = page.locator('h2.title.text-center');
  }

  async gotoHome() {
    await registerConsentHandler(this.page);
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(this.page.locator('#slider-carousel')).toBeVisible();
  }

  async openProductsFromMenu() {
    await this.productsLink.click();
    await expect(this.page).toHaveURL(/\/products/);
    await expect(this.pageHeading).toContainText(/All Products/i);
  }

  async searchProduct(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
    await expect(this.pageHeading).toContainText(/Searched Products/i);
  }

  async addFirstSearchResultToCart() {
    const firstCard = this.page.locator('.productinfo').first();
    await firstCard.locator('a.add-to-cart').click();
    const modalViewCart = this.page.locator('#cartModal a[href="/view_cart"]');
    await modalViewCart.waitFor({ state: 'visible' });
    await modalViewCart.click();
    await expect(this.page).toHaveURL(/\/view_cart/);
  }
}
