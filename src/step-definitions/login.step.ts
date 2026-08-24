import {Given,When,Then} from '@cucumber/cucumber'
import {expect} from '@playwright/test';
import{LoginPage} from "../pages/LoginPage";
import{ConfigManager} from "../config/ConfigManager";
let loginPage: LoginPage;
Given("User is on login page",async function()
{
await this.page.goto(ConfigManager.baseURL,{waitUntil:"commit",timeout:30000});
this.loginPage= new LoginPage(this.page);
await this.page.locator("input[placeholder='Username']").waitFor({state:"visible",timeout:10000});
})
When("User enters valid username and valid password",async function()
{
console.log("USERNAME:",ConfigManager.username);
console.log("PASSWORD:",ConfigManager.password);
await this.loginPage.enterUsername(ConfigManager.username);
await this.loginPage.enterPassword(ConfigManager.password);
})
When("User clicks on login button",async function()
{
await this.loginPage.clickLogin();
})

Then("User should be able to navigate the dashboard page",async function()
{
await expect(this.page).toHaveURL(/dashboard/);
})