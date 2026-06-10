import {test,expect ,Locator} from '@playwright/test';
test('verify the title of the page', async ({page}) => {
    await page.goto("https://sauce-demo.myshopify.com/");
    await page.waitForTimeout(2000);
    const logo:Locator = page.getByAltText('Sauce Demo');
    await expect(logo).toBeVisible();
    await page.getByText('Catalog').click();
    await page.evaluate(() => window.scrollBy(0, 500));
    
    await page.getByText('Black heels').click();
    await page.locator('#product-select-option-0').selectOption('M');
     
    await page.getByRole('button', {name: 'Add to Cart'}).click();
    
    await page.getByRole("listitem").filter({hasText: 'Home'}).click();
    
}); 