import {test, expect} from '@playwright/test';

test('verify the title of the page', async ({page}) => {
    await page.goto('https://blazedemo.com/');
    await page.waitForTimeout(3000);
    await page.getByRole('button', {name: 'Find Flights'}).click();
    await page.waitForTimeout(3000);
    console.log('Page title is: ' + await page.title());
    await expect(page).toHaveTitle(/BlazeDemo/);
    
});


