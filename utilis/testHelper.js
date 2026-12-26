import { LoginPage } from "../pages/LoginPage";
const credentials = JSON.parse(JSON.stringify(require("../config/credentials.json")));

export async function loginAsStandardUser(page) 
{
    const login = new LoginPage(page);

    await login.enterUsername(credentials.standardUser.username);
    await login.enterPassword(credentials.standardUser.password);
    await login.verifyLoginButton();
    await login.clickOnLoginButton();
}