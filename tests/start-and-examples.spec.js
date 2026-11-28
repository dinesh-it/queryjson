// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Empty start and examples', () => {
  test('app opens empty by default', async ({ page }) => {
    await page.goto('/app/');
    await expect(page.locator('#jsonInput')).toHaveValue('');
    await expect(page.locator('#tableContainer')).toBeHidden();
    await expect(page.locator('#detailsEmpty')).toContainText('Load the sample data');
  });

  test('Load sample data button loads and parses the sample', async ({ page }) => {
    await page.goto('/app/');
    await page.click('#loadSampleBtn');
    await expect(page.locator('#jsonInput')).toHaveValue(/Alice Johnson/);
    await expect(page.locator('#tableContainer')).toBeVisible();
    await expect(page.locator('#statRows')).toHaveText('5');
  });

  test('example link loads data and runs its SQL query', async ({ page }) => {
    await page.goto('/app/?example=csv-sales');
    await expect(page.locator('#exampleSelect')).toHaveValue('csv-sales');
    await expect(page.locator('#resultContent')).toContainText('1971.00', { timeout: 30000 });
  });

  test('example link runs a JSONPath query', async ({ page }) => {
    await page.goto('/app/?example=jsonpath-stock');
    await expect(page.locator('#resultContent')).toContainText('HD-02-L', { timeout: 30000 });
  });

  test('example picker loads an example', async ({ page }) => {
    await page.goto('/app/');
    await page.selectOption('#exampleSelect', 'json-logs');
    await expect(page.locator('#resultContent')).toContainText('checkout', { timeout: 30000 });
  });

  test('unknown example id leaves the app empty', async ({ page }) => {
    await page.goto('/app/?example=nope');
    await expect(page.locator('#jsonInput')).toHaveValue('');
  });

  test('query hint shows the table name, row count and run shortcut', async ({ page }) => {
    await page.goto('/app/?example=sample');
    const hint = page.locator('#sqlQueryHint');
    await expect(hint).toContainText('json_data (5 rows)', { timeout: 30000 });
    await expect(hint).toContainText(/(Ctrl|⌘)\+Enter to run/);
    // Still visible while typing a query
    await page.fill('#sqlQuery', 'SELECT 1');
    await expect(hint).toBeVisible();
  });

  test('query hint lists every table for nested data with several arrays', async ({ page }) => {
    await page.goto('/app/');
    const nested = {
      customers: [
        { id: 1, name: 'Ann', orders: [{ total: 10 }, { total: 20 }], addresses: [{ city: 'Pune' }] },
        { id: 2, name: 'Raj', orders: [{ total: 5 }], addresses: [{ city: 'Delhi' }, { city: 'Goa' }] }
      ]
    };
    await page.fill('#jsonInput', JSON.stringify(nested));
    await page.click('button:has-text("Parse")');
    const hint = page.locator('#sqlQueryHint');
    await expect(hint).toContainText('Tables:', { timeout: 30000 });
    await expect(hint).toContainText('orders');
    await expect(hint).toContainText('addresses');
  });

  test('JSONPath box has its own run hint', async ({ page }) => {
    await page.goto('/app/?example=jsonpath-stock');
    await expect(page.locator('#jsonpathQueryHint')).toContainText(/(Ctrl|⌘)\+Enter to run/);
  });

  test('header has a Help link to the home page FAQ and no popups', async ({ page }) => {
    await page.goto('/app/');
    const help = page.locator('.header-links a', { hasText: 'Help' });
    await expect(help).toHaveAttribute('href', '/#faq');
    await expect(help).toHaveAttribute('target', '_blank');
    await expect(page.locator('.modal')).toHaveCount(0);
  });

  test('app has one Sponsor button that opens the home page support section', async ({ page }) => {
    await page.goto('/app/');
    const sponsor = page.locator('a', { hasText: 'Sponsor' });
    await expect(sponsor).toHaveCount(1);
    await expect(sponsor).toHaveAttribute('href', '/#support');
    await expect(page.locator('a[href*="buymeacoffee"]')).toHaveCount(0);
  });

  test('Clear resets the example picker', async ({ page }) => {
    await page.goto('/app/?example=api-orders');
    await expect(page.locator('#tableContainer')).toBeVisible();
    await page.click('button:has-text("Clear")');
    await expect(page.locator('#exampleSelect')).toHaveValue('');
    await expect(page.locator('#jsonInput')).toHaveValue('');
  });
});
