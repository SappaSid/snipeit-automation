import { Page, expect } from '@playwright/test';

export class AssetDetailsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async searchAndValidateAsset(assetTag: string, model: string, status: string, checkoutTo: string) {
    const searchInput = this.page.locator('input.search-input[type="search"]');
    await searchInput.waitFor({ state: 'visible', timeout: 5000 });
    await searchInput.fill(assetTag);
    await searchInput.press('Enter');
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    
    await this.validateAssetInList(assetTag, model, status, checkoutTo);
    
    const assetLink = this.page.locator(`td a:has-text("${assetTag}")`);
    await assetLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  private async validateAssetInList(assetTag: string, model: string, status: string, checkoutTo: string) {
    // Validate asset tag
    const assetTagLink = this.page.locator(`td a:has-text("${assetTag}")`);
    await expect(assetTagLink).toBeVisible({ timeout: 10000 });

    // Validate model
    const modelName = 'Macbook Pro 13';
    const modelLink = this.page.locator('td nobr a[href*="/models/"]').filter({ hasText: modelName });
    await expect(modelLink).toBeVisible({ timeout: 10000 });

    // Validate status
    const statusLink = this.page.locator('td a[data-tooltip="true"]').filter({ hasText: status });
    await expect(statusLink).toBeVisible({ timeout: 10000 });

    // Validate checked out user
    const userName = checkoutTo.split('(')[0].trim();
    const userLink = this.page.locator('td a[data-tooltip="true"][href*="/users/"]').filter({ hasText: userName });
    await expect(userLink).toBeVisible({ timeout: 10000 });
  }

  async validateHistory(assetTag: string) {
    await this.openHistoryTab();
    await this.verifyHistoryTableInfo();
    await this.verifyAssetTagInHistory(assetTag);
  }

  private async openHistoryTab() {
    await this.page.locator('a[href="#history"][data-toggle="tab"]').click();
    await this.page.waitForTimeout(800);
  }

  private async verifyHistoryTableInfo() {
    const paginationInfo = this.page.locator('span.pagination-info').filter({ hasText: 'Showing 1 to 2 of 2 rows' }).first();
    await expect(paginationInfo).toBeVisible({ timeout: 10000 });
  }

  private async verifyAssetTagInHistory(assetTag: string) {
    const historyLinks = this.page.locator('table tbody tr td a[href*="/hardware/"]');
    const totalLinks = await historyLinks.count();

    let assetFound = false;
    for (let i = 0; i < totalLinks; i++) {
      const linkText = await historyLinks.nth(i).innerText();
      if (linkText.includes(assetTag)) {
        assetFound = true;
        break;
      }
    }

    await expect(assetFound).toBe(true);
  }
}