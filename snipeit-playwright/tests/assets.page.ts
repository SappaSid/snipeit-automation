import { Page, expect } from '@playwright/test';

export class AssetsPage {
  private page: Page;
  private captured = {
    assetTag: '',
    model: '',
    status: '',
    checkoutTo: '',
  };

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/hardware');
    await this.page.waitForLoadState('networkidle');
  }

  async createAsset() {
    // Navigate to create new asset
    await this.openCreateAssetForm();
    await this.selectModel();
    await this.selectStatus();
    await this.selectCheckoutUser();
    await this.captureAssetTag();
    await this.saveAsset();
    await this.verifySuccessfulCreation();

    return this.captured;
  }

  private async openCreateAssetForm() {
    await this.page.click('button:has-text("Create New"), a:has-text("Create New")');
    await this.page.waitForSelector('[role="menuitem"], .dropdown-menu a, [class*="dropdown"] a', { timeout: 5000 });
    await this.page
      .locator('[role="menuitem"]:has-text("Asset"), .dropdown-menu a:has-text("Asset"), [class*="dropdown"] a:has-text("Asset")')
      .first()
      .click();

    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(800);
  }

  private async selectModel() {
    const modelLabel = 'Laptops - Macbook Pro 13" (#4665327546139556)';
    const searchTerm = 'Macbook Pro 13';
    
    await this.selectFromDropdownWithSearch('select[name="model_id"]', searchTerm);
    this.captured.model = modelLabel;
  }

  private async selectStatus() {
    const statusLabel = 'Ready to Deploy';
    await this.selectFromDropdown('select[name="status_id"]', statusLabel);
    this.captured.status = statusLabel;
  }

  private async selectCheckoutUser() {
    await this.page.waitForTimeout(500);
    await this.page.locator('.select2-selection__placeholder:has-text("Select a User")').click();
    await this.page.waitForTimeout(500);
    
    const firstUserOption = this.page.locator('.select2-results__option:not([aria-disabled="true"])').first();
    await firstUserOption.waitFor({ state: 'visible', timeout: 5000 });
    
    this.captured.checkoutTo = await firstUserOption.innerText();
    await firstUserOption.click();
  }

  private async captureAssetTag() {
    const assetTagInput = this.page.locator('input[name="asset_tags[1]"]');
    await assetTagInput.waitFor({ state: 'visible', timeout: 5000 });
    
    // Wait for auto-generated tag to populate
    await this.page.waitForFunction(
      () => (document.querySelector('input[name="asset_tags[1]"]') as HTMLInputElement)?.value?.length > 0,
      { timeout: 10000 }
    );
    
    await this.page.waitForTimeout(500);
    this.captured.assetTag = await assetTagInput.inputValue();
  }

  private async saveAsset() {
    await this.page.locator('form').locator('button:has-text("Save")').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  private async verifySuccessfulCreation() {
    await this.page.waitForSelector('.alert-success', { timeout: 10000 });
    
    const successBanner = this.page.locator('.alert-success');
    await expect(successBanner).toBeVisible();
    
    const bannerText = await successBanner.innerText();
    const expectedMessage = `Asset with tag ${this.captured.assetTag} was created successfully`;
    
    await expect(successBanner).toContainText(expectedMessage);
    
    const viewLink = successBanner.locator('a:has-text("Click here to view")');
    await expect(viewLink).toBeVisible();
  }

  private async selectFromDropdown(selectSelector: string, optionText: string): Promise<string> {
    const dropdown = this.page.locator(`${selectSelector} + .select2-container`);
    await dropdown.waitFor({ state: 'visible', timeout: 5000 });
    await dropdown.click();
    await this.page.waitForTimeout(300);

    const searchBox = this.page.locator('.select2-search__field');
    if (await searchBox.isVisible()) {
      await searchBox.fill(optionText);
      await this.page.waitForTimeout(300);
    }
    
    const option = this.page.locator('.select2-results__option').filter({ hasText: optionText }).first();
    await option.click();
    return optionText;
  }

  private async selectFromDropdownWithSearch(selectSelector: string, searchText: string): Promise<string> {
    const dropdown = this.page.locator(`${selectSelector} + .select2-container`);
    await dropdown.waitFor({ state: 'visible', timeout: 5000 });
    await dropdown.click();
    await this.page.waitForTimeout(500);

    await this.page.waitForSelector('.select2-results__option', { timeout: 5000 });
    
    const searchBox = this.page.locator('.select2-search__field');
    if (await searchBox.isVisible()) {
      await searchBox.fill(searchText);
      await this.page.waitForTimeout(1500);
    }
    
    const firstOption = this.page.locator('.select2-results__option:not([aria-disabled="true"])').first();
    await firstOption.waitFor({ state: 'visible', timeout: 5000 });
    
    const selectedText = await firstOption.innerText();
    await firstOption.click();
    
    return selectedText.trim();
  }

  getCapturedData() {
    return this.captured;
  }
}