class HomePage
{
    constructor(page)
    {
        this.page=page;
        this.logyourselfin = page.locator("//*[text()='log yourself in']");
        this.createAccount = page.locator("//*[text()='create an account']");
    }

    async click_LogYourselfIn()
    {
        await this.logyourselfin.click();
    }

    async click_createAnAccount()
    {
        await this.createAccount.click();
    }
}

module.exports = {HomePage}