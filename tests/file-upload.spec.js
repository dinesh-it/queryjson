// @ts-check
const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

test.describe('File Upload', () => {
  // Start empty: choosing a file only fills the input box, so each test clicks Parse itself
  test.beforeEach(async ({ page }) => {
    await page.goto('/app/');
    await expect(page.locator('h1').first()).toBeVisible();
  });

  async function uploadAndParse(page, filePath, expectedText) {
    await page.locator('input[type="file"]').setInputFiles(filePath);
    await expect(page.locator('#jsonInput')).toHaveValue(expectedText);
    await page.click('button:has-text("Parse")');
  }

  test('should have file upload input', async ({ page }) => {
    const fileInput = page.locator('input[type="file"]');
    await expect(fileInput).toBeAttached();
  });

  test('should upload and parse JSON file', async ({ page }) => {
    // Create a temporary JSON file
    const testData = {
      users: [
        { id: 1, name: 'Test User 1' },
        { id: 2, name: 'Test User 2' }
      ]
    };

    const tempFilePath = path.join('/tmp', 'test-upload.json');
    fs.writeFileSync(tempFilePath, JSON.stringify(testData, null, 2));

    await uploadAndParse(page, tempFilePath, /Test User 1/);

    await expect(page.locator('#dataTable')).toBeVisible();
    await expect(page.locator('#dataTable tbody tr')).toHaveCount(2);

    // Cleanup
    fs.unlinkSync(tempFilePath);
  });

  test('should upload and parse CSV file', async ({ page }) => {
    const csvContent = `name,age,city
Alice,25,New York
Bob,30,San Francisco
Carol,28,Boston`;

    const tempFilePath = path.join('/tmp', 'test-upload.csv');
    fs.writeFileSync(tempFilePath, csvContent);

    await uploadAndParse(page, tempFilePath, /Carol,28,Boston/);

    await expect(page.locator('#dataTable')).toBeVisible();
    await expect(page.locator('#dataTable tbody tr')).toHaveCount(3);

    fs.unlinkSync(tempFilePath);
  });

  test('should upload and parse XML file', async ({ page }) => {
    const xmlContent = `<?xml version="1.0"?>
<users>
  <user>
    <id>1</id>
    <name>Alice</name>
  </user>
  <user>
    <id>2</id>
    <name>Bob</name>
  </user>
</users>`;

    const tempFilePath = path.join('/tmp', 'test-upload.xml');
    fs.writeFileSync(tempFilePath, xmlContent);

    await uploadAndParse(page, tempFilePath, /<name>Bob<\/name>/);

    await expect(page.locator('#dataTable')).toBeVisible();
    await expect(page.locator('#dataTable tbody tr')).toHaveCount(2);

    fs.unlinkSync(tempFilePath);
  });

  test('should show error for invalid file', async ({ page }) => {
    const invalidContent = 'This is not valid JSON or CSV or XML';
    const tempFilePath = path.join('/tmp', 'test-invalid.txt');
    fs.writeFileSync(tempFilePath, invalidContent);

    await uploadAndParse(page, tempFilePath, /not valid JSON/);

    await expect(page.locator('#detailsStatusMessage')).toContainText('Invalid');
    await expect(page.locator('#tableContainer')).toBeHidden();

    fs.unlinkSync(tempFilePath);
  });
});
