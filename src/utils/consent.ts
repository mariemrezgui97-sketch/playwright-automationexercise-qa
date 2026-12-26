import { Page } from '@playwright/test';

export async function registerConsentHandler(page: Page) {
  const consentRoot = page.locator('.fc-consent-root');
  const consentButton = consentRoot
    .locator('button.fc-cta-consent, button:has-text("Consent")')
    .first();

  await page.addLocatorHandler(consentRoot, async () => {
    if (await consentButton.isVisible().catch(() => false)) {
      await consentButton.click();
    }
  });
}
