import {Page} from '@playwright/test';
import { BasePage } from '../BasePage';

export class EmployeePage extends BasePage {
    constructor(page :Page){
    super(page);
    }
   private pimMenu=this.page.getByRole("link",{name: "PIM"});
   private addEmployeeButton=this.page.getByRole("button",{name: "Add"});
   private firstNameTextbox=this.page.getByPlaceholder("First Name");
   private lastNameTextbox=this.page.getByPlaceholder("Last Name");
   private employeePhotoUpload=this.page.locator('input[type="file"]');
   private createLoginDetailsToggle=this.page.locator('span.oxd-switch-input ');
   private usernameTextbox=this.page.locator('input').nth(7);
   private passwordTextbox=this.page.locator('input[type="password"]').first();
   private confirmPasswordTextbox=this.page.locator('input[type="password"]').last();
   private saveButton=this.page.getByRole("button",{name:"Save"});
   private successToastMessage=this.page.locator(".oxd-toast--success");
   private employeeIdTextbox=this.page.locator('.oxd-input--active').nth(4);
   private personalDetailsEmployeeId=this.page.getByRole('textbox').nth(4);


   async clickPIM(){
    await this.pimMenu.click();
    }
   async clickAddEmployee(){
    await this.addEmployeeButton.click();
    }
    async enterFirstName(firstName: string){
    await this.firstNameTextbox.fill(firstName);
    }
    async enterLastName(lastName: string){
    await this.lastNameTextbox.fill(lastName);
    }
    async uploadEmployeePhoto(filePath: string){
        await this.employeePhotoUpload.setInputFiles(filePath);
    }
    async enableLoginDetails(){
        await this.createLoginDetailsToggle.click();
    }
    async enterUsername(username: string){
        await this.usernameTextbox.fill(username);
    }
    async enterPassword(password: string){
        await this.passwordTextbox.fill(password);
    }
     async enterConfirmPassword(password: string){
        await this.confirmPasswordTextbox.fill(password);
    }
    async clickSave(){
        await this.saveButton.click();
    }
    async waitForSuccessToast(){
        await this.waitForVisible(this.successToastMessage);
    }
    async getToastMessage(): Promise<string | null>{
      return await this.successToastMessage.textContent();
    }
    async getEmployeeId(): Promise<string>{
        const value= await this.employeeIdTextbox.inputValue();
        console.log("Employee ID Field Value:",value);
        return value.trim();
    }
    async getDisplayedFirstName(): Promise<string>{
        return (await this.firstNameTextbox.inputValue()).trim();

    }
    async getDisplayedLastName(): Promise<string>{
        return (await this.lastNameTextbox.inputValue()).trim();

    }
    async getDisplayedEmployeeId(): Promise<string>{
        return (await this.personalDetailsEmployeeId.inputValue()).trim();

    }
    async waitForFirstNameField(){
        await this.firstNameTextbox.waitFor({state:"visible"});
    }
}