# Snipe-IT Test Automation

Automated test suite for Snipe-IT asset management system using Playwright and TypeScript.

## Overview

This project contains end-to-end tests for Snipe-IT's asset creation and validation workflows. The tests use the **Page Object Model (POM)** design pattern for better maintainability and reusability.

## What's Tested

- ✅ User authentication (login)
- ✅ Asset creation with auto-generated tags
- ✅ Asset details validation in list view
- ✅ Asset history verification
- ✅ Success banner validation after asset creation

## Project Structure

```
snipeitapp/
├── snipeit-playwright/
│   ├── tests/
│   │   ├── assets.page.ts              # Assets page object model
│   │   ├── asset-details.page.ts       # Asset details page object model
│   │   ├── login.page.ts               # Login page object model
│   │   └── snipeit-asset.spec.ts       # Main test file
│   ├── playwright.config.ts            # Playwright configuration
│   ├── package.json                    # Project dependencies
│   └── tsconfig.json                   # TypeScript configuration
└── README.md                           # This file
```

## Technologies Used

- **Playwright** - Browser automation framework
- **TypeScript** - Programming language
- **Page Object Model (POM)** - Design pattern for test structure
- **Snipe-IT** - Asset management system

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)
- Git

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/SappaSid/snipeit-automation.git
   cd snipeitapp
   ```

2. **Install dependencies**
   ```bash
   cd snipeit-playwright
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

## Configuration

### Environment Setup

Update test credentials in `snipeit-asset.spec.ts`:

```typescript
await loginPage.login('admin', 'password');
```

Update Snipe-IT base URL in page files or `playwright.config.ts`:

```typescript
const baseURL = 'https://demo.snipeitapp.com';
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npx playwright test snipeit-asset.spec.ts
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Run tests in UI mode (interactive)
```bash
npx playwright test --ui
```

### Generate and view test report
```bash
npx playwright test
npx playwright show-report
```

## Test Details

### Asset Creation and Validation Flow

**Test Name:** `Create and verify Macbook Pro 13 asset`

**What it does:**

1. **Login** - Authenticates with Snipe-IT credentials
2. **Create Asset** - Creates a new Macbook Pro 13 asset with:
   - Model: Macbook Pro 13"
   - Status: Ready to Deploy
   - Checkout User: First available user
   - Auto-generated asset tag
3. **Verify Success Banner** - Confirms asset creation success message
4. **Search & Validate** - Searches for asset and validates:
   - Asset tag matches
   - Model name is correct
   - Status is "Ready to Deploy"
   - Checkout user is assigned
5. **History Validation** - Verifies:
   - History tab shows 2 rows
   - Asset tag appears in history
   - Pagination displays correctly

**Duration:** ~30-45 seconds per run

## Page Object Model Structure

### AssetsPage (`assets.page.ts`)
Handles asset creation workflow:
- `createAsset()` - Creates new asset and returns captured data
- `selectModel()` - Selects Macbook Pro 13 from dropdown
- `selectStatus()` - Selects "Ready to Deploy"
- `selectCheckoutUser()` - Selects first available user
- `captureAssetTag()` - Captures auto-generated asset tag
- `saveAsset()` - Saves the asset
- `verifySuccessfulCreation()` - Validates success banner

### AssetDetailsPage (`asset-details.page.ts`)
Handles asset validation and history:
- `searchAndValidateAsset()` - Searches and validates asset details
- `validateHistory()` - Validates asset history
- `validateAssetInList()` - Validates all asset fields in list view

### LoginPage (`login.page.ts`)
Handles user authentication:
- `login()` - Logs in with provided credentials
- `goto()` - Navigates to login page

## Troubleshooting

### Tests timing out
- Increase timeout in `playwright.config.ts`
- Ensure Snipe-IT instance is accessible
- Check internet connection

### Element not found errors
- Verify Snipe-IT URL is correct
- Ensure test data exists (model, users, etc.)
- Check for page layout changes

### Authentication failures
- Verify username and password are correct
- Check if user account is active
- Ensure Snipe-IT instance is running

## Best Practices

✅ Run tests in a dedicated test environment
✅ Use realistic test data
✅ Keep page objects modular and reusable
✅ Maintain separate test files for different features
✅ Review test reports after each run
✅ Update selectors if UI changes

## Contributing

1. Create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes

3. Commit with descriptive message
   ```bash
   git commit -m "Add: description of changes"
   ```

4. Push to repository
   ```bash
   git push origin feature/your-feature-name
   ```

5. Create Pull Request on GitHub

## Maintenance

### Update Playwright
```bash
npm update @playwright/test
npx playwright install
```

### Update other dependencies
```bash
npm update
```

## Useful Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Snipe-IT Documentation](https://snipe-it.readme.io)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## License

This project is licensed under the MIT License.

## Author

**SappaSid**
- GitHub: [@SappaSid](https://github.com/SappaSid)

## Support

For issues or questions:
1. Check existing GitHub issues
2. Review test logs and screenshots
3. Contact the development team

## Changelog

### v1.0.0 (Initial Release)
- ✅ Asset creation test
- ✅ Asset validation in list view
- ✅ Asset history verification
- ✅ Success banner validation

---

**Last Updated:** January 4, 2026
