class LoginPage {

    constructor(page) {

        this.page = page;
        this.userName = page.locator("#userEmail");
        this.passWord = page.locator("#userPassword");
        this.logIn = page.locator("#login");
    }

    async openWebpage() {

        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    };

    async doLogin(myEmailId, myPassword) {

        await this.userName.fill(myEmailId);
        await this.passWord.fill(myPassword);
        await this.logIn.click();
        await this.page.waitForLoadState("networkidle");

    }
}

module.exports = { LoginPage };