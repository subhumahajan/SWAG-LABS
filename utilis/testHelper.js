import { LoginPage } from "../pages/LoginPage";
import { decrypt } from "./decrypt";
import { logger } from "./logger";
const credentials = JSON.parse(JSON.stringify(require("../config/credentials.json")));

export async function loginAsStandardUser(page) {
    const login = new LoginPage(page);

    const username = decrypt(credentials.standardUser.username);
    const password = decrypt(credentials.standardUser.password);

    logger.info("Logging in as standard user with decrypted credentials");
    await login.enterUsername(username);
    await login.enterPassword(password);
    await login.verifyLoginButton();
    await login.clickOnLoginButton();
}