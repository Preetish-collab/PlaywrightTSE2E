import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test';
import { LoginPage } from "../../pages/login/LoginPage";
import { EmployeePage } from "../../pages/pim/EmployeePage";
import { ConfigManager } from "../../config/ConfigManager";
import { TestDataGenerator } from '../../utils/TestDataGenerator';
import { employeePersonalDetails } from '../../data/test-data/EmployeePersonalDetails';

let loginPage: LoginPage;
let employeePage: EmployeePage;
let employeeId: string;
const employeeData = TestDataGenerator.generateEmployeeData();
Given("user is logged into OrangeHRM application", async function () {
   loginPage = new LoginPage(this.page);
   await this.page.goto(ConfigManager.baseURL, { waitUntil: "commit", timeout: 30000 });
   await loginPage.enterUsername(ConfigManager.username);
   await loginPage.enterPassword(ConfigManager.password);
   await loginPage.clickLogin();
   await expect(this.page).toHaveURL(/dashboard/);
   employeePage = new EmployeePage(this.page);
});
When("user navigates to PIM module", async function () {
   await employeePage.clickPIM();
});
When("user clicks on Add Employee button", async function () {
   await employeePage.clickAddEmployee();
   await expect(this.page.getByRole("heading", { name: "Add Employee" })).toBeVisible();
});
When("user enters employee details", async function () {
   await employeePage.enterFirstName(employeeData.firstName);
   await employeePage.enterLastName(employeeData.lastName);
});
When("user uploads employee photo", async function () {
   await employeePage.uploadEmployeePhoto("./src/data/orangehrmprof.png");
});
When("user enables Create Login Details option", async function () {
   await employeePage.enableLoginDetails();
});
When("user enters login credentials", async function () {
   await employeePage.enterUsername(employeeData.username);
   await employeePage.enterPassword(employeeData.password);
   await employeePage.enterConfirmPassword(employeeData.password);
});
When("user clicks on Save button", async function () {
   await employeePage.clickSave();
});
Then("employee should be added successfully", async function () {
   //  console.log("Saved Successfully");
   const toastMessage = await employeePage.getToastMessage();
   expect(toastMessage).toContain("Successfully Saved");
   await employeePage.waitForFirstNameField();
   employeeId = await employeePage.getEmployeeId();

   const actualFirstName = await employeePage.getDisplayedFirstName();
   const actualLastName = await employeePage.getDisplayedLastName();
   const actualEmployeeId = await employeePage.getDisplayedEmployeeId();

   console.log("Actual First Name:", actualFirstName);
   console.log("Actual Last Name:", actualLastName);
   console.log("Actual Employee ID:", actualEmployeeId);

   console.log("Expected First Name:", employeeData.firstName);
   console.log("Expected Last Name:", employeeData.lastName);
   console.log("Expected Employee ID:", employeeId);

   expect(actualFirstName).toBe(employeeData.firstName);
   expect(actualLastName).toBe(employeeData.lastName);
   expect(actualEmployeeId).toBe(employeeId);

});
When("user enters employee personal details", async function () {
   await employeePage.enterDriversLicenseNumber(employeePersonalDetails.drivingLicenseNumber);
   await employeePage.enterLicenseExpiryDate(employeePersonalDetails.licenseExpiryDate);
   await employeePage.selectNationality(employeePersonalDetails.nationality);
   await employeePage.selectMaritalStatus(employeePersonalDetails.maritalStatus);
   await employeePage.enterDateOfBirth(employeePersonalDetails.dateOfBirth);
   await employeePage.selectGender(employeePersonalDetails.gender);
   await employeePage.clickPersonalSave();
   await employeePage.selectBloodGroup(employeePersonalDetails.bloodGroup);
   await employeePage.clickCustomSave();
});
When("user searches employee using employee id",async function(){
await employeePage.clickPIM();
console.log("Searching Employee ID:",employeeId);
await employeePage.enterEmployeeIdForSearch(employeeId);
await employeePage.clickSearch();
});
Then("employee record should be displayed in search result",async function(){
   const actualEmployeeId=await employeePage.getSearchResultEmployeeId(employeeId);
  console.log("Expected Employee ID:",employeeId);
  console.log("Actual Employee ID:",actualEmployeeId);
  expect(actualEmployeeId).toBe(employeeId);
});