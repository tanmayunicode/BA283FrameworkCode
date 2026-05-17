class LogOffPage
{
    constructor(page)
    {
        this.page=page;
        this.lnk_continue = page.locator("#tdb1");
    }

    async click_Continue()
    {
        await this.lnk_continue.click();
    }

    
}
module.exports={LogOffPage}