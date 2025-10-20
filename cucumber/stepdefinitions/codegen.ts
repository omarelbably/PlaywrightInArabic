
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('I wait for {int} seconds', async function (timeoutInSeconds: number) {
    await this.page.waitForTimeout(timeoutInSeconds * 1000);
});

Given('I open the base website', async function () {
    await this.page.goto("https://www.saucedemo.com/");
});

Then('assert that the username field is visible', async function () {
    await expect(this.page.locator('[data-test="username"]')).toBeVisible();
});

When('I click on the username field', async function () {
    await this.page.locator('[data-test="username"]').click();
});

When('I enter this username {string}', async function (username:string) {
    await this.page.locator('[data-test="username"]').fill(username);
    console.log("Username entered: " + username);
});

Then('Assert that the password field is visible', async function () {
    await expect(this.page.locator('[data-test="password"]')).toBeVisible();
});

When('I click on the password field', async function () {
    await this.page.locator('[data-test="password"]').click();
});

When('I enter this password {string}', async function (password:string) {
    await this.page.locator('[data-test="password"]').fill(password);
});

When('I click on the login button', async function () {
    await this.page.locator('[data-test="login-button"]').click();
});


Then('Assert that the shopping cart icon is visible', async function () {
    await expect(this.page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});

Then('Assert that the title contains {string}', async function (title:string) {
    await expect(this.page.locator('[data-test="title"]')).toContainText(title);
});

When('I click on the shopping cart', async function () {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
});


Then('Assert that the checkout button is visible', async function () {
    await expect(this.page.locator('[data-test="checkout"]')).toBeVisible();
});

When('I click on the checkout button', async function () {
    await this.page.locator('[data-test="checkout"]').click();
});

Then('Assert that the first name field is visible', async function () {
    await expect(this.page.locator('[data-test="firstName"]')).toBeVisible();
});