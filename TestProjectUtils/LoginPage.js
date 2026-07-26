
const { expect } = require("@playwright/test");

class LoginPage {

    constructor(page) {

        this.page = page;
        this.loginLink = page.getByRole("link", { name: ' Signup / Login', exact: true });
        this.loginEmailId = page.locator(".login-form").getByPlaceholder("Email Address", { exact: true });
        this.loginPassword = page.locator(".login-form").getByPlaceholder("Password");
        this.loginButton = page.getByRole("button", { name: 'Login', exact: true });

        //sign-up form locators
        this.signUpName = page.locator(".signup-form").getByPlaceholder("Name");
        this.signUpEmailId = page.locator(".signup-form").getByPlaceholder("Email Address", { exact: true });
        this.signUpButton = page.getByRole("button", { name: 'Signup', exact: true });

    }

    async navigateToTestApplication(testApplnUrl) {

        await this.page.goto(testApplnUrl);
        await this.page.locator("#accordian").waitFor({ state: "visible" });
        console.log("Test Application is visible on UI");

    }

    async navigateToSignUpLoginLink() {

        await this.loginLink.click();
        await this.page.locator(".login-form").waitFor({ state: "visible" });

    }

    async doLogin(userEmailId, userPassword, testApplnUrl, userName) {

        await this.navigateToTestApplication(testApplnUrl);
        await this.navigateToSignUpLoginLink();
        await this.loginEmailId.fill(userEmailId);
        await this.loginPassword.fill(userPassword);
        await this.loginButton.click();
        await expect(this.page.locator(".navbar-nav").getByText(userName)).toBeVisible();

    }

    async signUp(userEmailId, userPassword, testApplnUrl, userName) {

        await this.navigateToTestApplication(testApplnUrl);
        await this.navigateToSignUpLoginLink();
        await this.signUpName.fill(userName);
        await this.signUpEmailId.fill(userEmailId);
        await this.signUpButton.click();

        expect(await this.page.getByText("Email Address already exist!")).toBeVisible();
        let signUpResponse = await this.page.getByText("Email Address already exist!").isVisible();

        if (signUpResponse) {
            console.log("User = '" + userName + "' already exist, Please proceed directly with signIn process");
            await this.doLogin(userEmailId, userPassword, testApplnUrl);
        }

    }

    async validateLogOut(userEmailId, userPassword, testApplnUrl, userName) {

        //await this.page.getByRole("link",{name:' Home', exact: true}).click();
        await this.doLogin(userEmailId, userPassword, testApplnUrl);
        await expect(this.page.locator(".navbar-nav").getByText(userName)).toBeVisible();
        await this.doLogOut();

    }

    async doLogOut() {

        await this.page.getByRole("link", { name: ' Logout' }).click();
        await this.page.locator(".login-form").waitFor({ state: "visible" });

    }

    async validateContactUS(userName, userEmailId) {

        await this.page.getByRole("link", { name: ' Contact us' }).click();
        await this.page.locator(".contact-form").first().waitFor({ state: "visible" });
        await this.page.getByPlaceholder("Name").fill(userName);
        await this.page.getByPlaceholder("Email", { exact: true }).fill(userEmailId);
        await this.page.getByPlaceholder("Subject").fill("Feedback: Latest Purchase");
        await this.page.getByPlaceholder("Your Message Here").fill("Got a discount on quality product, Thank you !");
        await this.page.locator("input[name='upload_file']").click();
        await this.page.locator("input[name='upload_file']").setInputFiles("/Users/Onkar V Dabhole/testFiles/invoice.txt");

        // add event listner for upcomining web dialog or java popup
        this.page.on("dialog", dialog => dialog.accept());

        await this.page.getByRole("button", { name: "Submit", exact: true }).click();
        await this.page.locator(".alert-success").first().waitFor({ state: "visible" });
        await expect(this.page.locator(".alert-success").getByText("Success! Your details have been submitted successfully.").first()).toBeVisible();

    }

}

module.exports = { LoginPage };