import {test} from "@playwright/test";
test("page method", async ({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form");
    await page.waitForTimeout(3000);
    const title = await page.title();
    console.log(title);
    const url = await page.url();
    console.log(url);
    console.log('changes done to check poll scm')
    console.log('changes done to check poll scm1')
    // await page.goto("https://www.google.com/");
    // await page.reload();
    // await page.goBack();
    // await page.goto("https://demoqa.com/automation-practice-form");
});