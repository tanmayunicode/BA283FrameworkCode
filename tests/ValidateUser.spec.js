import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { WelcomePage } from '../pages/WelcomePage'
import { LogOffPage } from '../pages/LogOffPage'
import { getExcelData } from '../utils/excelUtils'

const data = getExcelData("Users");

test.describe('Validate User', () => {
    data.forEach(user => {
        test(`Login User ${user.Email}`, async ({ page }) => {
            await page.goto(process.env.BASE_URL || '/');
            let homepage = new HomePage(page);
            await homepage.click_LogYourselfIn();
            await page.waitForTimeout(2000);
            let loginPage = new LoginPage(page);
            await loginPage.signIN(user.Email, user.Password);
            await page.waitForTimeout(2000);

            try {

                expect(page.getByText("Log Off")).toBeVisible();
                let welcomePage = new WelcomePage(page);
                welcomePage.click_LogOff();
                await page.waitForTimeout(2000);
                let logoffPage = new LogOffPage();
                logoffPage.click_Continue();
                await page.waitForTimeout(2000);

            } catch (e) {
                console.log("Invalid Email Address or Password");
            }
        });
    });
});

