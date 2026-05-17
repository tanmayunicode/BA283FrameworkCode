class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.ip_emailAddress = page.locator("[name='email_address']");
        this.ip_password = page.locator("[name='password']");
        this.btn_signin = page.locator("#tdb1");
        this.lnk_continue = page.locator("#tdb2");

    }

    async signIN(email,pwd)
    {
        await this.ip_emailAddress.fill(email);
        await this.ip_password.fill(pwd);
        await this.btn_signin.click();
    }

    async click_continue()
    {
        await this.lnk_continue.click();
    }
}

module.exports = {LoginPage}