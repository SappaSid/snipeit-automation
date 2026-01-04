import { test } from '@playwright/test';
import { LoginPage } from './login.page';
import { AssetsPage } from './assets.page';
import { AssetDetailsPage } from './asset-details.page';

test.describe('Asset Creation and Validation Flow', () => {
  test('Create and verify Macbook Pro 13 asset', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const assetsPage = new AssetsPage(page);
    const assetDetailsPage = new AssetDetailsPage(page);

    // Login to application
    await loginPage.goto();
    await loginPage.login('admin', 'password');

    // Create new asset with specified details
    await assetsPage.goto();
    const assetData = await assetsPage.createAsset();

    // Allow time for asset to be indexed
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Search for created asset and validate details in list
    await assetDetailsPage.searchAndValidateAsset(
      assetData.assetTag,
      assetData.model,
      assetData.status,
      assetData.checkoutTo
    );

    // Navigate to history tab and validate asset history
    await assetDetailsPage.validateHistory(assetData.assetTag);
  });
});
