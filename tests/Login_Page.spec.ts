import { test,  expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('https://practicetestautomation.com/');
  await page.getByRole('link', { name: 'Practice', exact: true }).click();
  await page.getByRole('link', { name: 'Test Login Page' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
  await page.getByRole('link', { name: 'Practice', exact: true }).click();
  await page.getByRole('link', { name: 'Test Table' }).click();
  await page.getByRole('radio', { name: 'Java' }).check();
  await page.getByRole('radio', { name: 'Python' }).check();
  await page.getByRole('checkbox', { name: 'Intermediate' }).uncheck();
  await page.getByRole('checkbox', { name: 'Advanced' }).uncheck();
  await page.getByLabel('Sort by:').selectOption('col_enroll');
  await page.getByLabel('Sort by:').selectOption('col_lang');
  await page.getByRole('cell', { name: 'Python for Testers' }).click();
  await page.getByRole('link', { name: 'Courses' }).click();
  // const page1Promise = page.waitForEvent('popup');
  // await page.getByRole('link', { name: 'Selenium WebDriver with Java: AI-Powered Test Automation' }).click();
  // const page1 = await page1Promise;
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Contact', exact: true }).click();
  await page.getByRole('textbox',{ name: 'First' }).fill('John');
  await page.getByRole('textbox', { name: 'Last' }).fill('Wick');
  await page.getByRole('textbox', { name: 'Email' }).fill('JohnWick@gmail.com');
  await page.getByRole('textbox', { name: 'Message' }).fill('Hello, I am interested in your courses.');
  await page.getByRole('link', { name: 'Practice', exact: true }).click();
  await page.getByRole('link', { name: 'Test Exceptions'}).click();
  await page.evaluate(() => {    
    window.scrollBy(0, 500);
  }); 
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('Burger');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Remove' }).click();
  
});