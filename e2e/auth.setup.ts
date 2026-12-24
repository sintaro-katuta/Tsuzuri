import { test as setup, expect } from '@playwright/test';

const authFile = 'e2e/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;
    if (!email || !password) {
        throw new Error('Configure TEST_USER_EMAIL and TEST_USER_PASSWORD for a dedicated test account.');
    }

    // Sign in only. A failed login must never create a new account.
    await page.goto('/login');
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard(?:[?#].*)?$/, { timeout: 20000 });
    await page.context().storageState({ path: authFile });
});
