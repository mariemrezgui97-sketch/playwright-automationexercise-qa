import path from 'path';
import { test, expect } from '@playwright/test';
import { registerConsentHandler } from '../../src/utils/consent';

test.describe('UI Formulaire de contact', () => {
  test('Test Case 6 - Contact Us Form (complet et dans l ordre)', async ({ page }) => {
    await registerConsentHandler(page);

    // 1-2. Ouvrir le site et vérifier la page d'accueil
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#slider-carousel')).toBeVisible();

    // 3. Cliquer sur Contact Us
    await page.locator('a[href="/contact_us"]').click();
    await expect(page).toHaveURL(/\/contact_us/, { timeout: 15000 });

    if (page.url().includes('google_vignette')) {
      await page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
    }

    // 4. Vérifier que GET IN TOUCH est visible
     await expect(
      page.getByRole('heading', { name: /get in touch/i }).first()
    ).toBeVisible({ timeout: 15000 });

    // 5. Remplir le formulaire
    await page.locator('[data-qa="name"]').fill('QA Candidate');
    await page.locator('[data-qa="email"]').fill('qa.candidate@example.com');
    await page.locator('[data-qa="subject"]').fill('Test automatise Playwright');
    await page.locator('[data-qa="message"]').fill('Verification du formulaire de contact avec fichier joint.');

    // 6. Uploader un fichier
    const filePath = path.join(__dirname, '../fixtures/sample-upload.txt');
    await page.locator('input[name="upload_file"]').setInputFiles(filePath);

    // 7. Soumettre et accepter la boîte de dialogue OK
    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('[data-qa="submit-button"]').click();

    // 8. Vérifier le message de succès
    await expect(page.locator('.status.alert-success')).toContainText(
      'Success! Your details have been submitted successfully.'
    );

    // 9. Cliquer sur Home et vérifier le retour à l'accueil
    await page.locator('#form-section a.btn-success').click();
    await expect(page).toHaveURL(/https:\/\/automationexercise\.com\/?$/);
    await expect(page.locator('#slider-carousel')).toBeVisible();
  });
});
